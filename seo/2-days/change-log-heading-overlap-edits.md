# Change record: heading edits to remove keyword overlap with the 2-day package page

- **Date:** 30 Dec 2026
- **Edited by:** Claude (AI assistant), in a chat session with the site owner
- **Approved by:** the site owner, explicitly, in chat (see "Approval" below)
- **Status:** edited in the local working copy. Not committed, not pushed, not uploaded to the live site at the time of writing.

## What changed

Six headings were reworded on four pages. Nothing else on those pages was changed.

| # | File | Old heading | New heading |
|---|---|---|---|
| 1 | `kodaikanal-one-day-trip-package.html` (H2) | Kodaikanal Sightseeing Package Inclusions & Exclusions | What Does the Kodaikanal 1 Day Tour Include and Exclude? |
| 2 | `kodaikanal-park-tour.html` (H2) | What Your Kodaikanal Sightseeing Package Includes | What the Kodaikanal Park Tour Includes |
| 3 | `kodaikanal-village-tour.html` (H2) | What Your Kodaikanal Sightseeing Package Includes | What the Kodaikanal Village Tour Includes |
| 4 | `kodaikanal-trip.html` (H3, 2-day plan card) | Kodaikanal trip plan for 2 days | Two days in Kodaikanal |
| 5 | `kodaikanal-trip.html` (H3, 3-day plan card) | Kodaikanal trip plan for 3 days | Three days in Kodaikanal |
| 6 | `kodaikanal-trip.html` (H3, 1-day plan card) | Kodaikanal one day trip | One day in Kodaikanal |

Rows 5 and 6 are covered under "Differences from what was proposed".

Not changed: the parent H2 on `kodaikanal-trip.html` ("Kodaikanal Trip Plan for 1, 2 and 3 Days"), the "2 days tour" button on that page (it still links to `/kodaikanal-2-days-tour-package`), and all body text on all four pages.

## Why

A content check of `kodaikanal-2-days-tour-package.html` against the other 57 pages found two phrase overlaps:

1. **"kodaikanal sightseeing package"**: used as a heading on the 2-day page and on the 1-day, park-tour and village-tour pages. All four had near-identical "what is included" headings. This is a keyword of about 260 searches a month. The overlap makes it unclear to Google which page should rank for the phrase.
2. **"kodaikanal trip plan for 2 days"**: used as a heading on `kodaikanal-trip.html` and as text on the 2-day page. Search Console (30 Sep to 28 Dec 2026) showed the 2-day page at about position 67 for this phrase (13 impressions), and `/tour-packages-in-kodaikanal` at about position 41. The 2-day page has the full day-by-day plan and rates, so it should own the phrase.

The edits keep the phrase on the 2-day page and give each of the other pages a heading that names what that page covers.

No copied text was involved. The check found 99.6% of the 2-day page's 6-word phrases on no other page.

## Approval

- The overlaps were explained to the site owner, with the proposed fix: keep the phrase on the 2-day page, reword the other three "sightseeing package" headings, and change the heading on `kodaikanal-trip.html` to something broader with a link to the 2-day page. The proposal said the page heading would be changed.
- The site owner replied: **"yes make those heading edits"** (30 Dec 2026).
- This is explicit approval of the heading changes described in the proposal. It did not name the exact new wording.

## Differences from what was proposed (for review)

- **New wording was chosen by Claude.** The approval did not specify the exact text of each new heading.
- **`kodaikanal-trip.html`:** the proposal suggested "Kodaikanal trip plans by number of days". The parent H2 on that page ("Kodaikanal Trip Plan for 1, 2 and 3 Days") already says this, and the changed heading is one of three plan cards. So the card heading became "Two days in Kodaikanal".
- **Two extra edits (rows 5 and 6):** the 3-day and 1-day card headings on the same page were reworded as well, so all three cards read the same way. These were not named in the proposal. They are the same kind of change on the same page, but they were not individually approved. Revert them if not wanted.

## How to revert

Replace each new heading with the old one from the table above. Nothing else needs to change.

## Upload list

`kodaikanal-one-day-trip-package.html`, `kodaikanal-park-tour.html`, `kodaikanal-village-tour.html`, `kodaikanal-trip.html`
