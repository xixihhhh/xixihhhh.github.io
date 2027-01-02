# xixihhhh Studio

[English](https://xixihhhh.github.io/) · [中文](https://xixihhhh.github.io/zh.html) · [Sitemap](https://xixihhhh.github.io/sitemap.xml) · [Machine-readable guide](https://xixihhhh.github.io/llms.txt)

Deliver a local edit, then check what changed. Launch four zero-upload flagship studios in your browser — [CutStudio v1.1 WebGPU + sound-on WebCodecs 4K NLE](https://xixihhhh.github.io/cutstudio/), [DubForge v0.2 Local Dubbing Workstation](https://xixihhhh.github.io/dubforge/), [OrbitReel v0.2 Beat-Sync 3D Product Launch Studio](https://xixihhhh.github.io/orbitreel/) and [HotClip v0.44 Multi-Cam Auto-Director](https://xixihhhh.github.io/hotclip/multicam-studio.html) — or explore [BeatDeck v0.2.1](https://xixihhhh.github.io/beatdeck/), [CullDesk v0.6](https://xixihhhh.github.io/culldesk/), [CutBridge](https://xixihhhh.github.io/cutbridge/inspector.html?lang=en) and the [25-entry MCPTape SkillGate Security Leaderboard](https://xixihhhh.github.io/mcptape/leaderboard.html?lang=en). All **21 plugins** ship verified 512×512 PNG icons (`0 ICON_MISSING`) and all **15 local MCP servers** expose **191/191 fully annotated MCP 2026 tools**.

| Collection | Projects |
| --- | --- |
| Video production and delivery | HotClip, ClipForge, CutBridge, CutStudio, DubForge, OrbitReel, BeatDeck, RevCut, Dramake, ScreenForge, NodeReel, MuxGate |
| Agent verification | TaskProof, MCPTape, UIProof |
| Labs | CleanScan, SubHunter, FapiaoDesk, CullDesk, LoopDeck, ThumbLab |

## Replay Pier Seven · 《七号码头》

[Watch the one-minute delivery](https://xixihhhh.github.io/workflows/e2e-delivery/) · [中文实证页](https://xixihhhh.github.io/zh/workflows/e2e-delivery/) · [Thirteen browser studios & demos](https://xixihhhh.github.io/#proofs)

Dramake proposes [two continuity fixes](assets/pier-seven/rejected.json) and validates a new copy. CutBridge preserves a line that crosses the 21-second cut. RevCut mixes three languages over the same surf. HotClip corrects the pier number with the cuts locked. ScreenForge covers a synthetic access code before zooming. The [replay kit](https://xixihhhh.github.io/assets/pier-seven/replay.zip) contains the original art program, three voice tracks, checksums and the runner. Review the [runner](scripts/pier-seven/replay.py) and [artwork program](scripts/pier-seven/picture.mjs) here. Extract the kit for the complete inputs, [prepare the tools once](assets/pier-seven/README.md), then run offline. Every export has its own review identity.

用同一份台词表复核 7 段剪点、三语配音、字幕改版和源图层遮罩。首次联网准备发行包后可断网复跑。页面提供[逐步回执](assets/pier-seven/receipts.json)和[完整兼容矩阵](https://xixihhhh.github.io/cutbridge/conformance-matrix.html?lang=zh)，商业剪辑器中的效果仍需另验。

[CutBridge v0.9.1](https://xixihhhh.github.io/tools/cutbridge/) pairs with [CutStudio v1.1.0](https://xixihhhh.github.io/tools/cutstudio/), [DubForge v0.2.0](https://xixihhhh.github.io/tools/dubforge/), [OrbitReel v0.2.0](https://xixihhhh.github.io/tools/orbitreel/), [RevCut v0.5.0](https://xixihhhh.github.io/tools/revcut/), [HotClip v0.44.0](https://xixihhhh.github.io/tools/hotclip/) and [ClipForge v0.20.2](https://xixihhhh.github.io/tools/clipforge/) on the open Agentic non-destructive `Timeline Patch v1` protocol (`cutbridge.timeline-patch.v1` with lossless `inversePatch` undo) and cross-tool C2PA provenance verification (`cutbridge verify-provenance`), keeping default conversion semantics and the 88-case matrix unchanged (12 passed, 51 degraded, 11 rejected, 14 failed). The [two tail examples](https://xixihhhh.github.io/cutbridge/conformance-matrix.html?q=tail-&case=tail-dissolve&focus=otio) each use a 50-frame clip. The sequences run for 59 and 67 frames. Check transition rendering in your editor.

[MCPTape v0.7.0](https://xixihhhh.github.io/tools/mcptape/) enforces 12 security rules statically and at runtime (`mcptape guard` blocking Tool Poisoning, mid-session Rug-Pull schema mutations via SHA-256 locking, obfuscated payloads and annotations mismatches with `-32003`), scaffolds 5 policies (`mcptape guard-init`), renders idempotent GitHub PR review comments (`mcptape pr-comment`), and publishes the 25-entry [SkillGate Public Security Leaderboard](https://xixihhhh.github.io/mcptape/leaderboard.html) and [zero-upload browser audit playground](https://xixihhhh.github.io/mcptape/skill-audit.html).

## Follow an example

- [ScreenForge and Screen Studio](https://xixihhhh.github.io/alternatives/screen-studio/) · [录屏工具对比](https://xixihhhh.github.io/zh/alternatives/screen-studio/)
- [Timeline fidelity](https://xixihhhh.github.io/benchmarks/timeline-fidelity/) · [跳剪与时间线保真测试](https://xixihhhh.github.io/zh/benchmarks/timeline-fidelity/)
- [Local video and agent workflow](https://xixihhhh.github.io/workflows/video-pipeline/) · [本机复跑步骤](https://xixihhhh.github.io/zh/workflows/video-pipeline/)

Each guide links to the relevant project and lists the sample's limits. The benchmark compares software adapters on fixed fixtures. Check your target editor and real media separately before delivery.

## Install one plugin

The [Claude Code marketplace](.claude-plugin/marketplace.json) and [Codex marketplace](.agents/plugins/marketplace.json) list the same [21 plugins](catalog/plugins.json). Every plugin ships a 512×512 PNG icon (`0 ICON_MISSING` under `claude plugin validate --strict --profile directory`). Fifteen also offer a stdio MCP connection. Review a plugin's [files](plugins/) before installing it. For example, to install HotClip in Claude Code, run

```sh
claude plugin marketplace add xixihhhh/xixihhhh.github.io
claude plugin install hotclip@xixihhhh-studio
```

For Codex, run

```sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add hotclip@xixihhhh-studio
```

Replace `hotclip` with your chosen plugin. Node-based servers use versioned GitHub release archives on first connection. Check the exact archive URLs and SHA-256 values in [the plugin catalog](catalog/plugins.json) against [the release files](catalog/releases.json). A stdio server waits for client input when run directly. Across all **15 local MCP servers**, the studio exposes **191/191 fully annotated tools**: ClipForge `0.20.2` (`clipforge-mcp@0.6.2`, 47 tools), HotClip `0.44.0` (20 tools), CutBridge `0.9.1` (16 tools), CutStudio `1.1.0` (14 tools), NodeReel `0.7.1` (13 tools), OrbitReel `0.2.0` (11 tools), DubForge `0.2.0` (10 tools), BeatDeck `0.2.1` (10 tools), ScreenForge `0.6.0` (10 tools), MuxGate `0.7.3` (10 tools), Dramake `1.7.2` (9 tools), UIProof `0.4.1` (8 tools), TaskProof `0.3.1` (5 tools), RevCut `0.5.0` (5 tools) and ThumbLab `0.4.1` (3 tools).

[Dramake 1.7.2](https://xixihhhh.github.io/tools/ai-short-drama-skill/) includes its Python server (9/9 annotated tools, verified on Python MCP SDK 1.x & 2.x), [zero-CDN animatic lab](https://xixihhhh.github.io/ai-short-drama-skill/animatic-lab.html?lang=en), tiered budget router (`budget_router.py`, configurable reference rates + `--commercial-safe-only` routing), [14 active 2027-01 storyboard presets](plugins/dramake/skills/dramake/assets/templates/storyboard-profiles.json) (Lightricks LTX-2.5 Fast/Pro with `license_tier` and `provenance_disclosure` pass-through to ClipForge/MuxGate/NodeReel packs alongside Alibaba HappyWan 45s & 70 refs, Seedance 2.6, MAGI-2.5 & MAGI-2, Muse Video 2, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1, Vidu Q3 and LTX-2 with deprecated Sora API blocking), and standalone `dramake-wan3`, `dramake-magi2` and `dramake-muse2` sub-skills. Track the silver key in the [continuity lab](https://xixihhhh.github.io/ai-short-drama-skill/continuity-lab.html?lang=en). The [CLI example](plugins/dramake/skills/dramake/assets/examples/continuity-conflicts.json) follows a letter across two episodes and contains five conflicts. Review the proposed edits before applying them. The MCP tool returns an in-memory copy. The CLI writes a new file after validation. The presets generate prompts locally without submitting any media.

按需安装一个插件即可。首次连接前请核对命令、版本和摘要。HotClip 禁用安装脚本时可调用系统 ffprobe 和 FFmpeg，需支持 libx264 和字幕滤镜。Dramake 需要 Python 3.10 或更高版本，MuxGate 需先安装本机命令行工具。项目自建目录不代表第三方官方收录。

## Follow one dialogue across cuts · 跨镜台词交接

In the [offline workflow](https://xixihhhh.github.io/workflows/video-pipeline/), check the script, export the cut and import its two lines in two languages. The [English](catalog/last-letter.en.srt) and [Chinese](catalog/last-letter.zh.srt) tracks use the same episode clock. The first line runs from 1.6 to 3.4 seconds and crosses a cut at 2.5 seconds.

按[离线工作流](https://xixihhhh.github.io/zh/workflows/video-pipeline/)核对剧本，导出镜头清单与完整台词表，再导入两条语言轨。台词身份与译文审批分别核对，避免沿用错误的批准记录。

## Build and check

The committed HTML is served directly by GitHub Pages. Node.js 24 is sufficient for the generator. Search, theme controls and copying commands are optional enhancements. Titles, explanations, install commands and launch links are present in the HTML.

```sh
node scripts/build-plugin-index.mjs
node scripts/build-pages.mjs
node scripts/build-sitemap.mjs
node scripts/build-plugin-index.mjs --check
node scripts/build-pages.mjs --check
node scripts/build-sitemap.mjs --check
python3 scripts/check-delivery.py
```

- The plugin generator reads both catalogs. Preserve each upstream `LICENSE`. When updating Dramake, copy the files listed in [its source receipt](plugins/dramake/sources.json) from the new tag, verify the release commit, and refresh their SHA-256 values. Run `claude plugin validate --strict .` and test both clients in clean profiles.
- Edit [catalog/sites.json](catalog/sites.json) for bilingual descriptions, project pages, release tags and source commits. Add an external page only if it publishes a distinct, indexable HTML document on this host.
- In [catalog/releases.json](catalog/releases.json), use the tagged release's exact filenames, byte counts and SHA-256 values. Compare downloaded archives with their published digests. The release detail pages link to the upstream files.
- Edit [scripts/topics.mjs](scripts/topics.mjs) for guides and references. Run `node scripts/render-og.mjs` with Chrome installed to refresh the 1280 × 630 share image. Set `CHROME_BIN` if necessary.
- Check [the three copyable manifests](catalog/manifest-examples.json) against the released CutBridge schemas. Keep shot-level subtitle windows clipped to their shots and each complete cue in the dialogue table.
- Run `node scripts/build-sitemap.mjs --check --live` **after deployment** to verify the live HTML status, canonical destinations and indexing directives. GitHub Pages serves project sites from separate repositories. The root sitemap also lists their reviewed pages.
- For command-line delivery see the [Homebrew tap](https://github.com/xixihhhh/homebrew-tap) and [Scoop bucket](https://github.com/xixihhhh/scoop-bucket).

## Reproduce the timeline data

Place checkouts of HotClip, CutBridge and ClipForge alongside this repository with the exact Git tags shown in the [benchmark](https://xixihhhh.github.io/benchmarks/timeline-fidelity/). From this directory, run the following after fetching those tags.

```sh
node scripts/replay-timeline.mjs > /tmp/studio-timeline-results.json
diff -u catalog/timeline-results.json /tmp/studio-timeline-results.json
```

The replay reads source from the recorded Git commits, checks that the tags resolve to them and runs locally with Node.js 24 or 26. On a deliberate version update, review the measured differences, update the results and the assertions together, then regenerate the pages. The command accepts an optional workspace directory as its first argument.

## 维护说明

在 `catalog/sites.json` 编辑中英文正文与子站路径，在 `catalog/releases.json` 同步正式附件及其摘要。按上方顺序生成插件目录、两种语言的首页、工具页、专题页与根站图。页面上的演示数据只对应列出的样例和版本。提交前运行三项 `--check`，上线后再用 `--live` 检查各仓的真实页面。工具自身的离线缓存和隐私说明由各项目维护。
