# MCPTape

Audit Agent Skills and MCP plugins offline with SkillGate (8 rules covering prompt injection, Trojan Source Unicode, remote exec pipes, secret exfiltration, destructive FS, IPv6 SSRF bypass, manifest drift and unsafe sandbox flags + SARIF 2.1.0), run deterministic eval-skill checks on golden tapes, and trace OTLP spans or prefix diffs.

新增 SkillGate 零云端静态安全审计引擎（audit-skill + GitHub Action + SARIF 2.1.0，8 大规则精准拦截提示词注入、Trojan Source 隐形字符、远程执行管道、密钥外泄、危险删除、IPv6 SSRF 绕过、清单漂移与危险浏览器标志）及确定性技能回归评测 eval-skill，并保留 OTLP 导出、RE2 脱敏与前缀差异定位。

Node.js 20+ and npm. The first download requires a network connection.

SkillGate static rules catch known high-risk patterns and do not replace code review or runtime isolation. Without a bill, billing.usdDelta is null. Review redactions and backups before editing settings.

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

[Release v0.5.0](https://github.com/xixihhhh/mcptape/releases/tag/v0.5.0) · [Source](https://github.com/xixihhhh/mcptape/tree/7f5a98a96fcad00041356ebcc88b297e6f01a573) · [License](LICENSE)

[mcptape-0.5.0.tgz](https://github.com/xixihhhh/mcptape/releases/download/v0.5.0/mcptape-0.5.0.tgz) · SHA-256 a93a431ccedee172748bef7d0ec7e0b565b79c0cdef613cb941edf836dd78d0e
