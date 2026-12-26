---
title: Flightdeck
tagline: deploy apps to your own server
share: flightdeck
order: 3
mark: tower
crop: f
summary: Paste a Git repository, get a running app on your own server. Free and open source, with a dashboard and no Docker.
lead: Run your apps on a small server you own. Paste a repository and Flightdeck builds it, keeps it up and sets up HTTPS, all from one Go binary.
repo: sahithvibudhi/flightdeck
website: https://sahithvibudhi.github.io/flightdeck/
language: Go
systems: Linux
image: flightdeck-home
imageAlt: Flightdeck says all clear under a blue sky, with five apps standing on the horizon as small windows
imageHeight: 875
image2: flightdeck-down
image2Alt: The sky is red because an app is down. Flightdeck shows the error from its log and a field for the missing variable
image2Height: 875
---

## Paste a repository

Flightdeck reads the code, works out how to build and run it, and gives it a working address before you touch DNS. It knows Node, Next.js, Vite, Python, Go, Bun, Deno and static sites. After that, every push can deploy. You can also upload a zip or point it at a folder on the server.

## See what needs you

Every app is a window onto its real page, and the horizon is the server’s last hour. The sky stays calm until visitors can’t reach an app. Then it turns red, and the page shows what the log says and how to fix it.

## Small, and out of the way

Flightdeck idles at about 16 MB of memory, and Caddy, the web server it runs, adds 20 to 45 MB. Your apps are ordinary Linux processes, so they keep serving if you stop or upgrade Flightdeck.

## A bad build changes nothing

The old version keeps serving while the new one builds. Give an app a health check and the new version has to pass it before traffic moves over. If a release goes wrong, roll back in one click.

## Let an agent run it

Flightdeck is also an MCP server, so Claude Code or Cursor can put a repository online, find out why an app is down and roll back for you. You choose whether an agent may only look, deploy, or change everything.

## Is it for you?

Yes, if you have a few apps and one server. It has one admin account, no managed databases and no isolation between apps, so only run code you trust.

## Install it

You need a Linux server with systemd, and ports 80, 443 and 3000 open. Read the [install script](https://github.com/sahithvibudhi/flightdeck/blob/main/scripts/install.sh) first if you like, then run:

```sh
curl -sSL https://raw.githubusercontent.com/sahithvibudhi/flightdeck/main/scripts/install.sh | sudo bash
```

Open the link it prints and pick a password. Flightdeck is MIT licensed, and there’s a one-minute demo on [its website](https://sahithvibudhi.github.io/flightdeck/).
