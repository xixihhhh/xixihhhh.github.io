---
name: hotclip
description: "Use HotClip to reuse a series layout, optical bilingual captions and EBU R128 mastering. 沿用栏目版式，双语光学排版与 EBU R128 响度母带。"
metadata:
  version: 0.43.1
---

# HotClip

Preview the episode recipe and brand-style.v1 title. Remove private inputs before sharing. Use captionsOnly with approved cuts and source-time captions. Use format_bilingual_subtitles for optical bilingual line wrapping with CPS checks (ASS/SRT/WebVTT) and master_audio_track for two-pass EBU R128 loudness mastering with voice-envelope BGM auto-ducking. Keep timed JSON for word edits and speaker IDs. SiliconFlow default preset migrates smoothly to DeepSeek-V4-Flash without touching custom models. Check the frame count and delivery ID. Ask before using remote media or paid models.

## Inputs and results

A video, audio or stream recording, optional primary and secondary SRT/WebVTT/timed JSON captions, and an optional BGM track.

A captioned cut, dual-style ASS/SRT/WebVTT sidecars, two-pass mastered audio (−14/−16/−23 LUFS), review folder and edit list.

New exports need fresh approval. Bilingual wrapping and two-pass loudness run locally with FFmpeg. Optional cloud tools may send audio, sampled frames or text to a provider.

## Local setup

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

Use the hotclip server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [Release and checksums](https://github.com/xixihhhh/hotclip/releases/tag/v0.43.1)
