---
name: screenforge
description: "Use ScreenForge to frame a recording and check the actual encoder. 给录屏加边框，核对编码器和人声音量。"
metadata:
  version: 0.4.0
---

# ScreenForge

Use an authorized capture. Preview each mask through the full zoom and trim. Inspect the rendered pixels, audio, captions and webcam separately. Keep the source recording and editable project private.

## Inputs and results

An authorized screen recording, optional webcam and audio, and optional click telemetry in .sforge-telemetry.json.

A browser WebM preview, a local render or a timeline in FCPXML 1.10 and shot-manifest 1.0.

Hardware availability depends on the host. Verify final loudness and visible masks. Source recordings and editable timelines can still expose covered content.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the screenforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/screenforge/) · [Release and checksums](https://github.com/xixihhhh/screenforge/releases/tag/v0.4.0)
