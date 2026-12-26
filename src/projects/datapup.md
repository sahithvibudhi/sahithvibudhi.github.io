---
title: DataPup
tagline: free AI database client
share: datapup
order: 2
mark: pup
crop: d
summary: A free, open source database app for macOS, Windows and Linux. Ask Biscuit in plain words, and it writes the SQL for PostgreSQL, MySQL, SQLite and more.
lead: Ask for what you want in plain words. Biscuit, the assistant in DataPup, looks up your tables and writes the SQL. You decide when to run it.
repo: DataPupOrg/DataPup
website: https://datapuporg.github.io/
download: https://github.com/DataPupOrg/DataPup/releases/latest
language: TypeScript
systems: macOS, Windows, Linux
image: datapup-biscuit
imageAlt: A bakery’s database in DataPup. Biscuit has answered which products earned the most this year with a SQL query, and the results are below it.
imageHeight: 930
image2: datapup-table
image2Alt: The bakery’s products table in DataPup’s dark theme, next to a new chat with Biscuit
image2Height: 930
---

## Ask, then run

Biscuit knows your tables and columns before it writes a query. You see the SQL first, and one click runs it. If the query fails, Biscuit offers a fix.

It uses your own API key for OpenAI, Claude, Gemini or OpenRouter. The provider gets your conversation and the names and types of your columns, but no rows unless you turn on row sharing.

## Browse and edit without SQL

Open a table to filter, sort and change rows in place. Results export to CSV or JSON. A read-only connection refuses every write.

## One client for most databases

DataPup connects to PostgreSQL, MySQL, MariaDB and ClickHouse, and opens SQLite and DuckDB files from your disk.

## Get it

[Download the latest version](https://github.com/DataPupOrg/DataPup/releases/latest) for macOS, Windows or Linux. To run it from source, you need Node.js 22.12 or later:

```sh
git clone https://github.com/DataPupOrg/DataPup.git
cd DataPup
npm install
npm run dev
```

DataPup is MIT licensed, and contributions are welcome.
