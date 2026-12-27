---
name: fapiaodesk
description: "Use FapiaoDesk to review travel tickets and print a claim cover. 报销台 · 核对火车票与多航段机票，打印粘贴单。"
metadata:
  version: 0.5.0
---

# FapiaoDesk

Review local copies of invoices for unreadable fields, mismatched buyers and duplicates. Keep originals intact. Check the export against the expense policy and ask before sharing any documents.

## Inputs and results

Supported invoices, rail and air e-tickets in XML, XBRL or searchable PDF, and optional past claims.

An Excel workbook, originals ZIP and optional A4 claim cover as PDF or HTML with totals in Chinese uppercase numerals.

Check original documents for missing or estimated tax amounts. Local matching cannot determine approval or reimbursement eligibility.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/fapiaodesk/releases/download/v0.5.0/fapiaodesk-0.5.0.tgz fapiaodesk demo ./invoices/
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/fapiaodesk/) · [Release and checksums](https://github.com/xixihhhh/fapiaodesk/releases/tag/v0.5.0)
