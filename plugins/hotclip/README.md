# HotClip

Correct captions without moving cuts, wrap bilingual ASS/SRT/WebVTT optically with CPS checks, run two-pass EBU R128 mastering with voice-envelope BGM auto-ducking, and harden remote URL/RSS/media downloads against IPv6 and IPv4-mapped SSRF and unsafe 3xx redirects.

同源校字保留剪点和原词时间，支持双语字幕光学断行与 CPS 校对（ASS/SRT/WebVTT）、真两遍 EBU R128 响度母带与人声包络 BGM 自动避让，并零依赖彻底加固 URL 导入与远端媒体下载的 IPv6/IPv4 映射 SSRF 与逐跳 3xx 重定向防护。

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

New exports need fresh approval. Bilingual wrapping, two-pass loudness and IPv6/IPv4-mapped SSRF validation run locally with zero external dependencies. Optional cloud tools may send audio, sampled frames or text to a provider.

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

[Release v0.43.2](https://github.com/xixihhhh/hotclip/releases/tag/v0.43.2) · [Source](https://github.com/xixihhhh/hotclip/tree/da5a4e5d9e260e43ef56750a87475c37edaddce3) · [License](LICENSE)

[hotclip-mcp-0.43.2.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.43.2/hotclip-mcp-0.43.2.tgz) · SHA-256 feaf66f4753911c527d4de4009eac9b7b8d0de8af8fbb2ab77ac252c270d9241
