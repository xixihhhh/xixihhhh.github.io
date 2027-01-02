---
name: uiproof
description: "Use UIProof to compare light and dark themes and catch layout shifts. 对照亮暗双主题，找出页面跳动。"
metadata:
  version: 0.4.1
---

# UIProof

Check authorized pages with synthetic data in an isolated browser. Compare issues across viewports and themes. Keep detailed reports local. Review each screenshot and URL before sharing anything.

## Inputs and results

Two pages or local HTML fixtures, viewports and a sequence of browser actions.

A local interactive report, before and after captures, layout-shift evidence and a Markdown summary for code review.

The init command creates only a configuration file. Captures need a local browser. The deliberately broken vitals.yaml example exits 1. Check screenshots and URLs before sharing.

## Local setup

Node.js 20+ and npm. The first download requires a network connection.

Use the uiproof server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/uiproof/) · [Release and checksums](https://github.com/xixihhhh/uiproof/releases/tag/v0.4.1)
