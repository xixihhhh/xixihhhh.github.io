# MCPTape

Wrap any stdio MCP server with a 5-layer runtime sandbox firewall (mcptape guard blocking path traversal, 128-bit IPv6/IPv4 SSRF, response secret leaks, BiDi/prompt injection and destructiveHint calls with -32003), browse the reproducible SkillGate Public Security Leaderboard, generate self-contained SVG badges (mcptape badge) and audit skills offline.

新增 5 层运行时 MCP stdio 沙箱防火墙（mcptape guard 实时阻断路径穿越、128 位 IPv6/IPv4 SSRF、响应密钥外泄、提示注入与高危 destructiveHint 调用并返回 -32003）、开源 Skills 安全体检公开榜（leaderboard.html）与自包含 SVG 徽章生成器（mcptape badge），完整保留 SkillGate 8 规则静态审计与 eval-skill。

Node.js 20+ and npm. The first download requires a network connection.

Static rules and runtime proxy guards do not replace OS sandboxing or manual code review. Without a bill, billing.usdDelta is null. Review redactions and backups before editing settings.

This plugin provides a skill for the local CLI.

### Claude Code

~~~text
/plugin install mcptape --marketplace xixihhhh/xixihhhh.github.io
~~~

### OpenAI Codex

~~~sh
codex plugin marketplace add xixihhhh/xixihhhh.github.io
codex plugin add mcptape@xixihhhh-studio
~~~

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [中文说明](https://xixihhhh.github.io/zh/tools/mcptape/)

[Release v0.6.0](https://github.com/xixihhhh/mcptape/releases/tag/v0.6.0) · [Source](https://github.com/xixihhhh/mcptape/tree/fc6fad73df26f707d66b08ab517a0ceec1d46d8f) · [License](LICENSE)

[mcptape-0.6.0.tgz](https://github.com/xixihhhh/mcptape/releases/download/v0.6.0/mcptape-0.6.0.tgz) · SHA-256 b64912efec735193560210eb7b2711cc9c2ab32dcbae1a1936868ed1633dc293
