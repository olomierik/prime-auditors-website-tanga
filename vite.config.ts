import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { LOCALES } from "./src/config/locales";
import { PAGES, pagePath } from "./src/config/routes";
import { generateSeoFiles } from "./scripts/seo-files";

/**
 * Every locale x page combination that should be written to disk as static HTML.
 * Derived from the shared page manifest, so the prerendered set, the sitemap and
 * llms.txt cannot disagree with each other.
 */
const staticPaths = [
  ...LOCALES.flatMap((locale) => PAGES.map((page) => pagePath(locale, page.path))),
  "/404",
];

export default defineConfig(({ isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssgOptions: {
    // Ignore the crawler's discovered paths and prerender exactly this list.
    includedRoutes: () => staticPaths,
    onFinished: () => {
      // Cloudflare Pages serves /404.html with a 404 status for unmatched
      // requests. The SSG writes this route as 404.html already under the flat
      // dir style, but normalise the nested form too so the file is always there.
      const nested = path.resolve(__dirname, "dist/404/index.html");
      const target = path.resolve(__dirname, "dist/404.html");
      if (!fs.existsSync(target) && fs.existsSync(nested)) fs.copyFileSync(nested, target);

      generateSeoFiles(__dirname);
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Client only: these packages are externalised in the SSR pass, and
        // Rollup refuses to place an external module in a manual chunk.
        manualChunks: isSsrBuild
          ? undefined
          : {
              react: ["react", "react-dom", "react-router-dom"],
              motion: ["framer-motion"],
              supabase: ["@supabase/supabase-js"],
            },
      },
    },
  },
}));
