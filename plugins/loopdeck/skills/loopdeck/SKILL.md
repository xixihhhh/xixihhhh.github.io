---
name: loopdeck
description: "Use LoopDeck to snap a practice loop to four or eight beats. 扒练台 · 按四拍或八拍循环，用脚踏板控制。"
metadata:
  version: 0.5.0
---

# LoopDeck

Use an authorized local track. Mark an A/B range, reduce speed and check the loop point before exporting a practice copy. Report estimated tempo and identify which stems are actually available.

## Inputs and results

Local audio or video, optional separate stems or the demo track.

An A–B practice loop, saved practice settings and an optional WAV excerpt.

Beat detection is approximate. Bindings stay on this device. Without MIDI permission or browser support, use keyboard shortcuts. Isolated tracks require separate stems.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Check the release hash and run in an empty working directory. Use sample data first.

~~~sh
npx -y --ignore-scripts --package https://github.com/xixihhhh/loopdeck/releases/download/v0.5.0/loopdeck-0.5.0.tgz loopdeck demo --out ./sample-stems --track urban-120
~~~

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/loopdeck/) · [Release and checksums](https://github.com/xixihhhh/loopdeck/releases/tag/v0.5.0)
