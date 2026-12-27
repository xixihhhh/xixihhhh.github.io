---
name: culldesk
description: "Use CullDesk to sync camera clocks and rate a burst of photos. 挑片台 · 多机位校时，批量导出星级和色标。"
metadata:
  version: 0.5.0
---

# CullDesk

Group similar images and compare focus and exposure on the same crop. Keep originals and avoid destructive moves. Confirm the chosen frames before exporting copies or XMP sidecars.

## Inputs and results

A photo sequence or supported RAW files with embedded previews.

Selected photos, a culling list and a ZIP with one XMP sidecar per rated photo.

For camera RAW files the loupe reads an embedded preview, when available. It does not develop the sensor data. HEIC uses a separate decoder.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/culldesk/releases/download/v0.5.0/culldesk-0.5.0.tgz culldesk demo ./sample-trip
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/culldesk/) · [Release and checksums](https://github.com/xixihhhh/culldesk/releases/tag/v0.5.0)
