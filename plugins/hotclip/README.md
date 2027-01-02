# HotClip

Sync 2–6 camera angles locally via frequency-domain GCC-PHAT, auto-direct multi-cam podcasts with J-cut pre-roll, crosstalk wide cuts and anti-whiplash guardrails, ripple-delete fillers across all synced angles with 25ms audio crossfades, export to CutStudio/CutBridge/BeatDeck, and ship 20/20 annotated MCP 2026 tools with optical bilingual captions and two-pass EBU R128 mastering.

纯本地频域 GCC-PHAT 多机位音画自动对齐（2–6 机位）、发言人自动导播引擎（J-cut 预切、插话自动切全景、防频闪与节拍防闷）、像改文档一样删词自动连带裁剪全部机位并自动加 25ms 音频淡化，一键导出 CutStudio/CutBridge/BeatDeck 配方，并完整保留双语光学排版、两遍 EBU R128 响度母带、IPv6 SSRF 防护与 20/20 全标注 MCP 工具。

Node.js 20+ and npm. Keep ffprobe and FFmpeg with libx264 and the subtitles filter on PATH. Check hotclip-mcp --doctor before rendering. The first download needs a network connection.

New exports need fresh approval. GCC-PHAT sync, auto-director, ripple editing, bilingual wrapping, two-pass loudness and IPv6/IPv4-mapped SSRF validation run locally with zero external dependencies. Optional cloud tools may send audio, sampled frames or text to a provider.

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

[Release v0.44.0](https://github.com/xixihhhh/hotclip/releases/tag/v0.44.0) · [Source](https://github.com/xixihhhh/hotclip/tree/5ec1ca130e1e9076ff7d28e1e9b372a74071113b) · [License](LICENSE)

[hotclip-mcp-0.44.0.tgz](https://github.com/xixihhhh/hotclip/releases/download/v0.44.0/hotclip-mcp-0.44.0.tgz) · SHA-256 85982578bca03637172a140c70a68a4f608ff55e24e62fe7b22a7fc9c683e23d
