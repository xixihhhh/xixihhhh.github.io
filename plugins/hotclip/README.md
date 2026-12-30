# HotClip

Correct captions without moving the cuts. Reimport timed JSON to keep word timings and speaker IDs. Reuse the layout for the next recording.

同源校字保留剪点和停顿。重新导入带时间的 JSON，原词时间和说话人编号不变。换素材做下一期，沿用版式，重新选段。

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

New exports need fresh approval. Local clips can use your own captions and selected ranges. Optional cloud tools may send audio, sampled frames or text to a provider.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install hotclip --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add hotclip@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/hotclip/) · [中文说明](https://xixihhhh.github.io/zh/tools/hotclip/)

[Release v0.42.1](https://github.com/xixihhhh/hotclip/releases/tag/v0.42.1) · [Source](https://github.com/xixihhhh/hotclip/tree/9d765c872d1132871598f7d40af100434f464956) · [License](LICENSE)

[hotclip-mcp-0.42.1.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.42.1/hotclip-mcp-0.42.1.tgz) · SHA-256 c633b3ebdaae42c6fbaa03852db543ad4d2822ccaf269f1398c40ec4183869b2
