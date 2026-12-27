---
name: cleanscan
description: "Use CleanScan to clean up a worksheet for another attempt. 净扫台 · 试卷去手写与重练卷。"
metadata:
  version: 0.4.0
---

# CleanScan

Work on a copy of the page. Compare the original and cleaned worksheet at readable scale. Preserve question text, symbols and diagrams. Flag ambiguous marks before exporting a fresh PDF.

## Inputs and results

A scan, phone photo or supported PDF. The built-in exam sample needs no personal document.

A cleaned page, printable practice sheet or ZIP of processed images.

Handwriting and printed text with similar ink can be confused. Check the result and keep the original.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/cleanscan/releases/download/v0.4.0/cleanscan-cli-v0.4.0.tgz cleanscan demo -o ./demo-out
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cleanscan/) · [Release and checksums](https://github.com/xixihhhh/cleanscan/releases/tag/v0.4.0)
