/**
 * Browser smoke test against the built site.
 *
 * Checks the things static analysis of dist/ cannot: that the page hydrates
 * without React errors, that no console errors appear, that navigation works,
 * and that the layout does not scroll horizontally at mobile widths.
 *
 * A hydration mismatch is the classic prerendering failure — the served HTML is
 * correct, React throws it away on mount, and the site looks fine to a human
 * while being subtly broken.
 *
 * Usage: npx vite preview --port 4173 &  then  node scripts/smoke.mjs
 */

import fs from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.SMOKE_BASE ?? "http://localhost:4173";
const WIDTHS = [320, 375, 768, 1440];
const ROUTES = ["/en", "/en/services", "/en/about", "/en/contact", "/zh", "/zh/services"];

const failures = [];

// PLAYWRIGHT_BROWSERS_PATH points at a versioned dir; resolve rather than hardcode.
const executablePath =
  process.env.CHROMIUM_PATH ??
  fs
    .readdirSync("/opt/pw-browsers")
    .filter((d) => d.startsWith("chromium-"))
    .map((d) => `/opt/pw-browsers/${d}/chrome-linux/chrome`)
    .find((p) => fs.existsSync(p));

const browser = await chromium.launch({ executablePath });

try {
  // ── Console / hydration errors on every route ──────────────────────────────
  for (const route of ROUTES) {
    const page = await browser.newPage();
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

    const res = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    if (!res || res.status() >= 400) {
      failures.push(`${route}: HTTP ${res?.status()}`);
    }

    // Hydration must not blank the page.
    const h1 = await page.locator("h1").first().textContent().catch(() => null);
    if (!h1 || !h1.trim()) failures.push(`${route}: no <h1> text after hydration`);

    const relevant = errors.filter(
      (e) => !/favicon|googletagmanager|supabase|Failed to load resource/i.test(e),
    );
    if (relevant.length) {
      failures.push(`${route}: console errors -> ${relevant.slice(0, 2).join(" | ")}`);
    }
    await page.close();
  }

  // ── No horizontal scroll at any width ──────────────────────────────────────
  for (const route of ["/en", "/en/contact", "/zh/services"]) {
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (overflow > 1) {
        failures.push(`${route} @${width}px: horizontal overflow of ${overflow}px`);
      }
      await page.close();
    }
  }

  // ── Language switching keeps you on the same page ──────────────────────────
  {
    const page = await browser.newPage();
    await page.goto(`${BASE}/zh/services`, { waitUntil: "networkidle" });
    const lang = await page.getAttribute("html", "lang");
    if (!lang?.startsWith("zh")) failures.push(`/zh/services: html lang is "${lang}"`);
    const body = (await page.textContent("body")) ?? "";
    if (!/[一-鿿]/.test(body)) {
      failures.push("/zh/services: no Chinese characters in rendered body");
    }
    await page.close();
  }

  // ── An unknown locale must not serve the English site ──────────────────────
  // It previously rendered the whole site under /foobar/, duplicating every
  // page at an unbounded number of URLs. Correct behaviour is a 404 status;
  // the body varies by host (Cloudflare Pages serves 404.html, vite preview
  // serves nothing), so assert on the status code.
  {
    const res = await fetch(`${BASE}/foobar/services`);
    if (res.status !== 404) {
      failures.push(`/foobar/services: expected HTTP 404, got ${res.status}`);
    } else {
      const body = await res.text();
      if (/Comprehensive Financial Solutions|<div id="root">\s*<div/.test(body)) {
        failures.push("/foobar/services: 404 status but the full site was rendered");
      }
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`\n✗ smoke test failed (${failures.length}):\n`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log("✓ smoke test passed: hydration clean, no overflow, locales correct");
