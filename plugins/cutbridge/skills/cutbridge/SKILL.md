---
name: cutbridge
description: "Use CutBridge to zero-upload timeline inspector, conversion checks and explicit repair. 零上传浏览器拖拽诊断、时间线互转与显式修补。"
metadata:
  version: 0.8.0
---

# CutBridge

Inspect the source and work on a copy. Check the loss report and ambiguous relinks. Use repair_timeline or cutbridge repair with explicit flags (--flatten-nests, --split-caption-lanes, --fix-sync, --disambiguate-relink) while keeping default conversion semantics intact. Use conformance run --json and check summary.fail. Run inspect --check-media --fail-on-red only on trusted inputs. For audio handoffs, run verify-sync with the export and reference tracks.

## Inputs and results

A supported draft, interchange file or shot manifest. For sync checks, provide the exported file and reference tracks.

An editable timeline, loss/repair report, fix markers CSV and converted OTIO, FCPXML, xmeml, CapCut or shot-manifest exports. Default convert leaves corpus semantics unchanged.

Repairs are opt-in and leave default conversion untouched. A structural match does not establish that media are present; use --check-media on trusted files and verify in your target editor.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutbridge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [Release and checksums](https://github.com/xixihhhh/cutbridge/releases/tag/v0.8.0)
