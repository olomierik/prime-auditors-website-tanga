/**
 * The locales the site is published in.
 *
 * This list is the single authority for locale handling. It drives the router's
 * validation, the language switcher, the hreflang alternates, and the build-time
 * sitemap and llms.txt generation — so adding a language here (plus its message
 * file) is all that is needed to publish it everywhere.
 */

/**
 * The locales actually published today.
 *
 * This must only list languages that have a real message file. It drives the
 * hreflang alternates and the sitemap, so listing a language before its
 * translations exist would advertise URLs that 404 — and serving English text
 * under <html lang="de"> is worse for trust than not offering German at all.
 *
 * German, French and Italian join this list in the translation phase, once
 * messages/de.json, fr.json and it.json land.
 */
export const LOCALES = ["en", "zh"] as const;

/** Every locale the site is planned to support, translated or not. */
export const PLANNED_LOCALES = ["en", "zh", "de", "fr", "it"] as const;

export type Locale = (typeof PLANNED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<
  Locale,
  {
    /** Endonym — a language is always listed in its own language. */
    label: string;
    flag: string;
    /** BCP 47 tag for <html lang> and hreflang. */
    htmlLang: string;
    /** Passed to Intl for date formatting. */
    dateLocale: string;
    /** og:locale, which wants the underscored form. */
    ogLocale: string;
  }
> = {
  en: { label: "English", flag: "🇬🇧", htmlLang: "en", dateLocale: "en-GB", ogLocale: "en_GB" },
  zh: { label: "中文", flag: "🇨🇳", htmlLang: "zh-Hans", dateLocale: "zh-CN", ogLocale: "zh_CN" },
  de: { label: "Deutsch", flag: "🇩🇪", htmlLang: "de", dateLocale: "de-DE", ogLocale: "de_DE" },
  fr: { label: "Français", flag: "🇫🇷", htmlLang: "fr", dateLocale: "fr-FR", ogLocale: "fr_FR" },
  it: { label: "Italiano", flag: "🇮🇹", htmlLang: "it", dateLocale: "it-IT", ogLocale: "it_IT" },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
