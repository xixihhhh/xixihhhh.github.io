---
name: dramake
description: "Use Dramake to playable animatic beatboards, continuity checks and tiered budget routing. 动态分镜故事板、跨集穿帮复核与多模型预算拆镜。"
metadata:
  version: 1.5.0
---

# Dramake

Use build_animatic_preview to generate zero-CDN playable HTML5 animatic beatboards with Hook-3s and pacing diagnostics, and optimize_episode_budget for tiered multi-model routing and exact-sum shot splitting (explicitly noting built-in prices are configurable reference rates, not live API quotes). Try continuity_patch with continuity_bible set to skills/dramake/assets/examples/continuity-conflicts.json; review edits before passing the unchanged patch back (MCP returns an in-memory copy). Use validate_plan with model_shots for offline timed prompts and render_roughcut with episode_id for dialogues.v1.json.

## Inputs and results

A continuity bible, shot-manifest.json with dialogues.v1.json, a model shot list or shot-plan.csv, or an edit timeline with subtitles.

A zero-CDN playable HTML5 animatic beatboard, tiered budget plan with ClipForge/MuxGate/NodeReel production packs, field-by-field continuity patches and rough-cut exports.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). Check footage, lip sync and provider terms before generation or delivery.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.5.0)
