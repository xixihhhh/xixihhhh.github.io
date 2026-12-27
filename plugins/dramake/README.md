# Dramake

Track who has the letter, what changed on screen and who is speaking. Keep one dialogue ID when a line continues across a cut into RevCut or CutBridge.

逐集核对人物状态、道具归属、说话人和时间线。一句台词跨镜时保留同一 ID，可直接交给 RevCut 和 CutBridge。

Python 3.10+. FFmpeg and ffprobe are needed for media checks.

Python 3.10+ checks recorded facts. FFmpeg and ffprobe are needed for media. Inspect actual footage and confirm mapped dialogue IDs before reusing approvals.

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

[Release v1.3.0](https://github.com/xixihhhh/ai-short-drama-skill/releases/tag/v1.3.0) · [Source](https://github.com/xixihhhh/ai-short-drama-skill/tree/cda8d354b7c968d28597a1cbe3298e1666d1d7eb) · [License](LICENSE)
