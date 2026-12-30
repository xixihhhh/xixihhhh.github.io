---
name: hotclip
description: "Use HotClip to reuse a series layout and review each cut. 沿用栏目版式，逐版核对交付。"
metadata:
  version: 0.42.1
---

# HotClip

Preview the episode recipe and brand-style.v1 title. Remove private inputs before sharing. Use captionsOnly with approved cuts and source-time captions. Keep timed JSON for word edits and speaker IDs. Only nested words marked edited can share a start and end time. Check the frame count and delivery ID. Ask before using remote media or paid models.

## Inputs and results

A video, an audio file or a stream recording, with optional SRT or WebVTT captions.

A captioned cut, review folder and edit list. Try the bundled interview and carry a brand-style.v1 title into the next episode.

New exports need fresh approval. Local clips can use your own captions and selected ranges. Optional cloud tools may send audio, sampled frames or text to a provider.

## Local setup

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

Use the hotclip server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [Release and checksums](https://github.com/xixihhhh/hotclip/releases/tag/v0.42.1)
