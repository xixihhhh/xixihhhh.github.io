# ClipForge

Run zero-API FFmpeg export QC for black frames, tail freezes, loudness and safe zones, export OTIO 0.18, FCPXML 1.10 and Premiere xmeml v4 packages, and preflight provider payloads offline with zero network calls.

纯本地 FFmpeg 出片质检黑帧、尾段冻结、响度削波与平台安全区并支持本地修复；零帧漂移直出 OTIO 0.18、FCPXML 1.10 与 Premiere xmeml v4 便携包；设置页内置零外网 Provider 离线预检沙箱。

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Caption edits leave speech and burnt-in text intact. The provider sandbox sends zero network requests; enabling live generation sends your prompt and selected media to a provider and may cost money.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install clipforge --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add clipforge@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [中文说明](https://xixihhhh.github.io/zh/tools/clipforge/)

[Release v0.18.0](https://github.com/xixihhhh/clipforge/releases/tag/v0.18.0) · [Source](https://github.com/xixihhhh/clipforge/tree/69854e82af245b91d3230b620ba9ab030c538ff8) · [License](LICENSE)

[clipforge-mcp-0.5.0.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.18.0/clipforge-mcp-0.5.0.tgz) · SHA-256 84692d43461368121eabc4e184297196c979247b8614f688f1ff1c1143566af1
