/**
 * Post-build assertions on dist/.
 *
 * The point of prerendering here is that crawlers which do not execute
 * JavaScript — GPTBot, ClaudeBot and PerplexityBot among them — receive real
 * content. That is easy to break silently: a routing change, a stray provider,
 * or a head tag moved into a component that only runs on the client would all
 * still produce a working site in a browser while emptying the served HTML.
 * These checks fail the build instead.
 *
 * Usage: node scripts/verify-build.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const failures = [];
const fail = (msg) => failures.push(msg);

/** Strip comments and scripts before inspecting markup. */
const clean = (html) =>
  html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script[\s\S]*?<\/script>/g, "");

const htmlFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
})(dist);

// Static files copied verbatim from public/ (the Search Console token, for one)
// are not app pages and have no head to check.
const appPages = htmlFiles.filter((f) =>
  fs.readFileSync(f, "utf8").includes('<div id="root"'),
);

if (appPages.length === 0) fail("no prerendered app pages in dist/");

const titles = new Map();

for (const file of appPages) {
  const rel = path.relative(dist, file);
  const raw = fs.readFileSync(file, "utf8");
  const html = clean(raw);
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? "";

  // 1. Exactly one title, and it is not the bare fallback.
  const titleTags = head.match(/<title[^>]*>([\s\S]*?)<\/title>/g) ?? [];
  if (titleTags.length !== 1) {
    fail(`${rel}: expected 1 <title>, found ${titleTags.length}`);
  } else {
    const text = titleTags[0].replace(/<[^>]+>/g, "").trim();
    if (!text) fail(`${rel}: empty <title>`);
    if (titles.has(text) && !rel.startsWith("404")) {
      fail(`${rel}: duplicate <title> also used by ${titles.get(text)} — "${text}"`);
    }
    titles.set(text, rel);
  }

  // 2. A description and exactly one canonical.
  if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/.test(head)) {
    fail(`${rel}: missing meta description`);
  }
  const canonicals = head.match(/rel="canonical"/g) ?? [];
  if (canonicals.length !== 1) {
    fail(`${rel}: expected 1 canonical, found ${canonicals.length}`);
  }

  // 3. Real rendered content, not an empty root div. This is the crawler test.
  const rootDiv = body.match(/<div id="root">([\s\S]*?)<\/div>/)?.[1] ?? body;
  const text = rootDiv.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 200 && !rel.startsWith("404")) {
    fail(`${rel}: only ${text.length} chars of rendered text — page may not be prerendering`);
  }

  // 4. An <h1>.
  if (!/<h1[\s>]/.test(body)) fail(`${rel}: no <h1>`);

  // 5. html lang matches the locale directory.
  const lang = html.match(/<html[^>]+lang="([^"]+)"/)?.[1];
  const locale = rel.includes(path.sep) ? rel.split(path.sep)[0] : rel.replace(/\.html$/, "");
  if (locale === "zh" && lang && !lang.startsWith("zh")) {
    fail(`${rel}: html lang="${lang}" does not match locale "${locale}"`);
  }
  if (locale === "en" && lang && !lang.startsWith("en")) {
    fail(`${rel}: html lang="${lang}" does not match locale "${locale}"`);
  }
}

// 6. Generated SEO files exist and are non-trivial.
for (const name of ["sitemap.xml", "robots.txt", "llms.txt", "404.html"]) {
  const p = path.join(dist, name);
  if (!fs.existsSync(p)) fail(`missing ${name}`);
  else if (fs.statSync(p).size < 50) fail(`${name} is suspiciously small`);
}

// 7. Every sitemap URL corresponds to a generated file.
const sitemap = fs.existsSync(path.join(dist, "sitemap.xml"))
  ? fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8")
  : "";
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const routePath = new URL(loc).pathname.replace(/^\/|\/$/g, "");
  const candidates = [
    path.join(dist, `${routePath}.html`),
    path.join(dist, routePath, "index.html"),
  ];
  if (!candidates.some((c) => fs.existsSync(c))) {
    fail(`sitemap advertises ${loc} but no HTML file was generated for it`);
  }
}
if (locs.length === 0) fail("sitemap.xml contains no <loc> entries");

// ── Report ───────────────────────────────────────────────────────────────────
if (failures.length) {
  console.error(`\n✗ build verification failed (${failures.length}):\n`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `✓ build verified: ${appPages.length} pages, ${locs.length} sitemap URLs, ` +
    `unique titles, real prerendered content`,
);
