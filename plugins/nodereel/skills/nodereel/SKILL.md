---
name: nodereel
description: "Use NodeReel to rerun the parts of a workflow that changed. 修改工作流后，只重跑受影响的节点。"
metadata:
  version: 0.3.0
---

# NodeReel

Validate the graph before running it. Use a dry run for planning. Check the output receipt and actual files separately from cache hits. Restore snapshots without executing a workflow unless asked. Confirm any provider use and budget.

## Inputs and results

A typed node graph, local media references and optional batch rows.

A run history with node results, cache decisions and generated artifacts.

Web previews and dry runs use sample data. Local exports need FFmpeg and ffprobe. A configured model service can receive inputs and charge for requests.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the nodereel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [Release and checksums](https://github.com/xixihhhh/nodereel/releases/tag/v0.3.0)
