# CutBridge

Check whether a conversion preserves cuts, transitions and the end of the sequence. Verify missing media and audio sync before handoff.

核对剪点、叠化和片尾留空，交付前检查缺片和音画同步。

Node.js 20+ and npm. The first download requires a network connection.

A structural match does not establish that media are present. Use --check-media on trusted files and replay the export in your target editor. Some effects need rebuilding.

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

[Release v0.7.1](https://github.com/xixihhhh/cutbridge/releases/tag/v0.7.1) · [Source](https://github.com/xixihhhh/cutbridge/tree/709d874edd32bf4cd9a08342cf91a14ea81c9de8) · [License](LICENSE)

[cutbridge-0.7.1.tgz](https://github.com/xixihhhh/cutbridge/releases/download/v0.7.1/cutbridge-0.7.1.tgz) · SHA-256 a42c2e96cab721c4ba375e88c1c5d9fdb33a90fb3c8f96d931a8a38f508691a6
