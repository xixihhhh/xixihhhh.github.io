---
name: mcptape
description: "Use MCPTape to inspect an MCP setup before making changes. 修改前先检查 MCP 配置。"
metadata:
  version: 0.3.0
---

# MCPTape

Use audit --offline --config with a single explicitly selected configuration. Do not run commands from an untrusted config or disclose credentials. Report risk counts and mark token costs unmeasured in offline mode.

## Inputs and results

A bundled demo or a supported client configuration and connected server.

A local audit report, findings and an optional configuration patch.

A demo uses fixtures. Auditing a real server can start local processes. Review the configuration and preview patches before applying them.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/mcptape/releases/download/v0.3.0/mcptape-0.3.0.tgz mcptape --help
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/mcptape/) · [Release and checksums](https://github.com/xixihhhh/mcptape/releases/tag/v0.3.0)
