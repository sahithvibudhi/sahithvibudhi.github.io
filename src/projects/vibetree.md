---
title: VibeTree
tagline: run coding agents in parallel
share: vibetree
order: 1
mark: palm
crop: v
summary: A free, open source app that puts all your coding agents on one screen. Each task gets its own git worktree, and the ones waiting on you rise to the top.
lead: Give each coding agent a task and carry on. VibeTree keeps them all in one list and puts the ones that need you at the top.
repo: sahithvibudhi/vibe-tree
website: https://sahithvibudhi.github.io/vibe-tree/
download: https://github.com/sahithvibudhi/vibe-tree/releases/latest
language: TypeScript
systems: macOS, Windows, Linux
image: vibetree-tasks
imageAlt: VibeTree asks whether removed seats should be refunded or credited, with three answers to choose from
imageHeight: 875
image2: vibetree-changes
image2Alt: The diff of a finished task in VibeTree
image2Height: 875
---

## Start several at once

One line per task. Each gets its own branch, worktree and terminal, so agents never touch each other’s files or your checkout.

## Answer from the list

Allow a command or answer a question without hunting for the right terminal.

## Review the whole branch

Read every change since it left main, then mark the task done.

## Install it

On a Mac, use Homebrew. For Windows and Linux, take the [latest release](https://github.com/sahithvibudhi/vibe-tree/releases/latest). You need git and at least one agent.

```sh
brew install --cask sahithvibudhi/tap/vibetree
```

It works with Claude Code, Codex, OpenCode and Pi, and it’s MIT licensed.
