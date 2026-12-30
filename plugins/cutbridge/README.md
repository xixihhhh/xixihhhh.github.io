# CutBridge

Drop an OTIO, FCPXML, xmeml, EDL or CapCut draft in the browser to inspect tracks and losses, then run explicit repair flags to flatten nests, split overlapping captions, fix A/V sync and disambiguate relinks.

浏览器零上传拖拽诊断 OTIO、FCPXML、xmeml、EDL 与剪映草稿，通过显式修补开关展平嵌套、拆分重叠字幕轨、校准音画偏移与回链消歧，默认转换结果保持不变。

Node.js 20+ and npm. The first download requires a network connection.

Repairs are opt-in and leave default conversion untouched. A structural match does not establish that media are present; use --check-media on trusted files and verify in your target editor.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install cutbridge --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add cutbridge@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/cutbridge/) · [中文说明](https://xixihhhh.github.io/zh/tools/cutbridge/)

[Release v0.8.0](https://github.com/xixihhhh/cutbridge/releases/tag/v0.8.0) · [Source](https://github.com/xixihhhh/cutbridge/tree/579672b2dd44dee8ec63ec5719b46ea1c33259e1) · [License](LICENSE)

[cutbridge-0.8.0.tgz](https://github.com/xixihhhh/cutbridge/releases/download/v0.8.0/cutbridge-0.8.0.tgz) · SHA-256 f6776134922810a81a46fdaf0ceb702b1d5e99ea061505244e36ddddc26b0bd0
