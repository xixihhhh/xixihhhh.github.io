# UIProof

Run the same browser steps in both themes. Compare screenshots, keyboard focus and contrast, then inspect cumulative layout shift (CLS) at each checkpoint.

用同一组操作检查亮暗主题，对照截图、键盘焦点和对比度，再查看各检查点的累计布局偏移 CLS。

Node.js 20+ and npm. The first download requires a network connection.

The init command creates only a configuration file. Captures need a local browser. The deliberately broken vitals.yaml example exits 1. Check screenshots and URLs before sharing.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install uiproof --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add uiproof@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/uiproof/) · [中文说明](https://xixihhhh.github.io/zh/tools/uiproof/)

[Release v0.4.0](https://github.com/xixihhhh/uiproof/releases/tag/v0.4.0) · [Source](https://github.com/xixihhhh/uiproof/tree/3f5dde15dedc4cba7126ab52d7644ba3aec39e2d) · [License](LICENSE)

[uiproof-0.4.0.tgz](https://github.com/xixihhhh/uiproof/releases/download/v0.4.0/uiproof-0.4.0.tgz) · SHA-256 5b693be371a9f06570bb394caf691cc778d6d92fd41b7a218831912d59720af7
