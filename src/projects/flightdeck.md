---
title: Flightdeck
order: 3
mark: tower
crop: f
summary: Turns a $5 server into your own deploy platform. Paste a repository and it handles the rest, without Docker.
lead: Run your apps on a small server you own. Paste a repository and Flightdeck builds it, keeps it up and sets up HTTPS, all from one Go binary.
repo: sahithvibudhi/flightdeck
homepage: https://sahithvibudhi.github.io/flightdeck/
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

Flightdeck reads the code, works out how to build and run it, and gives it a working address before you touch DNS. After that, every push can deploy. You can also upload a zip or point it at a folder on the server.

## See what needs you

Every app is a window onto its real page, and the horizon is the server’s last hour. The sky stays calm until visitors can’t reach an app. Then it turns red, and the page shows what the log says and how to fix it.

## No gap between versions

Give an app a health check and the new version has to pass it before traffic moves over. If a release goes wrong, roll back in one click.

## Let an agent run it

Flightdeck is also an MCP server, so Claude Code or Cursor can put a repository online, find out why an app is down and roll back for you.

## Install it

You need a Linux server with systemd. Flightdeck and its web server use under 100 MB of memory, so size it for your apps. Read the [install script](https://github.com/sahithvibudhi/flightdeck/blob/main/scripts/install.sh) first if you like, then run:

```sh
curl -sSL https://raw.githubusercontent.com/sahithvibudhi/flightdeck/main/scripts/install.sh | sudo bash
```

Open port 3000 on your server, follow the link the installer prints and pick a password. Flightdeck is MIT licensed.
