---
name: muxgate
description: "Use MuxGate to inspect media jobs and cache reuse. 核对媒体任务和缓存复用。"
metadata:
  version: 0.5.0
---

# MuxGate

Keep the gateway in dry-run mode. Distinguish simulated responses from provider output. Reuse the same project and order key for equivalent retries. Reconcile unknown outcomes before authorizing another request.

## Inputs and results

A supported media API request, configuration and an optional upstream connection.

A job status, response or stored asset with its cache decision.

Use one writer per data directory. Check uncertain submissions with the provider before retrying. Budget estimates do not establish actual charges.

## Local setup

Install MuxGate v0.5.0 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Use the muxgate server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [Release and checksums](https://github.com/xixihhhh/muxgate/releases/tag/v0.5.0)
