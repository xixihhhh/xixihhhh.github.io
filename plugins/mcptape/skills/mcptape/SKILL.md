---
name: mcptape
description: "Use MCPTape to 12-rule MCP firewall (Tool Poisoning & Rug-Pull lock), 5 guard-init presets, PR comment renderer & 25-entry leaderboard. 12 规则 MCP 安全防火墙（防工具投毒与 Rug-Pull 锁）、5 套策略预设、PR 评论渲染与 25 条公开榜。"
metadata:
  version: 0.7.0
---

# MCPTape

Use mcptape guard-init to scaffold one of 5 production security policies and mcptape guard --policy policy.json -- <upstream-mcp> to enforce all 12 rules at runtime (blocking Tool Poisoning, mid-session Rug-Pull schema mutations via SHA-256 locking, obfuscated payloads, annotations mismatches, path traversal & 128-bit IPv6 SSRF with -32003). Use audit-skill <dir|file> [--baseline lock.json] [--pr-comment out.md] for 12-rule SARIF 2.1.0 audits, pr-comment for idempotent GitHub PR comments, badge for SVG badges and eval-skill for regression checks.

## Inputs and results

An upstream stdio MCP server with a guard policy (or one of 5 guard-init presets), a skill/plugin directory or SKILL.md with optional baseline lockfile, an eval-skill suite, or a supported MCP client configuration.

Real-time -32003 firewall enforcement with SHA-256 tool-schema locks, redacted audit JSONL, GitHub PR review comment Markdown, self-contained SkillGate SVG badges, 12-rule SARIF 2.1.0 reports and eval-skill P/R/F1 scores.

Static rules and runtime proxy guards do not replace OS sandboxing or manual code review. Without a bill, billing.usdDelta is null. Review redactions and backups before editing settings.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/mcptape/releases/download/v0.7.0/mcptape-0.7.0.tgz mcptape audit --demo --html report.html
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [Release and checksums](https://github.com/xixihhhh/mcptape/releases/tag/v0.7.0)
