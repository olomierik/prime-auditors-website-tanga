/**
 * The site's page manifest.
 *
 * Everything that needs to know "what pages exist" reads this list: the router,
 * the sitemap generator, llms.txt, and the hreflang alternates. Previously each
 * of those kept its own copy, which is how sitemap.xml came to advertise five
 * URLs while llms.txt advertised two pages that were never built.
 *
 * Adding a page means adding one entry here and one route in App.tsx.
 */

export interface PageDef {
  /** Path segment beneath /:locale. The home page is the empty string. */
  path: string;
  /** Translation keys for the page's <title> and meta description. */
  titleKey: string;
  descriptionKey: string;
  /** Sitemap hints. */
  priority: number;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  /** Short description of the page for llms.txt. */
  llmsKey: string;
}

export const PAGES: PageDef[] = [
  {
    path: "",
    titleKey: "seo.home.title",
    descriptionKey: "seo.home.description",
    priority: 1.0,
    changefreq: "monthly",
    llmsKey: "seo.home.llms",
  },
  {
    path: "services",
    titleKey: "seo.services.title",
    descriptionKey: "seo.services.description",
    priority: 0.9,
    changefreq: "monthly",
    llmsKey: "seo.services.llms",
  },
  {
    path: "about",
    titleKey: "seo.about.title",
    descriptionKey: "seo.about.description",
    priority: 0.8,
    changefreq: "monthly",
    llmsKey: "seo.about.llms",
  },
  {
    path: "investors",
    titleKey: "seo.investors.title",
    descriptionKey: "seo.investors.description",
    priority: 0.9,
    changefreq: "monthly",
    llmsKey: "seo.investors.llms",
  },
  {
    path: "join",
    titleKey: "seo.join.title",
    descriptionKey: "seo.join.description",
    priority: 0.5,
    changefreq: "monthly",
    llmsKey: "seo.join.llms",
  },
  {
    path: "news",
    titleKey: "seo.news.title",
    descriptionKey: "seo.news.description",
    priority: 0.7,
    changefreq: "weekly",
    llmsKey: "seo.news.llms",
  },
  {
    path: "contact",
    titleKey: "seo.contact.title",
    descriptionKey: "seo.contact.description",
    priority: 0.9,
    changefreq: "monthly",
    llmsKey: "seo.contact.llms",
  },
];

/** Build the canonical path for a page in a locale. */
export function pagePath(locale: string, path: string): string {
  return path ? `/${locale}/${path}` : `/${locale}`;
}
