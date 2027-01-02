---
name: revcut
description: "Use RevCut to keep approved takes, fit dub durations & compile CutBridge Timeline Patch v1 (5 MCP tools). 复核改版配音、多语时长拟合与 CutBridge Timeline Patch v1 确定性导出（5 MCP）。"
metadata:
  version: 0.5.0
---

# RevCut

Compare two edits using cue IDs and source ranges. Preserve original takes, list ambiguous matches and ask a reviewer to confirm changed lines. Never sign a decision for the reviewer. Use plan_isochronous_dub or revcut fit to evaluate dub slot ratios (green/amber/red) with pitch-preserving atempo and two-pass -16 LUFS without speeding red overruns (>1.25x), and export_timeline_patch (revcut patch) to compile green/amber fits into standard CutBridge Timeline Patch v1 JSON while isolating red needs_script_trim cues (5 annotated tools).

## Inputs and results

Two versions of the master, aligned translations, optional voice takes, M&E audio or dub slots for revcut fit and revcut patch.

A review plan, fit-report.json with green/amber/red grades, standard cutbridge.timeline-patch.v1 JSON, aligned 48 kHz dry stems and ducked mixes, subtitles and FCPXML/OTIO/shot-manifest exports.

Audio rendering and revcut fit --apply need WAV takes, FFmpeg and ffprobe. Red slots (>1.25x) are refused for speedup and isolated in needsScriptTrim metadata for script trimming. Check playback in the destination editor.

## Local setup

Node.js 22.14+ and npm. The first download requires a network connection.

Use the revcut server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/revcut/) · [Release and checksums](https://github.com/xixihhhh/revcut/releases/tag/v0.5.0)
