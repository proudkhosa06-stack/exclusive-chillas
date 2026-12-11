import {
  BOOKING_TIMES,
  BUSINESS,
  FACILITIES,
  GALLERY,
  HOURS,
  LOGO,
  MENU,
  MENU_GROUPS,
  NEXT_EVENT,
  PHOTOS,
  REVIEWS,
  REVIEW_URL,
  type DayHours,
  type MenuGroup,
  type MenuItem,
} from "@/lib/owner-content";

export { FACILITIES, GALLERY, HOURS, LOGO, MENU, NEXT_EVENT, PHOTOS, REVIEWS, REVIEW_URL };
export type { DayHours, MenuGroup, MenuItem };

/** Business basics. Edit the values in `src/lib/owner-content.ts`, not here. */
export const house = {
  ...BUSINESS,
  facebook: BUSINESS.facebook,
  maps: BUSINESS.maps,
  whatsapp: BUSINESS.phoneWa,
} as const;

export const menuGroups = MENU_GROUPS;
export const times = BOOKING_TIMES;

export function formatPrice(price: number | null): string | null {
  if (price === null || !Number.isFinite(price)) return null;
  return Number.isInteger(price) ? `R${price}` : `R${price.toFixed(2)}`;
}

/** WhatsApp link with a ready-typed message to the venue. */
export function whatsappText(text: string) {
  return `https://wa.me/${BUSINESS.phoneWa}?text=${encodeURIComponent(text)}`;
}

export function priceEnquiryHref(item: Pick<MenuItem, "name">) {
  return whatsappText(
    `Hi Exclusive Chillas — what is the price of the ${item.name}, and is it on today?`,
  );
}

/** Rows for the hours list: every confirmed day, plus one row for the rest. */
export function hoursRows(): { label: string; value: string; confirmed: boolean }[] {
  const confirmed = HOURS.filter((row) => row.hours);
  const rows: { label: string; value: string; confirmed: boolean }[] = confirmed.map((row) => ({
    label: row.day,
    value: row.hours as string,
    confirmed: true,
  }));
  if (confirmed.length < HOURS.length) {
    rows.push({
      label: confirmed.length > 0 ? "Other days" : "Every day",
      value: "Call or WhatsApp to confirm hours",
      confirmed: false,
    });
  }
  return rows;
}

/** schema.org openingHoursSpecification from confirmed "HH:MM–HH:MM" days only. */
export function openingHoursSpecification() {
  return HOURS.flatMap((row) => {
    const match = row.hours?.match(/^(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})$/);
    if (!match) return [];
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.day,
        opens: match[1],
        closes: match[2],
      },
    ];
  });
}

const DAY_ORDER = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function johannesburgParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { weekday: pick("weekday"), mins: Number(pick("hour")) * 60 + Number(pick("minute")) };
}

function toMinutes(value: string) {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

/**
 * Open/closed badge driven only by confirmed hours. Returns null while the
 * owner has not confirmed today's hours, so the site never guesses.
 */
export function houseStatus(date = new Date()): { open: boolean; label: string } | null {
  const { weekday, mins } = johannesburgParts(date);
  const todayIdx = DAY_ORDER.indexOf(weekday as (typeof DAY_ORDER)[number]);
  if (todayIdx < 0) return null;
  const yesterday = DAY_ORDER[(todayIdx + 6) % 7];

  // A late night that started yesterday may still be running.
  const prev = HOURS.find((row) => row.day === yesterday)?.hours?.match(
    /^(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})$/,
  );
  if (prev && toMinutes(prev[2]) <= toMinutes(prev[1]) && mins < toMinutes(prev[2])) {
    return { open: true, label: "Open now" };
  }

  const todayHours = HOURS.find((row) => row.day === weekday)?.hours;
  if (!todayHours) return null;
  if (/^closed$/i.test(todayHours)) return { open: false, label: "Closed today" };
  const match = todayHours.match(/^(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})$/);
  if (!match) return null;
  const start = toMinutes(match[1]);
  const end = toMinutes(match[2]);
  const open = end > start ? mins >= start && mins < end : mins >= start;
  return open
    ? { open: true, label: "Open now" }
    : { open: false, label: `Closed now · opens ${match[1]}` };
}

export type TableRequest = {
  kind: "table" | "event";
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
};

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
