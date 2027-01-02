---
name: cutstudio
description: "Use CutStudio to webGPU WGSL + WebCodecs sound-on avc1/mp4a AAC 4K browser NLE & Live AI MCP Bridge (14 tools). WebGPU WGSL + WebCodecs 双轨声画硬件 MP4 4K 浏览器非编与实时 AI MCP 桥接（14 工具）。"
metadata:
  version: 1.1.0
---

# CutStudio

Run inspect_studio_engines first to check installed runtimes and companion video engines. Use list_gpu_looks, validate_shader_pipeline and inspect_webcodecs_profile for WebGPU WGSL color grading, YCbCr chroma key and dual-track avc1 + mp4a AAC-LC WebCodecs ISO-BMFF 4K sound-on MP4 export, apply_live_patch to send loopback-only patches to a running cutstudio studio session, run_director_command for deterministic EN/ZH Timeline Patch v1 edits, undo_last_patch for frame-exact undo, audit_suite_provenance for C2PA 2.1 compliance, and export_nle_bundle for OTIO/FCPXML/Premiere XML/provenance delivery (14 annotated tools).

## Inputs and results

Local MP4/WebM/MOV media dropped in browser, natural-language EN/ZH director commands, Live MCP WebSocket patches or CutStudio project bundles.

Hardware-encoded faststart sound-on .mp4 videos (avc1 H.264 + 48kHz stereo mp4a AAC-LC via WebCodecs + ISO-BMFF muxer), OPFS local project vaults, signed Live Bridge ACKs, C2PA 2.1 audits and downloadable .otio/.fcpxml/Premiere .xml bundles.

Zero runtime npm dependencies. Live AI MCP Bridge binds strictly to 127.0.0.1 with 32-byte Bearer token and loopback Origin checks (CSWSH defense). Sound-on MP4 export uses browser WebCodecs VideoEncoder + AudioEncoder (mp4a.40.2) and falls back honestly to video-only MP4 or MediaRecorder WebM if unavailable.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutstudio server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutstudio/) · [Release and checksums](https://github.com/xixihhhh/cutstudio/releases/tag/v1.1.0)
