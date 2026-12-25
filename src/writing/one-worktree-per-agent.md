---
title: One worktree per agent
description: Why coding agents that share a checkout trip over each other, and how git worktrees fix it.
date: 2026-12-24
draft: true
---

Two agents in one folder will sooner or later edit the same file. Git already has the fix, and it is older than any of the agents.

A worktree is a second checkout of the same repository, on its own branch, in its own folder. It shares history with the original, so it costs very little to make and nothing to throw away.

```sh
git worktree add ../shop-webhooks -b retry-webhooks
git worktree add ../shop-export -b csv-export
```

## What each agent gets

Give every task its own worktree and the agents stop meeting. One can run the tests while another is halfway through a rename.

What is left is knowing which one is waiting for you. That is the part I built [VibeTree](/projects/vibetree/) for.
