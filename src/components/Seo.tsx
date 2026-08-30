import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { LOCALES, LOCALE_META, DEFAULT_LOCALE, isLocale } from "@/config/locales";
import { SITE_URL, ORG } from "@/config/site";

/**
 * Per-page, per-locale document head.
 *
 * Before this existed the whole site shared one <title>, one description, and a
 * canonical hardcoded to "/" — so every URL in every language self-canonicalised
 * to the English home page. Each page now declares its own, and every page emits
 * hreflang alternates for all locales so search engines can connect the five
 * language versions to each other.
 */

export interface SeoProps {
  title: string;
  description: string;
  /** Page segment beneath the locale, e.g. "services". The home page is "". */
  path: string;
  /** Absolute or root-relative image for social cards. */
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** schema.org payload(s) for this page, emitted as ld+json. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE = "/office-reception.jpg";

const absolute = (pathOrUrl: string) =>
  pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;

const urlFor = (locale: string, path: string) =>
  `${SITE_URL}/${locale}${path ? `/${path}` : ""}`;

const Seo = ({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}: SeoProps) => {
  const { locale: raw } = useParams();
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const meta = LOCALE_META[locale];

  const canonical = urlFor(locale, path);
  const ogImage = absolute(image);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <html lang={meta.htmlLang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Every locale points at every other, and back at itself — Google treats an
          alternate set as valid only when the links are reciprocal. */}
      {LOCALES.map((l) => (
        <link key={l} rel="alternate" hrefLang={LOCALE_META[l].htmlLang} href={urlFor(l, path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={urlFor(DEFAULT_LOCALE, path)} />

      <meta property="og:site_name" content={ORG.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={meta.ogLocale} />
      {LOCALES.filter((l) => l !== locale).map((l) => (
        <meta key={l} property="og:locale:alternate" content={LOCALE_META[l].ogLocale} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
