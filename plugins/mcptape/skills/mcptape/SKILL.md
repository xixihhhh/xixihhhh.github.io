---
name: mcptape
description: "Use MCPTape to 5-layer runtime MCP firewall (guard), SkillGate Leaderboard & SVG badges. 5 层运行时 MCP 防火墙（guard）、SkillGate 公开榜与 SVG 安全徽章。"
metadata:
  version: 0.6.0
---

# MCPTape

Use mcptape guard --policy policy.json -- <upstream-mcp> to enforce the 5-layer runtime MCP sandbox firewall (blocking path traversal, 128-bit IPv6/IPv4 SSRF, secret leaks, BiDi/prompt injection and destructiveHint calls with -32003), audit-skill <dir|file> for 8-rule zero-cloud SkillGate static audits with SARIF 2.1.0, badge <dir|file> for self-contained SVG badges, eval-skill <suite.json> for deterministic trigger regression checks, and audit --offline --config with one explicitly selected configuration.

## Inputs and results

An upstream stdio MCP server with a guard policy JSON, a skill/plugin directory or SKILL.md, an eval-skill suite, or a supported MCP client configuration.

Real-time -32003 firewall enforcement with redacted audit JSONL and summary reports, self-contained SkillGate SVG badges, SARIF 2.1.0 static audit reports and eval-skill P/R/F1 regression scores.

Static rules and runtime proxy guards do not replace OS sandboxing or manual code review. Without a bill, billing.usdDelta is null. Review redactions and backups before editing settings.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/mcptape/releases/download/v0.6.0/mcptape-0.6.0.tgz mcptape audit --demo --html report.html
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [Release and checksums](https://github.com/xixihhhh/mcptape/releases/tag/v0.6.0)
