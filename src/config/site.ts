/**
 * Single source of truth for the firm's name, address, phone and hours (NAP).
 *
 * These details were previously hardcoded in six places (Header, Footer, Contact,
 * FloatingContact, NotFound, index.html), which is how the footer came to advertise
 * a different email address from the rest of the site. Import from here instead.
 *
 * NAP consistency is also a local-SEO ranking signal: search engines cross-reference
 * these strings against directory listings, so they must match exactly everywhere.
 */

export const SITE_URL = "https://primeauditors.xyz";

export const ORG = {
  name: "Prime Auditors",
  legalName: "Prime Auditors",
  descriptor: "Certified Public Accountants",
  registration: "NBAA PF510",
  registrationLabel: "NBAA Reg. No. PF510",
  foundedYear: 2024,
  logo: "/prime-auditors-logo.jpg",
} as const;

export const CONTACT = {
  email: "info@primeauditors.co.tz",

  /** Staffed during office hours. */
  phonePrimary: {
    display: "+255 798 509 683",
    tel: "+255798509683",
  },
  /** Answered around the clock; also the WhatsApp and WeChat number. */
  phoneAlways: {
    display: "+255 752 401 012",
    tel: "+255752401012",
    whatsapp: "255752401012",
  },
} as const;

export const WHATSAPP_URL =
  `https://wa.me/${CONTACT.phoneAlways.whatsapp}` +
  `?text=${encodeURIComponent("Hello Prime Auditors, I am interested in your services.")}`;

export const ADDRESS = {
  /** Street address as registered — used in JSON-LD and directory listings. */
  street: "Plot 24, Block KB 3, NHC Building Apt 02, Market Street, Independence Avenue Road",
  postal: "P.O. Box 5667, Market Street",
  locality: "Tanga",
  region: "Central Ward",
  country: "TZ",
  countryName: "Tanzania",
  /** Two display lines, as shown on the contact page and in the footer. */
  displayLines: ["P.O. Box 5667, Market Street", "Central Ward, Tanga, Tanzania"] as const,
  mapsUrl: "https://www.google.com/maps/place/PRIME+AUDITORS/@-5.0712875,39.1006692,16z",
  latitude: -5.0712875,
  longitude: 39.1006692,
} as const;

/** Machine-readable hours; the human-readable labels live in the translation files. */
export const OPENING_HOURS = [
  {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  {
    days: ["Saturday"],
    opens: "08:30",
    closes: "13:30",
  },
] as const;

export const WECHAT_QR_URL = "/wechat-qr-code.jpeg";
