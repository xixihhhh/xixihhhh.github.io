---
name: beatdeck
description: "Use BeatDeck to caption-driven multi-scene beat motion engine: 12 templates, 6 transitions, 4K60/ProRes 4444 & 10 MCP tools. 字幕导入多场景音频卡点动效引擎：12 模板、6 转场、浏览器真导出与 4K60/ProRes 4444（10 MCP）。"
metadata:
  version: 0.2.0
---

# BeatDeck

Call list_templates to inspect all 12 commercial motion templates, detect_audio_beats to extract local BPM, downbeats and pauses, import_captions_to_recipe to convert SRT/WebVTT/HotClip word-timed JSON into beat-snapped recipes, compose_multi_scene_recipe to chain heterogeneous templates with 6 spring transitions, render_motion_video (1080p30/1080p60/4k60 MP4 or ProRes 4444 MOV) or render_alpha_overlay (true yuva420p VP9 alpha WebM) via local FFmpeg, and inspect_rendered_media (10 annotated tools).

## Inputs and results

A local WAV/MP3 audio track or synthesized beat loop, optional SRT/WebVTT/HotClip transcript captions, and a multi-scene beatdeck.recipe.v1 JSON recipe.

Beat-snapped multi-scene videos exported locally in browser (.webm) or via FFmpeg (1080p30/1080p60/4k60 MP4, VP9 yuva420p Alpha WebM, ProRes 4444 16-bit Alpha MOV).

Zero runtime npm dependencies. Local 4K60 MP4, ProRes 4444 MOV and VP9 alpha WebM rendering via CLI or MCP requires FFmpeg and ffprobe on PATH. The browser workbench runs and exports .webm 100% locally without uploading media.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the beatdeck server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/beatdeck/) · [Release and checksums](https://github.com/xixihhhh/beatdeck/releases/tag/v0.2.0)
