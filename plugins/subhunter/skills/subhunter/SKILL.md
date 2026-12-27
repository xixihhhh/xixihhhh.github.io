---
name: subhunter
description: "Use SubHunter to find repeat charges and export renewal reminders. 刺客猎手 · 找出重复扣费，导出续费提醒。"
metadata:
  version: 0.5.0
---

# SubHunter

Use a local, redacted statement. Group recurring transactions by merchant, currency and billing interval. Separate likely duplicates and upcoming renewals from confirmed charges. Never cancel or change a subscription.

## Inputs and results

A supported CSV, XLSX or payment statement archive, or the built-in synthetic history.

A local subscription list, price-change flags and an optional .ics file with estimated dates and amounts.

A predicted renewal is an estimate. Confirm it with the merchant. Importing a calendar does not cancel a plan or change a payment.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/subhunter/releases/download/v0.5.0/subhunter-0.5.0.tgz subhunter demo cn --lang zh
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/subhunter/) · [Release and checksums](https://github.com/xixihhhh/subhunter/releases/tag/v0.5.0)
