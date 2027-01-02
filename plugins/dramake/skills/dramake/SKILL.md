---
name: dramake
description: "Use Dramake to 14-model 2027-01 storyboards (LTX-2.5 & HappyWan), commercial-safe budget routing and 9/9 annotated MCP. 14 套 2027-01 模型分镜预设（含 LTX-2.5）、商用安全预算路由与 9 项全标注 MCP。"
metadata:
  version: 1.7.1
---

# Dramake

Use validate_plan with model_shots across 14 active 2027-01 video presets (Lightricks LTX-2.5 Fast 20s/1440p/multi-shot/A2V & LTX-2.5 Pro 10s/DFR, Alibaba HappyWan / Wan 4.0 45s continuous shots & 70 refs, Seedance 2.6/Flash, Sand.ai MAGI-2.5 & MAGI-2, Meta Muse Video 2 native 720p, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1 discrete 4/6/8s, Vidu Q3, LTX-2) with license_tier & provenance_disclosure metadata and deprecated Sora API blocking, plus standalone sub-skills dramake-wan3, dramake-magi2 and dramake-muse2. Use build_animatic_preview for zero-CDN playable HTML5 animatic beatboards, optimize_episode_budget (with optional commercial_safe_only=true to restrict routing to commercial-api and open-weights-apache2) for tiered packs to ClipForge/MuxGate/NodeReel, continuity_patch for two-episode conflicts, and render_roughcut with episode_id for dialogues.v1.json.

## Inputs and results

A continuity bible, shot-manifest.json with dialogues.v1.json, a model shot list or shot-plan.csv, or an edit timeline with subtitles.

Validated 14-model storyboard prompts with license_tier metadata, zero-CDN HTML5 animatics, commercial-safe tiered budget packs for ClipForge/MuxGate/NodeReel, continuity patches and rough-cut exports.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). OpenAI Sora API shut down on 2026-09-24 and is blocked locally. Check footage, lip sync and provider terms before delivery.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.7.1)
