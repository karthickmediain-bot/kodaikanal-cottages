# DECISIONS: Individual property pages

Status: APPROVED (flow, headings, answers). 9 pages built from happy-points-cottages-kodaikanal.html with property-pages-build/build.js. Happy Points is the reference page itself.

## 0. Approved reference design (marked APPROVED)
**`happy-points-cottages-kodaikanal.html`** (with `css/happy-points.css`, `js/happy-points.js`) is the approved Happy Points page. All other property pages copy its design and flow.

SUPERSEDED (approved by mistake, do not use): `test-property-*.html` and `property-pages-build/` (the earlier generator, based on the "pp-" design). These files stay on disk until the user says to delete them.

## 1. Scope rules
- One unique page per property (10 pages incl. Happy Points as the reference).
- Same design and flow as the approved page. Header, footer, fonts and colours come from the main site (`css/styles.css`).
- Not linked from the main site, nav, footer or sitemap. Test pages use `noindex, nofollow`, no canonical, no Google Analytics (the approved page itself has index/canonical/GA for live use, test copies drop them).
- Images: placeholders (`images/placeholder-photo.svg`) until the user sends photos for each property. Happy Points keeps its real photos.
- Map: placeholder for each property until Google Maps links arrive. Happy Points keeps 10.2783033, 77.4834183.
- Source of data: `COTTAGES KODAIKANAL (2).xlsx` + `Terms and condition.txt`.
- Headings are unique across all pages (see section 4). Functional labels inside the booking card and tabs (for example "Rates and payment", "Inside / Looked after / Food and fire", "Times / Paying / Who can stay") stay the same on every page because they are interface labels, not content headings. Tell me if you want those changed as well.

## 2. Confirmed answers (carried over)
| Item | Decision |
|---|---|
| Be Vista guests | 8 to 12 |
| Apollo Cottage guests | 4 to 6 standard, 7 maximum |
| Tulips Villa price | ₹20,000 non-season / ₹25,000 peak |
| Maps | Placeholder for now |
| Names | Be Vista, Apollo Cottage, Glad Stone Cottage |
| Terms | Check-in 12 PM, check-out 10 AM, 30% advance, no refunds (reschedule or transfer allowed), no unmarried couples, no alcohol, no pets, no illegal activity, children welcome |

## 3. Flow (the approved page's order, 11 sections)
1. Hero: photo mosaic (5 tiles, opens gallery), H1, address line, quick facts, "About this stay" with a short intro, "Add a tour to your stay" package bar (1, 2, 3 day), and the booking card on the right (price per night, dates, cottage count, guests, season, campfire, estimate, WhatsApp button, rule chips)
2. Photos (gallery and lightbox)
3. Choose your stay (options and rates, "Good to know")
4. What is included (Inside, Looked after, Food and fire, Not available)
5. Location (distances and map)
6. Build your trip (tabs: cabs from cities, local trips, tours, add-ons, packages)
7. Sample plans (three ready-made plans with price estimates)
8. House rules and booking policy
9. FAQ (7 questions)
10. Final call to action (WhatsApp and phone)
11. Other stays

The earlier "four booking steps" section does not exist on the approved page, so it is dropped.

## 4. Headings per page (all unique)
Order per page: H1 / About / Photos / Choose / Included / Location / Trip / Plans / Rules / FAQ / Final / Other stays

### 1. Happy Points (headings as already on the approved page)
1. H1: Happy Points Cottages in Attuvampatti, Kodaikanal
2. About: About this stay
3. Photos: Photos of Happy Points Cottages
4. Choose: Choose Your Cottages: 2, 4 or 6 Bedrooms
5. Included: What Each 2BHK Cottage Includes
6. Location: Where Is Happy Points? Near Kodaikanal Lake, in Attuvampatti
7. Trip: Add a Cab, Jeep Safari or Tour to Your Stay
8. Plans: Stay, Cab and Sightseeing Plans for Happy Points
9. Rules: House Rules and Booking Policy
10. FAQ: Questions About Staying at Happy Points
11. Final: Book Happy Points, Kodaikanal
12. Other stays: Need a Different Size?

### 2. Vacation Villa
1. H1: Vacation Villa, Private 4BHK Villa for Large Groups in Kodaikanal
2. About: One Villa, 8 to 14 Guests, Two Living Rooms
3. Photos: A Look Around Vacation Villa
4. Choose: Book the Whole Vacation Villa
5. Included: Comforts Inside Vacation Villa
6. Location: Vacation Villa on the Parapatti Side
7. Trip: Plan Day Trips and Cabs from Vacation Villa
8. Plans: Ready-Made Group Plans for Vacation Villa
9. Rules: Vacation Villa Stay Rules
10. FAQ: Vacation Villa, Your Questions Answered
11. Final: Hold Vacation Villa for Your Group
12. Other stays: Compare Vacation Villa with Other Big-Group Stays

### 3. J K Cottage
1. H1: J K Cottage, 2-Bedroom Cottage with Garden in Attuvampatti, Kodaikanal
2. About: A Garden Cottage Where Kids Can Play
3. Photos: Garden and Rooms at J K Cottage
4. Choose: Reserve J K Cottage for Your Dates
5. Included: Everything Included at J K Cottage
6. Location: J K Cottage Near Pallangi Falls
7. Trip: Taxis, Falls and Village Views Near J K Cottage
8. Plans: Family Trip Plans Built Around J K Cottage
9. Rules: J K Cottage Check-in and House Rules
10. FAQ: Common Questions About J K Cottage
11. Final: Message Us to Book J K Cottage
12. Other stays: More Cottages Like J K Cottage

### 4. Hide Away
1. H1: Hide Away Cottages, Four 2BHK Cottages in Attuvampatti, Kodaikanal
2. About: Four Cottages, One Quiet Hideaway
3. Photos: Peek Inside Hide Away
4. Choose: Pick 1 to 4 Hide Away Cottages
5. Included: Hide Away Facilities at a Glance
6. Location: Finding Hide Away in Attuvampatti
7. Trip: Make Hide Away a Base for Cabs and Sightseeing
8. Plans: Multi-Cottage Trip Plans for Hide Away
9. Rules: Hide Away Terms and Conditions
10. FAQ: Hide Away Cottages FAQ
11. Final: Secure Your Hide Away Cottages
12. Other stays: Group Stays to Compare with Hide Away

### 5. Stone Crest Cottage
1. H1: Stone Crest Cottage, 4-Bedroom Stay on Panchayat Road, Kodaikanal
2. About: Four Bedrooms Closer to the Lake
3. Photos: Stone Crest Cottage in Pictures
4. Choose: Book the Entire Stone Crest Cottage
5. Included: Stone Crest Cottage Amenities
6. Location: Stone Crest on Panchayat Road
7. Trip: Taxi Fares and Sightseeing Add-ons from Stone Crest
8. Plans: Plan Your Days from Stone Crest Cottage
9. Rules: Stone Crest Cottage Policies
10. FAQ: Before You Book Stone Crest Cottage
11. Final: Enquire About Stone Crest Today
12. Other stays: Alternatives to Stone Crest Cottage

### 6. Be Vista
1. H1: Be Vista Home Stay, King-Bed 4-Bedroom Stay in Attuvampatti, Kodaikanal
2. About: A Comfortable Home Stay for Four Families
3. Photos: Rooms and Garden at Be Vista
4. Choose: Book Be Vista for Your Family Trip
5. Included: Be Vista Home Comforts
6. Location: Be Vista and What Is Nearby
7. Trip: Cabs and Day Outings from Be Vista
8. Plans: Sample Holiday Plans for Be Vista
9. Rules: Be Vista Guest Rules
10. FAQ: Be Vista Home Stay Questions
11. Final: Plan Your Be Vista Holiday
12. Other stays: Other Home Stays Near Be Vista

### 7. Zill Breeze Cottage
1. H1: Zill Breeze, 2-Bedroom Apartment Near Kodaikanal Lake in Pathima Malai
2. About: The Stay Closest to Town and the Lake
3. Photos: Inside Zill Breeze
4. Choose: Book the Zill Breeze Apartment
5. Included: What Zill Breeze Includes
6. Location: Zill Breeze in Pathima Malai
7. Trip: Short Drives and Cabs from Zill Breeze
8. Plans: Short-Break Plans from Zill Breeze
9. Rules: Zill Breeze Stay Terms
10. FAQ: Everything to Ask About Zill Breeze
11. Final: Check Zill Breeze Availability
12. Other stays: Larger Stays Beyond Zill Breeze

### 8. Apollo Cottage
1. H1: Apollo Cottage, 2-Bedroom Cottage with Garden in Parapatti, Kodaikanal
2. About: A Cosy Garden Cottage for Couples and Small Groups
3. Photos: Apollo Cottage Photo Gallery
4. Choose: Choose Your Dates at Apollo Cottage
5. Included: Facilities at Apollo Cottage
6. Location: Apollo Cottage and Nearby Sights
7. Trip: Cabs and Trips to Add to Your Apollo Cottage Stay
8. Plans: Weekend Plans to Pair with Apollo Cottage
9. Rules: Apollo Cottage Rules and Policies
10. FAQ: Apollo Cottage, Quick Answers
11. Final: Book Apollo Cottage on WhatsApp
12. Other stays: See Other Cottages Near Apollo

### 9. Glad Stone Cottage
1. H1: Glad Stone Cottage, 3-Bedroom Cottage for Couples and Families in Kodaikanal
2. About: Three Bedrooms with a Living and Dining Area
3. Photos: Glad Stone Cottage Tour
4. Choose: Book the Whole Glad Stone Cottage
5. Included: Glad Stone Cottage Inclusions
6. Location: Glad Stone Cottage in Parapatti
7. Trip: Taxis and Day Plans from Glad Stone Cottage
8. Plans: Trip Plans for Glad Stone Cottage Stays
9. Rules: Glad Stone Cottage House Rules
10. FAQ: Glad Stone Cottage, Your Questions
11. Final: Reserve Glad Stone Cottage Now
12. Other stays: Cottages Similar to Glad Stone

### 10. Tulips Villa
1. H1: Tulips Villa, Premium 4-Bedroom Villa in VGP Layout, Kodaikanal
2. About: A Premium Villa with King Beds and Two Living Rooms
3. Photos: Tulips Villa Up Close
4. Choose: Reserve Tulips Villa Exclusively
5. Included: Luxury Touches at Tulips Villa
6. Location: Tulips Villa in Shenbaganur
7. Trip: Chauffeur Cabs and Curated Outings from Tulips Villa
8. Plans: Curated Trip Plans for Tulips Villa
9. Rules: Tulips Villa Conditions of Stay
10. FAQ: Tulips Villa Questions and Answers
11. Final: Enquire About Tulips Villa
12. Other stays: Other Premium Stays Beyond Tulips Villa

## 5. FAQ plan (7 questions per page, worded per property)
Each page answers: price per night (its own rates), guests, children, food (its own situation), what is not available at that property, distance to the lake or nearest sights, check-in and check-out. Examples of differences: Zill Breeze has no food service, Glad Stone has no campfire or power backup, Tulips Villa meals are not included but a cook is available, J K Cottage / Hide Away / Be Vista answer about the garden and play area.

## 6. Property data (from the new sheet)

| Property | Type | Guests | Non-season / Peak | Extra person | Lake / bus stand | Area |
|---|---|---|---|---|---|---|
| Happy Points | 3 × 2BHK | 4–7 each (18–20 total) | 3,000 / 5,000 per cottage | 300 | 6.5 km | Parapatti, Attuvampatti |
| Vacation Villa | 4BHK villa | 8–14 | 8,000 / 10,000 | 500 | 6.5 km | Parapatti, Attuvampatti |
| J K Cottage | 2 bedrooms | 4–7 | 3,000 / 5,000 | 300 | 6.5 km | Parapatti, Attuvampatti |
| Hide Away | 4 × 2BHK | 4–7 each | 3,000 / 5,000 per cottage | 300 | 6.5 km | Parapatti, Attuvampatti |
| Stone Crest | 4 bedrooms | 8–12 | 7,000 / 10,000 | 300 | 4.5 km | Panchayat Road, Attuvampatti |
| Be Vista | 4 bedrooms | 8–12 | 10,000 / 12,000 | 300 | 4.5 km | Attuvampatti |
| Zill Breeze | 2-bed apartment | 4–7 | 3,000 / 5,000 | 300 | 3.3 km | Pathima Malai |
| Apollo | 2 bedrooms | 4–6 (max 7) | 4,000 / 5,000 | 300 | 6.5 km | Parapatti, Attuvampatti |
| Glad Stone | 3 bedrooms | 6–10 | 6,000 / 8,000 | 300 | 6.5 km | Parapatti, Attuvampatti |
| Tulips Villa | 4 bedrooms | 8–12 | 20,000 / 25,000 | 500 | 7 km | VGP Layout, Shenbaganur |

Amenity differences that must show:
- Zill Breeze: no campfire, no food, no room service, no barbecue, no cook.
- Glad Stone: no campfire, no power backup, no garden.
- Tulips Villa: no food, cook available.
- Garden and play area: J K Cottage, Hide Away, Be Vista (both); Apollo (garden only). None at the rest.
- Campfire ₹1,500 extra where available. No pets, no self kitchen, no bathroom accessories anywhere.
- Nearby places:
  - Happy Points, Vacation Villa, Apollo, Glad Stone: Kurinji Andavar Temple 4 km, Chettiar Park 4 km, Lake 6 km, Pepper Falls 10 km
  - J K Cottage, Hide Away: Pallangi Falls 4 km, Vilpatti Village View 4 km, Pepper Falls 7 km
  - Stone Crest, Be Vista: Pallangi Falls 3 km, Vilpatti Village View 4 km, Pepper Falls 5 km
  - Zill Breeze: Kurinji Andavar Temple 1 km, Chettiar Park 1 km, Lake 2 km
  - Tulips Villa: Kodaikanal Lake 7 km, Bryant Park 7 km

## 7. Booking units
- Happy Points: choose 1, 2 or 3 cottages. Hide Away: choose 1 to 4 cottages.
- All other 8 properties: book the whole property, one price per night.

## 8. Answers received
1. Food notice: use the sheet (3 hours for Happy Points; the approved page's "4 hours" is updated to 3). Other properties: sheet says "yes", so homemade food on request.
2. "Booker must be 21 or older": keep on every page.
3. Reuse the tour package prices; write sample plan prices from each property's own rates.
4. Vacation Villa beds: follow the sheet ("king size and single bed"); the user will send the room layout later if needed.

## 8b. Original questions (answered above)
1. The approved page says food needs **4 hours** notice; the new sheet says **3 hours** for Happy Points. Which one should be used?
2. The approved page says "booker must be 21 or older". Keep that on every property page?
3. The approved page has a "package bar" (1, 2, 3 day tour packages with prices per couple) and three sample plans with price estimates for Happy Points. For the other 9 pages I plan to reuse the same package prices and write plan prices from each property's own rates. Is that OK?
4. Vacation Villa bed layout ("king and single beds") stays general until you say which rooms have which.

## 9. Approval gate
Pages will be generated only after the user writes an explicit approval of this file.

---

# 10. Two more pages: Blue Heaven Cottage and Ryan Cottage (PROPOSED, waiting for approval)
Source: `COTTAGES KODAIKANAL (4).xlsx`, sheets BLUE HEAVEN COTTAGE and RYAN COTTAGE. Same design, same 11-section flow as the approved page (section 3), same test-page rules (noindex, not linked, no lead form or GA).

## 10.1 Keyword rule (keywords spread across pages, none competing)
- Every page owns **its own property name** as the primary keyword (H1 and title start with it). No other page uses that name as a target.
- Generic category terms stay with the category pages and are **not** the target of any property page: "3 bedroom cottage in kodaikanal", "4 bedroom cottage in kodaikanal", "cottages in kodaikanal", "villas in kodaikanal", "kodaikanal cottages near lake". Property pages say "3-bedroom stay" or "4-bedroom stay" only as a descriptor beside the name, never as the phrase "N bedroom cottage in kodaikanal".
- Each page also owns one **place keyword** that no other page leads with:
  - Blue Heaven Cottage: "MM Street" (town side, near the lake), "near Kodaikanal Lake", "Coaker's Walk".
  - Ryan Cottage: "Panchayat Road, Attuvampatti", "Pepper Falls", "Pallangi Falls". (Stone Crest also sits on Panchayat Road, so Ryan leads with the name and Attuvampatti, and Stone Crest keeps its own wording.)
- Headings below are unique across all 12 pages (name + a different angle each time).

## 10.2 Property data from the sheet
| | Blue Heaven Cottage | Ryan Cottage |
|---|---|---|
| Type | 4 bedrooms, 4 attached bathrooms, 1 living room | 3 bedrooms, 3 attached bathrooms, 1 living room |
| Beds | King | Queen |
| Guests | 8 to 12 | sheet says 6 to 12 (capacity) and 8 to 12 (standard and maximum) |
| Best for | 4 couples, 4 families | 3 families, 3 couples, friends group |
| Rate per night | Non-season Rs 10,000, peak Rs 16,000 | Non-season Rs 6,000, peak Rs 8,000 |
| Extra bed / extra person | Rs 300 / Rs 500 | Rs 300 / Rs 300 |
| Peak minimum | 2 nights | 2 nights |
| Campfire | Rs 1,500 extra | Rs 1,500 extra |
| Barbecue | yes | yes |
| Food | **no** (like Tulips Villa; cook still available) | yes (homemade, notice not stated) |
| Garden / play area | no / no | no / no |
| Power backup, hot water, kettle, Wi-Fi, parking | yes | yes |
| TV | in living room | in living room |
| Room service, housekeeping, caretaker, cook, travel | yes | yes |
| Pets, self-cooking kitchen, bathroom accessories | not available | not available |
| Area | MM Street, Kodaikanal | Panchayat Road, Attuvampatti, Kodaikanal |
| Lake and bus stand | 3.5 km | 4.5 km |
| Near | Kurinji Andavar Temple 2.5 km, Kodaikanal Lake 3 km, Coaker's Walk 3 km | Pepper Falls 5 km, Pallangi Falls 3 km, Vilpatti Village View 4 km |
| Map | link not yet sent (placeholder) | 10.2647717,77.48735 |
| Photos | not yet sent (placeholders) | not yet sent (placeholders) |
Booking unit: whole property for both. Plan names (new, not used elsewhere): Blue Heaven: "Town Break", "Lake and Walk Trip", "Coaker's Walk Escape"; Ryan: "Three-Family Weekend", "Falls and Village Trip", "Falls Explorer".

## 10.3 Headings (12 per page, same slots as section 4)
### 11. Blue Heaven Cottage
1. H1: Blue Heaven Cottage, 4-Bedroom King-Bed Stay on MM Street, Kodaikanal
2. About: A Four-Bedroom Cottage Close to the Lake and the Town
3. Photos: Blue Heaven Cottage at a Glance
4. Choose: Book Blue Heaven for Your Group
5. Included: What Comes with Blue Heaven Cottage
6. Location: Blue Heaven Cottage on MM Street
7. Trip: The Lake, Coaker's Walk and Day Trips from Blue Heaven
8. Plans: Trip Plans for Blue Heaven Cottage
9. Rules: House Rules at Blue Heaven Cottage
10. FAQ: Blue Heaven Cottage FAQs
11. Final: Ask About Blue Heaven Cottage Dates
12. Other stays: More Stays Besides Blue Heaven

### 12. Ryan Cottage
1. H1: Ryan Cottage, 3-Bedroom Stay on Panchayat Road, Attuvampatti
2. About: A Three-Bedroom Cottage for Three Families or Couples
3. Photos: Take a Look Inside Ryan Cottage
4. Choose: Reserve the Whole of Ryan Cottage
5. Included: Everything at Ryan Cottage
6. Location: Ryan Cottage in Attuvampatti
7. Trip: Falls and Village Views Near Ryan Cottage
8. Plans: Ready-Made Plans for Ryan Cottage
9. Rules: Ryan Cottage Stay Rules
10. FAQ: Ryan Cottage, Your Questions Answered
11. Final: Check Dates at Ryan Cottage
12. Other stays: Other Cottages to Compare with Ryan Cottage

## 10.4 Content uniqueness
- Intro, about, location, trip and FAQ wording are written from each property's own facts (area, distances, rates, no-food for Blue Heaven, nearby sights), not copied from another page.
- Blue Heaven FAQ extras: no food service but a cook is available; town-side location, 3 km from the lake; peak rate Rs 16,000. Ryan FAQ extras: falls and village view distances; 3 bedrooms for up to 12 guests.
- Trip cards: Blue Heaven uses the lake / Coaker's Walk town tour; Ryan uses the falls and village-view day. Links use existing tour pages.

## 10.5 Questions before building
1. Ryan Cottage guests: sheet says "6 to 12" for room capacity but "8 to 12" for standard and maximum. Use 8 to 12 (as Stone Crest and Be Vista)? Or 6 to 12?
2. Ryan Cottage food: sheet says yes but gives no notice time. Use "homemade food on request" without hours?
3. Blue Heaven Google Maps link and photos for both pages: placeholders until you send them (same as before).
4. Approve the headings in 10.3 and the keyword rule in 10.1?

## 10.6 Approval gate
The two pages will be built only after the user approves 10.1 to 10.5.

## 10.7 Status: APPROVED and built
User approved section 10 and chose **8 to 12 guests** for Ryan Cottage. Built as `test-property-blue-heaven-cottage.html` and `test-property-ryan-cottage.html` (generator: `property-pages-build/data.js`). Photos for both and the Blue Heaven map link are still placeholders. Netlify bundle now holds 12 pages.

# 11. Featuring the stays on the home page and home stay page
- Planned for about 32 stays, so no page lists them all. **Home page: 6 picks. Home stay page: 8 picks.** Both link to `all-stays-in-kodaikanal.html`, a filterable list (by size, "Show more" 12 at a time) that grows with the data.
- Picks are set in `property-pages-build/featured.js` (`HOME_PICKS`, `STAYS_PICKS`). To add a property: add it to `data.js`, run `node property-pages-build/build.js` then `node property-pages-build/featured.js`.
- Cards link to the current `test-property-*.html` files (user choice: pages stay noindex for now). Change `PAGE_URL` in `featured.js` when the pages get live URLs.
- New files: `css/featured-stays.css`, `all-stays-in-kodaikanal.html` (noindex, not in sitemap). Sections added to `index.html` and `home-stay-in-kodaikanal.html`. Not pushed yet.
