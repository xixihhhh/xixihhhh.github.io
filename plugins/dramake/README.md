# Dramake

Build zero-CDN playable HTML5 animatics with Hook-3s and pacing diagnostics, route shots across five video models with exact-sum splitting using configurable reference rates, and verify two-episode continuity patches.

零外链生成可播放 HTML5 动态分镜故事板（带 Hook-3s、集尾悬念与时长热力图），按可配置参考费率在五套模型间分层路由并精确等和拆镜，同步核对跨集连续性补丁。

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Built-in model prices in budget_router.py are user-configurable reference rates, not live API quotes (override with --rates). Check footage, lip sync and provider terms before generation or delivery.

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

[Release v1.5.0](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.5.0) · [Source](https://github.com/xixihhhh/ai-short-drama-skill/tree/045db3b1fd0b9a6b1ca254a7e9ba3fe81b99249a) · [License](LICENSE)
