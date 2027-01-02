---
name: culldesk
description: "Use CullDesk to pure-TS RAW preview culling (.ARW/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF) & Lightroom/Darktable/Capture One sidecars. 挑片台 · 纯 TS 全主流 RAW 预览提取与 Lightroom / Darktable / Capture One 多图库旁车导出。"
metadata:
  version: 0.6.0
---

# CullDesk

Extract embedded JPEG previews from .ARW/.CR2/.CR3/.NEF/.RAF/.DNG/.ORF/.RW2/.PEF RAW bursts locally in RAM, group similar images and compare focus and exposure on the same crop. Keep originals untouched and confirm chosen frames before exporting Lightroom Classic .xmp, Darktable .xmp or Capture One .cos sidecars.

## Inputs and results

A burst of JPEG/HEIC or camera RAW files (.ARW, .CR2, .CR3, .NEF, .RAF, .DNG, .ORF, .RW2, .PEF) with embedded JPEG previews.

Selected photos, a culling manifest and a ZIP with 1:1 RAW-matched Lightroom Classic (.xmp), Darktable (.xmp) or Capture One (.cos) sidecar files.

For camera RAW files the loupe extracts embedded JPEG previews locally in RAM without full sensor demosaicing. Files without valid embedded JPEGs return a structured error instead of crashing. HEIC uses a separate decoder.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/culldesk/releases/download/v0.6.0/culldesk-0.6.0.tgz culldesk demo ./sample-trip
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/culldesk/) · [Release and checksums](https://github.com/xixihhhh/culldesk/releases/tag/v0.6.0)
