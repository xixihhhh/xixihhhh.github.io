# CutBridge

Inspect a waveform in the interactive HTML report and listen at the suspect cut. Export review markers for Resolve, Final Cut or CapCut.

打开交互式 HTML 同步报告，在可疑切点对照波形和试听，再把复核标记导出给达芬奇、Final Cut 或剪映。

Node.js 20+ and npm. The first download requires a network connection.

File checks use FFmpeg and ffprobe. Some effects need rebuilding. A structural match alone cannot verify a render in another editor.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install cutbridge --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add cutbridge@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [中文说明](https://xixihhhh.github.io/zh/tools/cutbridge/)

[Release v0.6.0](https://github.com/xixihhhh/cutbridge/releases/tag/v0.6.0) · [Source](https://github.com/xixihhhh/cutbridge/tree/2519b3904668ad37029a433af5a56e1cf1ca69d7) · [License](LICENSE)

[cutbridge-0.6.0.tgz](https://github.com/xixihhhh/cutbridge/releases/download/v0.6.0/cutbridge-0.6.0.tgz) · SHA-256 642ab90252e1d811ecdb8891ac555b29c2caf176c88b276d41b9278fb33163b8
