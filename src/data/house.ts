export const house = {
  name: "Exclusive Chillas",
  line: "Where you experience an exclusive lifestyle.",
  phoneDisplay: "+27 64 960 4854",
  phoneTel: "+27649604854",
  whatsapp: "27649604854",
  email: "exclusivechillas@gmail.com",
  facebook: "https://www.facebook.com/p/Exclusive-Chillas-100085626499268/",
  maps: "https://maps.app.goo.gl/T19HmPstTKgnAmPo9",
  mix: "https://hearthis.at/mkclivesa/trust-your-ears-sundayservice-live-exclusive-chillas-vuwani-full-mix/",
  streets: "Nesengani Royal Street & D4 Road",
  village: "Avhatondwi Village, Vyeboom",
  region: "Vuwani · Thohoyandou · Limpopo",
} as const;

export const hours = [
  { day: "Monday", time: "Closed · private tables by call" },
  { day: "Tuesday – Thursday", time: "11:00 – 22:00" },
  { day: "Friday & Saturday", time: "11:00 – 02:00" },
  { day: "Sunday", time: "12:00 – late · Sunday Service" },
] as const;

export type MenuGroup = "fire" | "plates" | "glass";

export const menuGroups: { id: MenuGroup; label: string }[] = [
  { id: "fire", label: "From the fire" },
  { id: "plates", label: "Plates" },
  { id: "glass", label: "The glass" },
];

export const menu: { group: MenuGroup; name: string; detail: string; price: number }[] = [
  {
    group: "fire",
    name: "Wors & pap",
    detail: "Charred boerewors, white pap, chakalaka, atchar.",
    price: 65,
  },
  {
    group: "fire",
    name: "Quarter peri-peri",
    detail: "Chicken off the coals, pap or chips, house chilli.",
    price: 75,
  },
  {
    group: "fire",
    name: "Half chicken",
    detail: "The same bird, more of it. Pap, chips, or both.",
    price: 120,
  },
  {
    group: "fire",
    name: "Chops",
    detail: "Lamb chops, pap, a spoon of chakalaka.",
    price: 115,
  },
  {
    group: "fire",
    name: "Board for two",
    detail: "Wors, chops, chicken, pap, chakalaka, atchar, mielie.",
    price: 260,
  },
  {
    group: "plates",
    name: "Short rib",
    detail: "Slow, then finished on the fire. Charred mielie.",
    price: 155,
  },
  {
    group: "plates",
    name: "Oxtail",
    detail: "Braised until it gives, with pap and chakalaka.",
    price: 165,
  },
  {
    group: "plates",
    name: "Tshidzimba",
    detail: "Slow samp and sugar beans, a spoon of relish.",
    price: 70,
  },
  {
    group: "plates",
    name: "Peanut chicken",
    detail: "Morogo on the side. A Venda plate, not a trend.",
    price: 115,
  },
  {
    group: "plates",
    name: "House burger",
    detail: "Beef, smoky relish, chips.",
    price: 95,
  },
  {
    group: "plates",
    name: "Wings",
    detail: "Sticky peri-peri. Six pieces.",
    price: 85,
  },
  {
    group: "glass",
    name: "Castle or Black Label",
    detail: "Cold. The usual question, answered.",
    price: 30,
  },
  {
    group: "glass",
    name: "Savanna or Hunter’s",
    detail: "Dry or gold. Ask.",
    price: 35,
  },
  {
    group: "glass",
    name: "Marula & ginger",
    detail: "Short, cold, not sweet for the sake of it.",
    price: 55,
  },
  {
    group: "glass",
    name: "Amarula sour",
    detail: "The house sour. Citrus, not a dessert.",
    price: 60,
  },
  {
    group: "glass",
    name: "Citrus highball",
    detail: "Long glass, peel, plenty of ice.",
    price: 50,
  },
  {
    group: "glass",
    name: "Stoney, Coke, coffee",
    detail: "Or still water if the drive was long.",
    price: 20,
  },
];

export const times = [
  "12:00",
  "13:00",
  "14:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
] as const;

export const pictures = [
  {
    src: "/house/room.jpg",
    alt: "Dining room at Exclusive Chillas: clay walls, timber table, pap and peri-peri chicken.",
    caption: "The room",
  },
  {
    src: "/house/board.jpg",
    alt: "Braai board with boerewors, peri-peri chicken, pap, chakalaka and mielie.",
    caption: "The board",
  },
  {
    src: "/house/glass.jpg",
    alt: "An amber citrus cocktail on dark timber against a clay wall.",
    caption: "The glass",
  },
  {
    src: "/house/floor.jpg",
    alt: "Night on the veranda, a small crowd and a DJ booth under warm lights.",
    caption: "The floor",
  },
  {
    src: "/house/road.jpg",
    alt: "Red-earth road in Venda leading to the clay pavilion at Exclusive Chillas.",
    caption: "The road in",
  },
] as const;

export type TableRequest = {
  kind: "table" | "event";
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function johannesburgParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = pick("weekday").slice(0, 3) as (typeof WEEKDAYS)[number];
  const mins = Number(pick("hour")) * 60 + Number(pick("minute"));
  return { weekday, mins };
}

function between(mins: number, start: number, end: number) {
  return mins >= start && mins < end;
}

export function houseStatus(date = new Date()): { open: boolean; label: string } {
  const { weekday, mins } = johannesburgParts(date);
  const late =
    (weekday === "Sat" && mins < 120) || (weekday === "Sun" && mins < 120);

  if (late) return { open: true, label: "Open · the floor is still on" };
  if (weekday === "Mon") return { open: false, label: "Closed Monday · call for a private table" };
  if (weekday === "Sun") {
    return between(mins, 12 * 60, 24 * 60)
      ? { open: true, label: "Open · Sunday Service" }
      : { open: false, label: "Closed · Sunday Service from 12:00" };
  }
  if (weekday === "Fri" || weekday === "Sat") {
    return between(mins, 11 * 60, 24 * 60)
      ? { open: true, label: "Open now" }
      : { open: false, label: "Closed · doors at 11:00" };
  }
  return between(mins, 11 * 60, 22 * 60)
    ? { open: true, label: "Open now" }
    : { open: false, label: mins < 11 * 60 ? "Closed · doors at 11:00" : "Closed for the night" };
}

export function todayInJohannesburg(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Johannesburg",
  }).format(date);
}

export function requestMessage(request: TableRequest) {
  const kind = request.kind === "event" ? "Event enquiry" : "Table request";
  return [
    `${kind} — Exclusive Chillas`,
    `Name: ${request.name}`,
    `Phone: ${request.phone}`,
    `Date: ${request.date}`,
    `Time: ${request.time}`,
    `Guests: ${request.guests}`,
    `Note: ${request.note || "—"}`,
  ].join("\n");
}

export function whatsappHref(request: TableRequest) {
  return `https://wa.me/${house.whatsapp}?text=${encodeURIComponent(requestMessage(request))}`;
}
