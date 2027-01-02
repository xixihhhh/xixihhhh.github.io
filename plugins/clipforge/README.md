# ClipForge

Export deterministic cutstudio.project.v1 bundles (with zero host-path leakage, optional FFmpeg video-qc & C2PA 2.1 provenance), apply reversible Timeline Patch v1 edits interoperable with CutBridge, preflight 2027-01 video models including Lightricks LTX-2.5 Fast/Pro and Alibaba HappyWan with IPv6 SSRF hardening, and ship 47/47 annotated MCP 2026 tools (clipforge-mcp@0.6.2) with a 512×512 plugin icon.

新增一键导出标准 CutStudio 制片工程包（cutstudio.project.v1，零本机路径泄漏，可带实时 FFmpeg 质检与 C2PA 2.1 血统），完整保留与 CutBridge 互通的可逆 Timeline Patch v1、Lightricks LTX-2.5 Fast/Pro（2027-01 目录）与 IPv6 SSRF 加固，并升级至 47/47 全标注 MCP 2026 工具（clipforge-mcp@0.6.2）与 512×512 插件图标。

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

[Release v0.20.2](https://github.com/xixihhhh/clipforge/releases/tag/v0.20.2) · [Source](https://github.com/xixihhhh/clipforge/tree/48910022a0a543865e13104089302455a5102834) · [License](LICENSE)

[clipforge-mcp-0.6.2.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.20.2/clipforge-mcp-0.6.2.tgz) · SHA-256 4d12a03bf45262bfd7158ff9a846ad9e6cbae821eee47864a81be13aaff1c3a9
