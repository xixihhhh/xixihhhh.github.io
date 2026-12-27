---
name: revcut
description: "Use RevCut to reconcile a recut with approved translations. 母片改版后，逐句核对译文和配音。"
metadata:
  version: 0.2.0
---

# RevCut

Compare two edits using cue IDs and source ranges. Preserve original takes, list ambiguous matches and ask a reviewer to confirm changed lines. Never sign a decision for the reviewer. Use aligned SRTs for a text-only pass.

## Inputs and results

Two timelines, stable cue IDs or source ranges, and previous reviews. CutBridge 0.5 can import readable CapCut, FCPXML and OTIO edits.

Review aligned SRTs before recording, or confirm per-line audio to export checked language stems and subtitles.

Audio delivery needs per-line WAVs, FFmpeg and ffprobe. A single rendered video cannot reconstruct past approvals.

## Local setup

Node.js 22.14+ and npm. The first download requires a network connection.

Use the revcut server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/revcut/) · [Release and checksums](https://github.com/xixihhhh/revcut/releases/tag/v0.2.0)
