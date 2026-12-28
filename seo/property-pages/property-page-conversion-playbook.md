# Property Page Conversion Playbook

How the Cottages Kodaikanal site converts today, which elements to reuse on future property pages, and what to improve on the next one.

> **Use this as inspiration, not as rules.** Every property and page has its own needs. Treat the "do" and "must" wording below as strong suggestions from what already works on this site, and drop or change anything that doesn't suit the page. For the Happy Points page, see [happy-points-new-page-plan.md](happy-points-new-page-plan.md). The old test page it refers to has been deleted, so file names below that point to it are kept only as a record of the ideas.

- **Basis:** a read of the live site as of 22 Dec 2026.
- **Read in full:** `index.html`, `2-bedroom-cottage-in-kodaikanal.html`, `test-property-happy-points.html`, `thank-you.html`, the shared `partials/`, `js/main.js`, `js/lead-form.js`, `js/wa-context.js`, `js/enquiry-form.js`, `js/two-bedroom-cottage.js` and `api/book.php` with `schema.sql`.
- **Read by section list and price blocks:** the 3, 4 and 5 bedroom pages, group stay, dormitory, tent, lodge, villa, hotel, the 1, 2 and 3 day tour pages, jeep safari and the cab and route pages.
- **Rule used throughout:** where a number is quoted below it is a number already published on the site. Confirm it with the owner before you reuse it (see section 9).

---

## 1. The conversion model in one paragraph

Every page has one real goal: **get the visitor to send a WhatsApp message with dates, group size and a service in it.** There is no online payment. The site is a lead engine, and the sale closes by chat or phone. So "conversion" here means one of four things, in rising order of value:

| Level | Event | Where it's logged |
|---|---|---|
| 1 | Tap on WhatsApp or call link | `booking_enquiries` as `whatsapp_click` / `call_click` (no phone number) |
| 2 | Form submit, then WhatsApp opens | `page_quote_form`, `trip_enquiry`, `hero_booking` (name and phone saved) |
| 3 | Team replies, quote sent | `lead_status` = contacted / qualified (manual) |
| 4 | Advance paid (30%) | `lead_status` = booked (manual) |

Every design decision below should be judged by one question: does it raise the number of level 2 events, or does it raise the average booking value after level 2?

---

## 2. Inventory: what the site already has

### 2.1 Conversion elements

| Element | Where | How it works | Verdict |
|---|---|---|---|
| Floating WhatsApp + Call buttons | `partials/floating-cta.html`, every page | Fixed corner buttons. `wa-context.js` rewrites the WhatsApp message per page (e.g. "I checked your 2 Bedroom Cottage page and I need the rate for my dates"). | **Strong.** Page-aware messages tell the team which page the lead came from. |
| Sticky mobile bar | `bc-mbar` (2-bed), `pp-bar` (test page), `mobile-cta-bar` (home) | 2-bed: price + WhatsApp + Check Dates. Test page: live estimate + Book Now, hides when the form is on screen. Home: Call + Enquire. | **The test-page version is best**, because the price is in the bar. |
| Sticky booking card (desktop) | `.bc-book` in 2-bed | Date, guests, cottage, "Check availability on WhatsApp", plus call link and trust line. Stays in view while scrolling. | Strong layout. Weak because the price slot says "On request". |
| Hero booking form | Home `.hero-booking-card` | Two steps: stay type and dates, then WhatsApp number. Posts to `/api/book.php`, falls back to WhatsApp. | Good. The two-step form is the best phone-capture pattern on the site. |
| Showroom picker | 2-bed `.bc-show` | Pick a cottage by thumbnail. Image, name, sleeps and the WhatsApp link all update. | Good. It makes the first screen interactive. |
| Interactive photo picker | Test page `.pp-pick` | Tap a house on the panorama and the form, price and summary change. | **Best interaction on the site.** |
| Live estimate + advance | Test page `render()` | Season, cottages, guests and campfire produce a total and "30% advance to confirm". | **Best conversion element on the site.** See 5.3. |
| Booking summary band | Test page `.pp-sumband` | A "boarding pass" with dates, cottage, guests, advance and total, then Book This Stay. | Strong. It repeats the commitment before the form. |
| Final CTA band | `bc-final`, `fb-close`, `pp-close`, home `final-cta` | Dark band: Check Availability, WhatsApp and Call. Home adds "Free quote within the hour / No booking fee / Verified cottages only". | Standard. Keep it. |
| Thank-you page | `thank-you.html` | Reads `?from=` and `?service=` and personalises the heading. Shows what happens next and "Continue on WhatsApp". | OK, but under-used. See 6.8. |
| Lead capture API | `js/main.js` → `api/book.php` | Saves lead, page, source/medium, gclid/fbclid, first-touch channel and visitor id, and emails it. | **A real asset.** Few small sites can say which page and which ad produced a lead. |

### 2.2 Upselling elements (raise the value of one booking)

| Element | Where | Mechanic |
|---|---|---|
| Add-on checkboxes in the form | Test page: "Add a campfire (₹1,500)" | Ticking it changes the total and adds a line to the WhatsApp message. |
| "What can you add to your stay?" cards | Test page `#trip` | Campfire ₹1,500, sightseeing cab from ₹2,500, jeep from ₹3,200, Berijam tour, Pepper Falls trek. Each has `+ Add`, a "Your plan" line and a detail link. |
| Extra person price | Test page `.pp-extras` | ₹300 per extra person or bed per night. This lifts a 4–7 cottage towards 10+. |
| Group size ladder | Test page: 2, 4 or 6 bedrooms | ₹3,000 / ₹6,000 / ₹9,000 per night; 4–7, up to 14, 18–20 guests. |
| Good / Better / Best tiers | Group stay | ₹550 (breakfast), ₹850 (+dinner), ₹1,450 (higher comfort), per person. |
| "Peak vs non-season" | Test page | ₹3,000 vs ₹5,000 a night per cottage. It anchors the cheaper dates. |
| Meals on request | 2-bed `#price` incl-box | "Veg and non-veg meals arranged on request." Not priced, so nothing is added to the quote. |
| Extra mattresses | 2-bed `#price` | "Extra mattresses on request" lifts guest count. Not priced. |

### 2.3 Cross-selling elements (move the visitor to another service or page)

| Element | Where | Mechanic |
|---|---|---|
| "Stay, Safari & Cab, bundled" | Home `#popular-packages` | Four cards: Weekend Family Escape (₹12,500 / 4), Honeymoon Retreat (₹23,000 / 2), Friends Group Getaway (₹3,500 pp, 14+), **Stay + Safari Combo (₹17,500 / 4, "Best value" ribbon)**. A greyed "Jeep safari" line on the first three hints at the upgrade. |
| Services hub | Home `.services-hub` | Stays, Cab & Taxi, Tour Packages as three tiles. |
| Cab fare ladder by origin | Test page `#cabs` | Madurai ₹3,800, Dindigul ₹3,000, Kodai Road ₹2,500, Palani ₹2,500, Coimbatore ₹5,000. Each has `+ Add` and a route link. |
| Route chips | 2-bed `#location` | "Where can you start your trip from?" links to the five route pages. |
| "More stays" cards | Test page `#more-stays` | Links to 2, 3, 4 bed, villas and group stay. |
| "2, 3 or 4 bedrooms: which size?" | 3-bed `#sizes` | Moves the visitor up or down a size and shows the right one with an `is-us` highlight. |
| Cottage vs homestay compare | 2-bed `#homestay` | Links to the homestay page for visitors who really want hosted meals. |
| 3-tier trip-length price grid | 1, 2 and 3 day tour pages | 1D/1N ₹5,500, 2D/1N ₹7,500, 3D/2N ₹12,500 per couple. The current page is badged "You're viewing" and the others link sideways. |
| Thank-you "plan the rest of your trip" | `thank-you.html` | Four static links: tours, jeep, cabs, home. |

### 2.4 Offers and promotions

| Element | Where | Reality check |
|---|---|---|
| **Seasonal offers**: Monsoon Stay Special, Summer Family Getaway, Weekday Getaway Rate | Home `.seasonal-offers` | **Weak.** No price, no percentage, no dates, no expiry. "Claim Offer" opens WhatsApp with the offer name pre-filled, which is good for attribution. |
| "Best value" ribbon on the combo | Home `.hp-card.is-combo` | Works. It is the only badge-style promotion. |
| "Free quote, no booking fee, no hidden charges" | Trust strip, final CTA | Risk reversal. Fine, but it is on every competitor's page too. |
| "Free early check-in if available" | Test page rules | A small free perk. Good, but buried in the rules. |
| Weekday / long-stay / group hints | 2-bed price copy, 4-bed `fb-save` | "Travel on a weekday", "ask for a long-stay rate", "fill all four bedrooms and split the cost". These are tips, not offers. Turn them into offers (section 6.5). |
| Urgency, real | 2-bed `#best-time`, 3-bed `c3-season` | "Book a month ahead for April to June." The 3-bed page also shows a demand-by-month strip. |
| Countdown timers, "only 2 left", fake scarcity | Nowhere | Good. Do not add them. |

### 2.5 Service detail pages (the depth that supports conversion)

| Service | Page(s) | What the detail looks like |
|---|---|---|
| Cottage stays | 2, 3, 4, 5 bed pages, test property page | Layout and floor plan (2-bed `#layout`), room-by-room, "What every rate includes", amenities toggles, house rules, check-in/out clocks |
| Other stays | hotels, resorts, home-stay, dorm, tent, group, lodges, villas | Category comparison, "short answer" blocks, FAQs |
| Tours | 1, 2 and 3 day, park, valley, village, picnic, adventure, Berijam | Day-by-day itinerary, inclusions / exclusions, places covered, terms, price tiers |
| Jeep safari | `kodaikanal-jeep-safari.html` | Trail picker with price, duration, roughness bar and "Most booked" tag; time slots; pack list; safety; included / not included |
| Cabs and routes | cabs, taxi, car hire/rental, five `X-to-kodaikanal` pages | Fare by vehicle, route facts, vehicle picker (`rides.js`) |
| Planning content | places, weather, how to reach, waterfalls, blog | Top-of-funnel traffic that links down to stays and tours |

### 2.6 Rates already published (use this as the cross-sell price ladder)

| Product | Published "from" price |
|---|---|
| Dormitory bed | ₹350 / bed / night |
| Group stay | ₹550 pp (breakfast), ₹850 (+dinner), ₹1,450 (higher comfort) |
| Hotel room | ₹1,000 / night |
| Tent stay | ₹1,200 / night for two |
| Lodge | ₹1,900–₹2,700 / night |
| 2 BHK cottage (Happy Points, test page) | ₹3,000 non-season, ₹5,000 peak, per cottage per night |
| 2 BHK cottage (2-bed page) | **"Ask for today's rate"** (no number) |
| Villa (whole house) | from ₹10,000 / night (about ₹1,000 per guest at 10) |
| Tour, per couple | 1D/1N ₹5,500; 2D/1N ₹7,500; 3D/2N ₹12,500; 3N/4D ₹18,000 |
| Jeep safari | ₹3,200–₹5,500 per private jeep |
| Park tour (half-day taxi) | from ₹1,700 |
| Local sightseeing cab | from ₹2,500 (8 h / 80 km) |
| Cab, one-way | Kodai Road / Palani ₹2,500, Dindigul ₹3,000, Madurai ₹3,800, Coimbatore ₹5,000 |
| Extras | Extra person ₹300 / night, campfire ₹1,500, 30% advance |

---

## 3. What is working and what is not

### Working: keep and copy
1. **The test-page pattern: pick, see a live price, add extras, send.** It is the only page where the visitor sees a number change in response to their choice, and the WhatsApp message arrives with the estimate, the add-ons and the cottage in it. The team gets a qualified lead, not "hi".
2. **Page-aware WhatsApp text** (`wa-context.js`). Every lead says which page it came from.
3. **Lead logging with attribution.** Page group, channel, first-touch source and click ids are stored.
4. **Short-answer blocks** ("Short answer: pick a cottage for privacy…") answer the buyer's question directly and read well for AI answers too.
5. **Honest details.** "Not available: self-cooking kitchen, garden, play area" on the test page builds more trust than a feature wall.
6. **Real freshness stamp**: "Details checked by our local team on 29 October 2026".
7. **Trip-length price grid with a "You're viewing" badge** on the tour pages. It is a clean sideways cross-sell.

### Not working: fix on the next page and retrofit later
1. **Hidden rates on most cottage pages.** The 2-bed page says "Ask for today's rate" 14 times and "On request" in every price slot. The 4-bed page says "we do not publish fixed rates". Meanwhile the test page publishes ₹3,000 / ₹5,000. Visitors who can't see a price either leave or send a low-intent "rate?" message. Publish at least a "from" price (section 6.7).
2. **Offers with no numbers.** "Monsoon Stay Special" says "checkout stays flexible"; "Summer Family Getaway" says "a lower add-on rate". A visitor cannot tell what they save, so they cannot be motivated. And there is nothing to say it ever ends.
3. **Inconsistent promises.**
   - Reply time: "within the hour" (home, 2-bed), "within 30 minutes, 8 AM to 9 PM" (thank-you), "same-day" (trust strip, 5-bed), "within a few hours" (tour and jeep pages).
   - Prices: 3 days 2 nights is ₹12,500 for a family of 4 on the home page but ₹12,500 per couple on the tour page. The home-page code comment still says "prices are placeholders, confirm before launch."
4. **Trust claims that need proof.** "Licensed & Insured", "500+ trips arranged" and "Verified cottages only" appear without a licence number, document or count source. Reviews carry no date, platform or link. Do not invent more; add proof for these.
5. **The new test page is not wired into the lead system.** It has no GA4 tag, never calls `ckLead` or `ckLeadForm` on submit, does not load `wa-context.js` or `lead-form.js`, and does not redirect to the thank-you page. Its leads would show up only as a generic WhatsApp click. **Fix this before it goes live** (section 8).
6. **No GA4 conversion events.** `gtag` is only the page-view snippet. All click and form logging goes to the database, not to analytics, so Google Ads and GA4 cannot optimise for leads.
7. **No post-conversion upsell.** The thank-you page offers four generic links and nothing based on what the visitor asked for.
8. **Add-ons are not tied to the stay.** The 2-bed page mentions bonfire, meals and pickup in prose but has no priced add-on card, so none of it adds to a quote.
9. **Policies appear late.** On the test page the advance, non-refundable rule and house rules ("Not allowed: alcohol, pets, unmarried couples") sit below the form. A visitor who cannot meet a rule should see it before they fill the form, not after the team has replied.
10. **Heavy inline CSS and JS** in the test page (about 107 KB in one file) while other pages use `css/*.css` and `js/*.js`. That breaks the project convention and loses browser caching.

---

## 4. Page types and which elements each needs

| Page type | Examples | Primary CTA | Must have | Cross-sell to |
|---|---|---|---|---|
| **Single property** (new) | Happy Points | Live-price form + WhatsApp | Real price, calculator, add-on cards, cab ladder, house rules, gallery | Other sizes, cab, jeep, tours |
| **Size / category** | 2, 3, 4, 5 bed, villas, group stay | Pick cottage → WhatsApp | Compare table with prices, who-it-suits, size chooser | Single property pages, neighbouring sizes |
| **Tour package** | 1, 2, 3 day, village, valley | Quote form | Itinerary, inclusions, 3-tier price grid | Stay upgrade, jeep, longer or shorter tour |
| **Ride / route** | Madurai to Kodai | Fare picker | Fare by vehicle, route facts | Stay and tour bundle |
| **Planning content** | Weather, places, how to reach, blog | Soft CTA to a stay | Strong internal links | Stay pages (size picker) |

---

## 5. Blueprint for the next property page

### 5.1 Section order (top to bottom)

Copy the structure of `test-property-happy-points.html`, with the changes in the "Do differently" column.

| # | Section | Purpose | Reuse from | Do differently |
|---|---|---|---|---|
| 1 | Hero: H1, one-line sub, specs row, **price box** | Answer "what, where, how much" in one screen | `pp-hero`, `pp-pricebox` | Show both rates in the price box: "from ₹3,000 non-season, ₹5,000 peak". |
| 2 | Interactive picker + booking form | The main conversion point | `pp-pick`, `pp-form` | Add a reassurance line right by the button: "No payment now. 30% advance only after we confirm your dates." |
| 3 | Plan / size options | Let the visitor choose and see the price | `pp-options` | Add a "Most booked" tag from real data. |
| 4 | Booking summary band | Repeat the total and advance | `pp-sumband` | Keep. |
| 5 | Photos with filter and lightbox | Reduce doubt | `pp-reel` | Put the best photo first, not the panorama. |
| 6 | Why this property | Differentiate | `pp-two` + before/after slider | Add one honest "not for you if…" line. |
| 7 | What's included and not | Remove surprises | `pp-ledger`, `pp-amen` | Keep the "not available" list. |
| 8 | **Add-ons** ("What can you add?") | Upsell | `pp-cards` + `data-add` | Show each add-on's price in the card, and add the subtotal to the estimate. |
| 9 | **Cab ladder** by origin | Cross-sell and solves "how do I get there" | `pp-board` | Add return-trip price: "Round trip from ₹X". |
| 10 | Offers | Promotion | New (see 6.5) | Put one real, dated offer here and in the hero. |
| 11 | Reviews | Social proof | `bc-revs` | Add date, platform and a link. |
| 12 | House rules and terms | Qualify and protect | `pp-signs`, `pp-clocks` | Link from the form note too. |
| 13 | How to book (4 steps) | Remove fear | `pp-steps` | Keep. |
| 14 | Location with distances and map | Remove doubt | `pp-radar` + map | Add "drive time from the lake", not only km. |
| 15 | FAQ | Answer last objections | `bc-faq-item` | 6 to 8 questions, with price, advance, refund, food and check-in answered with real numbers. |
| 16 | More stays | Cross-sell | `pp-card-link-wrap` | Show a starting price on each card. |
| 17 | Final CTA band | Last push | `pp-close` | Repeat the offer, if there is one. |

### 5.2 Always-on elements
- Header and footer from `partials/`.
- Floating WhatsApp / Call from `partials/floating-cta.html`.
- A sticky bottom bar on mobile with the live price: `pp-bar` (hides while the form is visible).
- The shared scripts: `include.js`, `main.js` (attribution + `ckLead`), `wa-context.js` (add the slug to its `PAGES` map) and `lead-form.js`.
- GA4 tag, canonical, schema (see section 8).

### 5.3 The calculator, as a reusable recipe
The test page keeps its prices in one object and the maths in one `render()` function. For a new property page:
1. Put every number at the top of the script: `RATE = { off: 3000, peak: 5000 }`, `EXTRA = 300`, `INCLUDED = 2`, `FIRE = 1500`, `ADVANCE = 0.3`, `MIN_NIGHTS_PEAK = 2`.
2. Compute total = rate × units × nights + extra persons × `EXTRA` × nights + add-ons.
3. Show the total, the advance and the number of nights in the form, the summary band and the sticky bar.
4. Build the WhatsApp text from the same `quote` object so the page and the message always agree.
5. On submit: call `ckLeadForm(form)` (or `ckLead({...})`), open WhatsApp, then send the visitor to `ckThankYouUrl(service)`.
6. Label the number an **"Estimate"**, not a "Price", and say "We confirm your dates first" next to it.

---

## 6. How to use each type of element

### 6.1 Conversion
- **One primary action per screen.** Always WhatsApp or the form. Call is secondary, and links to other pages are tertiary (smaller, text style).
- **First screen must hold:** H1, a price, the form or picker, and one trust line. The 2-bed page loses on the price; the test page wins.
- **Ask for as little as possible, and ask for the phone number first.** Name, phone, dates, guests is enough. A visitor who gives a phone number is a lead you can follow up if the WhatsApp message is never sent; a bare WhatsApp click is not.
- **Reassure at the button.** "No payment on this step", "Reply within X" (use one true number) and a call link.
- **Repeat the CTA** after the price table, after the gallery, after the FAQ and in the final band. Each should use the same wording ("Check availability on WhatsApp").
- **Prefill everything.** Page name, chosen cottage, dates, guests, estimate and add-ons all go into the WhatsApp text. The fewer questions the team has to ask back, the more leads reach a quote.

### 6.2 Upselling
Use the order below. Each step raises the booking value without raising the number of decisions.
1. **Size ladder.** Show 1, 2 and 3 units with a per-head view ("₹3,000 for 4–7 guests" and "₹9,000 for up to 20"). Per-head reframing already works on the villa page ("near ₹1,000 per guest").
2. **Extra person, extra mattress.** Price it (₹300). A priced extra converts a "we are 8, can we manage?" message into a booking.
3. **Meals.** Price the meal plan per person on every property page, using the group-stay ladder (₹550 breakfast, ₹850 with dinner, ₹1,450 comfort) as the model.
4. **Experiences at the property.** Campfire ₹1,500, barbecue, bonfire, candlelight dinner for honeymooners.
5. **Duration.** Show the second night price and the 2-night minimum in peak, so the visitor sees why two nights make sense.

Rules:
- Put add-ons **after** the visitor has picked a stay, never before.
- Every add-on is a toggle that changes the total. If it does not change the total, it is content, not an upsell.
- Maximum 5 add-ons. More than that drops the chance that any are picked.
- Pre-tick nothing. Pre-ticked extras hurt trust in a business where the reply comes by chat.

### 6.3 Cross-selling
- **Match the cross-sell to the moment.** On a stay page: cab (arrival), then local tour (days), then jeep or trek (experience). On a tour page: stay upgrade. On a cab page: stay plus tour.
- **Show the price on the card.** "Jeep safari from ₹3,200" gets clicks that "Jeep safari" does not.
- **Use the same `+ Add` pattern** used for add-ons. It puts the cab or tour into the same message, which avoids a second enquiry.
- **Bundle names beat lists.** "Stay + Safari + Cab, from ₹17,500 for 4" is one decision. "Stays, cabs and tours" is three.
- **Link sideways, never away.** Open the detail page in the same tab but keep the add-on selected (it is stored on the page). Cross-links to other property types belong in the "More stays" block at the bottom.
- **Do not promote a cheaper product above the one the visitor came for.** A dorm link on a villa page loses the sale.

### 6.4 Service details (how deep to go)
For each service, answer these in order, with numbers: **what is it, who is it for, what is included, what is not, how long, how much, how do I book.**
- Use "Short answer" lead-ins under question-style H2s.
- Always include an **included / not included** pair (copy from the jeep and tour pages).
- Add a **"who it is not for"** line. It lowers refunds and bad reviews and it makes the page read as honest.
- Photos must show the real room. The test page's "Photos" filter and lightbox is the model.
- Give distances in km **and** minutes by road.

### 6.5 Offers and promotions: make them real
An offer card needs five things. If one is missing, it is a tip, not an offer.

| Field | Example |
|---|---|
| **Name** | Weekday Escape |
| **Mechanic and value** | Check in Monday to Thursday and the second night is ₹X off, or ₹500 off per night |
| **Who and when** | Non-season dates, valid for stays until 31 Mar 2027 |
| **How to claim** | Tap Claim. The code word "WEEKDAY" is already in your WhatsApp message |
| **Fine print** | One offer per booking; not combinable with the group rate |

Starter offers that match what the site already hints at (each needs owner approval and a real number):
- **Weekday rate** (home page already promises it).
- **Long-stay rate**: 4+ nights, or a 7-night "workation" price.
- **Early bird**: pay the 30% advance 30+ days ahead and get a free campfire or a free early check-in.
- **Whole-property**: book all 3 cottages and the extra-person charge is waived for the first 2 guests, or "the 3rd cottage at a lower rate".
- **Stay + cab bundle**: a fixed saving on a round-trip cab with 2+ nights.
- **Returning guest**: a code the team gives out at check-out.
- **Festival / school-holiday packages**: published with dates, not "festive offer".

Where to place them:
- One **hero strip** ("Weekday Escape: ₹500 off per night, until 31 Mar").
- One **card row** under the price section.
- The **claim button** uses WhatsApp with the offer code in the first line, so it is visible in the `message` column of `booking_enquiries`.
- The **thank-you page** repeats the claimed offer ("Your Weekday Escape request").

Do not use fake countdowns, "only 2 left", or offers that never end. The three existing home-page offers should be rewritten to the five-field format or removed.

### 6.6 Trust and proof
- Show **one verifiable proof** per section rather than many badges: a Google rating link, a dated review, a licence number, an owner photo.
- Reviews: first name, city, month, platform, and a link when possible. Do not edit them.
- Use the "Details checked on [date]" stamp on pages with prices.
- Put **policies in the open**: advance 30%, non-refundable but date-change allowed, check-in 12 PM, check-out 10 AM, minimum 2 nights in peak. The test page does this; put a short version near the form too.

### 6.7 Rates
- **Always show a "from" price in the hero, the sticky bar and the compare table.** "Ask for today's rate" is not a price.
- If the real price moves a lot by date, show the **range**: "₹3,000 non-season, ₹5,000 peak".
- Show what the rate **includes** and what is **extra** in two short lists, next to the price. Keep the extras list tied to the add-on cards.
- Use **per-night per-unit** for private cottages, **per person** for group stays, **per couple** for tours and **per vehicle** for cabs and jeeps. Do not mix them in one table.
- State the **advance** in rupees next to the total ("₹900 advance to confirm").
- Add a **"price last checked"** date, and update it whenever the rates change. The same number must appear in the page, the schema `priceRange`, the FAQ and the WhatsApp text.
- Round numbers (₹3,000, not ₹2,999). Odd price endings look like a listing site, not a family host.

### 6.8 After the click: the thank-you page and follow-up
- **Thank-you page**: show the service and any add-ons the visitor chose, repeat the reply time (one true number), and give three next steps. Then show **two related add-ons** (cab if they chose a stay; stay upgrade if they chose a tour). Today it shows four generic links.
- **Follow-up** (done by the team, not the site): reply within the promised time; at +1 hour send photos and the rate card; at +1 day send a nudge that holds the dates for 24 hours; at +3 days send a final "dates are still free" message. Use `lead_status` in `booking_enquiries` (`new → contacted → qualified → booked / lost`) so the funnel can be measured.

---

## 7. How to improve conversion on the next page

Ordered by expected effect. P0 items are quick and cost nothing.

### P0: do these on the next page
1. **Publish a real "from" price** in hero, sticky bar, compare table and FAQ.
2. **Wire the page into the lead system**: GA4 tag, `ckLeadForm` on submit, `wa-context.js` entry, thank-you redirect (see 8.1).
3. **Reuse the live-estimate form**, with all prices in a single config block (5.3).
4. **One reply-time promise**, the same on every page and in the thank-you page.
5. **Policies near the form**: advance, refund rule, check-in times, any house rule that disqualifies guests.

### P1: do these on the next page if the data is ready
6. **Priced add-on cards** (campfire, meals, cab, jeep) that change the estimate.
7. **One real, dated offer** in the hero strip and one card row (6.5).
8. **A bundle card**: "Stay + cab + local tour, from ₹X", with the saving written out.
9. **Reviews with a date, platform and link**, and a Google rating if it exists.
10. **"More stays" cards with a starting price**, and a size chooser when the property comes in several sizes.

### P2: after the page is live and has traffic
11. **Capture a phone number on the first interaction** (a small "Get this price on WhatsApp" box beside the price), so abandoned visits still produce a lead.
12. **Tailored thank-you upsell** based on `?service=` and `?from=`.
13. **Short video or reel** at the top of the gallery (the home page already has `home-reels.js`).
14. **Seasonal landing variants**: a "December holidays" version of the same page with the real peak price and the minimum-night rule.
15. **Schema**: `LodgingBusiness` with `priceRange` and `makesOffer` for the real offers, plus `FAQPage`. Add `aggregateRating` only when it is real and visible on the page.

### Things to test (one at a time, two weeks each)
| Test | A | B |
|---|---|---|
| Hero price | "from ₹3,000" | "₹3,000 non-season · ₹5,000 peak" |
| CTA text | "Check availability on WhatsApp" | "Get my quote on WhatsApp" |
| Form | Name, phone, dates, guests | Dates and guests first, phone second (two-step, like the home hero) |
| Offer placement | Hero strip | Under the price section only |
| Sticky bar | Price + Book Now | Price + WhatsApp + Call |
| Add-ons | Cards below the form | Checkboxes inside the form |
| Reviews | Tab (2-bed style) | Inline section (test-page style) |

The 2-bed page hides Reviews, Location and FAQ in tabs. Test whether moving Reviews inline raises the form rate before copying the tab pattern to a new page.

---

## 8. Tracking and measurement

### 8.1 Wiring checklist for every new property page
- [ ] GA4 tag `G-5SH1V9KRG7` in `<head>` (copy from any live page).
- [ ] `js/include.js`, `js/main.js` (loads attribution + `ckLead`), `js/lead-form.js`, `js/wa-context.js`.
- [ ] Add the page slug to `PAGES` in `js/wa-context.js` so the floating WhatsApp button says the right thing.
- [ ] Form has `data-lead="page_quote_form" data-lead-id="<short-id>" data-lead-service="<service name>"` and every input has `data-field` (`name`, `phone`, `check_in`, `check_out`, `guests`, `cottage`, `message`).
- [ ] On submit: `ckLeadForm(form)` → open WhatsApp → `location.href = ckThankYouUrl("<service>")`.
- [ ] `canonical`, `og:*` tags and sitemap entry (remove any test-page `noindex` / "not in sitemap" state on launch).
- [ ] Schema with the same price as the page.

### 8.2 Add GA4 events (not yet present)
`main.js` already detects every WhatsApp and call click in one place. In that same handler, add:

```js
// inside the existing click listener in js/main.js, after type is detected
if (window.gtag) gtag('event', type === 'whatsapp_click' ? 'whatsapp_click' : 'call_click', {
  page_slug: location.pathname, link_text: (a.textContent || '').trim().slice(0, 60)
});
```

And on form submit, in `ckLeadForm`:

```js
if (window.gtag) gtag('event', 'generate_lead', { form_id: form.id, service: service, value: quote ? quote.total : undefined, currency: 'INR' });
```

Mark `generate_lead` as a key event in GA4 and import it into Google Ads. Add `add_on_toggle`, `plan_select` and `offer_claim` so you can see which blocks matter.

### 8.3 Questions the database can already answer
```sql
-- Leads per page (form submits only), last 30 days
SELECT source_path, COUNT(*) AS leads
FROM booking_enquiries
WHERE created_at >= NOW() - INTERVAL 30 DAY
  AND lead_type IN ('page_quote_form','trip_enquiry','hero_booking','contact_form')
GROUP BY source_path ORDER BY leads DESC;

-- Click-to-form ratio per page (a high click count with few forms means the form is not being used)
SELECT source_path,
  SUM(lead_type IN ('whatsapp_click','call_click')) AS clicks,
  SUM(lead_type IN ('page_quote_form','trip_enquiry','hero_booking')) AS forms
FROM booking_enquiries GROUP BY source_path;

-- Which channel produces booked leads
SELECT channel, source, COUNT(*) AS booked
FROM booking_enquiries WHERE lead_status = 'booked' GROUP BY channel, source;
```
Divide leads by sessions from GA4 for the page to get the page's conversion rate. Review it monthly.

### 8.4 KPIs
| KPI | Target to aim for | Why |
|---|---|---|
| Lead rate (form submits ÷ sessions) per property page | Set a baseline first, then aim to beat it by a third | The headline measure |
| Click-to-form ratio | Rising | Shows the form is not an obstacle |
| Add-on attach rate (leads with ≥ 1 add-on ÷ leads) | 20% as a first target | Measures the upsell |
| Offer claim rate | Track per offer | Drops weak offers |
| Reply time (first reply minus lead time) | Matches the promise on the page | Where most leads are lost |
| Booked ÷ qualified | Rising | The only number that pays |

---

## 9. Facts to confirm with the owner before building

| # | Question | Why |
|---|---|---|
| 1 | One reply-time promise (1 hour? 30 min between 8 AM and 9 PM?) | Currently 4 different promises on the site |
| 2 | Real rates per cottage, so the 2, 3, 4 and 5 bed pages can show "from ₹X" | Biggest conversion gap |
| 3 | Which months are peak, and the peak minimum stay | The test page assumes 2 nights |
| 4 | Is 30% advance and "non-refundable, date change allowed" the standard for all properties? | Terms must match the rate page |
| 5 | Which offers can really be honoured, with values and end dates | Section 6.5 |
| 6 | Proof for "Licensed & Insured", "500+ trips", "Verified cottages only" | Used as trust claims on the home page |
| 7 | Package prices on the home page (flagged "placeholder" in the code) and the per-couple vs per-family mismatch with the tour pages | Price consistency |
| 8 | Is the "unmarried couples not allowed" rule for all properties? Say it before the form if so | Fewer wasted leads |
| 9 | Is there a Google Business rating and review link to cite? | Real social proof |
| 10 | Add-on prices: barbecue, meals per person, extra mattress, cab round trip | Needed for priced upsells |

---

## 10. Pre-launch checklist for a new property page

**Content**
- [ ] One H1 with the property and place; one-line promise under it.
- [ ] A real "from" price in hero, sticky bar, compare table and FAQ.
- [ ] Included / not included lists; "who it is not for".
- [ ] House rules, check-in and out times, advance and refund rule.
- [ ] 6 to 8 FAQs with real numbers.
- [ ] Reviews with date and platform.
- [ ] Details-checked date.

**Conversion**
- [ ] Form above the fold on desktop; sticky price bar on mobile.
- [ ] Phone number captured before WhatsApp opens.
- [ ] Add-on cards change the estimate.
- [ ] Cab ladder and at least two cross-sell cards with prices.
- [ ] One real, dated offer with a claim code.
- [ ] "More stays" cards with starting prices.

**Technical**
- [ ] Wired to `ckLead`, `wa-context.js`, thank-you redirect and GA4 (8.1).
- [ ] CSS in `css/<page>.css` and JS in `js/<page>.js` with a `?v=` cache-bust, not inline.
- [ ] Images: WebP, `width`/`height`, `loading="lazy"` below the fold, hero `fetchpriority="high"`.
- [ ] Schema price equals page price.
- [ ] Tested on a phone: the form, the sticky bar, the add-ons, the lightbox and the WhatsApp message text.

---

## 11. Copy and message patterns

**WhatsApp message built by the form** (what the team should receive):
```
Hi, I'd like to book Happy Points Cottages.
Name: …
Phone: …
Check-in: … / Check-out: …
Cottage no.: 1, 2
Bedrooms: 4 (2 cottages)
Guests: 9
Season: Non-season
Campfire: yes
Estimate: ₹13,800
Add-ons: Madurai cab, Jeep safari
Offer: WEEKDAY
```
Add the `Offer:` line when an offer is claimed.

**Button labels:** "Check availability on WhatsApp" (primary), "Get this price on WhatsApp" (price boxes), "Claim this offer" (offers), "+ Add" / "✓ Added" (add-ons), "Call +91 75023 45777" (secondary).

**Reassurance lines:** "No payment on this step", "We confirm your dates first, then you pay 30% to hold them", "Reply within [one true number]".

**Avoid:** "Best price guaranteed", "limited time", "only a few left", and any claim you cannot prove.

---

## 12. Where to copy from

| Need | Copy from |
|---|---|
| Picker + live estimate + summary band + sticky price bar | `test-property-happy-points.html` (`pp-pick`, `pp-form`, `pp-sumband`, `pp-bar`, `render()`) |
| Priced add-on cards with `+ Add` | `test-property-happy-points.html` (`#trip`, `data-add`, `refreshBasket()`) |
| Cab fare by origin | `test-property-happy-points.html` (`#cabs`, `.pp-board`) |
| Sticky booking card | `2-bedroom-cottage-in-kodaikanal.html` (`.bc-book`, `bc-mbar`) |
| Showroom thumbnail picker | `2-bedroom-cottage-in-kodaikanal.html` + `js/two-bedroom-cottage.js` (`initPicker`) |
| Floor plan with hover rooms | `2-bedroom-cottage-in-kodaikanal.html` (`#layout`, `initPlan`) |
| Size chooser ("which size?") | `3-bedroom-cottage-in-kodaikanal.html` (`#sizes`) |
| Demand-by-month strip | `3-bedroom-cottage-in-kodaikanal.html` (`.c3-season`) |
| Good / better / best tiers | `groupstay-in-kodaikanal.html` (`#featured-group-stays`) |
| Trip-length price grid with "You're viewing" | `kodaikanal-2-days-tour-package.html` (`.d2-price-grid`) |
| Trail picker with price and roughness | `kodaikanal-jeep-safari.html` (`#trails`) |
| Bundle cards with a "Best value" ribbon | `index.html` (`#popular-packages`, `.hp-card.is-combo`) |
| Two-step hero form | `index.html` (`.hero-search`) + `js/main.js` |
| Lead logging | `js/lead-form.js`, `js/main.js` (`ckLead`), `api/book.php` |
| Per-page WhatsApp text and thank-you redirect | `js/wa-context.js` |
