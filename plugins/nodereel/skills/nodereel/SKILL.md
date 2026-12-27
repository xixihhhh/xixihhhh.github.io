---
name: nodereel
description: "Use NodeReel to run four local templates without model keys. 免密钥试跑四套本机模板。"
metadata:
  version: 0.4.0
---

# NodeReel

Validate the graph before running it. Use a dry run for planning. Check the output receipt and actual files separately from cache hits. Restore snapshots without executing a workflow unless asked. Confirm any provider use and budget.

## Inputs and results

A typed node graph, local media references and optional batch rows.

The first three templates create an MP4 and a ZIP. The ComfyUI bridge prepares a workflow, frame contact sheet and checklist in a ZIP.

Local rendering needs FFmpeg and ffprobe. Only queue trusted graphs. Inspect returned images yourself. External providers can charge for use.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the nodereel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [Release and checksums](https://github.com/xixihhhh/nodereel/releases/tag/v0.4.0)
