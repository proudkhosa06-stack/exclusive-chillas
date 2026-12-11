import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Clock3, MapPin, Menu, X } from "lucide-react";
import {
  house,
  houseStatus,
  hours,
  menu,
  menuGroups,
  pictures,
  requestMessage,
  times,
  todayInJohannesburg,
  whatsappHref,
  type MenuGroup,
  type TableRequest,
} from "@/data/house";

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
  const [group, setGroup] = useState<MenuGroup>("fire");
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
      if (event.key === "ArrowRight") setPhoto((index) => (index === null ? index : (index + 1) % pictures.length));
      if (event.key === "ArrowLeft") {
        setPhoto((index) => (index === null ? index : (index - 1 + pictures.length) % pictures.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo]);

  const dishes = useMemo(() => menu.filter((item) => item.group === group), [group]);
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
      setError("Use a South African number, like 064 960 4854.");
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
    <div className="bg-paper text-ink">
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          solid || openNav ? "border-b border-line bg-paper/95 text-ink backdrop-blur" : "text-paper"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <a href="#top" className="flex min-h-11 items-center gap-3">
            <span className="font-display text-xl leading-none">EC</span>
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
          <nav className="flex flex-col border-t border-line px-5 py-3 md:hidden" aria-label="House mobile">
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
          <img
            src="/house/hero.jpg"
            alt="Dusk at Exclusive Chillas, a clay pavilion with a timber veranda in rural Venda."
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 hero-scrim" />
          <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pt-28 pb-10">
            <p className="kicker text-paper/80">Vyeboom · Vuwani · Venda</p>
            <h1 className="display mt-4">
              Exclusive
              <span className="display-soft">Chillas</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-paper/90">
              Restaurant on Nesengani Royal Street. Deep house when the veranda opens.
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
              <span className="inline-flex items-center gap-2">
                <span className={`size-2 rounded-full ${status.open ? "bg-clay" : "bg-paper/50"}`} />
                {status.label}
              </span>
              <span>{house.streets}</span>
              <a href={`tel:${house.phoneTel}`} className="underline decoration-paper/40 underline-offset-4">
                {house.phoneDisplay}
              </a>
            </p>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
            {[
              ["Dine-in", "Kitchen on the coals, tables on the veranda."],
              ["The floor", "Deep house. Sunday Service already lives here."],
              ["Access", "Wheelchair access. Call if you need the table close."],
            ].map(([title, copy]) => (
              <p key={title}>
                <span className="block font-medium">{title}</span>
                <span className="text-stone">{copy}</span>
              </p>
            ))}
          </div>
        </section>

        <section id="house" className="scroll-mt-24 mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="kicker text-clay">The house</p>
            <h2 className="headline mt-3">An exclusive lifestyle, said without the neon.</h2>
            <p className="mt-6 text-lg text-ink-soft">
              {house.line} That is the line they use, and the place matches it: a clay pavilion on the D4,
              between the village and a long night. Eat first. Stay if the floor is live.
            </p>
            <p className="mt-4 text-ink-soft">
              People drive in from Thohoyandou, Giyani and Louis Trichardt. The house is in Avhatondwi,
              Vyeboom — Vuwani, not a mall. Come hungry, and message before you leave town if you want the
              board held.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                ["29 km", "Thohoyandou"],
                ["37 km", "Giyani"],
                ["52 km", "Louis Trichardt"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl tracking-tight">{value}</dt>
                  <dd className="text-sm text-stone">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure>
            <img
              src="/house/room.jpg"
              alt="Clay-walled dining room with pap and peri-peri chicken on a timber table."
              className="aspect-3/2 w-full rounded-card object-cover"
            />
            <figcaption className="mt-3 text-sm text-stone">The room, after the light goes.</figcaption>
          </figure>
        </section>

        <section id="kitchen" className="scroll-mt-24 border-t border-line bg-paper-deep/60">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="kicker text-clay">The kitchen</p>
              <h2 className="headline mt-3">Fire first. Plates after.</h2>
              <p className="mt-5 text-ink-soft">
                A working house list, priced for Vuwani — not Sandton. The coals decide what is actually on.
                WhatsApp before a long drive.
              </p>
              <img
                src="/house/board.jpg"
                alt="Braai board with wors, peri-peri chicken, pap, chakalaka and a charred mielie."
                className="mt-8 aspect-4/3 w-full rounded-card object-cover"
              />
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
                      <p className="mt-1 text-sm text-stone">{dish.detail}</p>
                    </div>
                    <p className="font-display text-2xl tabular-nums tracking-tight">R{dish.price}</p>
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
                Deep house on the veranda. Trust Your Ears recorded Sunday Service here — long sets from
                Bobbie Manglez, M.K Clive, 2 Idiots of House, Sticky D, Stambodeejay and Sul Calu.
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
              <article className="mt-10 rounded-card border border-paper/15 p-6">
                <p className="kicker text-clay">Next named night</p>
                <h3 className="font-display mt-3 text-4xl tracking-tight">Ghetto Party</h3>
                <p className="mt-3 text-paper/80">
                  26 December 2026 · doors 18:00 · concert. Tickets R70–R250. The village does not do this
                  quietly.
                </p>
                <a href="#reserve" className="btn btn-paper mt-6">
                  Ask the house
                </a>
              </article>
            </div>
            <figure>
              <img
                src="/house/floor.jpg"
                alt="A small crowd on the night veranda, warm lights, DJ booth in shadow."
                className="aspect-video w-full rounded-card object-cover"
              />
              <figcaption className="mt-3 text-sm text-paper/60">The floor, when it is actually a night.</figcaption>
            </figure>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 md:py-28" aria-label="Pictures">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="kicker text-clay">Pictures</p>
              <h2 className="headline mt-3">Clay, timber, fire.</h2>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pictures.map((picture, index) => (
              <li key={picture.src} className={index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
                <button
                  type="button"
                  className="group block w-full text-left"
                  onClick={() => setPhoto(index)}
                >
                  <img
                    src={picture.src}
                    alt={picture.alt}
                    className="aspect-4/3 w-full rounded-card object-cover"
                  />
                  <span className="mt-2 block text-sm text-stone">{picture.caption}</span>
                </button>
              </li>
            ))}
          </ul>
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
                <span>{status.label}. Live nights run long — call if you are coming after ten.</span>
              </p>
              <ul className="mt-8 divide-y divide-line">
                {hours.map((row) => (
                  <li key={row.day} className="flex items-baseline justify-between gap-4 py-3">
                    <span>{row.day}</span>
                    <span className="text-right text-stone">{row.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={house.maps} className="btn btn-ink" target="_blank" rel="noreferrer">
                  Directions
                  <ArrowUpRight className="size-4" />
                </a>
                <a href={`tel:${house.phoneTel}`} className="btn btn-ink">
                  {house.phoneDisplay}
                </a>
              </div>
              <img
                src="/house/road.jpg"
                alt="Red-earth road through acacia toward the clay restaurant in Venda."
                className="mt-10 aspect-3/2 w-full rounded-card object-cover"
              />
            </div>

            <div id="reserve" className="scroll-mt-28">
              <p className="kicker text-clay">Reserve</p>
              <h2 className="headline mt-3">Hold a table. The house confirms.</h2>
              <p className="mt-4 text-ink-soft">
                This writes a note on your phone and opens WhatsApp to {house.phoneDisplay}. Nothing is booked
                until they reply.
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
                    placeholder={form.kind === "event" ? "Occasion, and how you want the night." : "A corner, a birthday, a board for two."}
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
                  <p className="mt-2 text-sm text-stone whitespace-pre-line">{requestMessage(request)}</p>
                  <a href={whatsappHref(request)} className="btn btn-ink mt-4" target="_blank" rel="noreferrer">
                    Open WhatsApp again
                  </a>
                </div>
              ) : request ? (
                <p className="mt-6 text-sm text-stone">
                  Last note on this phone: {request.name}, {request.date} at {request.time}.
                </p>
              ) : null}
              <p className="mt-6 text-sm text-stone">
                <a className="underline decoration-line underline-offset-4" href={`mailto:${house.email}`}>
                  {house.email}
                </a>
                <span> · </span>
                <a className="underline decoration-line underline-offset-4" href={house.facebook} target="_blank" rel="noreferrer">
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
            {house.phoneDisplay}
            <br />
            {house.email}
          </p>
        </div>
      </footer>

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
            <img src={pictures[photo].src} alt={pictures[photo].alt} className="lightbox-img w-full object-contain" />
            <figcaption className="mt-3 text-center text-sm text-paper/80">{pictures[photo].caption}</figcaption>
          </figure>
        </div>
      ) : null}
    </div>
  );
}
