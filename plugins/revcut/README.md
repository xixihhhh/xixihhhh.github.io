# RevCut

Review changed lines, fit overrun dubs with pitch-preserving atempo and two-pass −16 LUFS without speeding red overruns (>1.25x), duck M&E beds and export back to FCPXML or OTIO.

逐句核对改版配音沿用资格，新增 Isochronous Dub Fit 按绿/黄/红分级执行无变调 atempo 与两遍 −16 LUFS 槽位对齐，超 1.25x 标红要求精简文案绝不粗暴加速，并支持 M&E 闪避混音与 NLE 回写。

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

[Release v0.4.0](https://github.com/xixihhhh/revcut/releases/tag/v0.4.0) · [Source](https://github.com/xixihhhh/revcut/tree/c685f5b01ce7ba30b4254a62a80f326021d3bccb) · [License](LICENSE)

[revcut-0.4.0.tgz](https://github.com/xixihhhh/revcut/releases/download/v0.4.0/revcut-0.4.0.tgz) · SHA-256 246547d3fe585a9653fadd4d1490f6360301690f585849f8ddf9f43f999dd1fa
