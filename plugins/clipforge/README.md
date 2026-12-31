# ClipForge

Preflight Seedance 2.6 / 2.6 Flash, Sand.ai MAGI-2.5 (70 refs) & MAGI-2, Meta Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3 and LTX-2 with local Sora API deprecation guards, run deterministic FFmpeg export QC and export OTIO/FCPXML/xmeml packages.

六大供应商全面升级至 Seedance 2.6 / 2.6 Flash、Sand.ai MAGI-2.5（70 参考）与 MAGI-2、Meta Muse Video 2、Wan 3.0、Veo 3.1、Vidu Q3 与 LTX-2，本地零请求拦截已停服 Sora API，兼具 FFmpeg 出片硬质检与 NLE 工程直出。

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Caption edits leave speech and burnt-in text intact. OpenAI Sora API shut down on 2026-09-24 and is blocked locally (MODEL_DEPRECATED) with migration targets. Enabling live generation sends your prompt and selected media to a provider and may cost money.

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

[Release v0.19.0](https://github.com/xixihhhh/clipforge/releases/tag/v0.19.0) · [Source](https://github.com/xixihhhh/clipforge/tree/35ef6ae5220b1820009e8b950672db15eeb78ec1) · [License](LICENSE)

[clipforge-mcp-0.5.1.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.19.0/clipforge-mcp-0.5.1.tgz) · SHA-256 8c514af81963cced5bd39b069e2af9d7837dbff8a9deb2cb13badbfe3bef4a2c
