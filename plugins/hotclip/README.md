# HotClip

Choose a weekly recap, two-speaker podcast, gaming picture-in-picture or course chapter. Correct the captions while keeping the approved cuts and pauses.

从周报、双人播客、游戏画中画和课程章节中选一套配方。固定剪点后单独校正字幕，保留原来的停顿。

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

For script-disabled MCP installs, keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Transcription needs a model. A new delivery requires a fresh review.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install hotclip --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add hotclip@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [中文说明](https://xixihhhh.github.io/zh/tools/hotclip/)

[Release v0.41.1](https://github.com/xixihhhh/hotclip/releases/tag/v0.41.1) · [Source](https://github.com/xixihhhh/hotclip/tree/5a59171a2e7b6e26e44c70d41c2a853bad6a9820) · [License](LICENSE)

[hotclip-mcp-0.41.1.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.41.1/hotclip-mcp-0.41.1.tgz) · SHA-256 ab77e3c38f3fe1fcf47bd4e2e1b20d44cc57ef34f67296a90e04e2b0f4491019
