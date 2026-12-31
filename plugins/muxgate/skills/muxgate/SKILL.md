---
name: muxgate
description: "Use MuxGate to 44-model 2026-12 pricing catalog (HappyWan 45s), lifecycle guards and local ledger. 44 模型 2026-12 计价目录（含 HappyWan 45s）、停服护栏与本地账本。"
metadata:
  version: 0.7.1
---

# MuxGate

Keep the gateway in dry-run mode. Use list_media_models (or muxgate catalog) and estimate_media_cost across the 44-model 2026-12 catalog (Alibaba HappyWan & HappyWan Prime up to 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, wan3.0-video, Kling 4.5, MiniMax H3, Vidu Q3, Luma Ray 3, LTX-2 and local $0.00 comfyui/ltx-2) with active/legacy/deprecated metadata and Sora 2026-09-24 shutdown warnings. Reuse the same project and order key for equivalent retries and reconcile unknown outcomes before authorizing another request.

## Inputs and results

A supported media API request, CLI command (muxgate catalog / estimate), configuration and an optional upstream connection.

Lifecycle-tagged model lists, cost estimates with deprecation warnings, job status, order IDs and a filterable CSV ledger.

Freezing submissions does not cancel existing work. OpenAI Sora API shut down on 2026-09-24; sora-2 entries remain readable for historical ledgers with deprecated status and migration hints. Check disputed charges against the provider bill before retrying.

## Local setup

Install MuxGate v0.7.1 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Use the muxgate server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [Release and checksums](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.1)
