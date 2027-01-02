---
name: mcptape
description: "Use MCPTape to skillGate offline security audit, eval-skill regression and MCP tracing. SkillGate 零云端安全审计、技能评测与 MCP 调用追踪。"
metadata:
  version: 0.5.0
---

# MCPTape

Use audit-skill <dir|file> (SkillGate 8-rule zero-cloud static security audit with SARIF 2.1.0 output) before trusting third-party Agent Skills or MCP plugins, eval-skill <suite.json> to run deterministic trigger and tool-sequence regression checks against .mcptape.jsonl golden recordings, and audit --offline --config with a single explicitly selected configuration. Do not run commands from an untrusted config or disclose credentials. Report risk counts and mark token costs unmeasured in offline mode.

## Inputs and results

A skill/plugin directory or SKILL.md, an eval-skill JSON suite with .mcptape.jsonl recordings, or a supported MCP client configuration.

A scored SkillGate report with file:line findings (text/JSON/Markdown/SARIF 2.1.0), eval-skill P/R/F1 regression reports, redacted OTLP spans and UTF-8 byte-offset prefix diffs.

SkillGate static rules catch known high-risk patterns and do not replace code review or runtime isolation. Without a bill, billing.usdDelta is null. Review redactions and backups before editing settings.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/mcptape/releases/download/v0.5.0/mcptape-0.5.0.tgz mcptape audit --demo --html report.html
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [Release and checksums](https://github.com/xixihhhh/mcptape/releases/tag/v0.5.0)
