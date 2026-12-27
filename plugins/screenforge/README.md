# ScreenForge

Import clicks from a consented page, adjust masks before zooming, then export H.264. Try hardware encoding and a voice preset targeting −16 LUFS.

导入已获授权的页面点击记录，缩放前先调整遮罩。导出 H.264 时可自动探测硬件编码器，人声预设以 −16 LUFS 为目标。

Node.js 20+ and npm. The first download requires a network connection.

Hardware availability depends on the host. Verify final loudness and visible masks. Source recordings and editable timelines can still expose covered content.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install screenforge --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add screenforge@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/screenforge/) · [中文说明](https://xixihhhh.github.io/zh/tools/screenforge/)

[Release v0.4.0](https://github.com/xixihhhh/screenforge/releases/tag/v0.4.0) · [Source](https://github.com/xixihhhh/screenforge/tree/bdbf036f75cb1c0afee4ff3ccc753e1591298ced) · [License](LICENSE)

[screenforge-0.4.0.tgz](https://github.com/xixihhhh/screenforge/releases/download/v0.4.0/screenforge-0.4.0.tgz) · SHA-256 05507cce31f2de4414cae76d1aa58b3f3f702629c710748fce9fa6f155f5a286
