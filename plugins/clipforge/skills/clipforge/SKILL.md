---
name: clipforge
description: "Use ClipForge to cutStudio project bundle export, Timeline Patch v1, C2PA provenance & 47/47 annotated MCP tools. 一键导出 CutStudio 工程包、Timeline Patch v1、C2PA 血统与 47 项全标注 MCP。"
metadata:
  version: 0.20.2
---

# ClipForge

Check the local storyboard first. Caption edits leave the original voice and burnt-in text intact. Flag mismatched speech for redubbing. Never confirm a voice check for the reviewer. Use clipforge_export_cutstudio_bundle to export zero-host-path cutstudio.project.v1 bundles, clipforge_apply_timeline_patch for reversible Timeline Patch v1 edits interoperable with CutBridge, clipforge_export_provenance for shot-level C2PA 2.1 provenance bundles, clipforge_run_video_qc for FFmpeg export QC, clipforge_export_nle_package for OTIO/FCPXML/xmeml packages, and preflight 2027-01 providers (LTX-2.5, HappyWan, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3) in the offline sandbox before live submission (47 annotated tools).

## Inputs and results

A product image, link, topic, exported video, Timeline Patch v1 JSON or supported shot manifest.

An editable draft, cutstudio.project.v1 bundles, lossless inversePatch undo receipts, C2PA 2.1 provenance audit bundles (green/amber/red), PASS/WARN/FAIL QC scorecards, portable NLE ZIPs and zero-spend 2027-01 sandbox payloads.

Caption edits leave speech and burnt-in text intact. OpenAI Sora API shut down on 2026-09-24 and is blocked locally (MODEL_DEPRECATED). Enabling live generation sends your prompt and selected media to a provider and may cost money.

## Local setup

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Use the clipforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [Release and checksums](https://github.com/xixihhhh/clipforge/releases/tag/v0.20.2)
