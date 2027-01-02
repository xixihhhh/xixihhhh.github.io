# CullDesk

Extract embedded JPEG previews locally in pure TypeScript across .ARW, .CR2, .CR3, .NEF, .RAF, .DNG, .ORF, .RW2 and .PEF RAW bursts, adjust EXIF time offsets per camera, compare focus 1:1, and export ratings & color labels as Lightroom Classic .xmp, Darktable .xmp or Capture One .cos sidecars while keeping originals untouched.

零上传纯 TS 本地秒解 .ARW/.CR2/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF 相机 RAW 内嵌高清 JPEG 预览，按相机校正多机位 EXIF 时差、同步放大比对眼部对焦，并一键导出 Lightroom Classic .xmp、Darktable .xmp 或 Capture One .cos 星级色标旁车压缩包，原片零改动。

Node.js 20+ and npm. The first download requires a network connection.

For camera RAW files the loupe extracts embedded JPEG previews locally in RAM without full sensor demosaicing. Files without valid embedded JPEGs return a structured error instead of crashing. HEIC uses a separate decoder.

This plugin provides a skill for the local CLI.

### Claude Code

~~~text
/plugin install culldesk --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add culldesk@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/culldesk/) · [中文说明](https://xixihhhh.github.io/zh/tools/culldesk/)

[Release v0.6.0](https://github.com/xixihhhh/culldesk/releases/tag/v0.6.0) · [Source](https://github.com/xixihhhh/culldesk/tree/017f753aab5df4dd8438c7c83078ed6d38cdf3b6) · [License](LICENSE)

[culldesk-0.6.0.tgz](https://github.com/xixihhhh/culldesk/releases/download/v0.6.0/culldesk-0.6.0.tgz) · SHA-256 c06ad2728d34c3fb5ad99f2d27bf81be5c6dedb2434cccd0817473cefb1d533d
