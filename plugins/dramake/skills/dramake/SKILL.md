---
name: dramake
description: "Use Dramake to 12-model 2026-12 storyboards (HappyWan 45s/70 refs), animatic lab and budget routing. 12 套 2026-12 模型分镜预设（含 HappyWan 45s/70 参考）、动态故事板与预算拆镜。"
metadata:
  version: 1.6.1
---

# Dramake

Use validate_plan with model_shots across 12 active 2026-12 video presets (Alibaba HappyWan / Wan 4.0 45s continuous shots & 70 refs, Seedance 2.6/Flash, Sand.ai MAGI-2.5 & MAGI-2, Meta Muse Video 2 native 720p, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1 discrete 4/6/8s, Vidu Q3, LTX-2) with deprecated Sora API blocking, plus standalone sub-skills dramake-wan3 (HappyWan/Wan 4.0), dramake-magi2 and dramake-muse2. Use build_animatic_preview for zero-CDN playable HTML5 animatic beatboards, optimize_episode_budget for tiered multi-model routing with official Model ID packs (built-in prices are configurable reference rates, not live API quotes), continuity_patch for two-episode conflicts, and render_roughcut with episode_id for dialogues.v1.json.

## Inputs and results

A continuity bible, shot-manifest.json with dialogues.v1.json, a model shot list or shot-plan.csv, or an edit timeline with subtitles.

Validated 12-model storyboard prompts, zero-CDN playable HTML5 animatics, tiered budget plans with official Model ID packs for ClipForge/MuxGate/NodeReel, field-by-field continuity patches and rough-cut exports.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). OpenAI Sora API shut down on 2026-09-24 and is blocked locally with replacement routes. Check footage, lip sync and provider terms before delivery.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.6.1)
