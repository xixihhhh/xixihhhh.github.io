# RevCut

Review changed lines, fit overrun dubs with pitch-preserving atempo and two-pass −16 LUFS without speeding red overruns (>1.25x), deterministically compile green/amber fits into standard CutBridge Timeline Patch v1 JSON (revcut patch / export_timeline_patch) while isolating red needs_script_trim cues, duck M&E beds, and expose 5/5 annotated MCP 2026 tools with a 512×512 plugin icon.

逐句核对改版配音沿用资格，支持 Isochronous Dub Fit 绿/黄/红分级无变调 atempo 与两遍 −16 LUFS 槽位对齐，并新增 revcut patch / export_timeline_patch 将绿黄拟合结果确定性编译为标准 CutBridge Timeline Patch v1 JSON（红牌超限句隔离至 needsScriptTrim 绝不加速塞轨），补齐 5/5 全标注 MCP 工具与 512×512 插件图标。

Node.js 22.14+ and npm. The first download requires a network connection.

Audio rendering and revcut fit --apply need WAV takes, FFmpeg and ffprobe. Red slots (>1.25x) are refused for speedup and isolated in needsScriptTrim metadata for script trimming. Check playback in the destination editor.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install revcut --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add revcut@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/revcut/) · [中文说明](https://xixihhhh.github.io/zh/tools/revcut/)

[Release v0.5.0](https://github.com/xixihhhh/revcut/releases/tag/v0.5.0) · [Source](https://github.com/xixihhhh/revcut/tree/290b5c6071e60c8cf9816cd224eeebd8dc9118e7) · [License](LICENSE)

[revcut-0.5.0.tgz](https://github.com/xixihhhh/revcut/releases/download/v0.5.0/revcut-0.5.0.tgz) · SHA-256 92c4ea0be34af87dcb3258940d2a2ba231dec89b123d1fa384ec788420648dd7
