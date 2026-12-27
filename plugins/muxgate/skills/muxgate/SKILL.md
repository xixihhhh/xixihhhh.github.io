---
name: muxgate
description: "Use MuxGate to pause new media jobs and review the ledger. 一键暂停新任务，核对媒体订单与账本。"
metadata:
  version: 0.6.0
---

# MuxGate

Keep the gateway in dry-run mode. Distinguish simulated responses from provider output. Reuse the same project and order key for equivalent retries. Reconcile unknown outcomes before authorizing another request.

## Inputs and results

A supported media API request, configuration and an optional upstream connection.

Job status, order IDs and a filterable ledger with CSV export. A restart preserves the submission switch.

Freezing submissions does not cancel existing work. The default OpenAI host rejects new Sora orders. Check disputed charges against the provider bill before retrying.

## Local setup

Install MuxGate v0.6.0 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Use the muxgate server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [Release and checksums](https://github.com/xixihhhh/muxgate/releases/tag/v0.6.0)
