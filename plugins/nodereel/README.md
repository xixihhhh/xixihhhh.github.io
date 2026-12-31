# NodeReel

Route video, image and LLM nodes with 2026-12 defaults (Alibaba HappyWan 45s/70 refs, Seedance 2.6, MAGI-2.5 & MAGI-2, Muse Video 2, Wan 3.0, Veo 3.1, Vidu Q3, LTX-2, GPT Image 2, DeepSeek-V4-Flash) and Sora deprecation preflight, preflight ComfyUI LTX-2 (4K 50fps) and Wan 2.6+ workflows, sweep parameter grids with SQLite CAS and package .nodereel.zip packs.

视频/生图/文本节点默认升级至 2026-12 一线目录（阿里 HappyWan 45s 长镜与 70 参考、Seedance 2.6、MAGI-2.5 与 MAGI-2、Muse Video 2、Wan 3.0、Veo 3.1、Vidu Q3、LTX-2、GPT Image 2、DeepSeek-V4-Flash），预检拦截已停服 Sora API，新增 ComfyUI LTX-2（4K 50fps）与 Wan 2.6+ 本地预设，并支持 SQLite CAS 扫参、火焰图与 .nodereel.zip 便携包。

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

[Release v0.6.1](https://github.com/xixihhhh/nodereel/releases/tag/v0.6.1) · [Source](https://github.com/xixihhhh/nodereel/tree/75609f486c6c8ae3e782a8f8d910daa05a27451b) · [License](LICENSE)

[nodereel-0.6.1.tgz](https://github.com/xixihhhh/nodereel/releases/download/v0.6.1/nodereel-0.6.1.tgz) · SHA-256 e9fade82dcbcfa5e60c9254cce77e1a1973e58e52a42f5931a76dd06ea8b90a3
