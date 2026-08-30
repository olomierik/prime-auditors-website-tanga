/**
 * Emits sitemap.xml, robots.txt and llms.txt into dist/ after the prerender.
 *
 * These three files were previously hand-maintained and had drifted badly from
 * the app: sitemap.xml listed five English-only URLs with no hreflang
 * annotations (so the entire Chinese site was invisible to search engines), and
 * llms.txt advertised /en/foreign-investors and /en/join — the first had no
 * route at all, the second rendered the 404 component. Generating all three
 * from the same manifest the router uses makes that drift impossible.
 *
 * Called from the ssgOptions.onFinished hook in vite.config.ts, which runs
 * inside Vite and so can import the TypeScript config modules directly.
 */

import fs from "node:fs";
import path from "node:path";
import { LOCALES, LOCALE_META } from "../src/config/locales";
import { PAGES, pagePath } from "../src/config/routes";
import { SITE_URL, ORG, CONTACT, ADDRESS } from "../src/config/site";

type Messages = Record<string, string>;

export function generateSeoFiles(root: string) {
  const dist = path.join(root, "dist");
  const messages: Messages = JSON.parse(
    fs.readFileSync(path.join(root, "messages/en.json"), "utf8"),
  );
  const t = (key: string) => messages[key] ?? "";

  const url = (locale: string, page: string) => `${SITE_URL}${pagePath(locale, page)}`;
  const today = new Date().toISOString().slice(0, 10);
  const primary = LOCALES[0];

  // ── sitemap.xml ────────────────────────────────────────────────────────────
  // Every URL carries the full alternate set including a self-reference; an
  // hreflang cluster is only valid when the references are reciprocal.
  const entries = LOCALES.flatMap((locale) =>
    PAGES.map((page) => {
      const alternates = [
        ...LOCALES.map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[l].htmlLang}" href="${url(l, page.path)}"/>`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(primary, page.path)}"/>`,
      ].join("\n");

      return [
        "  <url>",
        `    <loc>${url(locale, page.path)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${page.changefreq}</changefreq>`,
        `    <priority>${page.priority.toFixed(1)}</priority>`,
        alternates,
        "  </url>",
      ].join("\n");
    }),
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;

  // ── robots.txt ─────────────────────────────────────────────────────────────
  // The AI crawlers are named explicitly. The wildcard already allows them, but
  // naming them records the intent: this site wants to be read and cited by them.
  const aiAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
  ];
  const searchAgents = ["Googlebot", "Bingbot"];
  const socialAgents = ["Twitterbot", "facebookexternalhit"];
  const allow = (agents: string[]) =>
    agents.map((a) => `User-agent: ${a}\nAllow: /`).join("\n\n");

  const robots = `# Search engines
${allow(searchAgents)}

# AI assistants and answer engines
${allow(aiAgents)}

# Social preview crawlers
${allow(socialAgents)}

User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  // ── llms.txt ───────────────────────────────────────────────────────────────
  const pageLines = PAGES.map((page) => {
    const title = t(page.titleKey).split("|")[0].trim();
    return `- [${title}](${url(primary, page.path)}): ${t(page.llmsKey)}`;
  }).join("\n");

  const languageLines = LOCALES.map(
    (l) => `- ${LOCALE_META[l].label} (${LOCALE_META[l].htmlLang}): ${url(l, "")}`,
  ).join("\n");

  const llms = `# ${ORG.name}

> ${t("seo.tagline")}

${ORG.name} is a firm of ${ORG.descriptor} registered in Tanzania as ${ORG.registration},
based in ${ADDRESS.locality}, ${ADDRESS.countryName}.

- Email: ${CONTACT.email}
- Telephone: ${CONTACT.phonePrimary.display} (office hours), ${CONTACT.phoneAlways.display} (24/7)
- Address: ${ADDRESS.displayLines.join(", ")}

## Pages

${pageLines}

## Languages

The site is published in ${LOCALES.length} language${LOCALES.length === 1 ? "" : "s"}.
Swap the locale segment of any path to switch language.

${languageLines}
`;

  fs.mkdirSync(dist, { recursive: true });
  fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(dist, "robots.txt"), robots);
  fs.writeFileSync(path.join(dist, "llms.txt"), llms);

  console.log(
    `[seo] sitemap.xml: ${entries.length} URLs (${LOCALES.length} locales x ${PAGES.length} pages)`,
  );
  console.log("[seo] robots.txt, llms.txt written");
}
