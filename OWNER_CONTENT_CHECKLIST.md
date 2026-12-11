# Owner content checklist — Exclusive Chillas

Everything the owner can change lives in **one file**:
[`src/lib/owner-content.ts`](src/lib/owner-content.ts). Edit, then rebuild.

## Already live in the preview (from the venue's Google Maps profile, Facebook page and printed menu card)
- **Photos:** real venue and food photos in `public/images/` (hero, bar, aerial, rooftop deck, 4 food shots) and a real share image (`public/og.jpg`, built from the night exterior photo).
- **Opening hours** (Google Maps): Mon–Wed 09:00–21:00, Thu–Fri 09:00–00:00, Sat–Sun 06:00–00:00. They drive the open/closed badge and the Google structured data.
- **Menu and prices:** every legible item on the printed menu card (main meals, meat lovers platters, burgers, sandwiches, salads, sauces).
- **Contact:** Google Maps primary phone +27 79 775 3675 (Call), +27 64 960 4854 (WhatsApp and Facebook), exclusivechillas@gmail.com.
- **Details:** 4.4 ★ from 108 Google reviews, price range R200–R700 per person, 45K Facebook followers, restaurant / lounge / shisanyama, dine-in and takeaway, on-site car wash, wheelchair access.

## Still needed from the owner
- [ ] **Logo file** (vector or high-res PNG) — save in `public/brand/` and set `LOGO`.
- [ ] **Confirm current menu prices** — the menu card photo may be out of date. Drinks and cocktails are not on the card, so none are listed.
- [ ] **Preferred primary booking number** — decide whether "Call" should use +27 79 775 3675 or +27 64 960 4854 (`phoneDisplay` / `phoneTel` vs `phoneWaDisplay` / `phoneWaTel` in `BUSINESS`).
- [ ] **Confirm or remove the Ghetto Party event** (26 Dec 2026, 18:00, tickets R70–R250) in `NEXT_EVENT` — it came from a public ticketing page, not the venue.
- [ ] **Real guest reviews** to feature (with permission) in `REVIEWS`.
- [ ] **Google Place ID** (`ChIJ…`) in `BUSINESS.googlePlaceId` for a direct "Leave a Google review" link, and verified **coordinates** in `BUSINESS.geo`.
- [ ] **Better photos (optional):** originals of the photos in `public/images/`, and a photo of the venue's own signage (see note below).
- [ ] **Own domain:** update `BUSINESS.publicUrl` **and** `url` in `src/lib/og/site.json`, then `npm run build` (regenerates `robots.txt` and `sitemap.xml`). The `grok.me` host adds an `x-robots-tag: noindex` header that disappears on the owner's own domain.

> Note: a street-sign photo collected from Google Maps read "Mchana's Take Away" (a different business), so it was **not** used.
