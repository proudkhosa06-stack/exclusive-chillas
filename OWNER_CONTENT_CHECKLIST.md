# Owner content checklist — Exclusive Chillas

Everything the owner needs to supply lives in **one file**:
[`src/lib/owner-content.ts`](src/lib/owner-content.ts). Until a detail is filled
in, the site shows clean fallback wording (for example "Ask for price" or
"Call or WhatsApp to confirm hours") — nothing is invented. Fill in, then rebuild.

## Already verified (from the venue's Facebook page and public listings)
- Phone / WhatsApp **+27 64 960 4854**, email **exclusivechillas@gmail.com**
- Address text: Nesengani Royal Street & D4 Road, Avhatondwi Village, Vyeboom (Vuwani), Venda
- Wheelchair access (listed on the map profile)
- Sunday Service live mix recorded at the venue (Trust Your Ears)

## 1. Brand and photos
- [ ] **Logo** — put it in `public/brand/` and set `LOGO`. Shown in the header.
- [ ] **Real photos** — put them in `public/photos/` and set `PHOTOS.hero`, `room`, `board`, `floor`, `road` and any extras in `GALLERY`. Empty slots are left out of the page. The earlier AI-generated images were moved to `design-stand-ins/` (not deployed) because they show a building that is not the real venue.
- [ ] **Share image** — replace `public/og.jpg` (1200×630) with a real photo or logo card.

## 2. Menu and prices
- [ ] Confirm the **dish list** in `MENU` (the current names are a draft, not confirmed by the venue).
- [ ] Set each `price` in rand. Items without one show "Ask for price" (WhatsApp enquiry).

## 3. Opening hours
- [ ] Fill Monday–Sunday in `HOURS` as `"HH:MM–HH:MM"` (an end time earlier than the start means "after midnight"), or `"Closed"`. None of the earlier hours could be verified, so all days currently say "Call or WhatsApp to confirm hours". The open/closed badge and Google structured data switch on automatically once hours are filled.
- [ ] Booking time slots in `BOOKING_TIMES`.

## 4. Events
- [ ] Confirm or hide **Ghetto Party (26 Dec 2026, 18:00, tickets R70–R250)** in `NEXT_EVENT` — taken from a public ticketing page, not from the venue.

## 5. Reviews and Google
- [ ] Real guest reviews (with permission) in `REVIEWS`.
- [ ] **Google Place ID** (`ChIJ…`) in `BUSINESS.googlePlaceId` for a direct review link.
- [ ] Verified **coordinates** in `BUSINESS.geo` (a third-party site lists about -23.1317, 30.4033; confirm on Google Maps before using).
- [ ] Confirm the Google rating / reviews to show (Facebook shows "76% recommend, 10 reviews").

## 6. Domain and going live
- [ ] Owner's domain: update `BUSINESS.publicUrl` **and** `url` in `src/lib/og/site.json`, then `npm run build` (regenerates `robots.txt` and `sitemap.xml`).
- [ ] The `grok.me` host adds an `x-robots-tag: noindex` header that this repo cannot remove; it disappears on the owner's own domain.
