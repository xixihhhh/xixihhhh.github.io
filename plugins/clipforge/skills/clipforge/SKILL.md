---
name: clipforge
description: "Use ClipForge to timeline Patch v1, C2PA shot provenance, LTX-2.5 catalog and 46/46 annotated MCP tools. 时间线非破坏补丁协议、C2PA 镜头血统合规、LTX-2.5 目录与 46 项全标注 MCP。"
metadata:
  version: 0.20.1
---

# ClipForge

Check the local storyboard first. Caption edits leave the original voice and burnt-in text intact. Flag mismatched speech for redubbing. Never confirm a voice check for the reviewer. Use clipforge_apply_timeline_patch for reversible non-destructive Timeline Patch v1 edits interoperable with CutBridge, clipforge_export_provenance for shot-level C2PA 2.1 commercial-license provenance bundles with deterministic SHA-256 verification, clipforge_run_video_qc for deterministic FFmpeg export QC and local fixes, clipforge_export_nle_package for zero-drift OTIO/FCPXML/xmeml portable packages, and clipforge_relink_verify on trusted revisions before relinking. Preflight 2027-01 providers (Lightricks LTX-2.5 Fast/Pro, Alibaba HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3) in the offline zero-spend sandbox (OpenAI Sora API shut down 2026-09-24 and is blocked locally) and confirm before live submission.

## Inputs and results

A product image, link, topic, exported video, Timeline Patch v1 JSON or supported shot manifest.

An editable draft, lossless inversePatch undo receipts, C2PA 2.1 provenance audit bundles (green/amber/red), PASS/WARN/FAIL QC scorecards, portable NLE ZIPs and zero-spend 2027-01 sandbox payloads.

Caption edits leave speech and burnt-in text intact. OpenAI Sora API shut down on 2026-09-24 and is blocked locally (MODEL_DEPRECATED). Enabling live generation sends your prompt and selected media to a provider and may cost money.

## Local setup

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Use the clipforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [Release and checksums](https://github.com/xixihhhh/clipforge/releases/tag/v0.20.1)
