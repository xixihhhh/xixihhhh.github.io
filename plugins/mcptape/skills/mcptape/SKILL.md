---
name: mcptape
description: "Use MCPTape to trace an MCP call and locate a prefix change. 追踪 MCP 调用，定位前缀从哪里变化。"
metadata:
  version: 0.4.0
---

# MCPTape

Use audit --offline --config with a single explicitly selected configuration. Do not run commands from an untrusted config or disclose credentials. Report risk counts and mark token costs unmeasured in offline mode.

## Inputs and results

A bundled demo or a supported client configuration and connected server.

An offline audit, redacted recordings, OTLP spans or a prefix diff with a UTF-8 byte offset.

Without a bill, billing.usdDelta is null. Live checks can launch configured programs. Review redactions before sharing and check backups before editing settings.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/mcptape/releases/download/v0.4.0/mcptape-0.4.0.tgz mcptape audit --demo --html report.html
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [Release and checksums](https://github.com/xixihhhh/mcptape/releases/tag/v0.4.0)
