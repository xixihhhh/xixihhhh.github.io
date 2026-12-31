# MuxGate

Estimate and cap media spend across 42 models (Seedance 2.6 / Flash, MAGI-2.5 & MAGI-2, Muse Video 2 at $0.08/s, wan3.0-video, Kling 4.5, MiniMax H3, Vidu Q3, Luma Ray 3, LTX-2 and local $0.00 comfyui/ltx-2) with active/legacy/deprecated lifecycle metadata, Sora shutdown migration warnings, dry-run dedupe and CSV ledger export.

升级至 42 模型 2026-12-31 目录（Seedance 2.6 / Flash、MAGI-2.5 与 MAGI-2、Muse Video 2 $0.08/s、wan3.0-video、Kling 4.5、MiniMax H3、Vidu Q3、Luma Ray 3、LTX-2 与本地免费 comfyui/ltx-2），新增 muxgate catalog 与生命周期字段，保留 sora-2 历史账本兼容并透出 2026-09-24 停服迁移告警。

Install MuxGate v0.7.0 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Freezing submissions does not cancel existing work. OpenAI Sora API shut down on 2026-09-24; sora-2 entries remain readable for historical ledgers with deprecated status and migration hints. Check disputed charges against the provider bill before retrying.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install muxgate --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add muxgate@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [中文说明](https://xixihhhh.github.io/zh/tools/muxgate/)

[Release v0.7.0](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.0) · [Source](https://github.com/xixihhhh/muxgate/tree/00130321b127f19dcdcb3504da0ccd6f7d6a3268) · [License](LICENSE)
