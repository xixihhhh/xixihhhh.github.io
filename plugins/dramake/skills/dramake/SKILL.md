---
name: dramake
description: "Use Dramake to catch continuity errors between episodes. 跨集核对服装、伤痕、道具和台词。"
metadata:
  version: 1.3.0
---

# Dramake

Use validate_plan with continuity_bible for a timed script and storyboard. Try skills/dramake/assets/examples/continuity-bible.json. Report the episode, shot and last confirmed state. Use render_roughcut with the episode_id to keep complete lines in dialogues.v1.json. Never use a local-only ID to transfer approvals.

## Inputs and results

A continuity bible with timed script lines and storyboard observations, or a local edit timeline with SRT and a cue map.

JSON and Markdown conflict reports, a rough cut, a review board, shot-manifest.json and dialogues.v1.json.

Python 3.10+ checks recorded facts. FFmpeg and ffprobe are needed for media. Inspect actual footage and confirm mapped dialogue IDs before reusing approvals.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.3.0)
