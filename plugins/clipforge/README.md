# ClipForge

Edit captions and drafts locally without a model key. Check the voice-over and picture for the old price before exporting.

本地改字幕和剪映草稿无需模型密钥。重导前听一遍口播，再看画面里是否还留着旧价。

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Caption edits leave the original sound and burnt-in text intact. Relink the media on a second machine, check it and export a new MP4. Optional model calls may cost money.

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

[Release v0.15.1](https://github.com/xixihhhh/clipforge/releases/tag/v0.15.1) · [Source](https://github.com/xixihhhh/clipforge/tree/56654e6128e3dbaf5141b856f94be0ad8853d40d) · [License](LICENSE)

[clipforge-mcp-0.3.6.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.15.1/clipforge-mcp-0.3.6.tgz) · SHA-256 fc9e6676088f7e6fdd658b393736fa14b0a30db60c7816e18f1bf0b5152fadbf
