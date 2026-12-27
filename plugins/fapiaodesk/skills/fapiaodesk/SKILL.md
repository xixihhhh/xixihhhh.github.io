---
name: fapiaodesk
description: "Use FapiaoDesk to review invoices before submitting expenses. 报销台 · 数电票查重与 A4 拼版。"
metadata:
  version: 0.4.0
---

# FapiaoDesk

Review local copies of invoices for unreadable fields, mismatched buyers and duplicates. Keep originals intact. Check the export against the expense policy and ask before sharing any documents.

## Inputs and results

Supported digital invoices, QR screenshots or itineraries. Sample records are included.

Duplicate and policy flags, spreadsheet exports and printable A4 pages in a local bundle.

Rules are local checks. Confirm company requirements and investigate unreadable files before submitting expenses.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/fapiaodesk/releases/download/v0.4.0/fapiaodesk-0.4.0.tgz fapiaodesk demo ./invoices/
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/fapiaodesk/) · [Release and checksums](https://github.com/xixihhhh/fapiaodesk/releases/tag/v0.4.0)
