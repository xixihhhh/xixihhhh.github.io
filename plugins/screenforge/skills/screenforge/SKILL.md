---
name: screenforge
description: "Use ScreenForge to studio device bezels, velocity 3D tilt, keystroke HUD and 9/9 annotated MCP. 工作室设备边框、速度联动 3D 倾斜、快捷键 HUD 与 9 项全标注 MCP。"
metadata:
  version: 0.5.1
---

# ScreenForge

Use an authorized capture. Configure macOS/browser/phone device bezels, velocity-driven 3D tilt and allowlisted keystroke HUD overlays via set_studio_presentation or screenforge present. Preview each mask through the full zoom and trim. Inspect rendered pixels, audio, captions and webcam separately. Keep the source recording and editable project private.

## Inputs and results

An authorized screen recording, optional webcam and audio, and optional click/shortcut telemetry in .sforge-telemetry.json.

A browser WebM preview, a local FFmpeg MP4 render with bezels, 3D tilt and keystroke HUD, or FCPXML 1.10 and shot-manifest 1.0.

Keystroke HUD imports only allowlisted shortcuts and filters free-text typing. Hardware encoding depends on host support. Keep source recordings and editable projects private.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the screenforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/screenforge/) · [Release and checksums](https://github.com/xixihhhh/screenforge/releases/tag/v0.5.1)
