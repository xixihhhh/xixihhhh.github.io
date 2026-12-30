# ClipForge

Edit captions and drafts locally without a model key. Check the voice-over and picture for the old price before exporting. Preview model settings for each shot before submitting.

本地改字幕和剪映草稿无需模型密钥。重导前检查口播和画面里的旧价。使用可选生成服务前，先逐镜预览模型和参数。

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Caption edits leave speech and burnt-in text intact. Optional generation sends your prompt and selected media to a provider and may cost money. Resume an interrupted job by ID to avoid a second submission.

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

[Release v0.17.0](https://github.com/xixihhhh/clipforge/releases/tag/v0.17.0) · [Source](https://github.com/xixihhhh/clipforge/tree/54059dd545f6d51f6bc628f081c0787b59c3f469) · [License](LICENSE)

[clipforge-mcp-0.4.1.tgz](https://github.com/xixihhhh/clipforge/releases/download/v0.17.0/clipforge-mcp-0.4.1.tgz) · SHA-256 3211c49a1c7ef647bcc781f815a2f9d32e73baec1936c2c425cc76a17cad0c51
