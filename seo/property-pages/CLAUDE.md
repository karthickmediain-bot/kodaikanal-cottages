# Rules for the 12 property pages

Applies to `happy-points-cottages-kodaikanal.html` and the 11 generated pages (`vacation-villa`, `jk-cottage`, `hide-away-cottages`, `stone-crest-cottage`, `be-vista-home-stay`, `zill-breeze-apartment`, `apollo-cottage`, `glad-stone-cottage`, `tulips-villa`, `blue-heaven-cottage`, `ryan-cottage` `-kodaikanal.html`), plus `property-pages-build/data.js`, `build.js`, `featured.js`, the all-stays page, the featured-stays cards, and any copy, FAQ, meta, Open Graph or schema written about these properties.

## The only source of facts

Use **only** `seo/property-pages/property-source-details.md` (copied from the client's spreadsheet `COTTAGES KODAIKANAL (3).xlsx`) for:

- rates (non-season and peak), extra person and extra bed prices, campfire price
- room and bathroom counts, bed types, living rooms
- guest capacity, standard and maximum guests
- amenities (TV, Wi-Fi, parking, kettle, hot water, power backup, garden, play area, food, kitchen, room service, housekeeping, barbecue, caretaker, cook, travel arrangement)
- area name, distance from lake and bus stand, nearby places and distances, road access

Do not use memory, general knowledge, earlier versions of a page, other pages on this site, or competitor pages for these facts.

## Rules

1. **Copy numbers and names exactly** from the source file. Never round, average or "fix" a rate or distance.
2. **Never add a fact that is not in the source file.** If something is missing, ask the user. Do not guess and do not fill the gap from memory.
3. **If a page and the source file disagree, the source file wins.** Fix the page (through `data.js` and the generators) and tell the user what changed.
4. **Same numbers everywhere:** visible text, FAQ, headings, title, meta description, Open Graph and Twitter text, JSON-LD schema, the featured-stay cards and the all-stays page. Check all of them after any change.
5. **When the client sends new details,** update the source file first (change the "as of" date), then `data.js`, then rebuild, then re-check rule 4.
6. Never write "No alcohol", "No pets" or "No unmarried couples" on a property page, even though the spreadsheet says pets are not allowed (user decision).
7. Policy wording not in the spreadsheet (check-in and check-out times, 21+ booker, refund and transfer terms) stays as already approved. Do not change it without asking.

## Before finishing any change

- Compare every rate, distance, guest count and amenity on the changed pages with the source file.
- Report any difference you found and fixed, and anything you could not confirm from the source file.
- Do not commit or push unless the user asks.

## Cross-selling is allowed (from the playbook, not the spreadsheet)

The spreadsheet covers the stay itself. Mentions of the site's own cab routes (Madurai, Coimbatore, Dindigul, Kodai Road, Palani), local sightseeing cabs, jeep safari, campfire, tours and packages are **cross-selling** and are taken from `seo/property-pages/property-page-conversion-playbook.md` (section 2.6 "Rates already published" and section 6.3). Use the playbook's published prices and link to the matching site page. Do not remove these mentions as "unsourced".

## Where the pages live

The 12 property pages and the all-stays page are in the `property/` folder (URLs `/property/<name>`). `build.js` and `featured.js` write there and link css, js, images and partials from the site root (`/css/...`). Old root addresses 301 to the new ones in `.htaccess`.
