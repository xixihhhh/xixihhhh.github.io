# MuxGate

Try the submission switch in dry-run mode. The gateway supports Luma, Runway and explicitly configured Sora-compatible endpoints with per-job key selection.

先在模拟模式试用暂停接单开关。支持 Luma、Runway 和单独配置的 Sora 兼容端点，可轮换密钥并按任务核对账本。

Install MuxGate v0.6.0 on PATH using the Studio tap or Scoop bucket. MCP starts in dry-run mode.

Freezing submissions does not cancel existing work. The default OpenAI host rejects new Sora orders. Check disputed charges against the provider bill before retrying.

Includes a local stdio MCP server configuration. Review the command before enabling it.

### Claude Code

~~~text
/plugin install muxgate --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add muxgate@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/muxgate/) · [中文说明](https://xixihhhh.github.io/zh/tools/muxgate/)

[Release v0.6.0](https://github.com/xixihhhh/muxgate/releases/tag/v0.6.0) · [Source](https://github.com/xixihhhh/muxgate/tree/f9a0c71294d25ec1a0f2c3a3d48059c80578273d) · [License](LICENSE)
