"""Check the committed film, cue table, archive and receipts without running downloads."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "assets/pier-seven"


def read(name):
    return json.loads((PUBLIC / name).read_bytes())


def check_kit(receipts):
    with ZipFile(PUBLIC / "replay.zip") as archive:
        assert archive.testzip() is None
        inputs = json.loads(archive.read("inputs.json"))
        files = {"replay.py", "picture.mjs", "script.json", "brand-style.v1.json", "tools.json",
                 "runtime/package.json", "runtime/package-lock.json", "en.flac", "es.flac", "zh.flac"}
        assert set(inputs) == files
        assert sorted(archive.namelist()) == sorted(files | {"inputs.json", "README.md"})
        for name, digest in inputs.items():
            assert sha256(archive.read(name)).hexdigest() == digest, name
        for name in ("brand-style.v1.json", "README.md"):
            assert archive.read(name) == (PUBLIC / name).read_bytes()
        assert json.loads(archive.read("tools.json")) == receipts["tools"]
        assert json.loads(archive.read("brand-style.v1.json"))["schema"] == "brand-style.v1"
        for name in ("replay.py", "picture.mjs"):
            assert archive.read(name) == (ROOT / "scripts/pier-seven" / name).read_bytes()
        compile(archive.read("replay.py"), "replay.py", "exec")
        return json.loads(archive.read("script.json"))


def check_matrix(summary):
    matrix = read("matrix.json")
    assert matrix["schema"] == "cutbridge.conformance.v1" and matrix["errors"] == 0
    assert "v" + matrix["version"] == read("receipts.json")["tools"]["cutbridge"]["tag"]
    cases = matrix["cases"]
    ids = {case["id"] for case in cases}
    assert len(cases) == len(ids) == 88 and {"tail-dissolve", "tail-gap"} <= ids
    targets = {"otio", "fcpxml", "xmeml", "capcut", "manifest"}
    assert matrix["byTarget"].keys() == targets
    severity = ("pass", "degraded", "fail", "rejected")
    for case in cases:
        assert len(case["results"]) == len(targets)
        assert {row["target"] for row in case["results"]} == targets
        statuses = {row["status"] for row in case["results"]}
        assert "rejected" not in statuses or statuses == {"rejected"}
        assert case["status"] == max(statuses, key=severity.index), case["id"]

    def tally(rows):
        counts = Counter(row["status"] for row in rows)
        assert counts.keys() <= matrix["statuses"].keys()
        return {"total": len(rows), **{status: counts[status] for status in matrix["statuses"]}}

    # A rejected input counts once in the summary, even though each target reports it.
    assert summary == matrix["summary"] == tally(cases)
    for target, totals in matrix["byTarget"].items():
        assert totals == tally([row for case in cases for row in case["results"] if row["target"] == target])


def check_timeline(script):
    table = read("dialogues.v1.json")
    handoff = read("handoff.json")
    assert table["cues"] == handoff["dialogues"]["cues"]
    assert table["durationUs"] == 60_000_000
    assert len(table["cues"]) == len(script) == 10
    assert handoff["cuts"] == [0, 3, 12, 21, 24, 36, 48, 60]
    for i, (cue, text) in enumerate(zip(table["cues"], script)):
        assert cue["text"] == text[0]
        assert cue["startUs"] == i * 6_000_000 + 500_000
        assert cue["endUs"] == cue["startUs"] + 5_000_000
        for language, line in zip(("en", "es", "zh"), text):
            assert line in (PUBLIC / (language + ".vtt")).read_text(encoding="utf-8")
    for i, t in [(0, 3_000_000), (3, 21_000_000)]:
        a, b = table["cues"][i]["segments"]
        assert a["timelineUs"][1] == b["timelineUs"][0] == t
    check_matrix(handoff["matrix"])
    assert handoff["matrix"] == {"total": 88, "pass": 12, "degraded": 51, "rejected": 11, "fail": 14}
    assert {e["code"] for e in read("rejected.json")["issues"]} == {
        "prop_state_mismatch", "wardrobe_mismatch"}
    patch = read("rejected.json")["continuity_patch"]
    assert not patch["unresolved"] and len(patch["edits"]) == 2
    assert {(e["shot_id"], e["before"], e["after"]) for e in patch["edits"]} == {
        ("V1", "red coat", "yellow coat"), ("V1", "open", "sealed")}
    assert read("accepted.json")["ok"] and "es/pier.06" in read("blocked.json")["openTake"]
    first, corrected = (read("revision.json")[k] for k in ("first", "corrected"))
    assert first["mediaSha256"] != corrected["mediaSha256"]
    assert first["timing"]["frames"] == 1440
    assert json.dumps(first["captions"]).replace("Four", "Seven", 1) == json.dumps(corrected["captions"])
    for measurement in read("duck.json").values():
        assert abs(measurement["underVoiceDb"] + 12) < .02
        assert measurement["betweenLinesDb"] == 0


def check_master():
    # Inspect the top-level MP4 boxes. The movie index must precede media on disk.
    film = (PUBLIC / "pier-seven.mp4").read_bytes()
    offset = 0
    boxes = []
    while offset < len(film):
        size = int.from_bytes(film[offset:offset+4], "big")
        assert 8 <= size <= len(film) - offset
        boxes.append(film[offset+4:offset+8])
        offset += size
    assert boxes[0] == b"ftyp" and boxes.index(b"moov") < boxes.index(b"mdat")
    assert b"avc1" in film and b"mp4a" in film
    report = read("render-check.json")
    assert (report["fps"], report["width"], report["height"]) == (24, 1280, 720)
    assert report["source"]["minMarkedSamples"] > 500
    assert report["export"]["maxMarkedSamples"] == 0


if __name__ == "__main__":
    run = read("receipts.json")
    for step, outputs in run["outputs"].items():
        for path, digest in outputs.items():
            item = PUBLIC / Path(path).name
            if item.exists():
                assert sha256(item.read_bytes()).hexdigest() == digest, (step, path)
    for track in read("verification.json")["tracks"]:
        assert track["mix"]["sha256"] == run["outputs"]["revcut"]["delivery/" + track["lang"] + "/mix.wav"]
    check_timeline(check_kit(run))
    check_master()
    print("Pier Seven · 5 handoffs, 10 cues, 3 mixes and browser master verified")
