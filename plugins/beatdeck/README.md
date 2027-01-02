# BeatDeck

Detect BPM, downbeats and speech pauses locally with spectral-flux DSP, lock second-order spring motion across 8 commercial templates (16:9, 9:16, 1:1), render H.264 MP4 or true-alpha yuva420p VP9 WebM overlays with FFmpeg, and expose 8/8 annotated MCP tools with zero runtime npm dependencies.

纯本地频谱通量 DSP 实时检出 BPM、强拍与语速停顿，用确定性二阶弹簧物理驱动 8 大商业级模板（16:9/9:16/1:1），支持本机 FFmpeg 导出 H.264 MP4 与真透明 yuva420p VP9 WebM 贴片，零运行时 npm 依赖并内置 8/8 全标注 MCP 工具。

Node.js 20+ and npm. The first download requires a network connection.

Zero runtime npm dependencies. Local MP4 and VP9 alpha WebM rendering via CLI or MCP requires FFmpeg and ffprobe on PATH. The browser workbench runs 100% locally without uploading audio.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install beatdeck --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add beatdeck@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/beatdeck/) · [中文说明](https://xixihhhh.github.io/zh/tools/beatdeck/)

[Release v0.1.0](https://github.com/xixihhhh/beatdeck/releases/tag/v0.1.0) · [Source](https://github.com/xixihhhh/beatdeck/tree/da353d52318f1b00d3cf363fc361a65660e11721) · [License](LICENSE)

[beatdeck-0.1.0.tgz](https://github.com/xixihhhh/beatdeck/releases/download/v0.1.0/beatdeck-0.1.0.tgz) · SHA-256 aaa89cd35fb018c4589f95aabbe7157f34af99044aaad57127bae591b04a68cb
