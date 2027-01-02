---
name: cutstudio
description: "Use CutStudio to webGPU WGSL + WebCodecs 4K browser NLE, OPFS vault & RFC-6455 Live AI MCP Bridge (14 tools). WebGPU WGSL + WebCodecs 4K 浏览器非编、OPFS 工程库与实时 AI MCP 桥接（14 工具）。"
metadata:
  version: 1.0.0
---

# CutStudio

Run inspect_studio_engines first to check installed runtimes and companion video engines. Use list_gpu_looks, validate_shader_pipeline and inspect_webcodecs_profile for WebGPU WGSL color grading, YCbCr chroma key and WebCodecs ISO-BMFF 4K MP4 export, apply_live_patch to send loopback-only patches to a running cutstudio studio session, run_director_command for deterministic EN/ZH Timeline Patch v1 edits, undo_last_patch for frame-exact undo, audit_suite_provenance for C2PA 2.1 compliance, and export_nle_bundle for OTIO/FCPXML/Premiere XML/provenance delivery (14 annotated tools).

## Inputs and results

Local MP4/WebM/MOV media dropped in browser, natural-language EN/ZH director commands, Live MCP WebSocket patches or CutStudio project bundles.

Hardware-encoded faststart .mp4 videos via WebCodecs + ISO-BMFF muxer, OPFS local project vaults, signed Live Bridge ACKs, C2PA 2.1 audits and downloadable .otio/.fcpxml/Premiere .xml bundles.

Zero runtime npm dependencies. Live AI MCP Bridge binds strictly to 127.0.0.1 with 32-byte Bearer token and loopback Origin checks (CSWSH defense). Hardware MP4 export uses browser WebCodecs VideoEncoder and falls back honestly to MediaRecorder WebM if unavailable.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutstudio server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutstudio/) · [Release and checksums](https://github.com/xixihhhh/cutstudio/releases/tag/v1.0.0)
