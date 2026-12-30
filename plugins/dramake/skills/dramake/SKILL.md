---
name: dramake
description: "Use Dramake to review continuity fixes and plan shots. 复核跨集穿帮，按模型规划分镜。"
metadata:
  version: 1.4.0
---

# Dramake

Try continuity_patch with continuity_bible set to the path of skills/dramake/assets/examples/continuity-conflicts.json. Show the episode, shot, field, old value and proposed value. Resolve ambiguous edits with the reviewer. Only after review, pass the unchanged patch object with the same input to continuity_patch. The MCP result is an in-memory copy. Never overwrite the original. Use validate_plan with model_shots pointing to skills/dramake/assets/examples/model-shots.json to plan timed prompts offline. Use render_roughcut with episode_id to keep complete lines in dialogues.v1.json. Never use a local-only ID to transfer approvals.

## Inputs and results

A continuity bible with timed dialogue and shot notes, a model shot list, or an edit timeline with subtitles.

A field-by-field patch, instructions for each affected shot, timed prompts and a rough cut with shot-manifest.json and dialogues.v1.json.

The CLI saves a new copy after validation. MCP applies reviewed patches in memory. Check footage, lip sync and model requirements before generation or delivery.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.4.0)
