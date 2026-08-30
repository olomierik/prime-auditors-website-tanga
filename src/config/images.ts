/**
 * Site imagery. Everything here is served from /public.
 *
 * The office gallery and the contact hero previously imported *.asset.json
 * sidecar files whose `url` was a *relative* path into Lovable's CDN
 * (/__l5e/assets-v1/...). Those resolve only while the site is hosted on
 * Lovable and 404 anywhere else, so they could not survive the move to
 * Cloudflare Pages.
 *
 * MISSING ASSETS — four office photographs (front desk, consulting room,
 * meeting room, lounge) exist only on that CDN and could not be recovered.
 * To restore the full four-tile gallery: drop the files into /public and add
 * them to OFFICE_GALLERY below. Until then the gallery shows the two genuine
 * office interiors that are in the repo, rather than padding with team photos
 * captioned as rooms.
 */

export const IMAGES = {
  heroBackground: "/hero-bg.jpg",
  logo: "/prime-auditors-logo.jpg",
  nbaaCertificate: "/nbaa-certificate.jpg",
  officeReception: "/office-reception.jpg",
  officeWorkspace: "/office-workspace.jpg",
  teamConference1: "/team-conference-1.jpg",
  teamConference2: "/team-conference-2.jpg",
  teamProfessional: "/team-professional.jpg",
  wechatQr: "/wechat-qr-code.jpeg",
} as const;

export interface GalleryImage {
  src: string;
  /** Alt text key in the translation files, so captions localise. */
  altKey: string;
  /** Tailwind span classes controlling the tile's size in the bento grid. */
  span: string;
}

export const OFFICE_GALLERY: GalleryImage[] = [
  { src: IMAGES.officeReception, altKey: "about.gallery.receptionAlt", span: "sm:col-span-2" },
  { src: IMAGES.officeWorkspace, altKey: "about.gallery.workspaceAlt", span: "sm:col-span-2" },
];
