---
name: clipforge
description: "Use ClipForge to 2026-12 video model catalog (HappyWan 45s/70 refs), export QC and offline sandbox. 2026-12 一线视频模型目录（含 HappyWan 45s/70 参考）、出片硬质检与离线沙箱。"
metadata:
  version: 0.19.1
---

# ClipForge

Check the local storyboard first. Caption edits leave the original voice and burnt-in text intact. Flag mismatched speech for redubbing. Never confirm a voice check for the reviewer. Use clipforge_run_video_qc for deterministic FFmpeg export QC (black frames, tail freezes, silence, clipping, platform safe zones) and local fixes, clipforge_export_nle_package for zero-drift OTIO/FCPXML/xmeml portable packages, and clipforge_relink_verify on trusted revisions before relinking. Preflight 2026-12 providers (Alibaba HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3, LTX-2) in the offline zero-spend sandbox (OpenAI Sora API shut down 2026-09-24 and is blocked locally) and confirm before live submission.

## Inputs and results

A product image, link, topic, exported video or supported shot manifest.

An editable draft, PASS/WARN/FAIL QC scorecard with local fixes, portable NLE/revision ZIPs with offline relink verification and zero-spend sandbox payloads with lifecycle badges.

Caption edits leave speech and burnt-in text intact. OpenAI Sora API shut down on 2026-09-24 and is blocked locally (MODEL_DEPRECATED) with migration targets. Enabling live generation sends your prompt and selected media to a provider and may cost money.

## Local setup

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Use the clipforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [Release and checksums](https://github.com/xixihhhh/clipforge/releases/tag/v0.19.1)
