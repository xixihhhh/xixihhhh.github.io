# HotClip

Correct captions without moving cuts, wrap bilingual ASS/SRT/WebVTT optically with CPS checks, run two-pass EBU R128 mastering with voice-envelope BGM auto-ducking, harden remote URL/RSS/media downloads against IPv6/IPv4-mapped SSRF, and ship 16/16 annotated MCP 2026 tools with a 512×512 directory-ready plugin icon.

同源校字保留剪点和原词时间，支持双语字幕光学断行与 CPS 校对（ASS/SRT/WebVTT）、真两遍 EBU R128 响度母带与人声包络 BGM 自动避让、IPv6/IPv4 映射 SSRF 防护，并补齐 16/16 个 MCP 2026 标准 annotations 与 512×512 官方插件目录图标。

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

[Release v0.43.3](https://github.com/xixihhhh/hotclip/releases/tag/v0.43.3) · [Source](https://github.com/xixihhhh/hotclip/tree/c84eaca63e2fda641f71f0d7d5971900c423eefb) · [License](LICENSE)

[hotclip-mcp-0.43.3.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.43.3/hotclip-mcp-0.43.3.tgz) · SHA-256 3af8fea5f2e35ca810e89279c3079bac566bd3fef6037efb02fe6e93c0865050
