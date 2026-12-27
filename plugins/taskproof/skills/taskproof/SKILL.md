---
name: taskproof
description: "Use TaskProof to check what the agent actually changed. 核对智能体真正改动了什么。"
metadata:
  version: 0.2.0
---

# TaskProof

Start with the built-in demo. Compare the persisted role, outgoing events and missing-evidence cases. Only use an external .mjs adapter after the user has reviewed and approved the module. Keep unverified results separate from passes.

## Inputs and results

A task definition, an initial state and the actions taken in a practice workspace.

A verdict tied to recorded evidence. The GitHub Action can also produce a redacted summary and JUnit results.

An external adapter runs local code. Use trusted modules in an isolated workspace. Missing observations leave the result unverified.

## Local setup

Node.js 22.15+ and npm. The first download requires a network connection.

Use the taskproof server after checking that the client is connected. Inspect the available tools before calling one.

Report which files or measurements you verified. Keep private inputs local and confirm before any external service call.

[Guide](https://xixihhhh.github.io/tools/taskproof/) · [Release and checksums](https://github.com/xixihhhh/taskproof/releases/tag/v0.2.0)
