#!/usr/bin/env python3
"""Replay the Pier Seven edit in a new directory. Only --prepare uses the network."""
import argparse
import csv
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import wave
import zipfile
from pathlib import Path

KIT = Path(__file__).resolve().parent
TOOLS = KIT / "runtime"
LANGS = ("en", "es", "zh")
FPS = 24
CUTS = (0, 3, 12, 21, 24, 36, 48, 60)
SCRIPT = json.loads((KIT / "script.json").read_text(encoding="utf-8"))


def check(ok, message):
    if not ok:
        raise RuntimeError(message)


def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for buf in iter(lambda: f.read(1024 * 1024), b""):
            h.update(buf)
    return h.hexdigest()


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def save(path, value):
    Path(path).write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def run(*args, reject=None, output=None):
    p = subprocess.run([str(a) for a in args], capture_output=True)
    out = p.stdout.decode("utf-8", "replace")
    err = p.stderr.decode("utf-8", "replace")
    if reject:
        check(p.returncode > 0 and reject in out + err,
              f"Expected rejection containing {reject!r}. Got {p.returncode}\n{out[-700:]}\n{err[-700:]}")
        return (out + err).strip()
    check(p.returncode == 0, f"{args[:3]} failed\n{out[-1000:]}\n{err[-1000:]}")
    if output:
        Path(output).write_bytes(p.stdout)
    return out


def prepare(archives):
    # A fresh copy of the release tools, with no global install or npm postinstall.
    for name, spec in load(KIT / "tools.json").items():
        print("Checking", name, spec["tag"], flush=True)
        target = TOOLS / name
        with tempfile.TemporaryDirectory(dir=TOOLS) as tmp:
            path = Path(tmp) / "package"
            if archives:
                path = archives / spec["url"].split("/")[-1]
            else:
                # Write only to our temporary file, before any extraction.
                with path.open("wb") as stream:
                    subprocess.run(["curl", "-q", "-fsSL", "--proto", "=https", "--http1.1",
                                    "--retry", "4", "--retry-all-errors", "--connect-timeout", "20",
                                    "--max-time", "180", spec["url"]], stdout=stream, check=True)
            check(path.is_file() and sha(path) == spec["sha256"], f"Archive mismatch: {name}")
            unpacked = Path(tmp) / "unpacked"
            unpacked.mkdir()
            if name == "dramake":
                with zipfile.ZipFile(path) as archive:
                    archive.extractall(unpacked)
                unpacked = unpacked / "dramake"
            else:
                run("tar", "xzf", path, "-C", unpacked, "--strip-components", 1)
                check("v" + load(unpacked / "package.json")["version"] == spec["tag"], name)
            if target.is_dir():
                check(not target.is_symlink(), "Expected an isolated package directory")
                shutil.rmtree(target)
            unpacked.rename(target)
    subprocess.run(["npm", "ci", "--prefix", str(TOOLS), "--ignore-scripts",
                    "--no-audit", "--no-fund"], check=True)
    print("Ready. Disconnect from the network and run python3.12 replay.py.")


def cli(name, *args, **kwargs):
    entry = {"revcut": "dist/cli/index.js", "screenforge": "dist/cli/index.js",
             "hotclip": "dist/cli.cjs", "cutbridge": "dist/cli.js"}[name]
    return run("node", TOOLS / name / entry, *args, **kwargs)


def dramake():
    scripts = TOOLS / "dramake/scripts"
    shots = [{"shot_id": f"V{i+1}", "start_s": a, "end_s": b, "speaker_ids": ["narrator"]}
             for i, (a, b) in enumerate(zip(CUTS, CUTS[1:]))]
    reference = {"characters": {"courier": {"wardrobe": "yellow coat"}},
                 "props": {"letter": {"owner": "courier", "state": "sealed"}}}
    lines = []
    for i, translations in enumerate(SCRIPT):
        start = 6 * i + 0.5
        shot = next(s for s in shots if s["start_s"] <= start < s["end_s"])
        lines.append({"dialogue_id": f"pier.{i+1:02d}", "character_id": "courier",
                      "speaker_id": "narrator", "shot_id": shot["shot_id"],
                      "start_s": start, "end_s": start+5, "text": translations[0]})
    bible = {"schema": "dramake.continuity-bible.v1", "series_id": "pier-seven",
             "characters": {"courier": {"speaker_id": "narrator", "wardrobe": "yellow coat",
                                        "injuries": []}}, "props": reference["props"],
             "episodes": [
                 {"episode_id": "departure", "start_s": 0, "shots": [
                     dict(shot_id="P1", start_s=0, end_s=4, **reference)],
                  "script": [{"dialogue_id": "departure.01", "character_id": "courier",
                              "speaker_id": "narrator", "shot_id": "P1", "start_s": 0.5,
                              "end_s": 3.5, "text": "Take this letter to the lighthouse."}]},
                 {"episode_id": "arrival", "start_s": 4, "shots": shots, "script": lines}]}
    shots[0].update(characters={"courier": {"wardrobe": "red coat"}},
                    props={"letter": {"state": "open"}})
    save("mistakes.json", bible)
    validate = [sys.executable, "-B", scripts / "validate_plan.py", "--continuity-bible"]
    run(*validate, "mistakes.json", "--report-json", "rejected.json",
        "--continuity-patch", "repair.json", reject="mismatch")
    issues = load("rejected.json")["issues"]
    check(sorted(i["code"] for i in issues) == ["prop_state_mismatch", "wardrobe_mismatch"], issues)
    # Only these two changes are approved for this fictional script.
    patch = load("repair.json")
    expected = {"/episodes/1/shots/0/characters/courier/wardrobe": ("red coat", "yellow coat"),
                "/episodes/1/shots/0/props/letter/state": ("open", "sealed")}
    edits = {e["path"]: (e["before"], e["after"]) for e in patch["edits"] if e["op"] == "replace"}
    check(not patch["unresolved"] and len(patch["edits"]) == 2 and edits == expected,
          "Review unexpected continuity changes")
    run(*validate, "mistakes.json", "--apply-patch", "repair.json", "--patched-bible",
        "continuity.json", "--report-json", "accepted.json")
    check(load("mistakes.json") == bible, "The original script changed")
    check(load("accepted.json")["ok"], "Continuity still failed")
    with open("timeline.csv", "w", newline="", encoding="utf-8") as out:
        writer = csv.writer(out)
        writer.writerow("event_id track_type block_id job_id source_uri source_in_s source_out_s "
                        "timeline_in_s timeline_out_s speed frame_transform transition_in transition_out "
                        "audio_route caption_id title_layer_id grade_id accepted_range_id provenance_note "
                        "qa_status track_id".split())
        for s in shots:
            a, b = s["start_s"], s["end_s"]
            writer.writerow([s["shot_id"], "video", "B01", "J01", "picture.mp4", a, b, a, b,
                             1, "fit", "cut", "cut", "", "", "", "", "R01:"+s["shot_id"],
                             "", "approved", "main"])
    run(sys.executable, "-B", scripts / "render_roughcut.py", "timeline.csv", "--fps", FPS,
        "--title", "Pier Seven", "--aspect-ratio", "16:9", "--continuity-bible", "continuity.json",
        "--episode-id", "arrival", "--output-manifest", "shot-manifest.json",
        "--output-dialogues", "dialogues.v1.json")
    cues = load("dialogues.v1.json")
    check(cues["schema"] == "cutbridge.dialogues.v1" and cues["durationUs"] == 60000000
          and len(cues["cues"]) == 10, "Wrong episode clock")
    return cues


def transfer(cues):
    cli("cutbridge", "convert", "shot-manifest.json", "--to", "manifest", "-o", "cut.json")
    cli("cutbridge", "convert", "shot-manifest.json", "--to", "fcpxml", "-o", "pier.fcpxml")
    cli("cutbridge", "inspect", "shot-manifest.json", "--to", "fcpxml", "--check-media",
        "--json", output="inspection.json")
    converted = load("cut.json")
    check(converted["dialogues"]["cues"] == cues["cues"], "Dialogue identity or timing changed")
    clips = converted["shots"]
    check([s["timeline_in_s"] for s in clips] == list(CUTS[:-1]), "Shot boundaries changed")
    for index, at in ((0, 3), (3, 21)):
        key = cues["cues"][index]["dialogueId"]
        parts = [f for s in clips for f in s.get("subtitles", []) if f["dialogue_id"] == key]
        check(len(parts) == 2 and parts[0]["end_s"] == at == parts[1]["start_s"], parts)
    cli("cutbridge", "conformance", "run", "--json", output="matrix.json")
    matrix = load("matrix.json")
    check(matrix["schema"] == "cutbridge.conformance.v1" and matrix["errors"] == 0
          and "v" + matrix["version"] == load(KIT / "tools.json")["cutbridge"]["tag"]
          and matrix["summary"]["total"] == len(matrix["cases"]) == 88,
          "Unexpected CutBridge version or incomplete offline matrix")
    inspection = load("inspection.json")
    check(inspection["mediaChecked"] and inspection["lintReport"]["passed"], "Missing picture")
    save("handoff.json", {"matrix": matrix["summary"], "editorCheck": matrix["commercialNle"],
                          "conversion": inspection["fidelityReport"],
                          "cuts": list(CUTS), "dialogues": converted["dialogues"]})
    return converted["dialogues"]["cues"]


def clock(us, separator=","):
    ms = us // 1000
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{separator}{ms%1000:03}"


def ff(*args):
    return run("ffmpeg", "-nostdin", "-v", "error", "-xerror", *args)


def measure_duck(lang):
    # Independently subtract the dry voice from the mix and measure the residual bed.
    from array import array
    from math import log10

    def pcm(file):
        with wave.open(file, "rb") as f:
            check((f.getframerate(), f.getnchannels(), f.getsampwidth(), f.getnframes()) ==
                  (48000, 1, 2, 2880000), file)
            samples = array("h", f.readframes(f.getnframes()))
            if sys.byteorder == "big":
                samples.byteswap()
            return samples

    bed = pcm("delivery/_me/bed.wav")
    dry = pcm(f"delivery/{lang}/stem.wav")
    mix = pcm(f"delivery/{lang}/mix.wav")

    def db(start, stop):
        ix = range(int(start*48000), int(stop*48000))
        return round(10 * log10(sum((mix[i]-dry[i])**2 for i in ix) /
                                sum(bed[i]**2 for i in ix)), 3)

    under = db(1, 4)
    gap = db(5.75, 6.25)
    check(abs(under+12) < .02 and gap == 0, (lang, under, gap))
    return {"underVoiceDb": under, "betweenLinesDb": gap}


def revcut(cues):
    args = ["import", "--base", "dialogues.v1.json", "--revised", "cut.json",
            "--wav-dir", "takes", "--project", "project.json"]
    for j, lang in enumerate(LANGS):
        folder = Path("takes") / lang
        folder.mkdir(parents=True)
        # The FLAC contains ten padded five-second slots. Do not stretch any voice.
        raw = Path(f"{lang}.pcm")
        ff("-i", KIT / f"{lang}.flac", "-ac", 1, "-ar", 24000, "-f", "s16le", raw)
        data = raw.read_bytes()
        check(len(data) == 240000 * len(cues), "Wrong voice length: " + lang)
        captions = []
        for i, cue in enumerate(cues):
            key = cue["dialogueId"]
            check(key == f"pier.{i+1:02d}" and cue["text"] == SCRIPT[i][0], "Unexpected cue")
            captions.append(f'{i+1}\n{clock(cue["startUs"])} --> {clock(cue["endUs"])}\n{SCRIPT[i][j]}\n')
            with wave.open(str(folder / (key + ".wav")), "wb") as f:
                f.setparams((1, 2, 24000, 0, "NONE", "not compressed"))
                f.writeframes(data[i*240000:i*240000+235200])
        raw.unlink()
        Path(lang + ".srt").write_text("\n".join(captions), encoding="utf-8")
        args.extend(["--track", f"{lang}={lang}.srt"])
    # The decision states below are test inputs for these original lines only.
    cli("revcut", *args, "--approved")
    approved = load("project.json")
    pending = load("project.json")
    pending["localizedTracks"]["es"][5]["voiceApproved"] = False
    save("project.json", pending)
    cli("revcut", "plan", "--out", "pending.json")
    check(load("pending.json")["summary"]["needsReview"] == 1, "Expected one open take")
    refused = cli("revcut", "plan", "--plan", "pending.json", "--out", "must-not-exist.json",
                  "--confirm", "Fixture", reject="Unresolved REVOKE_APPROVAL")
    blocked = cli("revcut", "apply", "--plan", "pending.json",
                  "--out", "blocked", reject="not confirmed")
    check(not Path("blocked").exists() and not Path("must-not-exist.json").exists(),
          "An unreviewed delivery was written")
    save("blocked.json", {"openTake": refused, "apply": blocked})
    save("project.json", approved)
    cli("revcut", "plan", "--out", "review.json")
    cli("revcut", "plan", "--plan", "review.json", "--confirm", "Pier Seven test fixture",
        "--out", "confirmed.json")
    # Wind and surf from seeded, filtered noise. No music or third-party recording.
    ff("-f", "lavfi", "-i", "anoisesrc=color=pink:seed=742:sample_rate=48000:duration=60",
       "-af", "highpass=f=55,lowpass=f=1700,volume='0.22+0.06*cos((t-6)*1.0472)+0.02*sin(0.41*t)':eval=frame",
       "-c:a", "pcm_s16le", "surf.wav")
    output = ["--plan", "confirmed.json", "--out", "delivery", "--me-track", "surf.wav"]
    cli("revcut", "apply", *output)
    report = json.loads(cli("revcut", "verify", *output))
    check(len(report["tracks"]) == 3, "Expected three languages")
    for track in report["tracks"]:
        m = track["mix"]
        check(m["duckDb"] == -12 and m["frames"] == 2880000 and m["clippedSamples"] == 0, m)
    save("duck.json", {lang: measure_duck(lang) for lang in LANGS})
    for lang in LANGS:
        srt = Path(f"delivery/{lang}.srt").read_text(encoding="utf-8")
        check(srt.strip() == Path(lang+".srt").read_text(encoding="utf-8").strip(), lang)
    ff("-i", "picture.mp4", "-i", "delivery/en/mix.wav", "-map", "0:v", "-map", "1:a",
       "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", 60, "voiced.mp4")


def phrases():
    # Each line is a pair of short, manually spotted phrases. Split at the cut
    # where a line straddles two shots. The translated tracks retain whole cues.
    rows = Path("delivery/en.srt").read_text(encoding="utf-8").strip().split("\n\n")
    result = []
    for i, (cue, row, split) in enumerate(zip(load("cut.json")["dialogues"]["cues"], rows,
                                               [3, 7, 5, 5, 3, 6, 5, 4, 4, 6])):
        _, times, text = row.split("\n")
        check(text == cue["text"], "English cue changed")
        start, end = cue["startUs"]/1e6, cue["endUs"]/1e6
        check(times == clock(cue["startUs"])+" --> "+clock(cue["endUs"]), "Shifted SRT")
        words = text.split()
        mid = (start+end)/2
        result.extend([{"text": " ".join(words[:split]), "startSec": start, "endSec": mid},
                       {"text": " ".join(words[split:]), "startSec": mid, "endSec": end}])
    check(len(result) == 20, "Expected twenty caption phrases")
    return result


def approval(folder, out):
    # Synthetic test vector only. Never import or approve feedback on a real job.
    receipt = load(folder / "review.json")
    clip, = receipt["clips"]
    check(sha(folder / clip["videoSrc"]) == clip["mediaDigest"], "Review media changed")
    row = {k: clip[k] for k in ("index", "id", "mediaDigest", "clipRevision")}
    row.update(verdict="approve", tags=[], notes=[])
    save(out, {"format": "hotclip-review-feedback", "version": 1,
               "deliveryId": receipt["deliveryId"], "clips": [row]})
    cli("hotclip", "review", folder, "--feedback", out, "--json")
    return receipt


def timing(path):
    obj = json.loads(run("ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                         "stream=time_base,duration,width,height:frame=best_effort_timestamp",
                         "-of", "json", path))
    v, = obj["streams"]
    frames = obj["frames"]
    n, d = map(int, v["time_base"].split("/"))
    check(float(v["duration"]) == 60 and len(frames) == FPS*60, "Unexpected cut duration")
    check(all(f["best_effort_timestamp"]*n*FPS == i*d for i, f in enumerate(frames)),
          "Frame time changed")
    pcm = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-map", "0:a",
                                   "-f", "s16le", "-"])
    check(pcm and any(pcm), "Silent edit")
    return {"width": v["width"], "height": v["height"], "frames": len(frames), "fps": FPS,
            "decodedPcmSha256": hashlib.sha256(pcm).hexdigest()}


def hotclip():
    spans = [{"startSec": shot["source_in_s"], "endSec": shot["source_out_s"]}
             for shot in load("cut.json")["shots"]]
    save("cuts.json", [{"title": "Pier Seven", "startSec": 0, "endSec": 60, "pieces": spans}])
    new = phrases()
    old = [dict(word) for word in new]
    old[1]["text"] = old[1]["text"].replace("Seven", "Four")
    check(old != new, "Missing fixture error")
    edits = []
    for name, words, cuts in (("first", old, "cuts.json"), ("corrected", new, "first/clips.json")):
        save(name+".json", {"words": words})
        result = json.loads(cli("hotclip", "clip", "voiced.mp4", "--captions-only", "--clips", cuts,
                                "--brand-style", KIT / "brand-style.v1.json", "--subtitles", name+".json",
                                "--no-vertical", "--caption-style", "minimal", "--out", name, "--json"))
        clip, = result["clips"]
        lock = clip["cutLock"]
        check(lock["segments"] == spans and lock["frameCount"] == FPS*60, "Unlocked edit")
        settings = load(name+"/clips.json")["options"]
        check(settings["captionsOnly"] and settings["brand"]["titleDesign"] ==
              load(KIT / "brand-style.v1.json"), "Brand was not applied")
        pack = Path(result["reviewDirectory"])
        receipt = approval(pack, name+"-approval.json")
        check(sha(clip["path"]) == clip["mediaDigest"], "Bad export digest")
        edits.append({"deliveryId": receipt["deliveryId"], "mediaSha256": clip["mediaDigest"],
                      "reviewSha256": receipt["clips"][0]["mediaDigest"], "cutLock": lock,
                      "captions": receipt["clips"][0]["captions"], "timing": timing(clip["path"]),
                      "qa": clip["qa"]["issues"]})
    a, b = edits
    check(a["cutLock"] == b["cutLock"] and a["timing"] == b["timing"], "Edit or voice moved")
    check(a["deliveryId"] != b["deliveryId"] and a["mediaSha256"] != b["mediaSha256"],
          "Expected a new delivery")
    check(json.dumps(a["captions"]).replace("Four", "Seven", 1) ==
          json.dumps(b["captions"]), "Unexpected correction")
    refusal = cli("hotclip", "review", pack, "--feedback", "first-approval.json", "--json",
                  reject="Wrong delivery")
    save("revision.json", {"first": a, "corrected": b, "rejection": refusal})
    return clip["path"]


def project():
    return {
        "schemaVersion": "1.0", "id": "pier-seven", "name": "Pier Seven",
        "source": {"width": 1280, "height": 720, "fps": FPS, "durationMs": 60000},
        "stage": {"aspectRatio": "16:9", "windowFrame": "none", "paddingPct": 0,
                  "cornerRadius": 0, "shadowStrength": 0, "motionBlurStrength": 0.35,
                  "cursorVisible": False},
        "webcam": {"enabled": False}, "keystrokes": [], "audio": {"silenceCutEnabled": False},
        "videoSegments": [{"id": "master", "startMs": 0, "endMs": 60000, "speed": 1,
                           "sourceInMs": 0, "muted": False}],
        "zoomClips": [{"id": "zoom", "startMs": 50800, "endMs": 56000,
                       "scale": 1.1, "focusX": .5, "focusY": .49, "followCursor": False,
                       "springPreset": "smooth"}],
        "redactionMasks": [{"id": "access-code", "x": 1030/1280, "y": 38/720, "width": 148/1280,
                            "height": 36/720, "paddingPx": 10, "color": "#365269",
                            "startMs": 0, "endMs": 60000}]}


def scan(path):
    # U and V both exceed 172 on the saturated magenta test patch. Count
    # co-located chroma samples on every frame of each 1280 x 720 encode.
    size = 1280 * 720
    results = []
    threshold = bytes(int(i > 172) for i in range(256))
    with subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", path, "-map",
                           "0:v", "-pix_fmt", "yuv420p", "-f", "rawvideo", "-"],
                          stdout=subprocess.PIPE) as proc:
        while True:
            frame = proc.stdout.read(size * 3 // 2)
            if not frame:
                break
            check(len(frame) == size*3//2, "Truncated frame")
            u = int.from_bytes(frame[size:size+size//4].translate(threshold), "little")
            v = int.from_bytes(frame[size+size//4:].translate(threshold), "little")
            results.append((u & v).bit_count())
        check(proc.wait() == 0 and len(results) == FPS*60, "Cannot verify mask")
    return {"frames": len(results), "markedFrames": sum(n > 0 for n in results),
            "minMarkedSamples": min(results), "maxMarkedSamples": max(results)}


def screenforge(source):
    save("edit.sforge.json", project())
    cli("screenforge", "render", "edit.sforge.json", "--input", source, "-o", "masked.mp4",
        "--fps", FPS, "--encoder", "software", "--json", output="render.json")
    receipt = load("render.json")
    check(receipt["encoder"] == "libx264", "Unexpected ScreenForge encoder")
    # Encode the ScreenForge master for the web. The second pass uses the same
    # camera render as the first, never the unmasked picture or the review copy.
    video = ["-i", "masked.mp4", "-map", "0:v", "-vf", "scale=1280:720:flags=lanczos",
             "-c:v", "libx264", "-pix_fmt", "yuv420p", "-threads", 3, "-preset", "fast",
             "-b:v", "374k", "-g", 48, "-passlogfile", "encode", "-t", 60]
    ff(*video, "-pass", 1, "-an", "-f", "null", "-")
    master = "pier-seven.mp4"
    ff(*video, "-pass", 2, "-map", "0:a", "-c:a", "aac", "-ac", 1, "-ar", 48000,
       "-b:a", "96k", "-movflags", "+faststart", master)
    media = timing(master)
    check((media["width"], media["height"]) == (1280, 720), media)
    streams = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-of", "json", master))
    check([s["codec_name"] for s in streams["streams"]] == ["h264", "aac"] and
          all(abs(float(s["duration"])-60) < .025 for s in streams["streams"]), "Wrong codec or duration")
    media["bytes"] = Path(master).stat().st_size
    media["sha256"] = sha(master)
    check(2000000 <= media["bytes"] <= 5000000, media)
    media["source"] = scan(source)
    media["export"] = scan(master)
    check(media["source"]["minMarkedSamples"] > 500 and not media["export"]["markedFrames"],
          "Mask control or export failed")
    save("render-check.json", media)
    return master


def picture():
    with subprocess.Popen(["node", KIT / "picture.mjs"], stdout=subprocess.PIPE) as artwork:
        try:
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-f", "rawvideo",
                            "-pix_fmt", "rgba", "-s", "1280x720", "-r", str(FPS), "-i", "-",
                            "-an", "-c:v", "libx264", "-crf", "15", "-preset", "veryfast",
                            "-threads", "3", "-pix_fmt", "yuv420p", "picture.mp4"],
                           stdin=artwork.stdout, check=True)
        finally:
            artwork.stdout.close()
        check(artwork.wait() == 0, "Artwork failed")


STEPS = [
    ("dramake", ["dialogues.v1.json", "rejected.json", "repair.json", "accepted.json", "continuity.json", "timeline.csv"]),
    ("cutbridge", ["handoff.json", "matrix.json", "cut.json", "pier.fcpxml"]),
    ("revcut", ["delivery/verification.json", "duck.json", "blocked.json"] +
     [f"delivery/{lang}/mix.wav" for lang in LANGS]),
    ("hotclip", ["revision.json", "first-approval.json", "corrected-approval.json"]),
    ("screenforge", ["pier-seven.mp4", "render-check.json", "edit.sforge.json", "masked.mp4"]),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prepare", action="store_true", help="download and verify the tools once")
    parser.add_argument("--archives", type=Path, help="use a folder of verified archives during preparation")
    parser.add_argument("--out", type=Path, help="optional new output directory")
    args = parser.parse_args()
    check(sys.version_info >= (3, 10), "Use Python 3.10 or newer")
    for path, digest in load(KIT / "inputs.json").items():
        check(sha(KIT / path) == digest, f"Modified input: {path}")
    for exe in ("node", "ffmpeg", "ffprobe"):
        check(shutil.which(exe), f"Install {exe} and add it to PATH")
    if args.prepare:
        return prepare(args.archives)
    if args.archives:
        parser.error("--archives is used with --prepare")
    for name in load(KIT / "tools.json"):
        check((TOOLS / name).is_dir(), "Run python3.12 replay.py --prepare first")
    if args.out:
        args.out.mkdir()
        folder = args.out.resolve()
    else:
        folder = Path(tempfile.mkdtemp(prefix="pier-seven-", dir=os.getcwd()))
    os.chdir(folder)
    print("Output", folder, flush=True)
    # Keep the editor away from personal settings, caches, keys and model providers.
    env = {k: os.environ[k] for k in ("PATH", "LANG", "SystemRoot") if k in os.environ}
    os.environ.clear()
    os.environ.update(env, HOME=str(folder), TMPDIR=str(folder), XDG_CONFIG_HOME=str(folder),
                      APPDATA=str(folder), NO_COLOR="1", npm_config_offline="true")
    print("Rendering the seven original shots", flush=True)
    picture()
    print("1/5 Dramake", flush=True)
    table = dramake()
    print("2/5 CutBridge", flush=True)
    cues = transfer(table)
    print("3/5 RevCut", flush=True)
    revcut(cues)
    print("4/5 HotClip", flush=True)
    source = hotclip()
    print("5/5 ScreenForge", flush=True)
    master = screenforge(source)
    save("receipts.json", {
        "tools": load(KIT / "tools.json"),
        "outputs": {name: {file: sha(file) for file in paths} for name, paths in STEPS},
        "runtime": {"python": sys.version.split()[0], "node": run("node", "-v").strip(),
                    "ffmpeg": run("ffmpeg", "-version").splitlines()[0]},
    })
    print(folder / master, sha(master))


if __name__ == "__main__":
    main()
