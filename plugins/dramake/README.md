# Dramake

Plan and validate shots across 14 active 2027-01 video presets (adding Lightricks LTX-2.5 Fast 20s/1440p/multi-shot/A2V & LTX-2.5 Pro 10s/DFR alongside HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5/2, Muse Video 2, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1, Vidu Q3, LTX-2) with license_tier & provenance_disclosure metadata, --commercial-safe-only routing and zero-CDN HTML5 animatics.

扩至 14 套 2027-01 一线视频模型分镜与预算路由（新增 Lightricks LTX-2.5 Fast 20s/1440p/多镜/A2V 与 Pro 10s/DFR，全覆盖 HappyWan 45s/70 参考、Seedance 2.6、MAGI-2.5/2、Muse Video 2、Wan 3.0、Kling 4.5、MiniMax H3、Veo 3.1、Vidu Q3、LTX-2），全量补齐 license_tier 与 provenance_disclosure 商用合规元数据，新增 --commercial-safe-only 商用安全路由并向三生态生产包全量透传。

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

[Release v1.7.0](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.7.0) · [Source](https://github.com/xixihhhh/ai-short-drama-skill/tree/70e786e96661259ca54949f60b54a089704980bd) · [License](LICENSE)
