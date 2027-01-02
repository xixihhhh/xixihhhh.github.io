---
name: dubforge
description: "Use DubForge to local loopback visual dubbing workstation (dubforge studio), voice-cloning refs & lip-sync (10 MCP tools). 本地回环可视化配音工作站（dubforge studio）、零样本声纹参考与口型同步（10 MCP 工具）。"
metadata:
  version: 0.2.0
---

# DubForge

Use dubforge_list_engines and dubforge_probe_media first to inspect FFmpeg filters, hardware tiers and source EBU R128 loudness. Launch dubforge studio for the loopback 127.0.0.1 visual workstation (Bearer token + HTTP 206 Range streaming), or run dubforge_plan_dub, dubforge_extract_stems (Demucs or built-in Mid-Side M&E), dubforge_extract_voice_refs (−16 LUFS 24kHz mono zero-shot refs for CosyVoice/F5-TTS/Fish-Speech), dubforge_fit_isochronous (8-language tempo guard rails), dubforge_render_dub (−14 LUFS auto-ducked M&E + honest audio-dub-only/MuseTalk/LatentSync/RunPod lip-sync dispatch), dubforge_render_comparison, dubforge_export_bundle (CutBridge/RevCut/CutStudio/C2PA) and dubforge_run_demo (10 annotated tools).

## Inputs and results

A local video uploaded to dubforge studio or passed via CLI with SRT/WebVTT/Whisper/HotClip subtitles (or automatic FFmpeg silencedetect VAD), target language (en/zh/ja/ko/es/fr/de/pt) and optional TTS/lip-sync backend.

Streamable & downloadable −14 LUFS dubbed MP4 (M&E preserved), 1280×720 side-by-side comparison MP4, 24kHz mono zero-shot speaker WAV references, bilingual ASS/SRT subtitles, CutBridge/RevCut/CutStudio bundles and C2PA provenance.

Zero runtime npm dependencies. dubforge studio binds strictly to 127.0.0.1 with timing-safe Bearer token, loopback Origin checks and 200 MB upload cap. Local media processing requires FFmpeg and ffprobe on PATH; neural lip-sync requires local NVIDIA GPU (MuseTalk/LatentSync) or user-authorized RunPod GPU.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the dubforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/dubforge/) · [Release and checksums](https://github.com/xixihhhh/dubforge/releases/tag/v0.2.0)
