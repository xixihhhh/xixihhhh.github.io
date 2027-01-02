---
name: cutstudio
description: "Use CutStudio to unified 6-stage AI video production orchestrator and three-pane local NLE studio. 统一六阶段 AI 视频制片总台与三栏式本地非编工作台。"
metadata:
  version: 0.1.0
---

# CutStudio

Run inspect_studio_engines first to check installed runtimes and companion video engines. Use plan_production_pipeline to map the 6-stage video suite (Dramake -> ClipForge -> HotClip -> RevCut -> CutBridge -> ScreenForge/BeatDeck), run_director_command to compile deterministic EN/ZH director intents into reversible Timeline Patch v1 edits, undo_last_patch to revert frame-exact changes, audit_suite_provenance for C2PA 2.1 commercial compliance, and export_nle_bundle for OTIO/FCPXML/Premiere XML/provenance delivery.

## Inputs and results

Natural-language director commands (EN/ZH), a 6-stage production brief, or an existing Timeline Patch v1 / shot manifest.

Live 4-track timeline state with lossless Undo/Redo receipts, 6-engine doctor diagnostics, C2PA 2.1 provenance audits and downloadable .otio, .fcpxml, Premiere .xml and provenance.v1.json bundles.

Zero runtime dependencies. The static Web Studio runs its built-in offline delivery core without cloud uploads; local CLI mode (`cutstudio serve` / `cutstudio doctor`) detects installed FFmpeg, Python and companion engines on your machine.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutstudio server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutstudio/) · [Release and checksums](https://github.com/xixihhhh/cutstudio/releases/tag/v0.1.0)
