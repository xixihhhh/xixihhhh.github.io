---
name: cutbridge
description: "Use CutBridge to check what survives a timeline conversion. 核对时间线互转后保留了什么。"
metadata:
  version: 0.7.1
---

# CutBridge

Inspect the source and work on a copy. Check the loss report and ambiguous relinks. Use conformance run --json and check summary.fail. Compare tail-dissolve and tail-gap when checking the end of a sequence. Even when duration matches, review the transition in the receiving editor. Run inspect --check-media --fail-on-red only on trusted inputs. For an audio handoff, run verify-sync with the export and reference tracks. A review result requires human inspection.

## Inputs and results

A supported draft, interchange file or shot manifest. For sync checks, provide the exported file and reference tracks.

An editable timeline and loss report, plus a sync report with EDL, FCPXML or JSON review markers. The source edit stays intact.

A structural match does not establish that media are present. Use --check-media on trusted files and replay the export in your target editor. Some effects need rebuilding.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutbridge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [Release and checksums](https://github.com/xixihhhh/cutbridge/releases/tag/v0.7.1)
