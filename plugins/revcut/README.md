# RevCut

Review changed lines, fit overrun dubs with pitch-preserving atempo and two-pass −16 LUFS without speeding red overruns (>1.25x), duck M&E beds, export back to FCPXML or OTIO, and expose 4/4 annotated MCP 2026 tools with a 512×512 plugin icon.

逐句核对改版配音沿用资格，支持 Isochronous Dub Fit 按绿/黄/红分级执行无变调 atempo 与两遍 −16 LUFS 槽位对齐，超 1.25x 标红要求精简文案绝不粗暴加速，并补齐 4/4 全标注 MCP 2026 工具与 512×512 插件图标。

Node.js 22.14+ and npm. The first download requires a network connection.

Audio rendering and revcut fit --apply need WAV takes, FFmpeg and ffprobe. Red slots (>1.25x) are refused for speedup and require script trimming. Check playback in the destination editor.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install revcut --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add revcut@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/revcut/) · [中文说明](https://xixihhhh.github.io/zh/tools/revcut/)

[Release v0.4.1](https://github.com/xixihhhh/revcut/releases/tag/v0.4.1) · [Source](https://github.com/xixihhhh/revcut/tree/516e719ce64fa02d0247b46cf446bd1e3b0d3fa5) · [License](LICENSE)

[revcut-0.4.1.tgz](https://github.com/xixihhhh/revcut/releases/download/v0.4.1/revcut-0.4.1.tgz) · SHA-256 8fe8249d4693ae49b01b57a8b8ede6ba8ece45167d52c23697ff47945302f12f
