import path from "node:path";

const preview = Boolean(process.env.PREVIEW);

export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy({ "src/static": "/" });

  // `draft: true` in front matter keeps a page out of the published site.
  // Drafts still show in `npm run dev`.
  config.addPreprocessor("drafts", "md,njk", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build" && !preview) return false;
  });

  config.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/projects/*.md").sort((a, b) => a.data.order - b.data.order));
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/writing/*.md").sort((a, b) => b.date - a.date));

  // Code blocks can scroll sideways, so the keyboard has to be able to reach them.
  config.amendLibrary("md", (md) => {
    const fence = md.renderer.rules.fence;
    md.renderer.rules.fence = (...args) => fence(...args).replace("<pre", '<pre tabindex="0"');
  });

  config.addFilter("iso", (d) => new Date(d).toISOString());
  config.addFilter("day", (d) => new Date(d).toISOString().slice(0, 10));
  config.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }));
  config.addFilter("minutes", (text = "") =>
    Math.max(1, Math.round(text.split(/\s+/).length / 220)));
  config.addFilter("json", (v) => JSON.stringify(v).replaceAll("<", "\\u003c"));
  config.addFilter("abs", (url, base) => new URL(url, base).href);
  config.addFilter("mdUrl", (url) => (url === "/" ? "/index.md" : url.replace(/\/$/, ".md")));
  config.addFilter("after", (list, url) => {
    const i = list.findIndex((p) => p.url === url);
    return list.length > 1 ? list[(i + 1) % list.length] : null;
  });
  // Feed readers need absolute links and images.
  config.addFilter("absLinks", (html = "", base) =>
    html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`));

  // PREVIEW=1 writes relative links, so the site works from any folder.
  if (preview) {
    config.addTransform("relative", function (content) {
      const out = this.page.outputPath || "";
      if (!out.endsWith(".html")) return content;
      const up = path.relative(path.dirname(out), "_preview") || ".";
      return content.replace(/(href|src|srcset)="([^"]*)"/g, (m, attr, val) => {
        const fix = (u) => {
          if (!/^\/(?!\/)/.test(u)) return u;
          const [p, hash] = u.split("#");
          return `${up}${p.endsWith("/") ? p + "index.html" : p}${hash ? "#" + hash : ""}`;
        };
        return `${attr}="${attr === "srcset" ? val.split(", ").map(fix).join(", ") : fix(val)}"`;
      }).replaceAll("url(/", `url(${up}/`);
    });
  }

  return {
    dir: { input: "src", output: preview ? "_preview" : "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
