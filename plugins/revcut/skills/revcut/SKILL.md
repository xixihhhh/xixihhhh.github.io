---
name: revcut
description: "Use RevCut to keep the right voice takes after a recut. 剪辑改版后，哪些配音可以沿用。"
metadata:
  version: 0.3.0
---

# RevCut

Compare two edits using cue IDs and source ranges. Preserve original takes, list ambiguous matches and ask a reviewer to confirm changed lines. Never sign a decision for the reviewer. Use aligned SRTs for a text-only pass.

## Inputs and results

Two versions of the master, aligned translations and optional voice takes and M&E audio. Import a shot manifest or dialogues.v1.json.

A review plan, subtitles and separate 48 kHz dry and mixed audio. Export a checked edit to FCPXML, OTIO or a shot manifest.

Audio delivery needs individual WAV takes, FFmpeg and ffprobe. A reviewer must confirm reuse. Check clipping and playback in the destination editor.

## Local setup

Node.js 22.14+ and npm. The first download requires a network connection.

Use the revcut server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/revcut/) · [Release and checksums](https://github.com/xixihhhh/revcut/releases/tag/v0.3.0)
