# MuxGate

Estimate, filter by license_tier (commercial-api / open-weights-apache2 / open-weights-community / local-demo) and cap media spend across 47 models including Lightricks LTX-2.5 Fast/Pro & local $0.00 comfyui/ltx-2.5, Alibaba HappyWan 45s, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Kling 4.5, Vidu Q3 and LTX-2 with Sora deprecation warnings and dry-run dedupe.

升级至 47 模型 2027-01 目录（新增 Lightricks ltx-2.5-fast、ltx-2.5-pro 与本地免费 comfyui/ltx-2.5，涵盖 HappyWan 45s、Seedance 2.6、MAGI-2.5/2、Muse Video 2、wan3.0-video、Kling 4.5、Vidu Q3 等），全链路建模与透出 license_tier 四档商用许可并支持 API/CLI/MCP 过滤，保留 Sora 停服护栏与本地模拟账本。

Install MuxGate v0.7.2 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Freezing submissions does not cancel existing work. Built-in prices are configurable reference rates. OpenAI Sora API shut down on 2026-09-24; sora-2 entries remain readable for historical ledgers with deprecated status and migration hints.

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

[Release v0.7.2](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.2) · [Source](https://github.com/xixihhhh/muxgate/tree/13161596dc4066d059a3f2ea7c51fdc8525163c6) · [License](LICENSE)
