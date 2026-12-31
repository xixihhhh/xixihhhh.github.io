---
name: nodereel
description: "Use NodeReel to 2026-12 model catalog (HappyWan 45s/70 refs), ComfyUI LTX-2 presets and batch sweeps. 2026-12 模型目录（含 HappyWan 45s/70 参考）、ComfyUI LTX-2 预检与批产扫参。"
metadata:
  version: 0.6.1
---

# NodeReel

Validate the graph before running it. Use the 2026-12 declarative model catalog (video default seedance-2.6 with Alibaba HappyWan 45s/70 refs, MAGI-2.5, Muse Video 2, MAGI-2, Wan 3.0, Veo 3.1, Vidu Q3, LTX-2; image default gpt-image-2; text default deepseek-v4-flash) and preflight deprecated Sora nodes before live calls. Preflight ComfyUI LTX-2 (4K 50fps) and Wan 2.6+ presets locally, run run_parameter_sweep with single-execution SQLite SHA-256 CAS reuse, profile flamegraphs with nodereel profile, and export/verify portable .nodereel.zip packages with export_workflow_pack.

## Inputs and results

A typed node graph, local media references, ComfyUI API workflow JSON, optional parameter sweep axes and optional batch rows.

Rendered MP4/ZIP deliveries, sweep matrices with per-node CAS reuse stats, self-contained flamegraph SVGs, ComfyUI preflight diagnostics and SHA-256 verified .nodereel.zip packs.

Local rendering needs FFmpeg and ffprobe. OpenAI Sora API shut down on 2026-09-24; live calls are blocked locally while legacy workflows remain readable in dry-run with migration alerts. External providers can charge for use.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the nodereel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [Release and checksums](https://github.com/xixihhhh/nodereel/releases/tag/v0.6.1)
