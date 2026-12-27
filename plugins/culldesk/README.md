# CullDesk

Adjust EXIF time offsets per camera, group alternate angles into stacks and export ratings and color labels as XMP sidecars. Originals stay unchanged.

按相机分别校正 EXIF 时间，把不同机位的同一瞬间放在一组。选择星级和色标后，批量导出 XMP，保留原片。

Node.js 20+ and npm. The first download requires a network connection.

For camera RAW files the loupe reads an embedded preview, when available. It does not develop the sensor data. HEIC uses a separate decoder.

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

[Release v0.5.0](https://github.com/xixihhhh/culldesk/releases/tag/v0.5.0) · [Source](https://github.com/xixihhhh/culldesk/tree/02e85f8d50cddddee1411c3db2344e56f6801884) · [License](LICENSE)

[culldesk-0.5.0.tgz](https://github.com/xixihhhh/culldesk/releases/download/v0.5.0/culldesk-0.5.0.tgz) · SHA-256 2e8dcbdbf0bfe3b0936098d6a4ebb29a7289508f02a16b4fc49ca353322dcd4a
