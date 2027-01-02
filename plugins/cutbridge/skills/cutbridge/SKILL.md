---
name: cutbridge
description: "Use CutBridge to agentic Timeline Patch v1, C2PA provenance verification and zero-upload multi-track playground. 开源 Agent 非破坏性时间线补丁协议、C2PA 血统验真与多轨演练台。"
metadata:
  version: 0.9.0
---

# CutBridge

Inspect the source and work on a copy. Use preview_timeline_patch and apply_timeline_patch for frame-exact reversible Timeline Patch v1 edits (ripple_delete, split_at, replace_shot, attach_dub_track, apply_qc_fix) with lossless inversePatch undo interoperable with ClipForge, and verify_provenance to cross-check ClipForge, NodeReel and C2PA provenance manifests with red/amber/green compliance verdicts. Use repair_timeline or cutbridge repair with explicit flags (--flatten-nests, --split-caption-lanes, --fix-sync, --disambiguate-relink) while keeping default conversion semantics intact. Use conformance run --json and check summary.fail. Run inspect --check-media --fail-on-red only on trusted inputs. For audio handoffs, run verify-sync with the export and reference tracks.

## Inputs and results

A supported draft, interchange file or shot manifest, plus optional Timeline Patch v1 JSON or C2PA/ClipForge/NodeReel provenance manifests.

Patched timelines with lossless inversePatch JSON, green/amber/red provenance compliance reports, repair diffs, fix markers CSV and OTIO/FCPXML/xmeml/CapCut/manifest exports.

Zero runtime dependencies. Default convert and the 88-case corpus stay unchanged. Structural matches do not prove media files exist; use --check-media or --check-files on trusted paths and verify in your target editor.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the cutbridge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [Release and checksums](https://github.com/xixihhhh/cutbridge/releases/tag/v0.9.0)
