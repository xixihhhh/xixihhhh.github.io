# NodeReel

Route video, image and LLM nodes with 2026-12 defaults (Seedance 2.6, MAGI-2.5 & MAGI-2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3, LTX-2, GPT Image 2, DeepSeek-V4-Flash) and Sora deprecation preflight, preflight ComfyUI LTX-2 (4K 50fps) and Wan 2.6+ workflows, sweep parameter grids with SQLite CAS and package .nodereel.zip packs.

视频/生图/文本节点默认升级至 2026-12 一线目录（Seedance 2.6、MAGI-2.5 与 MAGI-2、Muse Video 2、Wan 3.0、Veo 3.1、Vidu Q3、LTX-2、GPT Image 2、DeepSeek-V4-Flash），预检拦截已停服 Sora API，新增 ComfyUI LTX-2（4K 50fps）与 Wan 2.6+ 本地预设，并支持 SQLite CAS 扫参、火焰图与 .nodereel.zip 便携包。

Node.js 20+ and npm. The first download requires a network connection.

Local rendering needs FFmpeg and ffprobe. OpenAI Sora API shut down on 2026-09-24; live calls are blocked locally while legacy workflows remain readable in dry-run with migration alerts. External providers can charge for use.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install nodereel --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add nodereel@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/nodereel/) · [中文说明](https://xixihhhh.github.io/zh/tools/nodereel/)

[Release v0.6.0](https://github.com/xixihhhh/nodereel/releases/tag/v0.6.0) · [Source](https://github.com/xixihhhh/nodereel/tree/794ff40bcf7aebb7c61647fa559763255ed79629) · [License](LICENSE)

[nodereel-0.6.0.tgz](https://github.com/xixihhhh/nodereel/releases/download/v0.6.0/nodereel-0.6.0.tgz) · SHA-256 8e00eb4f46e1d94afd3a5a143fe03906ab02606bdafd24bf44f863d2872fb7a2
