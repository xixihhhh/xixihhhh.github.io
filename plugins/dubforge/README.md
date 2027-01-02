# DubForge

Launch the loopback dubforge studio local visual workstation (127.0.0.1 + 32-byte Bearer token + HTTP 206 Range scrubbing) or run the 8-stage zero-dep local dubbing pipeline: extract vocal & stereo M&E beds (Demucs or Mid-Side), slice −16 LUFS zero-shot voice-cloning references (CosyVoice/F5-TTS/Fish-Speech), fit 8-language isochronous slots, auto-duck M&E to −14 LUFS, dispatch audio-only/MuseTalk/LatentSync/RunPod lip-sync, render side-by-side compare MP4s, and expose 10/10 annotated MCP tools.

新增严格绑定 127.0.0.1 的本地可视化配音工作站（dubforge studio，32 字节 Bearer Token + HTTP 206 分段拖动流媒体，浏览器内直接上传视频、调校台词/LUFS/闪避并重渲），搭配零运行时依赖 8 阶段管线（Demucs/中侧 M&E 分离、−16 LUFS 声纹参考切片、8 语种等时拟合、−14 LUFS 闪避、三档诚实口型同步）与 10/10 全标注 MCP 工具。

Node.js 20+ and npm. The first download requires a network connection.

Zero runtime npm dependencies. dubforge studio binds strictly to 127.0.0.1 with timing-safe Bearer token, loopback Origin checks and 200 MB upload cap. Local media processing requires FFmpeg and ffprobe on PATH; neural lip-sync requires local NVIDIA GPU (MuseTalk/LatentSync) or user-authorized RunPod GPU.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install dubforge --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add dubforge@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/dubforge/) · [中文说明](https://xixihhhh.github.io/zh/tools/dubforge/)

[Release v0.2.0](https://github.com/xixihhhh/dubforge/releases/tag/v0.2.0) · [Source](https://github.com/xixihhhh/dubforge/tree/f3879b34659ed0a4b602d081e098f9cb06407bf9) · [License](LICENSE)

[dubforge-0.2.0.tgz](https://github.com/xixihhhh/dubforge/releases/download/v0.2.0/dubforge-0.2.0.tgz) · SHA-256 115fb9b8536fff8f2a4037c8d265e8c8728a69daeaee2a4ed61f6112dddff7cd
