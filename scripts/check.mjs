// Checks the built site: links, metadata, structured data, feeds and Markdown copies.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const root = "_site";
const origin = "https://sahithvibudhi.github.io";
const problems = [];
const fail = (file, what) => problems.push(`${file}: ${what}`);
const files = readdirSync(root, { recursive: true }).map(String)
  .filter((f) => statSync(path.join(root, f)).isFile());
const read = (f) => readFileSync(path.join(root, f), "utf8");
const entities = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };
const unescape = (text) => text.replace(/&(?:lt|gt|quot|#39|amp);/g, (e) => entities[e]);

function target(url) {
  const [pathname, hash] = url.replace(origin, "").split("#");
  if (/^\/(flightdeck|vibe-tree)\//.test(pathname)) return null; // published from their own repositories
  let file = path.join(root, decodeURI(pathname || "/"));
  if (pathname.endsWith("/") || pathname === "") file = path.join(file, "index.html");
  if (!existsSync(file)) return "missing file";
  if (hash && !readFileSync(file, "utf8").includes(`id="${hash}"`)) return "missing section";
  return null;
}

const titles = new Map();
const pages = files.filter((f) => f.endsWith(".html"));
for (const f of pages) {
  const html = read(f);
  const one = (re, what) => {
    const found = html.match(re);
    if (!found) fail(f, `no ${what}`);
    return found?.[1];
  };
  const title = one(/<title>([^<]+)<\/title>/, "title");
  if (titles.has(title)) fail(f, `same title as ${titles.get(title)}`);
  titles.set(title, f);
  const description = one(/<meta name="description" content="([^"]+)"/, "description");
  if (description?.length > 200) fail(f, `description is ${description.length} characters`);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) fail(f, "needs exactly one h1");
  if (/<img(?![^>]*\balt=)/.test(html)) fail(f, "image without alt text");
  if (f !== "404.html") one(/<link rel="canonical" href="([^"]+)"/, "canonical link");
  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(body); } catch (e) { fail(f, `structured data: ${e.message}`); }
  }
  const urls = [...html.matchAll(/(?:href|src|content)="((?:\/|https:\/\/sahithvibudhi\.github\.io)[^"]*)"/g)].map((m) => m[1]);
  for (const set of html.matchAll(/srcset="([^"]+)"/g)) urls.push(...set[1].split(", ").map((s) => s.split(" ")[0]));
  for (const u of html.matchAll(/url\((\/[^)]+)\)/g)) urls.push(u[1]);
  for (const [, hash] of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${hash}"`)) fail(f, `#${hash} not on the page`);
  for (const u of new Set(urls)) { const why = target(u); if (why) fail(f, `${u}: ${why}`); }
}

for (const f of files.filter((f) => /\.(md|txt|xml)$/.test(f) && !f.includes("OFL"))) {
  // The feed carries each article as escaped HTML, so check what a reader decodes.
  const text = f.endsWith(".xml") ? unescape(read(f)) : read(f);
  if (/undefined|\{\{|\{%|&#39;|&amp;amp;/.test(text)) fail(f, "looks badly rendered");
  for (const [u] of text.matchAll(/https:\/\/sahithvibudhi\.github\.io(?:[^\s<>")\]]*[^\s<>")\].,])?/g)) {
    const why = target(u); if (why) fail(f, `${u}: ${why}`);
  }
}
for (const p of JSON.parse(read("projects.json"))) if (target(p.url) || target(p.markdown)) fail("projects.json", p.name);
for (const needed of ["llms.txt", "llms-full.txt", "index.md", "robots.txt", "sitemap.xml", "feed.xml", "404.html"])
  if (!existsSync(path.join(root, needed))) fail(needed, "not built");

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${pages.length} pages and ${files.length} files checked, no problems.`);
