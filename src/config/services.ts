/**
 * The firm's service lines.
 *
 * Kept out of the component so both the services grid and the Services page's
 * schema.org data read from one list — and so adding a service does not mean
 * editing markup.
 */

export interface ServiceDef {
  id: string;
  icon: string;
  titleKey: string;
  descKey: string;
  /** Tailwind classes for the card's icon tile and hover wash. */
  iconBg: string;
  accent: string;
  number: string;
}

export const SERVICES: ServiceDef[] = [
  { id: "audit",        icon: "📊", titleKey: "service.audit",        descKey: "service.auditDesc",        iconBg: "bg-blue-50",    accent: "from-blue-500/8 to-blue-600/4",     number: "01" },
  { id: "tax",          icon: "💼", titleKey: "service.tax",          descKey: "service.taxDesc",          iconBg: "bg-amber-50",   accent: "from-amber-500/8 to-amber-600/4",   number: "02" },
  { id: "registration", icon: "📋", titleKey: "service.registration", descKey: "service.registrationDesc", iconBg: "bg-emerald-50", accent: "from-emerald-500/8 to-emerald-600/4", number: "03" },
  { id: "holding",      icon: "🎯", titleKey: "service.holding",      descKey: "service.holdingDesc",      iconBg: "bg-purple-50",  accent: "from-purple-500/8 to-purple-600/4", number: "04" },
  { id: "corporate",    icon: "🌍", titleKey: "service.corporate",    descKey: "service.corporateDesc",    iconBg: "bg-rose-50",    accent: "from-rose-500/8 to-rose-600/4",     number: "05" },
  { id: "accounting",   icon: "✅", titleKey: "service.accounting",   descKey: "service.accountingDesc",   iconBg: "bg-teal-50",    accent: "from-teal-500/8 to-teal-600/4",     number: "06" },
];
