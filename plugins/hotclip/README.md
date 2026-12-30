# HotClip

Correct captions without moving cuts, wrap bilingual ASS/SRT/WebVTT optically with CPS checks, and run two-pass EBU R128 loudness mastering with voice-envelope BGM auto-ducking.

同源校字保留剪点和原词时间，支持双语字幕光学断行与 CPS 校对（ASS/SRT/WebVTT），以及真两遍 EBU R128 响度母带与人声包络 BGM 自动避让。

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

[Release v0.43.0](https://github.com/xixihhhh/hotclip/releases/tag/v0.43.0) · [Source](https://github.com/xixihhhh/hotclip/tree/a5071947a8e5ca86d9fb84d1addf77011fede5d7) · [License](LICENSE)

[hotclip-mcp-0.43.0.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.43.0/hotclip-mcp-0.43.0.tgz) · SHA-256 efa8a691e6f20d6949ed40527905a4c75f8d050010c435e8fd62c19dd9492485
