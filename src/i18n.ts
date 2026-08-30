import i18n, { type i18n as I18nInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslations from "../messages/en.json";
import zhTranslations from "../messages/zh.json";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/config/locales";

/**
 * The URL is the single source of truth for language.
 *
 * The browser language detector used to sit in front of this and cache its
 * choice in localStorage, which ranked *ahead* of the URL path in its default
 * detection order. A visitor who had once viewed the English site would load
 * /zh/about in English, and a post-mount effect would then switch it — a
 * visible flash of the wrong language, and server-rendered HTML that disagreed
 * with its own URL. Reading the locale from the route removes both problems.
 */

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslations },
    zh: { translation: zhTranslations },
  },
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: LOCALES,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

/**
 * One i18next instance per locale, each pinned to its language.
 *
 * Prerendering renders several locales in a single process, so a shared mutable
 * "current language" cannot work — changeLanguage is asynchronous and would not
 * have applied by the time renderToString walks the tree. Pinned instances make
 * the language a property of the render rather than of global state.
 */
const instances = new Map<Locale, I18nInstance>();

export function i18nFor(locale: Locale): I18nInstance {
  const existing = instances.get(locale);
  if (existing) return existing;

  const instance = i18n.cloneInstance({ lng: locale, initImmediate: false });
  instances.set(locale, instance);
  return instance;
}

export default i18n;
