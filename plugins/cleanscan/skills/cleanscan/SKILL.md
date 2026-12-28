---
name: cleanscan
description: "Use CleanScan to turn a folder of worksheets into an A4 booklet. 净扫台 · 批量整理试卷，生成 A4 练习册。"
metadata:
  version: 0.5.0
---

# CleanScan

Work on a copy of the page. Compare the original and cleaned worksheet at readable scale. Preserve question text, symbols and diagrams. Flag ambiguous marks before exporting a fresh PDF.

## Inputs and results

A scan, phone photo or supported PDF. The built-in exam sample needs no personal document.

Cleaned PNGs and a printable PDF. The worksheet preview and export share the same layout, with 2–12 mm grid spacing.

The browser app can work offline once cached. Images stay on your machine. Installing the CLI resolves fflate, jpeg-js and pngjs. Check for lost print when ink colors are similar.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/cleanscan/releases/download/v0.5.0/cleanscan-cli-v0.5.0.tgz cleanscan demo -o ./demo-out
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/cleanscan/) · [Release and checksums](https://github.com/xixihhhh/cleanscan/releases/tag/v0.5.0)
