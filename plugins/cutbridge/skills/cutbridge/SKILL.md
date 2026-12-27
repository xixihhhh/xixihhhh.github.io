---
name: cutbridge
description: "Use CutBridge to find audio drift and send markers to the editor. 找出音画偏差，把标记交给剪辑师。"
metadata:
  version: 0.6.0
---

# CutBridge

Inspect the source and work on a copy. Check the conversion loss report and ambiguous relinks. For an audio handoff, run verify-sync with the export and reference tracks. A review result requires human inspection.

## Inputs and results

A supported draft, interchange file or shot manifest. For sync checks, provide the exported file and reference tracks.

An editable timeline and loss report, plus a sync report with EDL, FCPXML or JSON review markers. The source edit stays intact.

File checks use FFmpeg and ffprobe. Some effects need rebuilding. A structural match alone cannot verify a render in another editor.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutbridge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [Release and checksums](https://github.com/xixihhhh/cutbridge/releases/tag/v0.6.0)
