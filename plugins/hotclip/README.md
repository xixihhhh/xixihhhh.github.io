# HotClip

Fix a caption without moving a cut. For the next episode, keep the layout and select new passages from your recording.

同一段视频改字幕，剪点和停顿保持不变。换素材做下一期，沿用版式，重新选段。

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

[Release v0.41.2](https://github.com/xixihhhh/hotclip/releases/tag/v0.41.2) · [Source](https://github.com/xixihhhh/hotclip/tree/10865ce2c0ded73c84285d6631070380283b1390) · [License](LICENSE)

[hotclip-mcp-0.41.2.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.41.2/hotclip-mcp-0.41.2.tgz) · SHA-256 e7efa0e2ded9d24dc0bec6f1eafbc6b54c6956445454162b76c8fda8d27607f6
