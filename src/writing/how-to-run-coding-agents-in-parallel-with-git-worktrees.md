---
title: How to run coding agents in parallel with git worktrees
description: Give each coding agent its own git worktree and its own port, so they stop editing the same files and testing each other’s work.
date: 2026-12-26
draft: true
---

Two agents in one folder will sooner or later edit the same file. Git already has the fix, and it is older than any of the agents.

A worktree is a second checkout of the same repository, on its own branch, in its own folder. It shares history with the original, so it’s quick to make and easy to throw away.

## Give each agent a worktree

Say you have a repository called `shop` and two tasks: retry failed webhooks, and add a CSV export. From inside `shop`, make a worktree for each:

```sh
git worktree add ../shop-webhooks -b retry-webhooks
git worktree add ../shop-export -b csv-export
```

Open a terminal in each folder and start an agent there. One can run the tests while the other is halfway through a rename, and neither sees the other’s unfinished work.

A new worktree has only the files git tracks. Before an agent can run anything, you’ll need to install dependencies and copy over ignored files such as `.env`:

```sh
cd ../shop-webhooks
npm install
cp ../shop/.env .env
```

When a branch is merged, remove its worktree:

```sh
git worktree remove ../shop-webhooks
```

## Give each web app a port

Worktrees separate the files, not the machine. If the project is a web app, both agents will start a dev server, and both servers will want the same port.

A crash would be the good outcome, because you’d notice. By default, Next.js and Vite move to the next free port instead. An agent that expects its app on port 3000 can then open the other agent’s app, test that, and tell you everything works.

So pick a port for each worktree:

```sh
# in ../shop-webhooks
PORT=3001 npm run dev

# in ../shop-export
PORT=3002 npm run dev
```

Next.js reads `PORT`. Vite doesn’t, so pass the port as a flag, and add `--strictPort` to make it stop if the port is taken:

```sh
npm run dev -- --port 3001 --strictPort
```

## Make the port stick

You don’t want to retype the port, and the agent has to know it too. Each worktree already has its own `.env`, so keep it there:

```sh
PORT=3001
```

That line isn’t always enough. Next.js, for one, starts its server before it reads `.env`, so it ignores a `PORT` set there. Read the port out of the file when you start the server:

```sh
PORT=$(sed -n 's/^PORT=//p' .env) npm run dev
```

Then put it in the file your agent reads at the start, such as `AGENTS.md` or `CLAUDE.md`:

```md
Start the dev server with `PORT=$(sed -n 's/^PORT=//p' .env) npm run dev`.
Only test against the port in this folder’s `.env`. If it is taken, stop
and tell me. Don’t switch to another port.
```

The command is the same in every worktree, so you can commit it once.

## Look for what else they share

The port is the collision you’ll see first. These take longer to spot:

- **The database.** Two agents running migrations on one local database will break each other’s work. Give each worktree its own database name in `.env`.
- **URLs with a port in them.** If `.env` has something like `APP_URL=http://localhost:3000`, change that as well, or links and sign-in redirects will lead to the wrong app.
- **Cookies.** Browsers don’t separate cookies by port, so signing in to one copy on `localhost` can sign you out of the other. A separate browser profile for each fixes it.

## Let a hook do the setup

With several agents running, the next problem is knowing which one is waiting for you. That is the part I built [VibeTree](/projects/vibetree/) for. It gives every task its own worktree and puts the agents that need you at the top of one list.

It can do the setup above too. If your repository has a script at `.vibetree/hooks/post-create`, VibeTree [runs it in each new worktree](https://sahithvibudhi.github.io/vibe-tree/docs/hooks.html). This one, for macOS and Linux, installs dependencies, copies `.env` and picks a port from the branch name:

```sh
#!/bin/sh
# .vibetree/hooks/post-create
set -e
npm install

# The same branch always gets the same port, from 7001 to 8000
hash=$(printf '%s' "$VIBETREE_BRANCH" | cksum | cut -d' ' -f1)
port=$((7001 + hash % 1000))

# Copy the main checkout's .env, with this worktree's port
sed '/^PORT=/d' "$VIBETREE_PROJECT_PATH/.env" > .env
printf '\nPORT=%s\n' "$port" >> .env
```

Make it executable, then commit it so your team gets it too:

```sh
chmod +x .vibetree/hooks/post-create
```

With this script, `retry-webhooks` gets port 7031 and `csv-export` gets 7849. Two branches can land on the same port, but it’s unlikely with a handful of them. If it happens, change the number in one `.env`.

After that, starting another agent is one line describing the task. The folder, the branch and the port are ready before it begins.
