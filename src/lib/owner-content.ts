/**
 * OWNER CONTENT — the one file to edit when the owner's details change.
 *
 * VERIFIED from the venue's Google Maps profile, Facebook page and its own
 * printed menu card: phones, email, address, opening hours, rating, price
 * range, photos, and the menu items and prices. Anything not confirmed is
 * `null` / empty so the site shows clean fallback wording instead of guesses.
 * See OWNER_CONTENT_CHECKLIST.md.
 */

/* ------------------------------------------------------------------ */
/* Business basics                                                      */
/* ------------------------------------------------------------------ */

export const BUSINESS = {
  name: "Exclusive Chillas",
  short: "Chillas",
  line: "Where you experience an exclusive lifestyle.",
  type: "Restaurant, lounge and shisanyama",
  /** Google Maps profile. */
  rating: "4.4",
  ratingCount: 108,
  priceRange: "R200–R700 per person",
  facebookFollowers: "45K",
  postalCode: "0950",
  plusCode: "VC93+88 Vyeboom",
  /** Primary number on the Google Maps profile — used for "Call". */
  phoneDisplay: "+27 79 775 3675",
  phoneTel: "+27797753675",
  /** Number listed on Facebook — used for WhatsApp. */
  phoneWaDisplay: "+27 64 960 4854",
  phoneWaTel: "+27649604854",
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
  hero: {
    src: "/images/hero-exterior-night.webp",
    alt: "Exclusive Chillas at night: a two-storey building lit with blue LED strips, an outdoor staircase and warm light glowing from the ground-floor dining area.",
  },
  room: {
    src: "/images/bar.webp",
    alt: "The indoor bar at Exclusive Chillas: a wooden counter with white bar stools, a lit bottle shelf and a drinks fridge.",
    caption: "The bar",
  },
  board: {
    src: "/images/food-platter.webp",
    alt: "A plate of grilled, sauced meat with yellow rice and two sauces in a split bowl, served with a grapetiser.",
    caption: "From the kitchen",
  },
  floor: {
    src: "/images/aerial-venue.webp",
    alt: "Aerial view at dusk of the Exclusive Chillas venue: a two-level deck with blue umbrellas, red carpet entrance and guests seated at tables.",
    caption: "The venue from above",
  },
  road: {
    src: "/images/rooftop-deck.webp",
    alt: "The rooftop deck at Exclusive Chillas with grey cushioned timber lounge seating on artificial grass and blue umbrellas.",
    caption: "The rooftop deck",
  },
};

/** Extra gallery photos. While empty, the Pictures section is hidden. */
export const GALLERY: Photo[] = [
  {
    src: "/images/food-wings.webp",
    alt: "Grilled peri-peri chicken pieces on a white plate with a bowl of chips.",
    caption: "Grilled chicken and chips",
  },
  {
    src: "/images/food-ribs.webp",
    alt: "A sharing plate of sticky grilled ribs and chicken with two bowls of tomato and pepper relish.",
    caption: "Sharing plate",
  },
  {
    src: "/images/food-pap-stew.webp",
    alt: "Two plates of yellow rice, grilled chicken, beans and a tomato stew, with sauce bottles on a timber table.",
    caption: "Rice, stew and grilled chicken",
  },
];

/* ------------------------------------------------------------------ */
/* Menu — set `price` (rand) to show it                                 */
/* ------------------------------------------------------------------ */

export type MenuGroup = "sandwiches" | "burgers" | "salads" | "platters" | "mains" | "sauces";

export const MENU_GROUPS: { id: MenuGroup; label: string }[] = [
  { id: "mains", label: "Main meals" },
  { id: "platters", label: "Meat lovers platters" },
  { id: "burgers", label: "Burgers with chips" },
  { id: "sandwiches", label: "Sandwiches with chips" },
  { id: "salads", label: "Salads" },
  { id: "sauces", label: "Sauces" },
];

export type MenuItem = { group: MenuGroup; name: string; detail: string; price: number | null };

/** Items and prices transcribed from the venue's printed menu card. Confirm they are current. */
export const MENU: MenuItem[] = [
  { group: "mains", name: "Magulu", detail: "With side.", price: 70 },
  { group: "mains", name: "Beef stew", detail: "With side.", price: 75 },
  { group: "mains", name: "Lamb stew", detail: "With side.", price: 80 },
  { group: "mains", name: "Mukokoroshi", detail: "With side.", price: 60 },
  { group: "mains", name: "Chicken wings", detail: "With side.", price: 60 },
  { group: "mains", name: "Full chicken", detail: "With side.", price: 160 },
  { group: "mains", name: "Half chicken", detail: "With side.", price: 95 },
  { group: "mains", name: "Quarter chicken", detail: "With side.", price: 70 },
  { group: "mains", name: "Pork chops (400g)", detail: "With side and sauce.", price: 120 },
  { group: "mains", name: "Pork ribs (400g)", detail: "With side.", price: 170 },
  { group: "mains", name: "Pork ribs (800g)", detail: "With side.", price: 300 },
  { group: "mains", name: "T-bone steak (500g)", detail: "With side and sauce.", price: 250 },
  { group: "mains", name: "Lamb chop (400g)", detail: "With side and sauce.", price: 260 },
  { group: "mains", name: "Grilled or fried hake", detail: "With side and sauce.", price: 110 },
  { group: "platters", name: "Platter for 2", detail: "Meat lovers platter.", price: 220 },
  { group: "platters", name: "Platter for 4", detail: "Meat lovers platter.", price: 420 },
  { group: "burgers", name: "Beef patty burger", detail: "With chips.", price: 70 },
  { group: "burgers", name: "Pork rib burger", detail: "With chips.", price: 85 },
  { group: "burgers", name: "Chicken burger", detail: "With chips.", price: 70 },
  { group: "burgers", name: "Vegetarian burger", detail: "With chips.", price: 65 },
  { group: "burgers", name: "Exclusive burger", detail: "With chips.", price: 90 },
  {
    group: "sandwiches",
    name: "Shredded chicken breast / chicken chunks",
    detail: "With chips.",
    price: 45,
  },
  { group: "sandwiches", name: "Shredded beef / beef chunks", detail: "With chips.", price: 50 },
  { group: "sandwiches", name: "Beef patty", detail: "With chips.", price: 45 },
  { group: "sandwiches", name: "Double cheese", detail: "With chips.", price: 40 },
  { group: "sandwiches", name: "Ham and cheese", detail: "With chips.", price: 40 },
  { group: "salads", name: "Chicken salad", detail: "", price: 60 },
  { group: "salads", name: "Greek salad", detail: "", price: 50 },
  { group: "salads", name: "Green salad", detail: "", price: 45 },
  { group: "sauces", name: "Mushroom sauce", detail: "", price: 20 },
  { group: "sauces", name: "Peri-peri sauce", detail: "", price: 20 },
  { group: "sauces", name: "Garlic sauce", detail: "", price: 20 },
  { group: "sauces", name: "Butter sauce", detail: "", price: 20 },
  { group: "sauces", name: "White sauce", detail: "", price: 20 },
  { group: "sauces", name: "Pepper sauce", detail: "", price: 20 },
];

/* ------------------------------------------------------------------ */
/* Opening hours — "HH:MM–HH:MM" (end may be after midnight), "Closed"  */
/* or null while still to be confirmed.                                 */
/* ------------------------------------------------------------------ */

export type Day =
  "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
export type DayHours = { day: Day; hours: string | null };

/** Verified on Google Maps. "00:00" means midnight. */
export const HOURS: DayHours[] = [
  { day: "Monday", hours: "09:00–21:00" },
  { day: "Tuesday", hours: "09:00–21:00" },
  { day: "Wednesday", hours: "09:00–21:00" },
  { day: "Thursday", hours: "09:00–00:00" },
  { day: "Friday", hours: "09:00–00:00" },
  { day: "Saturday", hours: "06:00–00:00" },
  { day: "Sunday", hours: "06:00–00:00" },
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
  /** Listed by the venue on Google Maps / Facebook. */
  carWash: true,
};

/* ------------------------------------------------------------------ */
/* Guest reviews — paste real reviews here (with permission)            */
/* ------------------------------------------------------------------ */

export const REVIEWS: { quote: string; author: string }[] = [];
