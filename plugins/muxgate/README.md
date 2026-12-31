# MuxGate

Estimate and cap media spend across 44 models (Alibaba HappyWan & HappyWan Prime up to 45s / 70 refs, Seedance 2.6 / Flash, MAGI-2.5 & MAGI-2, Muse Video 2 at $0.08/s, wan3.0-video, Kling 4.5, MiniMax H3, Vidu Q3, Luma Ray 3, LTX-2 and local $0.00 comfyui/ltx-2) with active/legacy/deprecated lifecycle metadata, Sora shutdown migration warnings, dry-run dedupe and CSV ledger export.

升级至 44 模型 2026-12-31 目录（新增阿里 HappyWan 与 HappyWan Prime 最高 45s 长镜 / 70 参考，涵盖 Seedance 2.6 / Flash、MAGI-2.5 与 MAGI-2、Muse Video 2 $0.08/s、wan3.0-video、Kling 4.5、MiniMax H3、Vidu Q3、Luma Ray 3、LTX-2 与本地免费 comfyui/ltx-2），支持 muxgate catalog 与生命周期字段，保留 sora-2 历史账本兼容并透出 2026-09-24 停服迁移告警。

Install MuxGate v0.7.1 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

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

[Release v0.7.1](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.1) · [Source](https://github.com/xixihhhh/muxgate/tree/361c451a13ad012320a0f1031ac6a60ab61fceaa) · [License](LICENSE)
