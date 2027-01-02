# CutStudio

Edit 4K video directly in the browser with genuine WebGPU WGSL shaders (4 cinematic LUTs, YCbCr chroma key, 4 GPU transitions + WebGL2/Canvas2D fallback), pure-TS zero-dep dual-track avc1 + mp4a AAC-LC ISO-BMFF MP4 muxer + browser WebCodecs AudioEncoder & OfflineAudioContext sound-on MP4 export, OPFS local vault, loopback RFC-6455 Live AI Agent Bridge, reversible Timeline Patch v1 Undo/Redo, C2PA 2.1 provenance and 14/14 annotated MCP tools.

零运行时依赖的浏览器 4K 专业非编：内置真 WebGPU WGSL 着色器管线（4 套电影 LUT、YCbCr 绿幕抠像、4 种 GPU 转场 + WebGL2/Canvas2D 自动回退）、纯 TS 零依赖双轨 avc1 + mp4a AAC-LC ISO-BMFF 封装器与浏览器 WebCodecs AudioEncoder + OfflineAudioContext 有声硬件 MP4 直出、OPFS 本地工程库、仅绑定回环的 RFC-6455 实时 AI Agent 双向桥接、逐帧可逆 Timeline Patch v1、C2PA 2.1 血统与 14/14 全标注 MCP 工具。

Node.js 20+ and npm. The first download requires a network connection.

Zero runtime npm dependencies. Live AI MCP Bridge binds strictly to 127.0.0.1 with 32-byte Bearer token and loopback Origin checks (CSWSH defense). Sound-on MP4 export uses browser WebCodecs VideoEncoder + AudioEncoder (mp4a.40.2) and falls back honestly to video-only MP4 or MediaRecorder WebM if unavailable.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install cutstudio --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add cutstudio@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/cutstudio/) · [中文说明](https://xixihhhh.github.io/zh/tools/cutstudio/)

[Release v1.1.0](https://github.com/xixihhhh/cutstudio/releases/tag/v1.1.0) · [Source](https://github.com/xixihhhh/cutstudio/tree/0d8f3dd1b9df46443655756ab15ad40154f721c6) · [License](LICENSE)

[cutstudio-1.1.0.tgz](https://github.com/xixihhhh/cutstudio/releases/download/v1.1.0/cutstudio-1.1.0.tgz) · SHA-256 80d30c4452361745c0b2e29b22f9487be15ca04af985c12c5a541898b27a4018
