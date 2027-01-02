---
name: muxgate
description: "Use MuxGate to 47-model 2027-01 catalog (LTX-2.5 & HappyWan), license_tier filtering and 10/10 annotated MCP. 47 模型 2027-01 目录（含 LTX-2.5）、商用许可分层与 10 项全标注 MCP。"
metadata:
  version: 0.7.3
---

# MuxGate

Keep the gateway in dry-run mode. Use list_media_models (with optional license_tier filter: commercial-api / open-weights-apache2 / open-weights-community / local-demo) and estimate_media_cost across the 47-model 2027-01 catalog (Lightricks ltx-2.5-fast, ltx-2.5-pro & local $0.00 comfyui/ltx-2.5, Alibaba HappyWan & HappyWan Prime up to 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, wan3.0-video, Kling 4.5, MiniMax H3, Vidu Q3, Luma Ray 3, LTX-2) with active/legacy/deprecated metadata and Sora 2026-09-24 shutdown warnings. Reuse the same project and order key for equivalent retries and reconcile unknown outcomes before authorizing another request.

## Inputs and results

A supported media API request, CLI command (muxgate catalog --license-tier / estimate), configuration and an optional upstream connection.

License-tier and lifecycle-tagged model catalogs, cost estimates with deprecation warnings, job status, order IDs and a filterable CSV ledger.

Freezing submissions does not cancel existing work. Built-in prices are configurable reference rates. OpenAI Sora API shut down on 2026-09-24; sora-2 entries remain readable for historical ledgers with deprecated status and migration hints.

## Local setup

Install MuxGate v0.7.3 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Use the muxgate server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [Release and checksums](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.3)
