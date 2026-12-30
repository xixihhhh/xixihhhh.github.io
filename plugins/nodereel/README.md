# NodeReel

Sweep parameter grids while executing shared upstream nodes once via SQLite SHA-256 CAS, inspect critical-path flamegraph SVGs and share verified deterministic .nodereel.zip workflow packs.

多维参数矩阵扫参时公共上游节点严格单次执行并由 SQLite SHA-256 CAS 复用，内置 DAG 关键路径执行火焰图（支持缩放与导出 SVG），并可导出与核验确定性 .nodereel.zip 便携工作流包。

Node.js 20+ and npm. The first download requires a network connection.

Local rendering needs FFmpeg and ffprobe. Pack verification rejects path traversal, symlinks and hash tampering. Only queue trusted graphs; external providers can charge for use.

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

[Release v0.5.0](https://github.com/xixihhhh/nodereel/releases/tag/v0.5.0) · [Source](https://github.com/xixihhhh/nodereel/tree/888db80f29f0c71e8779080a50e5b223a8dcfcb2) · [License](LICENSE)

[nodereel-0.5.0.tgz](https://github.com/xixihhhh/nodereel/releases/download/v0.5.0/nodereel-0.5.0.tgz) · SHA-256 77f2778298935809a681978041b3e8594788b8fffff6243bafd89aa991c9f7e3
