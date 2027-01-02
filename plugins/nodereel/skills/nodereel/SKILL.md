---
name: nodereel
description: "Use NodeReel to dAG C2PA provenance bundles, LTX-2.5 & licenseTier catalog and 13/13 annotated MCP. DAG 级联 C2PA 血统证明、LTX-2.5 目录与 13 项全标注 MCP。"
metadata:
  version: 0.7.1
---

# NodeReel

Validate the graph before running it. Use export_provenance_bundle (or nodereel provenance / verify) to generate and verify C2PA 2.1 compliant DAG cascading provenance bundles (nodereel.provenance.v1) and embed them into .nodereel.zip with export_workflow_pack (includeProvenance: true). Route 2027-01 models with full licenseTier metadata (Lightricks LTX-2.5 Fast/Pro & ComfyUI ltx-2.5-multi-shot-av preset, Alibaba HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3, GPT Image 2, DeepSeek-V4-Flash), block deprecated Sora nodes locally, run run_parameter_sweep with SQLite SHA-256 CAS reuse and profile flamegraphs with nodereel profile.

## Inputs and results

A typed node graph, CAS run record, local media references, ComfyUI API workflow JSON and optional parameter sweep axes.

C2PA 2.1 nodereel.provenance.v1 compliance bundles (green/amber/red), rendered MP4/ZIP deliveries, sweep matrices with CAS reuse stats, flamegraph SVGs and provenance-embedded .nodereel.zip packs.

Local rendering needs FFmpeg and ffprobe. OpenAI Sora API shut down on 2026-09-24; live calls are blocked locally while legacy workflows remain readable in dry-run with migration alerts. External providers can charge for use.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the nodereel server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [Release and checksums](https://github.com/xixihhhh/nodereel/releases/tag/v0.7.1)
