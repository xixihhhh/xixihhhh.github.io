---
name: dramake
description: "Use Dramake to preview a short drama before generating footage. 先预剪，再决定要生成哪些镜头。"
metadata:
  version: 1.2.0
---

# Dramake

Use init_project with a new absolute output directory. Validate the shot plan, check continuity and estimate cost before rendering authorized clips. Keep internal QA notes separate from the delivery. Do not submit paid jobs.

## Inputs and results

A story brief, shot list or edit-timeline.csv from a production pack.

A rough-cut MP4, HTML storyboard and editable handoff files.

The offline example needs Python 3 and FFmpeg. Generating original footage is a separate step with its own model and cost.

## Local setup

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Use the dramake server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [Release and checksums](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.2.0)
