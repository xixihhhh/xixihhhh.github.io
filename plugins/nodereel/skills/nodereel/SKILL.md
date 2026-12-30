---
name: nodereel
description: "Use NodeReel to batch parameter sweeps, flamegraph profiler and portable .nodereel.zip packs. 批产参数扫参、执行火焰图与便携 .nodereel.zip 包。"
metadata:
  version: 0.5.0
---

# NodeReel

Validate the graph before running it. Use run_parameter_sweep or nodereel sweep to evaluate parameter grids with single-execution SQLite SHA-256 CAS reuse, profile critical-path flamegraphs with nodereel profile, and export/verify portable .nodereel.zip packages with export_workflow_pack. Check actual files separately from cache hits and confirm any provider use and budget.

## Inputs and results

A typed node graph, local media references, optional parameter sweep axes and optional batch rows.

Rendered MP4/ZIP deliveries, sweep matrices with per-node CAS reuse stats, self-contained flamegraph SVGs and SHA-256 verified .nodereel.zip packs.

Local rendering needs FFmpeg and ffprobe. Pack verification rejects path traversal, symlinks and hash tampering. Only queue trusted graphs; external providers can charge for use.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the nodereel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [Release and checksums](https://github.com/xixihhhh/nodereel/releases/tag/v0.5.0)
