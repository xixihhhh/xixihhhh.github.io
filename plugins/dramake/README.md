# Dramake

Plan and validate shots across 12 active 2026-12 video models (Alibaba HappyWan / Wan 4.0 45s continuous shots & 70 refs, Seedance 2.6 / Flash, Sand.ai MAGI-2.5 & MAGI-2, Meta Muse Video 2, Wan 3.0, Kling 4.5, MiniMax H3, Veo 3.1, Vidu Q3, LTX-2) with deprecated Sora API blocking, zero-CDN HTML5 animatics, tiered budget routing and two-episode continuity patches.

内置 12 套 2026-12 一线视频模型分镜模板与预算路由（阿里 HappyWan / Wan 4.0 45s 一镜到底与 70 参考、Seedance 2.6 / Flash、Sand.ai MAGI-2.5 与 MAGI-2、Meta Muse Video 2、Wan 3.0、Kling 4.5、MiniMax H3、Veo 3.1、Vidu Q3、LTX-2），拦截已停服 Sora API，生成零外链 HTML5 动态故事板、官方 Model ID 生产包与跨集连续性补丁。

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). OpenAI Sora API shut down on 2026-09-24 and is blocked locally with replacement routes. Check footage, lip sync and provider terms before delivery.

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

[Release v1.6.1](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.6.1) · [Source](https://github.com/xixihhhh/ai-short-drama-skill/tree/55c4e856ea6657dcc62d96cbfaddbf802886ff91) · [License](LICENSE)
