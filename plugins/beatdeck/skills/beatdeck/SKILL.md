---
name: beatdeck
description: "Use BeatDeck to no-code audio beat-driven motion video engine with 8 templates and Alpha WebM export. 无代码音频卡点动效引擎、8 大商业模板与真透明 Alpha WebM 导出。"
metadata:
  version: 0.1.0
---

# BeatDeck

Call list_templates to inspect the 8 commercial motion templates, detect_audio_beats to extract local BPM, downbeats and pauses, generate_recipe and validate_recipe to build declarative beatdeck.recipe.v1 configs, preview_beat_timeline to verify downbeat-snapped scene cuts, render_motion_video for H.264/AAC MP4 or render_alpha_overlay for true yuva420p VP9 alpha WebM overlays via local FFmpeg, and inspect_rendered_media to verify non-black frames and alpha channels.

## Inputs and results

A local WAV/MP3 audio track or built-in synthesized beat loop, template selection and a declarative beatdeck.recipe.v1 JSON recipe.

Beat-snapped scene timelines, preview PNG/SVG frames, FFmpeg-rendered H.264/AAC MP4 videos, true-alpha yuva420p VP9 WebM overlays and pixel-inspected media reports.

Zero runtime npm dependencies. Local MP4 and VP9 alpha WebM rendering via CLI or MCP requires FFmpeg and ffprobe on PATH. The browser workbench runs 100% locally without uploading audio.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the beatdeck server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/beatdeck/) · [Release and checksums](https://github.com/xixihhhh/beatdeck/releases/tag/v0.1.0)
