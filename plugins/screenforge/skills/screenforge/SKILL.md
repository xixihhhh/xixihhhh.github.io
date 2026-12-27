---
name: screenforge
description: "Use ScreenForge to edit a screen recording with automatic zoom. 录屏后调整自动缩放和镜头节奏。"
metadata:
  version: 0.3.0
---

# ScreenForge

Use an authorized capture. Preview each mask through the full zoom and trim. Inspect the rendered pixels, audio, captions and webcam separately. Keep the source recording and editable project private.

## Inputs and results

A sample project or supported screen recording with cursor and timing data.

A browser WebM preview, a local render or a timeline in FCPXML 1.10 and shot-manifest 1.0.

Masks cover the rendered image. Keep the original files private. Browser WebM preview is 30 fps up to 1280 px. Local MP4 needs FFmpeg and ffprobe.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the screenforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/screenforge/) · [Release and checksums](https://github.com/xixihhhh/screenforge/releases/tag/v0.3.0)
