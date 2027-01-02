# CutBridge

Apply frame-exact reversible Timeline Patch v1 edits (ripple_delete, split_at, replace_shot, attach_dub_track, apply_qc_fix) with lossless inversePatch undo interoperable with ClipForge, cross-verify ClipForge/NodeReel/C2PA provenance bundles, and run everything zero-upload in the browser multi-track playground.

推出零依赖开源 Agent 非破坏性时间线补丁协议 Timeline Patch v1（5 类原子操作 + 逐帧无损 inversePatch 撤销，与 ClipForge v0.20.0 互通）及跨格式 C2PA/ClipForge/NodeReel 血统验真（verify-provenance），内置 16 个 MCP 工具并全面升级纯浏览器零上传多轨互动演练台。

Node.js 20+ and npm. The first download requires a network connection.

Zero runtime dependencies. Default convert and the 88-case corpus stay unchanged. Structural matches do not prove media files exist; use --check-media or --check-files on trusted paths and verify in your target editor.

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

[Release v0.9.0](https://github.com/xixihhhh/cutbridge/releases/tag/v0.9.0) · [Source](https://github.com/xixihhhh/cutbridge/tree/b48d816243f624ca02f166351f9d6be808238a0f) · [License](LICENSE)

[cutbridge-0.9.0.tgz](https://github.com/xixihhhh/cutbridge/releases/download/v0.9.0/cutbridge-0.9.0.tgz) · SHA-256 c2e8f93ac414ad13487c153af543d7284fc5afd7fca51e92b5c67cd41c5974b8
