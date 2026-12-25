---
title: Flightdeck
order: 3
mark: tower
crop: f
summary: Turns a $5 server into your own deploy platform. Push your code and it handles the rest, without Docker.
lead: Run your apps on a small server you own. Flightdeck builds them, keeps them up and sets up HTTPS, all from one Go binary.
repo: sahithvibudhi/flightdeck
language: Go
systems: Linux
image: flightdeck-dashboard
imageAlt: The Flightdeck dashboard, with server load at the top and three apps below
imageHeight: 875
---

## Push to deploy

Connect a GitHub repository and every push pulls, builds and restarts the app. You can also upload a zip or point it at a folder on the server.

## No gap between versions

Give an app a health check and the new version has to pass it before traffic moves over. If a release goes wrong, roll back in one click.

## Let an agent run it

Flightdeck is also an MCP server, so Claude Code or Cursor can deploy, read the logs and roll back for you.

## Install it

You need a Linux server with 512 MB of memory or more. Read the [install script](https://github.com/sahithvibudhi/flightdeck/blob/main/scripts/install.sh) first if you like, then run:

```sh
curl -sSL https://raw.githubusercontent.com/sahithvibudhi/flightdeck/main/scripts/install.sh | sudo bash
```

Open port 3000 on your server and enter the setup code that the installer prints. Flightdeck is MIT licensed.
