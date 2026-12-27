---
name: hotclip
description: "Use HotClip to cut a series with four reusable recipes. 用四套栏目配方剪长视频。"
metadata:
  version: 0.41.1
---

# HotClip

Inspect the selected recipe and remove private inputs before sharing. Use captionsOnly with the approved clips and source-time SRT to fix words without moving cuts. Check the frame count and delivery ID. Ask before using remote media or paid models.

## Inputs and results

A video, an audio file or a stream recording, with optional SRT or WebVTT captions.

Subtitled clips, a review folder and an edit manifest. Inspect or redact a recipe before sharing it with the next editor.

For script-disabled MCP installs, keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Transcription needs a model. A new delivery requires a fresh review.

## Local setup

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

Use the hotclip server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [Release and checksums](https://github.com/xixihhhh/hotclip/releases/tag/v0.41.1)
