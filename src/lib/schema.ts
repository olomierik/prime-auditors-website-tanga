/**
 * schema.org builders.
 *
 * These derive from src/config/site.ts so the structured data can never drift from
 * what the pages actually display — a mismatch between the two is a documented
 * cause of rich results being dropped.
 *
 * Previously one identical @graph was hardcoded in index.html and emitted on every
 * URL, so no page described its own content.
 */

import { SITE_URL, ORG, CONTACT, ADDRESS, OPENING_HOURS } from "@/config/site";
import { LOCALE_META, type Locale } from "@/config/locales";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const organizationSchema = () => ({
  "@type": ["Organization", "AccountingService"],
  "@id": ORG_ID,
  name: ORG.name,
  legalName: ORG.legalName,
  description: `${ORG.descriptor}, ${ORG.registration}`,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${ORG.logo}`,
  image: `${SITE_URL}${ORG.logo}`,
  email: CONTACT.email,
  telephone: CONTACT.phonePrimary.tel,
  foundingDate: String(ORG.foundedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    addressCountry: ADDRESS.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: ADDRESS.latitude,
    longitude: ADDRESS.longitude,
  },
  hasMap: ADDRESS.mapsUrl,
  openingHoursSpecification: OPENING_HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...h.days],
    opens: h.opens,
    closes: h.closes,
  })),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneAlways.tel,
      contactType: "customer service",
      email: CONTACT.email,
      availableLanguage: ["English", "Chinese", "German", "French", "Italian", "Swahili"],
    },
  ],
});

export const websiteSchema = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: ORG.name,
  inLanguage: LOCALE_META[locale].htmlLang,
  publisher: { "@id": ORG_ID },
});

/** Emitted on every page so crawlers always resolve the publisher reference. */
export const baseSchema = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [organizationSchema(), websiteSchema(locale)],
});

export const breadcrumbSchema = (
  locale: Locale,
  trail: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: `${SITE_URL}/${locale}${crumb.path ? `/${crumb.path}` : ""}`,
  })),
});

export const serviceSchema = (services: { name: string; description: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.name,
      description: s.description,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: ADDRESS.countryName },
    },
  })),
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const articleSchema = (article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  publishedAt?: string;
  locale: Locale;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.description,
  mainEntityOfPage: { "@type": "WebPage", "@id": article.url },
  url: article.url,
  ...(article.image ? { image: article.image } : {}),
  author: { "@type": article.author ? "Person" : "Organization", name: article.author || ORG.name },
  publisher: { "@id": ORG_ID },
  ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
  inLanguage: LOCALE_META[article.locale].htmlLang,
});
