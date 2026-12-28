---
name: clipforge
description: "Use ClipForge to check a price change before delivery. 改完商品价格，核对字幕、口播和画面。"
metadata:
  version: 0.16.0
---

# ClipForge

Check the local storyboard first. Caption edits leave the original voice and burnt-in text intact. Flag mismatched speech for redubbing. Never confirm a voice check for the reviewer. Use clipforge_relink_verify on the trusted portable revision before relinking and reviewing the new export. Keep review.html, final.mp4 and review-meta.json together. Ask before sending media to a provider.

## Inputs and results

A product image, link, topic or supported shot manifest.

An editable draft, local preview and portable revision ZIP with captions, a per-shot diff and an offline media verifier.

Caption edits leave the original sound and burnt-in text intact. Relink the media on a second machine, check it and export a new MP4. Optional model calls may cost money.

## Local setup

Node.js 20+ and npm. First download requires a network connection. Video tasks need a running ClipForge instance at http://localhost:3000 or CLIPFORGE_BASE_URL.

Use the clipforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [Release and checksums](https://github.com/xixihhhh/clipforge/releases/tag/v0.16.0)
