# sahithvibudhi.github.io

My personal site. It's plain HTML and CSS built with [Eleventy](https://www.11ty.dev), with no JavaScript in the browser except Google Analytics.

```sh
npm install
npm run dev     # http://localhost:8080, drafts included
npm run build   # writes _site
npm run check   # checks links, metadata and feeds in _site
```

## Write an article

Add a Markdown file to `src/writing`. The file name becomes the address.

```md
---
title: One worktree per agent
description: One sentence for search results and the feed.
date: 2026-12-24
draft: true
---

Start writing here.
```

Remove `draft: true` to publish it. The Writing section and its menu link appear with the first published article. The feed, sitemap and Markdown copy update by themselves.

## Change the rest

- **Intro, work history and links:** `src/_data/site.js`
- **Projects:** one file each in `src/projects`. `tagline` goes in the search title, `website` links the project's own site, and `share: name` uses `src/assets/og-name.png` (1200 by 630) as the share image
- **Google Analytics:** the measurement ID is `analytics` in `src/_data/site.js`, and the script is `src/_includes/analytics.njk`. It only runs on the live site
- **Look:** `src/_includes/style.css`

GitHub star counts are read on every build, and the site rebuilds each Monday to keep them fresh.

## For search engines and agents

Every page has a Markdown copy at the same address ending in `.md`. There's also `/llms.txt`, `/llms-full.txt` (the whole site in one file), `/projects.json`, `/feed.xml` and `/sitemap.xml`.

## Publishing

Pushing to `main` publishes the site through GitHub Actions. The repository's Pages source must be set to "GitHub Actions".
