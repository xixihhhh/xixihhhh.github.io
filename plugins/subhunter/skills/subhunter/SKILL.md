---
name: subhunter
description: "Use SubHunter to spot recurring charges in a statement. 刺客猎手 · 查找重复扣费和订阅涨价。"
metadata:
  version: 0.4.0
---

# SubHunter

Use a local, redacted statement. Group recurring transactions by merchant, currency and billing interval. Separate likely duplicates and upcoming renewals from confirmed charges. Never cancel or change a subscription.

## Inputs and results

A supported CSV, XLSX or payment statement archive, or the built-in synthetic history.

Potential subscriptions, renewal estimates and an exportable audit.

Matches depend on merchant names and billing history. Review suggestions before acting. The tool does not cancel subscriptions.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/subhunter/releases/download/v0.4.0/subhunter-0.4.0.tgz subhunter demo cn --lang zh
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/subhunter/) · [Release and checksums](https://github.com/xixihhhh/subhunter/releases/tag/v0.4.0)
