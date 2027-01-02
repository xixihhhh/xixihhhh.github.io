# MCPTape

Enforce 12 security rules statically and at runtime in mcptape guard (blocking Tool Poisoning, mid-session Rug-Pull schema mutations via SHA-256 tool locking, obfuscated payloads, annotations mismatches, path traversal & 128-bit IPv6 SSRF with -32003), scaffold 5 policies via guard-init, render idempotent GitHub PR comments (mcptape pr-comment), and explore the 25-entry SkillGate Public Security Leaderboard.

静态与运行时 mcptape guard 双落地 12 条前沿安全规则（实时阻断工具投毒、首次 tools/list SHA-256 锁定防中途 Rug-Pull 篡改、Base64 混淆载荷、annotations 伪报、路径穿越与 128 位 IPv6 SSRF 并返回 -32003），新增 5 套 guard-init 策略预设、GitHub PR 评论渲染器（pr-comment）与 25 条实测 SkillGate 公开榜。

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

[Release v0.7.0](https://github.com/xixihhhh/mcptape/releases/tag/v0.7.0) · [Source](https://github.com/xixihhhh/mcptape/tree/55960733951331690b5504cbaf754c6b498e60f3) · [License](LICENSE)

[mcptape-0.7.0.tgz](https://github.com/xixihhhh/mcptape/releases/download/v0.7.0/mcptape-0.7.0.tgz) · SHA-256 bf885c44d33af3d75a027561f2d60276e16c413aa1a627213765012676928c53
