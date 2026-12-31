# HotClip

Correct captions without moving cuts, wrap bilingual ASS/SRT/WebVTT optically with CPS checks, run two-pass EBU R128 mastering with voice-envelope BGM auto-ducking, and upgrade outdated SiliconFlow presets to DeepSeek-V4-Flash without touching custom models.

同源校字保留剪点和原词时间，支持双语字幕光学断行与 CPS 校对（ASS/SRT/WebVTT）、真两遍 EBU R128 响度母带与人声包络 BGM 自动避让，并将硅基流动默认预设平滑升级至 DeepSeek-V4-Flash（保留自定义模型）。

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

New exports need fresh approval. Bilingual wrapping and two-pass loudness run locally with FFmpeg. Optional cloud tools may send audio, sampled frames or text to a provider.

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

[Release v0.43.1](https://github.com/xixihhhh/hotclip/releases/tag/v0.43.1) · [Source](https://github.com/xixihhhh/hotclip/tree/a0270b975d40f17be8b11dcfeba1d9d0aaa3d670) · [License](LICENSE)

[hotclip-mcp-0.43.1.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.43.1/hotclip-mcp-0.43.1.tgz) · SHA-256 e346181bb1a0186be53fceeed8abef6f5fcc3687ee3d718b99c2ce5bee1791b0
