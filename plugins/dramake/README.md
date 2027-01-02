# Dramake

Plan and validate shots across 14 active 2027-01 video presets (Lightricks LTX-2.5 Fast/Pro, HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1, Vidu Q3, LTX-2) with license_tier & provenance_disclosure metadata, --commercial-safe-only routing, zero-CDN HTML5 animatics with live storyboard preview, and 9/9 annotated MCP 2026 tools (Python SDK 1.x & 2.x).

覆盖 14 套 2027-01 一线视频模型分镜与预算路由（Lightricks LTX-2.5 Fast/Pro、HappyWan 45s/70 参考、Seedance 2.6、MAGI-2.5/2、Muse Video 2、Wan 3.0、Kling 4.5、MiniMax H3、Veo 3.1、Vidu Q3、LTX-2），全量透传 license_tier 与 provenance_disclosure 合规元数据、支持 --commercial-safe-only 路由与零外链动态分镜预览，并补齐 9/9 全标注 MCP 工具（兼容 Python SDK 1.x/2.x）与 512×512 插件图标。

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). OpenAI Sora API shut down on 2026-09-24 and is blocked locally. Check footage, lip sync and provider terms before delivery.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install dramake --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add dramake@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/ai-short-drama-skill/) · [中文说明](https://xixihhhh.github.io/zh/tools/ai-short-drama-skill/)

[Release v1.7.2](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.7.2) · [Source](https://github.com/xixihhhh/ai-short-drama-skill/tree/ea641fd652d60e961ef38f25d82cae89aa1177b5) · [License](LICENSE)
