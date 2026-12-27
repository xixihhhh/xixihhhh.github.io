---
name: clipforge
description: "Use ClipForge to make a product video from one photo. 用一张商品图制作带货短片。"
metadata:
  version: 0.14.0
---

# ClipForge

Start with local assets and check the storyboard. For offline review, keep review.html, final.mp4 and review-meta.json together. Revalidate the selected file before importing feedback. Ask before sending media to any provider.

## Inputs and results

A product image, link, topic or supported shot manifest.

An editable project and a review ZIP with final.mp4, review.html and review-meta.json.

A file digest checks the cut. Reviewer identity needs separate verification. Local quick cuts use your assets. Cloud generation can send inputs to providers and incur charges.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the clipforge server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/clipforge/) · [Release and checksums](https://github.com/xixihhhh/clipforge/releases/tag/v0.14.0)
