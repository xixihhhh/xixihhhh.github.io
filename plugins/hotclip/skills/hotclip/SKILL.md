---
name: hotclip
description: "Use HotClip to local Descript multi-cam GCC-PHAT auto-sync, Active-Speaker Auto-Director, text ripple editing & 20/20 MCP tools. 开源本地 Descript 多机位 GCC-PHAT 自动对齐、发言人自动导播、文本联动裁剪与 20 项全标注 MCP。"
metadata:
  version: 0.44.0
---

# HotClip

Preview the episode recipe and brand-style.v1 title. Remove private inputs before sharing. For multi-cam podcasts use sync_multicam_angles (GCC-PHAT 2-6 angle auto-sync), plan_multicam_director_cut (Active-Speaker Auto-Director with J-cut pre-roll, crosstalk wide cuts & anti-whiplash guardrails) and export_multicam_timeline (CutStudio/CutBridge ripple edit with 25ms crossfades). Use export_beatdeck_recipe for beat-synced motion recipes, captionsOnly with approved cuts, format_bilingual_subtitles for optical bilingual wrapping, and master_audio_track for two-pass EBU R128 mastering. Remote URL downloads enforce IPv6/IPv4-mapped SSRF validation (20 annotated tools).

## Inputs and results

2–6 synced or offset camera recordings, a video/podcast recording, optional SRT/WebVTT/timed JSON captions, and an optional BGM track.

Switched multi-cam program MP4s, CutStudio/CutBridge/BeatDeck recipes, captioned cuts, dual-style ASS/SRT/WebVTT sidecars, two-pass mastered audio (−14/−16/−23 LUFS) and portable review folders.

New exports need fresh approval. GCC-PHAT sync, auto-director, ripple editing, bilingual wrapping, two-pass loudness and IPv6/IPv4-mapped SSRF validation run locally with zero external dependencies. Optional cloud tools may send audio, sampled frames or text to a provider.

## Local setup

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

Use the hotclip server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [Release and checksums](https://github.com/xixihhhh/hotclip/releases/tag/v0.44.0)
