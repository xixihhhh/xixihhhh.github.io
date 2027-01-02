---
name: orbitreel
description: "Use OrbitReel to zero-Blender 3D product launch & keyframe camera choreography studio (10 MCP tools). 零 Blender 3D 产品发布与关键帧运镜工作台（10 MCP 工具）。"
metadata:
  version: 0.1.0
---

# OrbitReel

Use orbitreel_list_devices (5 procedural rigs: macbook-pro, iphone-pro, browser-glass, dual-stage, isometric-deck) and orbitreel_list_presets (8 launch presets) first. Run orbitreel_create_project, orbitreel_validate_project, orbitreel_add_keyframe and orbitreel_evaluate_camera for cubic-bezier & spring camera choreography, orbitreel_render_video or orbitreel_render_demo for FFmpeg H.264 MP4 and transparent VP9 Alpha WebM output, orbitreel_export_cutstudio for CutStudio/CutBridge/C2PA interop, and orbitreel_inspect_rig_metrics (10 annotated tools).

## Inputs and results

A local screenshot or screen recording (PNG/JPG/MP4/WebM), ScreenForge .sforge.json project, or declarative orbitreel.project.v1 camera keyframe timeline.

Hardware-rendered WebGL2 3D browser previews/videos, FFmpeg H.264 MP4 or transparent yuva420p VP9 Alpha WebM product launches, CutStudio bundles, CutBridge patches and C2PA provenance.

Zero runtime npm dependencies. Offline CLI/MCP MP4 and Alpha WebM rendering requires FFmpeg and ffprobe on PATH. Browser studio runs 100% locally using WebGL2 PBR shaders with automatic Canvas2D 3D fallback.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the orbitreel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/orbitreel/) · [Release and checksums](https://github.com/xixihhhh/orbitreel/releases/tag/v0.1.0)
