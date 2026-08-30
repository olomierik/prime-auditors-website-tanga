import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Check, ShieldCheck, Landmark, FileText, Users2,
  Building2, ClipboardList, Repeat, Globe2, Languages, MapPin,
} from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

import Seo from "@/components/Seo";
import GuideRequestDialog from "@/components/GuideRequestDialog";
import { baseSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { isLocale, DEFAULT_LOCALE } from "@/config/locales";
import { IMAGES } from "@/config/images";
import { ORG } from "@/config/site";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FAQ_IDS = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;

// ── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const { t } = useTranslation();
  const { locale } = useParams();

  const credentials = [
    { Icon: ShieldCheck, label: t("fi.trust.reg") },
    { Icon: Landmark, label: t("fi.trust.cpa") },
    { Icon: MapPin, label: t("fi.trust.est") },
    { Icon: Languages, label: t("fi.trust.lang") },
  ];

  return (
    <section className="relative overflow-hidden bg-prime-blue text-white">
      <div className="absolute inset-0">
        <img src={IMAGES.heroBackground} alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-prime-blue via-prime-blue/95 to-prime-blue-deep" />
      </div>

      <div className="relative max-w-7xl mx-auto container-padding py-20 lg:py-28">
        <motion.div initial={fadeUp.initial} animate={fadeUp.animate} transition={{ duration: 0.6 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-full pl-2 pr-4 py-1.5 mb-6">
            <span className="bg-prime-gold text-prime-blue text-[10px] font-montserrat font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
              {ORG.registration}
            </span>
            <span className="text-xs font-montserrat text-white/80 tracking-wide">{t("fi.trust.cpa")}</span>
          </div>

          <h1 className="font-serif font-bold leading-[1.1] tracking-tight text-3xl sm:text-4xl lg:text-[3.2rem] mb-6">
            {t("fi.hero.headline")}
          </h1>

          <p className="text-base sm:text-lg text-white/75 font-open-sans leading-relaxed mb-8">
            {t("fi.hero.subheadline")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to={`/${locale}/contact`}>
              <button className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-prime-gold hover:bg-prime-gold-bright text-prime-blue font-montserrat font-bold text-sm uppercase tracking-wide px-7 py-3.5 rounded-md transition-all duration-200 shadow-[0_4px_20px_rgba(197,160,33,0.35)] hover:-translate-y-0.5">
                {t("fi.hero.cta1")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
            <GuideRequestDialog />
          </div>
        </motion.div>

        <div className="relative mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {credentials.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3">
              <Icon className="w-4 h-4 text-prime-gold flex-shrink-0" />
              <span className="text-xs sm:text-sm font-montserrat text-white/80">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Why ──────────────────────────────────────────────────────────────────────
const WhyUs = () => {
  const { t } = useTranslation();
  const cards = [
    { Icon: Building2, titleKey: "fi.why.card1Title", descKey: "fi.why.card1Desc" },
    { Icon: FileText, titleKey: "fi.why.card2Title", descKey: "fi.why.card2Desc" },
    { Icon: Globe2, titleKey: "fi.why.card3Title", descKey: "fi.why.card3Desc" },
  ];

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading eyebrow={t("fi.why.title")} title={t("fi.why.subtitle")} />
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map(({ Icon, titleKey, descKey }, i) => (
            <motion.div
              key={titleKey}
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-2xl border border-gray-100 p-7 shadow-[0_2px_20px_rgba(15,42,74,0.05)]"
            >
              <div className="w-12 h-12 rounded-xl bg-prime-gold/10 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-prime-gold" />
              </div>
              <h3 className="font-serif font-bold text-prime-blue text-lg mb-3">{t(titleKey)}</h3>
              <p className="text-sm text-gray-500 font-open-sans leading-relaxed">{t(descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Packages ─────────────────────────────────────────────────────────────────
const Packages = () => {
  const { t } = useTranslation();
  const { locale } = useParams();

  const tiers = [
    { id: "starter", features: 6, featured: false, prefix: null },
    { id: "growth", features: 8, featured: true, prefix: "fi.packages.includes" },
    { id: "enterprise", features: 8, featured: false, prefix: "fi.packages.includesGrowth" },
  ];

  return (
    <section id="packages" className="section-spacing bg-prime-light-grey scroll-mt-20">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading eyebrow={t("fi.packages.title")} title={t("fi.packages.subtitle")} />

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative bg-white rounded-2xl p-7 lg:p-8 h-full flex flex-col ${
                tier.featured
                  ? "border-2 border-prime-gold shadow-[0_12px_44px_rgba(15,42,74,0.14)]"
                  : "border border-gray-100 shadow-[0_2px_20px_rgba(15,42,74,0.05)]"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-7 bg-prime-gold text-prime-blue text-[10px] font-montserrat font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {t("fi.packages.popular")}
                </span>
              )}

              <h3 className="font-serif font-bold text-prime-blue text-xl mb-2">
                {t(`fi.packages.${tier.id}.name`)}
              </h3>
              <p className="text-sm text-gray-500 font-open-sans leading-relaxed mb-5 min-h-[3rem]">
                {t(`fi.packages.${tier.id}.for`)}
              </p>

              <div className="pb-5 mb-5 border-b border-gray-100">
                <div className="text-2xl lg:text-3xl font-serif font-bold text-prime-blue">
                  {t(`fi.packages.${tier.id}.price`)}
                </div>
                <div className="text-xs text-gray-400 font-montserrat mt-1.5">
                  {t("fi.packages.timeline")} {t(`fi.packages.${tier.id}.timeline`)}
                </div>
              </div>

              {tier.prefix && (
                <p className="text-xs font-montserrat font-semibold text-prime-gold uppercase tracking-wider mb-3">
                  {t(tier.prefix)}
                </p>
              )}

              <ul className="space-y-3 flex-1 mb-7">
                {Array.from({ length: tier.features }, (_, n) => (
                  <li key={n} className="flex gap-2.5">
                    <Check className="w-4 h-4 text-prime-gold flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600 font-open-sans leading-relaxed">
                      {t(`fi.packages.${tier.id}.f${n + 1}`)}
                    </span>
                  </li>
                ))}
              </ul>

              <Link to={`/${locale}/contact`} className="mt-auto">
                <button
                  className={`w-full inline-flex items-center justify-center gap-2 font-montserrat font-bold text-sm uppercase tracking-wide px-6 py-3.5 rounded-md transition-all duration-200 ${
                    tier.featured
                      ? "bg-prime-gold hover:bg-prime-gold-bright text-prime-blue shadow-[0_4px_20px_rgba(197,160,33,0.35)] hover:-translate-y-0.5"
                      : "bg-prime-blue hover:bg-prime-blue/90 text-white"
                  }`}
                >
                  {t(`fi.packages.${tier.id}.cta`)}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-gray-400 font-open-sans leading-relaxed max-w-3xl mx-auto text-center mt-10">
          {t("fi.packages.note")}
        </p>
      </div>
    </section>
  );
};

// ── Stages ───────────────────────────────────────────────────────────────────
const Stages = () => {
  const { t } = useTranslation();
  const icons = [ClipboardList, Building2, Users2, FileText, Repeat];

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading eyebrow={t("fi.stages.title")} title={t("fi.stages.subtitle")} />

        <div className="space-y-5 max-w-4xl">
          {icons.map((Icon, i) => {
            const n = i + 1;
            return (
              <motion.div
                key={n}
                initial={fadeUp.initial}
                whileInView={fadeUp.animate}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative bg-white rounded-2xl border border-gray-100 p-6 sm:p-7 shadow-[0_2px_20px_rgba(15,42,74,0.05)]"
              >
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-prime-blue/5 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-prime-gold" />
                    </div>
                    <span className="text-xs font-montserrat font-bold text-prime-gold tracking-widest">
                      0{n}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                      <h3 className="font-serif font-bold text-prime-blue text-lg">
                        {t(`fi.stages.s${n}.title`)}
                      </h3>
                      <span className="text-[11px] font-montserrat text-gray-400 uppercase tracking-wider">
                        {t(`fi.stages.s${n}.when`)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 font-open-sans leading-relaxed">
                      {t(`fi.stages.s${n}.desc`)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ── Fee tables ───────────────────────────────────────────────────────────────
const FeeTables = () => {
  const { t } = useTranslation();

  return (
    <section className="section-spacing bg-prime-light-grey">
      <div className="max-w-7xl mx-auto container-padding space-y-16">
        <div>
          <SectionHeading eyebrow={t("fi.separate.title")} title={t("fi.separate.subtitle")} />
          {/* Wide content scrolls inside its own container rather than the page. */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_20px_rgba(15,42,74,0.05)] overflow-x-auto">
            <table className="w-full min-w-[32rem] text-sm font-open-sans">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left font-montserrat font-semibold text-prime-blue text-xs uppercase tracking-wider px-6 py-4">
                    {t("fi.separate.service")}
                  </th>
                  <th className="text-right font-montserrat font-semibold text-prime-blue text-xs uppercase tracking-wider px-6 py-4 whitespace-nowrap">
                    {t("fi.separate.fee")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                  <tr key={n} className="border-b border-gray-50 last:border-0">
                    <td className="px-6 py-3.5 text-gray-600">{t(`fi.separate.i${n}`)}</td>
                    <td className="px-6 py-3.5 text-right font-medium text-prime-blue whitespace-nowrap">
                      {t(`fi.separate.i${n}fee`)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow={t("fi.retainer.title")} title={t("fi.retainer.subtitle")} />
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_20px_rgba(15,42,74,0.05)] overflow-x-auto">
            <table className="w-full min-w-[36rem] text-sm font-open-sans">
              <thead>
                <tr className="border-b border-gray-100">
                  {["tier", "profile", "monthly"].map((col, i) => (
                    <th
                      key={col}
                      className={`font-montserrat font-semibold text-prime-blue text-xs uppercase tracking-wider px-6 py-4 ${
                        i === 2 ? "text-right whitespace-nowrap" : "text-left"
                      }`}
                    >
                      {t(`fi.retainer.${col}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map((n) => (
                  <tr key={n} className="border-b border-gray-50 last:border-0">
                    <td className="px-6 py-3.5 font-medium text-prime-blue whitespace-nowrap">
                      {t(`fi.retainer.t${n}`)}
                    </td>
                    <td className="px-6 py-3.5 text-gray-600">{t(`fi.retainer.t${n}p`)}</td>
                    <td className="px-6 py-3.5 text-right font-medium text-prime-blue whitespace-nowrap">
                      {t(`fi.retainer.t${n}f`)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 font-open-sans leading-relaxed mt-4 max-w-3xl">
            {t("fi.retainer.note")}
          </p>
        </div>
      </div>
    </section>
  );
};

// ── Commercial terms ─────────────────────────────────────────────────────────
const Terms = () => {
  const { t } = useTranslation();

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading eyebrow={t("fi.terms.title")} title={t("fi.terms.subtitle")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <motion.div
              key={n}
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-l-2 border-prime-gold/30 pl-5"
            >
              <h3 className="font-montserrat font-semibold text-prime-blue text-sm mb-2">
                {t(`fi.terms.t${n}title`)}
              </h3>
              <p className="text-sm text-gray-500 font-open-sans leading-relaxed">
                {t(`fi.terms.t${n}desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── FAQ ──────────────────────────────────────────────────────────────────────
const Faq = () => {
  const { t } = useTranslation();

  return (
    <section className="section-spacing bg-prime-light-grey">
      <div className="max-w-3xl mx-auto container-padding">
        <SectionHeading eyebrow={t("fi.faq.title")} title={t("fi.faq.subtitle")} />
        <Accordion type="single" collapsible className="space-y-3">
          {FAQ_IDS.map((n) => (
            <AccordionItem
              key={n}
              value={n}
              className="bg-white rounded-xl border border-gray-100 px-5 shadow-[0_2px_12px_rgba(15,42,74,0.04)]"
            >
              <AccordionTrigger className="text-left font-montserrat font-semibold text-prime-blue text-sm hover:no-underline py-5">
                {t(`fi.faq.q${n}`)}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-500 font-open-sans leading-relaxed pb-5">
                {t(`fi.faq.a${n}`)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

// ── Closing CTA ──────────────────────────────────────────────────────────────
const ClosingCta = () => {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <section className="relative overflow-hidden bg-prime-blue text-white">
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />
      <div className="relative max-w-4xl mx-auto container-padding py-16 lg:py-20 text-center">
        <h2 className="text-2xl lg:text-3xl font-serif font-bold mb-4">{t("fi.cta.title")}</h2>
        <p className="text-white/70 font-open-sans max-w-xl mx-auto mb-8">{t("fi.cta.desc")}</p>
        <Link to={`/${locale}/contact`}>
          <button className="group inline-flex items-center gap-2 bg-prime-gold hover:bg-prime-gold-bright text-prime-blue font-montserrat font-bold text-sm uppercase tracking-wide px-8 py-4 rounded-md transition-all duration-200 shadow-[0_4px_20px_rgba(197,160,33,0.35)] hover:-translate-y-0.5">
            {t("fi.cta.button")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </Link>
      </div>
    </section>
  );
};

// ── Shared heading ───────────────────────────────────────────────────────────
const SectionHeading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div className="max-w-2xl mb-12">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-0.5 bg-prime-gold" />
      <span className="section-eyebrow">{eyebrow}</span>
    </div>
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-prime-blue leading-tight">
      {title}
    </h2>
  </div>
);

// ── Page ─────────────────────────────────────────────────────────────────────
const ForeignInvestors = () => {
  const { t } = useTranslation();
  const { locale } = useParams();
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;

  return (
    <>
      <Seo
        title={t("seo.investors.title")}
        description={t("seo.investors.description")}
        path="investors"
        jsonLd={[
          baseSchema(loc),
          breadcrumbSchema(loc, [
            { name: t("nav.home"), path: "" },
            { name: t("nav.investors"), path: "investors" },
          ]),
          // The FAQ is the part of this page an AI assistant is most likely to
          // quote when someone asks how to set up in Tanzania.
          faqSchema(FAQ_IDS.map((n) => ({ question: t(`fi.faq.q${n}`), answer: t(`fi.faq.a${n}`) }))),
        ]}
      />
      <Hero />
      <WhyUs />
      <Packages />
      <Stages />
      <FeeTables />
      <Terms />
      <Faq />
      <ClosingCta />
    </>
  );
};

export default ForeignInvestors;
