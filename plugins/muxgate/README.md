# MuxGate

Estimate, filter by license_tier and cap media spend across 47 models including Lightricks LTX-2.5 Fast/Pro & local $0.00 comfyui/ltx-2.5, Alibaba HappyWan 45s, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Kling 4.5, Vidu Q3 and LTX-2 with Sora deprecation warnings, dry-run dedupe, and 10/10 annotated MCP 2026 tools.

47 模型 2027-01 目录（Lightricks ltx-2.5-fast/pro 与本地免费 comfyui/ltx-2.5、HappyWan 45s、Seedance 2.6、MAGI-2.5/2、Muse Video 2 等），支持 license_tier 四档商用许可 API/CLI/MCP 过滤、Sora 停服护栏与本地模拟账本，并补齐 10/10 全标注 MCP 2026 工具与 512×512 插件图标。

Install MuxGate v0.7.3 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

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

[Release v0.7.3](https://github.com/xixihhhh/muxgate/releases/tag/v0.7.3) · [Source](https://github.com/xixihhhh/muxgate/tree/40cf2fdfa531327a6cc35225787a0350698f33a7) · [License](LICENSE)
