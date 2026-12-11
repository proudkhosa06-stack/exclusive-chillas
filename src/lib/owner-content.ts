/**
 * OWNER CONTENT — the one file to edit when the owner's real details arrive.
 *
 * VERIFIED items (phone, email, address text, Facebook page, Sunday Service
 * mix) come from the venue's own Facebook page and public listings.
 * Everything else is `null` / empty so the site shows clean fallback wording
 * instead of guesses. See OWNER_CONTENT_CHECKLIST.md.
 */

/* ------------------------------------------------------------------ */
/* Business basics                                                      */
/* ------------------------------------------------------------------ */

export const BUSINESS = {
  name: "Exclusive Chillas",
  short: "Chillas",
  line: "Where you experience an exclusive lifestyle.",
  phoneDisplay: "+27 64 960 4854",
  phoneTel: "+27649604854",
  phoneWa: "27649604854",
  email: "exclusivechillas@gmail.com",
  facebook: "https://www.facebook.com/p/Exclusive-Chillas-100085626499268/",
  maps: "https://maps.app.goo.gl/T19HmPstTKgnAmPo9",
  /** Live Sunday Service set recorded at the venue (Trust Your Ears). */
  mix: "https://hearthis.at/mkclivesa/trust-your-ears-sundayservice-live-exclusive-chillas-vuwani-full-mix/",
  streets: "Nesengani Royal Street & D4 Road",
  village: "Avhatondwi Village, Vyeboom",
  region: "Vuwani · Thohoyandou · Limpopo",
  locality: "Vuwani",
  regionName: "Limpopo",
  country: "ZA",
  /**
   * The live website address. Change to the owner's own domain at launch
   * (canonical, sitemap, Open Graph and structured data all follow it).
   */
  publicUrl: "https://exclusivechillas.grok.me",
  /** Google Place ID ("ChIJ…") — enables the direct "Leave a Google review" link. */
  googlePlaceId: null as string | null,
  /** Verified venue coordinates, e.g. { lat: -23.13, lng: 30.40 }. Added to structured data. */
  geo: null as { lat: number; lng: number } | null,
  /** Google Maps embed query (no API key needed). */
  mapEmbedQuery: "Exclusive Chillas, Nesengani Royal Street, Avhatondwi Village, Vyeboom, Vuwani",
} as const;

export const REVIEW_URL = BUSINESS.googlePlaceId
  ? `https://search.google.com/local/writereview?placeid=${BUSINESS.googlePlaceId}`
  : BUSINESS.maps;

/* ------------------------------------------------------------------ */
/* Logo and photos — drop files in /public/brand and /public/photos     */
/* ------------------------------------------------------------------ */

export type Photo = { src: string; alt: string; caption?: string };

/** e.g. { src: "/brand/logo.png", alt: "Exclusive Chillas logo" }. Shown in the header. */
export const LOGO: { src: string; alt: string } | null = null;

/**
 * Real photos of the venue. A `null` slot is simply left out of the page
 * (the hero falls back to a dark brand background).
 */
export const PHOTOS: {
  hero: Photo | null;
  room: Photo | null;
  board: Photo | null;
  floor: Photo | null;
  road: Photo | null;
} = {
  hero: null,
  room: null,
  board: null,
  floor: null,
  road: null,
};

/** Extra gallery photos. While empty, the Pictures section is hidden. */
export const GALLERY: Photo[] = [];

/* ------------------------------------------------------------------ */
/* Menu — set `price` (rand) to show it                                 */
/* ------------------------------------------------------------------ */

export type MenuGroup = "fire" | "plates" | "glass";

export const MENU_GROUPS: { id: MenuGroup; label: string }[] = [
  { id: "fire", label: "From the fire" },
  { id: "plates", label: "Plates" },
  { id: "glass", label: "The glass" },
];

export type MenuItem = { group: MenuGroup; name: string; detail: string; price: number | null };

/** Dish list is a draft — the owner must confirm every item and price. */
export const MENU: MenuItem[] = [
  { group: "fire", name: "Wors & pap", detail: "Boerewors, pap, chakalaka, atchar.", price: null },
  { group: "fire", name: "Quarter peri-peri", detail: "Chicken with pap or chips.", price: null },
  { group: "fire", name: "Half chicken", detail: "Pap, chips, or both.", price: null },
  { group: "fire", name: "Chops", detail: "Lamb chops, pap, chakalaka.", price: null },
  {
    group: "fire",
    name: "Board for two",
    detail: "Wors, chops, chicken, pap, chakalaka, atchar.",
    price: null,
  },
  { group: "plates", name: "Short rib", detail: "With charred mielie.", price: null },
  { group: "plates", name: "Oxtail", detail: "With pap and chakalaka.", price: null },
  { group: "plates", name: "Tshidzimba", detail: "Samp and sugar beans with relish.", price: null },
  { group: "plates", name: "Peanut chicken", detail: "With morogo.", price: null },
  { group: "plates", name: "House burger", detail: "Beef, relish, chips.", price: null },
  { group: "plates", name: "Wings", detail: "Peri-peri.", price: null },
  { group: "glass", name: "Castle or Black Label", detail: "Beer.", price: null },
  { group: "glass", name: "Savanna or Hunter’s", detail: "Cider.", price: null },
  { group: "glass", name: "Marula & ginger", detail: "Short drink.", price: null },
  { group: "glass", name: "Amarula sour", detail: "Cocktail.", price: null },
  { group: "glass", name: "Citrus highball", detail: "Long drink.", price: null },
  { group: "glass", name: "Stoney, Coke, coffee", detail: "Soft drinks and coffee.", price: null },
];

/* ------------------------------------------------------------------ */
/* Opening hours — "HH:MM–HH:MM" (end may be after midnight), "Closed"  */
/* or null while still to be confirmed.                                 */
/* ------------------------------------------------------------------ */

export type Day =
  "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
export type DayHours = { day: Day; hours: string | null };

export const HOURS: DayHours[] = [
  { day: "Monday", hours: null },
  { day: "Tuesday", hours: null },
  { day: "Wednesday", hours: null },
  { day: "Thursday", hours: null },
  { day: "Friday", hours: null },
  { day: "Saturday", hours: null },
  { day: "Sunday", hours: null },
];

/** Time slots offered in the table-request form. */
export const BOOKING_TIMES = [
  "12:00",
  "13:00",
  "14:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
] as const;

/* ------------------------------------------------------------------ */
/* Events — set show: false to hide                                     */
/* ------------------------------------------------------------------ */

export const NEXT_EVENT: {
  show: boolean;
  name: string;
  when: string;
  detail: string;
} = {
  show: true,
  name: "Ghetto Party",
  // Listed on a public ticketing page (BoxOfficeHero); not yet confirmed by the venue.
  when: "26 December 2026 · 18:00",
  detail: "Concert. Listed ticket prices R70–R250 — ask the house to confirm details.",
};

/* ------------------------------------------------------------------ */
/* Facilities                                                           */
/* ------------------------------------------------------------------ */

export const FACILITIES = {
  /** Listed on the Google/Maps profile. */
  wheelchairAccess: true,
};

/* ------------------------------------------------------------------ */
/* Guest reviews — paste real reviews here (with permission)            */
/* ------------------------------------------------------------------ */

export const REVIEWS: { quote: string; author: string }[] = [];
