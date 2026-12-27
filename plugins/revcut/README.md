# RevCut

Review changed lines before mixing the approved voices with music and effects. Duck the bed during speech and send timing and markers back to the editor.

对照两版剪辑，逐句确认能否沿用原配音。对白出现时自动压低音乐和音效，再把时间线与标记回写给剪辑师。

Node.js 22.14+ and npm. The first download requires a network connection.

Audio delivery needs individual WAV takes, FFmpeg and ffprobe. A reviewer must confirm reuse. Check clipping and playback in the destination editor.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install revcut --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add revcut@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/revcut/) · [中文说明](https://xixihhhh.github.io/zh/tools/revcut/)

[Release v0.3.0](https://github.com/xixihhhh/revcut/releases/tag/v0.3.0) · [Source](https://github.com/xixihhhh/revcut/tree/b46bf6614bde1e11b3cbb5f521e92d7706d41af6) · [License](LICENSE)

[revcut-0.3.0.tgz](https://github.com/xixihhhh/revcut/releases/download/v0.3.0/revcut-0.3.0.tgz) · SHA-256 282077140b528b044fd20e890a50cb29837c8d74770a0b3b5f7df22e0bcf10c5
