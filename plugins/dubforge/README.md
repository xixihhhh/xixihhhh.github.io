# DubForge

Run an 8-stage local video dubbing pipeline with zero runtime npm dependencies: extract vocal & stereo M&E beds (Demucs or built-in Mid-Side), slice −16 LUFS zero-shot voice-cloning references (CosyVoice/F5-TTS/Fish-Speech), fit 8-language isochronous dub slots, auto-duck M&E to −14 LUFS, dispatch audio-only/MuseTalk/LatentSync/RunPod lip-sync, render side-by-side comparison MP4s, and expose 10/10 annotated MCP tools.

零运行时 npm 依赖的 8 阶段本地视频配音管线：人声与立体声 M&E 伴奏分离（Demucs 或内置中侧分离）、自动切片 −16 LUFS 零样本声纹参考（直连 CosyVoice/F5-TTS/Fish-Speech）、8 语种等时槽位拟合与超长防爆、M&E 自动闪避混音至 −14 LUFS、三档诚实硬件调度（CPU/本地显卡 MuseTalk & LatentSync/RunPod）、分屏对比成片与 10/10 全标注 MCP 工具。

Node.js 20+ and npm. The first download requires a network connection.

Zero runtime npm dependencies. Local media processing requires FFmpeg and ffprobe on PATH. Built-in CPU mode runs lossless video remux with honestly tagged Mid-Side M&E; neural lip-sync requires local NVIDIA GPU (MuseTalk/LatentSync) or explicit user-authorized RunPod GPU.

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

[Release v0.1.0](https://github.com/xixihhhh/dubforge/releases/tag/v0.1.0) · [Source](https://github.com/xixihhhh/dubforge/tree/11183dc82e083bf855c11ff6f7d1de791a462987) · [License](LICENSE)

[dubforge-0.1.0.tgz](https://github.com/xixihhhh/dubforge/releases/download/v0.1.0/dubforge-0.1.0.tgz) · SHA-256 a69a936378da16a70aa44ec13d0fcee12a99fdf9c5e9f5e409b5aeb55a36cea9
