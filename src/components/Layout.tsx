import { Outlet, useParams } from "react-router-dom";
import { I18nextProvider, useTranslation } from "react-i18next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import FloatingTrustedBy from "@/components/FloatingTrustedBy";
import CookieConsent from "@/components/CookieConsent";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/sonner";
import NotFound from "@/pages/NotFound";

import { i18nFor } from "@/i18n";
import { DEFAULT_LOCALE, isLocale } from "@/config/locales";

const Chrome = ({ valid }: { valid: boolean }) => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-white font-open-sans text-foreground">
      <ScrollToTop />
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[200] bg-prime-gold text-prime-blue font-montserrat font-bold text-sm px-4 py-2 rounded-sm"
      >
        {t("a11y.skipToContent")}
      </a>
      <Header />
      <main id="main-content" className="flex-grow">
        {/* An unrecognised first segment is a 404, not the English site. The
            /:locale route previously matched anything, so /foobar/services
            rendered the whole site with every internal link prefixed /foobar/ —
            duplicate content across an unbounded number of URLs. */}
        {valid ? <Outlet /> : <NotFound />}
      </main>
      <Footer />
      <FloatingContact />
      <FloatingTrustedBy />
      <CookieConsent />
      <Toaster />
    </div>
  );
};

/**
 * Site chrome, and the boundary where the URL's locale becomes the render's
 * language.
 *
 * The i18next instance is pinned per locale rather than switched globally:
 * prerendering renders several locales in one process, and changeLanguage is
 * asynchronous, so a shared "current language" would not have applied by the
 * time renderToString walks the tree.
 */
const Layout = () => {
  const { locale } = useParams();
  const valid = isLocale(locale);

  return (
    <I18nextProvider i18n={i18nFor(valid ? locale : DEFAULT_LOCALE)}>
      <Chrome valid={valid} />
    </I18nextProvider>
  );
};

export default Layout;
