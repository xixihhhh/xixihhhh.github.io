# ClipForge

Apply reversible non-destructive Timeline Patch v1 edits interoperable with CutBridge, export shot-level C2PA 2.1 commercial-license provenance bundles with SHA-256 verification, preflight 2027-01 video models including Lightricks LTX-2.5 Fast/Pro and Alibaba HappyWan with IPv6 SSRF hardening, and run FFmpeg export QC.

新增与 CutBridge 互通的可逆非破坏性 Timeline Patch v1 时间线补丁引擎与撤销、C2PA 2.1 镜头级商用许可血统审计包及防篡改验真、Lightricks LTX-2.5 Fast/Pro（2027-01 目录）与 IPv6/IPv4 映射 SSRF 安全加固，内置 46 个 MCP 工具、FFmpeg 出片硬质检与 NLE 便携导出。

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Caption edits leave speech and burnt-in text intact. OpenAI Sora API shut down on 2026-09-24 and is blocked locally (MODEL_DEPRECATED). Enabling live generation sends your prompt and selected media to a provider and may cost money.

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

[Release v0.20.0](https://github.com/xixihhhh/clipforge/releases/tag/v0.20.0) · [Source](https://github.com/xixihhhh/clipforge/tree/6d4cd2d084d4d74198f0ea9c49396123efa63cb0) · [License](LICENSE)

[clipforge-mcp-0.6.0.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.20.0/clipforge-mcp-0.6.0.tgz) · SHA-256 4936e886438c6c553377adedbcde2078501ec62c0db4fdd97c09820d475bd9d5
