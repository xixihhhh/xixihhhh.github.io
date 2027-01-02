---
name: screenforge
description: "Use ScreenForge to smart Click Spotlight vignettes, CutStudio V2 overlay export, 3D tilt & 10/10 annotated MCP. 智能点击聚焦聚光灯、CutStudio V2 叠加包导出、3D 倾斜与 10 项全标注 MCP。"
metadata:
  version: 0.6.0
---

# ScreenForge

Use an authorized capture. Configure Smart Click Spotlight vignettes, macOS/browser/phone device bezels, velocity-driven 3D tilt and allowlisted keystroke HUD overlays via set_studio_presentation or screenforge present, and export CutStudio V2 track bundles via export_cutstudio_overlay. Preview each mask through the full zoom and trim. Keep the source recording and editable project private (10 annotated tools).

## Inputs and results

An authorized screen recording, optional webcam and audio, and optional click/shortcut telemetry in .sforge-telemetry.json.

A browser WebM preview, a local FFmpeg MP4 render with Click Spotlight, bezels, 3D tilt and keystroke HUD, cutstudio.overlay.v1 JSON, or FCPXML 1.10 and shot-manifest 1.0.

Keystroke HUD imports only allowlisted shortcuts and filters free-text typing. Hardware encoding depends on host support. Keep source recordings and editable projects private.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the screenforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/screenforge/) · [Release and checksums](https://github.com/xixihhhh/screenforge/releases/tag/v0.6.0)
