import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Clock3, MapPin, Menu, X } from "lucide-react";
import {
  FACILITIES,
  GALLERY,
  LOGO,
  MENU,
  NEXT_EVENT,
  PHOTOS,
  REVIEWS,
  REVIEW_URL,
  formatPrice,
  house,
  houseStatus,
  hoursRows,
  menuGroups,
  openingHoursSpecification,
  priceEnquiryHref,
  requestMessage,
  times,
  todayInJohannesburg,
  whatsappHref,
  whatsappText,
  type MenuGroup,
  type TableRequest,
} from "@/data/house";

const pictures = GALLERY;
const hours = hoursRows();
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(house.mapEmbedQuery)}&z=15&output=embed`;

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: house.name,
  description: house.line,
  url: `${house.publicUrl}/`,
  image: `${house.publicUrl}/og.jpg`,
  telephone: [house.phoneTel, house.phoneWaTel],
  priceRange: house.priceRange,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: house.rating,
    reviewCount: house.ratingCount,
    bestRating: "5",
  },
  email: house.email,
  hasMap: house.maps,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${house.streets}, ${house.village}`,
    addressLocality: house.locality,
    postalCode: house.postalCode,
    addressRegion: house.regionName,
    addressCountry: house.country,
  },
  ...(house.geo
    ? {
        geo: {
          "@type": "GeoCoordinates",
          latitude: house.geo.lat,
          longitude: house.geo.lng,
        },
      }
    : {}),
  openingHoursSpecification: openingHoursSpecification(),
  sameAs: [house.facebook, house.maps],
};

const REQUEST_KEY = "exclusive-chillas-request";

const links = [
  { href: "#house", label: "House" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#floor", label: "Floor" },
  { href: "#visit", label: "Visit" },
];

export function HousePage() {
  const [solid, setSolid] = useState(false);
  const [openNav, setOpenNav] = useState(false);
  const [status, setStatus] = useState(() => houseStatus());
  const [group, setGroup] = useState<MenuGroup>("mains");
  const [photo, setPhoto] = useState<number | null>(null);
  const [request, setRequest] = useState<TableRequest | null>(null);
  const [form, setForm] = useState<TableRequest>({
    kind: "table",
    name: "",
    phone: "",
    date: todayInJohannesburg(),
    time: "18:00",
    guests: "2",
    note: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () => setStatus(houseStatus());
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REQUEST_KEY);
      if (saved) setRequest(JSON.parse(saved) as TableRequest);
    } catch {
      /* a bad local note should not block the page */
    }
  }, []);

  useEffect(() => {
    if (photo === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhoto(null);
      if (event.key === "ArrowRight")
        setPhoto((index) => (index === null ? index : (index + 1) % pictures.length));
      if (event.key === "ArrowLeft") {
        setPhoto((index) =>
          index === null ? index : (index - 1 + pictures.length) % pictures.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo]);

  const dishes = useMemo(() => MENU.filter((item) => item.group === group), [group]);
  const today = todayInJohannesburg();

  function submit(event: FormEvent) {
    event.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.replace(/\s+/g, "");
    const note = form.note.trim();
    if (name.length < 2) {
      setError("Leave a name the house can ask for.");
      return;
    }
    if (!/^(?:\+?27|0)\d{9}$/.test(phone)) {
      setError("Use a South African number, like 072 123 4567.");
      return;
    }
    if (!form.date || form.date < today) {
      setError("Pick today or a night still ahead.");
      return;
    }
    const next: TableRequest = { ...form, name, phone, note };
    setError("");
    setRequest(next);
    setSent(true);
    localStorage.setItem(REQUEST_KEY, JSON.stringify(next));
    window.open(whatsappHref(next), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="bg-paper pb-14 text-ink md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          solid || openNav ? "border-b border-line bg-paper text-ink" : "text-paper"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <a href="#top" className="flex min-h-11 items-center gap-3">
            {LOGO ? (
              <img src={LOGO.src} alt={LOGO.alt} className="size-9 object-contain" />
            ) : (
              <span className="font-display text-xl leading-none">EC</span>
            )}
            <span className="hidden text-sm font-medium sm:inline">Exclusive Chillas</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="House">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#reserve" className={`btn ${solid || openNav ? "btn-clay" : "btn-paper"}`}>
              Reserve
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center md:hidden"
              aria-expanded={openNav}
              aria-label={openNav ? "Close menu" : "Open menu"}
              onClick={() => setOpenNav((value) => !value)}
            >
              {openNav ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {openNav ? (
          <nav
            className="flex max-h-[calc(100svh-4.5rem)] flex-col overflow-y-auto border-t border-line bg-paper px-5 py-3 text-ink md:hidden"
            aria-label="House mobile"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center text-lg"
                onClick={() => setOpenNav(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="relative min-h-svh text-paper">
          {PHOTOS.hero ? (
            <>
              <img
                src={PHOTOS.hero.src}
                alt={PHOTOS.hero.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 hero-scrim" />
            </>
          ) : (
            <div className="absolute inset-0 bg-ink" />
          )}
          <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pt-28 pb-10">
            <p className="kicker text-paper/80">Vyeboom · Vuwani · Venda</p>
            <h1 className="display mt-4">
              Exclusive
              <span className="display-soft">Chillas</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-paper/90">
              Restaurant, lounge and shisanyama on Nesengani Royal Street, Vyeboom. Dine in or take
              away.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#reserve" className="btn btn-clay">
                Reserve a table
              </a>
              <a href="#kitchen" className="btn btn-line">
                See the kitchen
              </a>
            </div>
            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-paper/80">
              {status ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className={`size-2 rounded-full ${status.open ? "bg-clay" : "bg-paper/50"}`}
                  />
                  {status.label}
                </span>
              ) : null}
              <span>{house.streets}</span>
              <a
                href={`tel:${house.phoneTel}`}
                className="underline decoration-paper/40 underline-offset-4"
              >
                {house.phoneDisplay}
              </a>
              <a
                href={house.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-paper/40 underline-offset-4"
              >
                ★ {house.rating} · {house.ratingCount} Google reviews
              </a>
            </p>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
            {[
              ["Dine-in & takeaway", `${house.type}. ${house.priceRange}.`],
              ["The floor", "Deep house nights and live Sunday Service sets."],
              [
                "On site",
                [
                  FACILITIES.wheelchairAccess ? "Wheelchair access." : "",
                  FACILITIES.carWash ? "Car wash." : "",
                  "Call if you need a table close.",
                ]
                  .filter(Boolean)
                  .join(" "),
              ],
            ].map(([title, copy]) => (
              <p key={title}>
                <span className="block font-medium">{title}</span>
                <span className="text-stone">{copy}</span>
              </p>
            ))}
          </div>
        </section>

        <section
          id="house"
          className={`scroll-mt-24 mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:py-28 ${
            PHOTOS.room ? "md:grid-cols-2" : ""
          }`}
        >
          <div>
            <p className="kicker text-clay">The house</p>
            <h2 className="headline mt-3">An exclusive lifestyle, said without the neon.</h2>
            <p className="mt-6 text-lg text-ink-soft">
              {house.line} Exclusive Chillas is a restaurant in {house.village} (Vuwani), on{" "}
              {house.streets}. Eat first. Stay if the floor is live.
            </p>
            <p className="mt-4 text-ink-soft">
              Message or call before you travel if you would like to ask about a table.
            </p>
          </div>
          {PHOTOS.room ? (
            <figure>
              <img
                src={PHOTOS.room.src}
                alt={PHOTOS.room.alt}
                loading="lazy"
                className="aspect-3/2 w-full rounded-card object-cover"
              />
              {PHOTOS.room.caption ? (
                <figcaption className="mt-3 text-sm text-stone">{PHOTOS.room.caption}</figcaption>
              ) : null}
            </figure>
          ) : null}
        </section>

        <section id="kitchen" className="scroll-mt-24 border-t border-line bg-paper-deep/60">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="kicker text-clay">The kitchen</p>
              <h2 className="headline mt-3">Come for a meal. Stay for a drink.</h2>
              <p className="mt-5 text-ink-soft">
                Prices from the house menu card. Message on WhatsApp to confirm what is on today,
                especially before a long drive.
              </p>
              {PHOTOS.board ? (
                <img
                  src={PHOTOS.board.src}
                  alt={PHOTOS.board.alt}
                  loading="lazy"
                  className="mt-8 aspect-4/3 w-full rounded-card object-cover"
                />
              ) : null}
            </div>
            <div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu">
                {menuGroups.map((item) => {
                  const active = item.id === group;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`btn ${active ? "btn-clay" : "btn-ink"}`}
                      onClick={() => setGroup(item.id)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <ul className="mt-8 divide-y divide-line">
                {dishes.map((dish) => (
                  <li key={dish.name} className="flex items-start justify-between gap-6 py-5">
                    <div>
                      <p className="font-medium">{dish.name}</p>
                      {dish.detail ? (
                        <p className="mt-1 text-sm text-stone">{dish.detail}</p>
                      ) : null}
                    </div>
                    {formatPrice(dish.price) ? (
                      <p className="font-display text-2xl tabular-nums tracking-tight">
                        {formatPrice(dish.price)}
                      </p>
                    ) : (
                      <a
                        href={priceEnquiryHref(dish)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 pt-1 text-sm text-stone underline decoration-line underline-offset-4"
                      >
                        Ask for price
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="floor" className="scroll-mt-24 bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="kicker text-paper/70">The floor</p>
              <h2 className="headline mt-3">Sunday Service, and the nights that get named.</h2>
              <p className="mt-6 text-paper/80">
                Deep house nights and Sunday Service. Trust Your Ears recorded a live Sunday Service
                here — long sets from Bobbie Manglez, M.K Clive, 2 Idiots of House, Sticky D,
                Stambodeejay and Sul Calu.
              </p>
              <a
                href={house.mix}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-paper/40 underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                Listen to a Sunday
                <ArrowUpRight className="size-4" />
              </a>
              {NEXT_EVENT.show ? (
                <article className="mt-10 rounded-card border border-paper/15 p-6">
                  <p className="kicker text-clay">Coming up</p>
                  <h3 className="font-display mt-3 text-4xl tracking-tight">{NEXT_EVENT.name}</h3>
                  <p className="mt-3 text-paper/80">
                    {NEXT_EVENT.when}. {NEXT_EVENT.detail}
                  </p>
                  <a
                    href={whatsappText(
                      `Hi Exclusive Chillas — I would like details about ${NEXT_EVENT.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-paper mt-6"
                  >
                    Ask the house
                  </a>
                </article>
              ) : null}
            </div>
            {PHOTOS.floor ? (
              <figure>
                <img
                  src={PHOTOS.floor.src}
                  alt={PHOTOS.floor.alt}
                  loading="lazy"
                  className="aspect-video w-full rounded-card object-cover"
                />
                {PHOTOS.floor.caption ? (
                  <figcaption className="mt-3 text-sm text-paper/60">
                    {PHOTOS.floor.caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </div>
        </section>

        {pictures.length > 0 ? (
          <section className="mx-auto max-w-6xl px-5 py-20 md:py-28" aria-label="Pictures">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="kicker text-clay">Pictures</p>
                <h2 className="headline mt-3">Around the house.</h2>
              </div>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {pictures.map((picture, index) => (
                <li key={picture.src}>
                  <button
                    type="button"
                    className="group block w-full text-left"
                    onClick={() => setPhoto(index)}
                  >
                    <img
                      src={picture.src}
                      alt={picture.alt}
                      loading="lazy"
                      className="aspect-4/3 w-full rounded-card object-cover"
                    />
                    <span className="mt-2 block text-sm text-stone">{picture.caption}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section
          id="reviews"
          className="mx-auto max-w-6xl px-5 py-20 md:py-28"
          aria-label="Google rating"
        >
          <p className="kicker text-clay">On Google</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <h2 className="headline">
              {house.rating} ★
              <span className="display-soft block text-2xl sm:text-3xl">
                from {house.ratingCount} Google reviews
              </span>
            </h2>
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Leave a Google review
            </a>
          </div>
          <p className="mt-4 text-sm text-stone">
            {house.facebookFollowers} people follow Exclusive Chillas on Facebook.
          </p>
          {REVIEWS.length > 0 ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <li
                  key={`${review.author}-${review.quote}`}
                  className="rounded-card border border-line p-6"
                >
                  <p className="font-display text-2xl leading-snug">“{review.quote}”</p>
                  <p className="mt-5 text-sm text-stone">{review.author}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section id="visit" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="kicker text-clay">Visit</p>
              <h2 className="headline mt-3">Nesengani Royal Street & D4.</h2>
              <p className="mt-5 flex items-start gap-3 text-ink-soft">
                <MapPin className="mt-1 size-5 shrink-0" aria-hidden />
                <span>
                  {house.streets}
                  <br />
                  {house.village}
                  <br />
                  {house.region}
                </span>
              </p>
              <p className="mt-4 flex items-start gap-3 text-ink-soft">
                <Clock3 className="mt-1 size-5 shrink-0" aria-hidden />
                <span>
                  {status ? `${status.label}. ` : ""}
                  Hours can change on event nights, so call to confirm if you are travelling far.
                </span>
              </p>
              <ul className="mt-8 divide-y divide-line">
                {hours.map((row) => (
                  <li key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                    <span>{row.label}</span>
                    <span className="text-right text-stone">{row.value}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={house.maps} className="btn btn-ink" target="_blank" rel="noreferrer">
                  Directions
                  <ArrowUpRight className="size-4" />
                </a>
                <a href={`tel:${house.phoneTel}`} className="btn btn-ink">
                  Call {house.phoneDisplay}
                </a>
                <a
                  href={whatsappText("Hi Exclusive Chillas — I would like to ask about a table.")}
                  className="btn btn-ink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {house.phoneWaDisplay}
                </a>
              </div>
              {PHOTOS.road ? (
                <img
                  src={PHOTOS.road.src}
                  alt={PHOTOS.road.alt}
                  loading="lazy"
                  className="mt-10 aspect-3/2 w-full rounded-card object-cover"
                />
              ) : null}
              <iframe
                title="Exclusive Chillas on Google Maps"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-10 h-72 w-full rounded-card border border-line"
              />
            </div>

            <div id="reserve" className="scroll-mt-28">
              <p className="kicker text-clay">Reserve</p>
              <h2 className="headline mt-3">Hold a table. The house confirms.</h2>
              <p className="mt-4 text-ink-soft">
                This writes a note on your phone and opens WhatsApp to {house.phoneWaDisplay}.
                Nothing is booked until they reply.
              </p>
              <form className="mt-8 grid gap-3" onSubmit={submit}>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Request type">
                  {(
                    [
                      ["table", "A table"],
                      ["event", "An event"],
                    ] as const
                  ).map(([kind, label]) => (
                    <button
                      key={kind}
                      type="button"
                      aria-pressed={form.kind === kind}
                      className={`btn ${form.kind === kind ? "btn-clay" : "btn-ink"}`}
                      onClick={() => setForm((current) => ({ ...current, kind }))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label className="grid gap-1 text-sm">
                  Name
                  <input
                    className="field"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Phone
                  <input
                    className="field"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="064 000 0000"
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="grid gap-1 text-sm">
                    Date
                    <input
                      className="field"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(event) => setForm({ ...form, date: event.target.value })}
                    />
                  </label>
                  <label className="grid gap-1 text-sm">
                    Time
                    <select
                      className="field"
                      value={form.time}
                      onChange={(event) => setForm({ ...form, time: event.target.value })}
                    >
                      {times.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1 text-sm">
                    Guests
                    <select
                      className="field"
                      value={form.guests}
                      onChange={(event) => setForm({ ...form, guests: event.target.value })}
                    >
                      {Array.from({ length: 12 }, (_, index) => String(index + 1)).map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="grid gap-1 text-sm">
                  Note
                  <textarea
                    className="field"
                    value={form.note}
                    placeholder={
                      form.kind === "event"
                        ? "Occasion, and how you want the night."
                        : "A corner, a birthday, a board for two."
                    }
                    onChange={(event) => setForm({ ...form, note: event.target.value })}
                  />
                </label>
                {error ? <p className="text-sm text-clay-deep">{error}</p> : null}
                <button type="submit" className="btn btn-clay">
                  Request on WhatsApp
                </button>
              </form>
              {sent && request ? (
                <div className="mt-6 rounded-card border border-line bg-paper-deep p-5">
                  <p className="font-medium">Request ready for the house.</p>
                  <p className="mt-2 text-sm text-stone whitespace-pre-line">
                    {requestMessage(request)}
                  </p>
                  <a
                    href={whatsappHref(request)}
                    className="btn btn-ink mt-4"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open WhatsApp again
                  </a>
                </div>
              ) : request ? (
                <p className="mt-6 text-sm text-stone">
                  Last note on this phone: {request.name}, {request.date} at {request.time}.
                </p>
              ) : null}
              <p className="mt-6 text-sm text-stone">
                <a
                  className="underline decoration-line underline-offset-4"
                  href={`mailto:${house.email}`}
                >
                  {house.email}
                </a>
                <span> · </span>
                <a
                  className="underline decoration-line underline-offset-4"
                  href={house.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-4xl tracking-tight">
              Exclusive <span className="italic">Chillas</span>
            </p>
            <p className="mt-2 max-w-sm text-sm text-paper/70">
              {house.village}. {house.line}
            </p>
          </div>
          <p className="text-sm text-paper/70">
            <a href={`tel:${house.phoneTel}`}>{house.phoneDisplay}</a>
            <br />
            <a href={`tel:${house.phoneWaTel}`}>{house.phoneWaDisplay}</a> (WhatsApp)
            <br />
            <a href={`mailto:${house.email}`}>{house.email}</a>
            <br />
            <a href={house.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            {" · "}
            <a href={house.maps} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-paper/15 bg-ink md:hidden">
        <div className="grid grid-cols-2">
          <a
            href={`tel:${house.phoneTel}`}
            className="inline-flex h-14 items-center justify-center text-sm text-paper"
          >
            Call
          </a>
          <a
            href={whatsappText("Hi Exclusive Chillas — I would like to ask about a table.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center border-l border-paper/20 text-sm text-paper"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {photo !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={pictures[photo].caption}
          onClick={() => setPhoto(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 inline-flex size-11 items-center justify-center text-paper"
            aria-label="Close picture"
            onClick={() => setPhoto(null)}
          >
            <X />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={pictures[photo].src}
              alt={pictures[photo].alt}
              className="lightbox-img w-full object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-paper/80">
              {pictures[photo].caption}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
