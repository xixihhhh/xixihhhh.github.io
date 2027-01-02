---
name: orbitreel
description: "Use OrbitReel to zero-Blender 3D product launch, Audio Beat-Sync camera choreography & loopback studio (11 MCP tools). 零 Blender 3D 产品发布、音频卡点运镜与本地回环工作站（11 MCP 工具）。"
metadata:
  version: 0.2.0
---

# OrbitReel

Use orbitreel_list_devices (5 procedural rigs: macbook-pro, iphone-pro, browser-glass, dual-stage, isometric-deck) and orbitreel_list_presets (8 launch presets) first. Run orbitreel_analyze_beats for pure-TS FFT multi-band BPM/downbeat choreography, orbitreel_create_project, orbitreel_validate_project, orbitreel_add_keyframe and orbitreel_evaluate_camera for beat-synced cubic-bezier & spring camera choreography, orbitreel_render_video or orbitreel_render_demo for sound-on 48kHz stereo Keynote Pulse H.264 MP4 and transparent VP9 Alpha WebM output (or launch loopback orbitreel studio), orbitreel_export_cutstudio for CutStudio/CutBridge/C2PA interop, and orbitreel_inspect_rig_metrics (11 annotated tools).

## Inputs and results

A local screenshot or screen recording (PNG/JPG/MP4/WebM), optional local audio track (WAV/MP3/M4A/AAC/OGG/FLAC) or built-in soundtrack style, ScreenForge .sforge.json project, or orbitreel.project.v1 timeline.

WebGL2 3D beat-reactive browser previews, sound-on FFmpeg H.264 + 48kHz stereo AAC MP4 or transparent yuva420p VP9 Alpha WebM launches, beat analysis JSON, CutStudio bundles, CutBridge patches and C2PA provenance.

Zero runtime npm dependencies. orbitreel studio binds strictly to 127.0.0.1 with 32-byte Bearer token and loopback Host/Origin checks. Offline CLI/MCP MP4 and Alpha WebM rendering requires FFmpeg and ffprobe on PATH.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the orbitreel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/orbitreel/) · [Release and checksums](https://github.com/xixihhhh/orbitreel/releases/tag/v0.2.0)
