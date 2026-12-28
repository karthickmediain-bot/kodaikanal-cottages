/* Builds the individual property test pages from the approved Happy Points page markup
   (happy-points-cottages-kodaikanal.html). Run from the project root:
     node property-pages-build/build.js
   Page styles: css/happy-points.css (unchanged) + css/property-pages.css (new classes only).
   Page script: js/property-page.js, configured by window.HPP_PROPERTY in each page. */
const fs = require("fs");
const path = require("path");
const props = require("./data.js");

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.cottageskodaikanal.com/";
const PH = "images/placeholder-photo.svg";
const PHW = "images/properties/placeholder-wide.svg";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const rs = (n) => "₹" + n.toLocaleString("en-IN");
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const WORD = ["zero", "one", "two", "three", "four", "five", "six"];

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <symbol id="hpi-tv" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8"/></symbol>
    <symbol id="hpi-wifi" viewBox="0 0 24 24"><path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4.2 4.2 0 0 1 6 0M12 19.5h.01"/></symbol>
    <symbol id="hpi-drop" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></symbol>
    <symbol id="hpi-bolt" viewBox="0 0 24 24"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6Z"/></symbol>
    <symbol id="hpi-cup" viewBox="0 0 24 24"><path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4ZM16 11h1.5a2.5 2.5 0 0 1 0 5H16M9 3v3M12 3v3"/></symbol>
    <symbol id="hpi-park" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.5 17V7H13a3 3 0 0 1 0 6H9.5"/></symbol>
    <symbol id="hpi-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.5 3.5-5.5 7-5.5s6.2 2 7 5.5"/></symbol>
    <symbol id="hpi-bell" viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0 1 12 0v6M4 17h16M10 20.5h4"/></symbol>
    <symbol id="hpi-broom" viewBox="0 0 24 24"><path d="m19 4-7 8M9 10l5 5-3 6-8-7ZM7 17l2-3"/></symbol>
    <symbol id="hpi-food" viewBox="0 0 24 24"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4"/></symbol>
    <symbol id="hpi-fire" viewBox="0 0 24 24"><path d="M12 3c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.3.8 2 1.6 2.3C10.2 8 10.8 5.5 12 3Z"/></symbol>
    <symbol id="hpi-grill" viewBox="0 0 24 24"><path d="M4 9h16a8 8 0 0 1-16 0ZM8 16l-2 5M16 16l2 5M9 3v3M12 2v4M15 3v3"/></symbol>
    <symbol id="hpi-car" viewBox="0 0 24 24"><path d="M4 16v-3l1.6-4.2A2 2 0 0 1 7.5 7.5h9a2 2 0 0 1 1.9 1.3L20 13v3M3 16h18"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></symbol>
    <symbol id="hpi-leaf" viewBox="0 0 24 24"><path d="M12 21v-8M12 13c0-4 3-6 6-6 0 4-2 6-6 6ZM12 15c0-3-2-5-5-5 0 3 2 5 5 5Z"/></symbol>
    <symbol id="hpi-swing" viewBox="0 0 24 24"><path d="M5 3h14M8 3l-2 12M16 3l2 12M5 15h6M13 15h6"/></symbol>
  </defs></svg>`;

const ico = (id) => `<svg class="hpp-i"><use href="#hpi-${id}"/></svg>`;
const li = (id, text) => `<li>${ico(id)}${text}</li>`;

/* ---------- fixed blocks (same on every page, copied from the approved page) ---------- */
const PACKAGES = `<div class="hpp-pkbar-row">
                <a class="hpp-pk" href="${SITE}kodaikanal-one-day-trip-package"><img src="images/packages/package-one-day-loop.webp" alt="Kodaikanal 1 day tour package" width="400" height="300" loading="lazy" /><span><b>1 day</b><small>1 night</small><em>From ₹5,500</em></span></a>
                <a class="hpp-pk" href="${SITE}kodaikanal-2-days-tour-package"><img src="images/packages/package-two-day-route.webp" alt="Kodaikanal 2 day tour package" width="400" height="300" loading="lazy" /><span><b>2 days</b><small>1 night</small><em>From ₹7,500</em></span></a>
                <a class="hpp-pk" href="${SITE}kodaikanal-tour-packages-for-3-days"><img src="images/packages/package-three-day-tour.webp" alt="Kodaikanal 3 day tour package" width="400" height="300" loading="lazy" /><span><b>3 days</b><small>2 nights</small><em>From ₹12,500</em></span></a>
              </div>`;

const tc = (img, alt, w, h, title, text, fromLabel, fromVal, link, add) =>
  `<article class="hpp-tc"><img src="${img}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" /><div class="hpp-tc-b"><h3>${title}</h3><p>${text}</p><div class="hpp-tc-foot"><span class="hpp-from"><small>${fromLabel}</small><b>${fromVal}</b></span><span class="hpp-tc-act">${link ? `<a class="hpp-link" href="${SITE}${link}">${link.indexOf("-to-kodaikanal") > -1 ? "Route details" : "Details"}</a>` : ""}${add || ""}</span></div></div></article>`;
const addBtn = (key, label, price) => `<button type="button" class="hpp-add" data-add="${key}" data-label="${esc(label)}"${price ? ` data-price="${price}"` : ""} aria-pressed="false">+ Add</button>`;

const CAB_CARDS = [
  tc("images/routes/madurai-to-kodaikanal.webp", "The road from Madurai to Kodaikanal", 1000, 666, "Madurai", "Cab from Madurai or the airport", "From", "₹3,800", "madurai-to-kodaikanal", addBtn("cab-madurai", "Madurai cab (one way)", 3800)),
  tc("images/routes/coimbatore-to-kodaikanal.webp", "The road from Coimbatore to Kodaikanal", 1600, 637, "Coimbatore", "Cab from Coimbatore or the airport", "From", "₹5,000", "coimbatore-to-kodaikanal", addBtn("cab-coimbatore", "Coimbatore cab (one way)", 5000)),
  tc("images/routes/dindigul-to-kodaikanal.webp", "The road from Dindigul to Kodaikanal", 1000, 666, "Dindigul", "Cab from Dindigul station", "From", "₹3,000", "dindigul-to-kodaikanal", addBtn("cab-dindigul", "Dindigul cab (one way)", 3000)),
  tc("images/scenery/vehicle-hero-forest-road.webp", "A cab on the forest ghat road up to Kodaikanal", 1600, 637, "Palani", "Cab after a Palani temple visit", "From", "₹2,500", "palani-to-kodaikanal", addBtn("cab-palani", "Palani cab (one way)", 2500)),
  tc("images/routes/kodai-road-to-kodaikanal.webp", "The road from Kodai Road station to Kodaikanal", 1000, 666, "Kodai Road", "Cab from the railway station", "From", "₹2,500", "kodai-road-to-kodaikanal", addBtn("cab-kodairoad", "Kodai Road cab (one way)", 2500)),
].join("\n            ");

const LOCAL_CAB = tc("images/rides/sedan-misty-road.webp", "A cab on a misty Kodaikanal road", 1600, 901, "Local sightseeing cab", "A private cab and driver for the lake, parks and viewpoints. 8 hours or 80 km.", "From", "₹2,500", "cabs-in-kodaikanal", addBtn("cab-local", "Local sightseeing cab", 2500));
const PARK_TOUR = tc("images/packages/package-half-day-local.webp", "Half-day park tour in Kodaikanal", 400, 300, "Park tour", "Bryant Park, Chettiar Park and Silver Cascade, half a day.", "From", "₹1,700", "kodaikanal-park-tour", addBtn("park-tour", "Park tour", 1700));
const JEEP = tc("images/jeep-safari/jeep-safari-red-jeep-forest-trail.webp", "A red jeep on a forest trail near Kodaikanal", 736, 1308, "Jeep safari", "A guided ride through shola forest and ridge viewpoints. Per private jeep.", "From", "₹3,200", "kodaikanal-jeep-safari", addBtn("jeep", "Jeep safari", 3200));
const BERIJAM = tc("images/enhanced/berijam-lake.webp", "Berijam Lake", 1472, 1104, "Berijam Lake tour", "A forest road to a quiet lake. A forest pass is needed, so ask early.", "Price", "Free quote", "kodaikanal-berijam-forest-tour", addBtn("berijam", "Berijam Lake tour"));

const PACK_CARDS = `<article class="hpp-tc"><img src="images/packages/package-one-day-loop.webp" alt="Kodaikanal 1 day tour package" width="400" height="300" loading="lazy" /><div class="hpp-tc-b"><h3>1 day, 1 night</h3><p>One planned sightseeing day</p><div class="hpp-tc-foot"><span class="hpp-from"><small>From</small><b>₹5,500</b></span><span class="hpp-tc-act"><a class="hpp-link" href="${SITE}kodaikanal-one-day-trip-package">Details</a></span></div></div></article>
            <article class="hpp-tc"><img src="images/packages/package-two-day-route.webp" alt="Kodaikanal 2 day tour package" width="400" height="300" loading="lazy" /><div class="hpp-tc-b"><h3>2 days, 1 night</h3><p>Two days of sightseeing at an easy pace</p><div class="hpp-tc-foot"><span class="hpp-from"><small>From</small><b>₹7,500</b></span><span class="hpp-tc-act"><a class="hpp-link" href="${SITE}kodaikanal-2-days-tour-package">Details</a></span></div></div></article>
            <article class="hpp-tc"><img src="images/packages/package-three-day-tour.webp" alt="Kodaikanal 3 day tour package" width="400" height="300" loading="lazy" /><div class="hpp-tc-b"><h3>3 days, 2 nights</h3><p>Three days, including the farther sights</p><div class="hpp-tc-foot"><span class="hpp-from"><small>From</small><b>₹12,500</b></span><span class="hpp-tc-act"><a class="hpp-link" href="${SITE}kodaikanal-tour-packages-for-3-days">Details</a></span></div></div></article>`;

const OTHER = {
  "2br": ["2-bedroom-cottage-in-kodaikanal", "images/scenery/hero-villa-misty.webp", "A cottage in the Kodaikanal mist", 1600, 900, "2 bedroom cottages", "Private cottages for families and small groups", "Ask for today's rate"],
  "3br": ["3-bedroom-cottage-in-kodaikanal", "images/properties/cottage-showcase-3bhk.webp", "A 3 bedroom cottage in Kodaikanal with a covered porch", 1600, 893, "3 bedroom cottages", "Room for two families to stay together", "Ask for today's rate"],
  "4br": ["4-bedroom-cottage-in-kodaikanal", "images/hero/welcoming-host-villa.webp", "A cottage with a host welcoming guests", 1672, 941, "4 bedroom cottages", "Space for bigger families and friends", "Ask for today's rate"],
  "5br": ["5-bedroom-cottage-in-kodaikanal", "images/scenery/hero-cottage-5bhk.webp", "A five bedroom cottage", 1600, 900, "5 bedroom cottages", "One roof for a large family or group", "Ask for today's rate"],
  villas: ["villas-in-kodaikanal", "images/property-types/property-villas.webp", "A villa in Kodaikanal", 1459, 1078, "Villas", "A whole house, with more privacy", "From ₹10,000 a night"],
  group: ["groupstay-in-kodaikanal", "images/group-stay/group-stay-comfort.webp", "A comfortable group stay", 1280, 720, "Group stay", "Stays for large groups, with meals", "From ₹550 per person"],
  home: ["home-stay-in-kodaikanal", "images/properties/homestay-front-1.webp", "A home stay in Kodaikanal", 1600, 900, "Home stays", "A local host and a home-style stay", "Ask for today's rate"],
};

/* ---------- per-property pieces ---------- */
function derive(p) {
  const multi = p.units > 1;
  const unitPlural = multi || p.unitWord === "cottage" ? p.unitWord + "s" : p.unitWord + "s";
  const beds = p.bedsPerUnit, baths = p.bathsPerUnit;
  const totalBeds = beds * p.units;
  const food = !!p.amen.food;
  const livingText = p.livingText || (p.living > 1 ? `${WORD[p.living]} living rooms` : "a living room");
  return { multi, unitPlural, beds, baths, totalBeds, food, livingText };
}

function facts(p, d) {
  const f = d.multi
    ? [["Bedrooms", `${d.beds} per ${p.unitWord}`], ["Bathrooms", `${d.baths} attached`], ["Sleeps", `${p.optGuests[0].replace(" guests", "")} per ${p.unitWord}`], ["Beds", p.bedShort]]
    : [["Bedrooms", `${d.beds}`], ["Bathrooms", `${d.baths} attached`], ["Sleeps", p.optGuests[0].replace(" guests", "")], ["Beds", p.bedShort]];
  return f.map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("\n              ");
}

function mosaic(p, d) {
  const t = (id, src, alt, w, h, extra) => `<button type="button" class="hpp-tile${extra ? " " + extra : ""}" data-open="${id}"><img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}"${id === "front" ? ' fetchpriority="high"' : ""} />${id === "view-1" ? '<span class="hpp-more">See all photos</span>' : ""}</button>`;
  return [
    t("front", PHW, `${p.name} photo coming soon`, 1280, 582),
    t("bedroom-1", PH, "Bedroom photo coming soon", 600, 750),
    t("living-room", PH, "Living room photo coming soon", 600, 750),
    t("bathroom", PH, "Bathroom photo coming soon", 600, 750),
    t("view-1", PH, "View photo coming soon", 600, 750, "hpp-tile--views"),
  ].join("\n              ");
}

function gallery(p, d) {
  const tiles = [];
  const tile = (g, capText, id, src, alt, w, h, extra) => tiles.push(`<button type="button" class="hpp-tile${extra ? " " + extra : ""}" data-g="${g}" data-cap="${esc(capText)}" data-id="${id}"><img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" /><span class="hpp-cap">${esc(capText)}</span></button>`);
  tile("outside", `${p.name} from outside`, "front", PHW, `${p.name} from outside, photo coming soon`, 1280, 582, "hpp-tile--wide");
  const nb = Math.min(d.totalBeds, 4);
  for (let i = 1; i <= nb; i++) tile("bedrooms", `Bedroom ${i}`, "bedroom-" + i, PH, `Bedroom ${i} at ${p.name}, photo coming soon`, 600, 750);
  tile("living", "Living room", "living-room", PH, "Living room, photo coming soon", 600, 750);
  tile("bathroom", "Attached bathroom", "bathroom", PH, "Attached bathroom, photo coming soon", 600, 750);
  if (p.amen.garden) tile("garden", "Garden", "garden", PH, "Garden, photo coming soon", 600, 750);
  for (let i = 1; i <= 2; i++) tile("views", `View from ${p.name}`, "view-" + i, PH, `View from ${p.name}, photo coming soon`, 600, 750, "hpp-tile--views");
  const filters = [["all", "All"], ["outside", "Outside"], ["bedrooms", "Bedrooms"], ["living", "Living room"], ["bathroom", "Bathroom"]];
  if (p.amen.garden) filters.push(["garden", "Garden"]);
  filters.push(["views", "Views"]);
  return {
    buttons: filters.map((f) => `<button type="button" data-g="${f[0]}" aria-pressed="${f[0] === "all"}">${f[1]}</button>`).join("\n          "),
    tiles: tiles.join("\n          "),
  };
}

function options(p, d) {
  const pick = (n, title, line) => `<button type="button" class="hpp-opt" data-pick="${n}" aria-pressed="${n === 1}">
            <strong class="hpp-opt-h">${title}</strong><span class="hpp-opt-guests">${line}</span>
            <span class="hpp-opt-rates"><span><small>Non-season</small><b>${rs(p.rate.off * n)}</b></span><span><small>Peak season</small><b>${rs(p.rate.peak * n)}</b></span></span>
            <span class="hpp-opt-pick"><span class="off">Select</span><span class="on">✓ Selected</span></span>
          </button>`;
  if (!d.multi) return pick(1, p.whole, `${d.beds} bedrooms · ${p.optGuests[0]}`);
  return Array.from({ length: p.units }, (_, i) => i + 1).map((n) => pick(n, `${n} ${n > 1 ? d.unitPlural : p.unitWord}`, `${n * d.beds} bedrooms · ${p.optGuests[n - 1]}`)).join("\n          ");
}

function goodToKnow(p) {
  const extra = p.extra === p.extraBed ? `An extra bed or extra person is ${rs(p.extra)}.` : `An extra person is ${rs(p.extra)}. An extra bed is ${rs(p.extraBed)}.`;
  const fire = p.fire && p.bbq ? `A campfire is ${rs(p.fire)} extra. Barbecue is available.` : !p.fire && p.bbq ? "There is no campfire. Barbecue is available." : p.fire ? `A campfire is ${rs(p.fire)} extra.` : "There is no campfire or barbecue at this stay.";
  return `<li>Rates are per night and cover the stay only.</li>
            <li>Peak season needs at least 2 nights.</li>
            <li>${extra}</li>
            <li>${fire}</li>`;
}

function included(p, d) {
  const a = p.amen;
  const inside = [];
  if (a.tv) inside.push(li("tv", "TV"));
  if (a.wifi) inside.push(li("wifi", "Wi-Fi"));
  if (a.hotwater) inside.push(li("drop", "Hot water"));
  if (a.power) inside.push(li("bolt", "Power backup"));
  if (a.kettle) inside.push(li("cup", "Water kettle"));
  if (a.parking) inside.push(li("park", "Parking"));
  if (a.garden) inside.push(li("leaf", "Garden"));
  if (a.play) inside.push(li("swing", "Children's play area"));
  const care = [];
  if (a.caretaker) care.push(li("user", "Caretaker"));
  if (a.cook) care.push(li("food", "Cook"));
  if (a.roomservice) care.push(li("bell", "Room service"));
  if (a.housekeeping) care.push(li("broom", "Housekeeping"));
  if (a.travel) care.push(li("car", "We can arrange your travel"));
  const fire = [];
  if (a.food) fire.push(li("food", "Homemade food (order ahead)"));
  if (p.fire) fire.push(li("fire", `Campfire ${rs(p.fire)}`));
  if (p.bbq) fire.push(li("grill", "Barbecue available"));
  const box = (title, items) => (items.length ? `<div class="hpp-incl-box"><h3>${title}</h3><ul class="hpp-list">\n            ${items.join("")}</ul></div>` : "");
  const no = ["A self-cooking kitchen"];
  if (!a.garden && !a.play) no.push("A garden or a children's play area");
  else if (a.garden && !a.play) no.push("A children's play area");
  if (!a.power) no.push("Power backup");
  if (!a.food) no.push("Meals (there is no food service)");
  if (!a.cook) no.push("A cook");
  if (!a.roomservice) no.push("Room service");
  if (!p.fire) no.push("A campfire");
  if (!p.bbq) no.push("A barbecue");
  no.push("Bathroom accessories", "Pets");
  return `<div class="hpp-incl">
          ${box("Inside", inside)}
          ${box("Looked after", care)}
          ${box("Food and fire", fire)}
        </div>
        <div class="hpp-no"><h3>Not available</h3><ul>${no.map((x) => `<li>${x}</li>`).join("")}</ul></div>
        ${p.fire ? `<div class="hpp-quick"><button type="button" class="hpp-add" data-add="campfire" data-label="Campfire" data-price="${p.fire}" aria-pressed="false">+ Add campfire ${rs(p.fire)}</button><span class="hpp-fine" style="margin:0">Added to your estimate and your WhatsApp message.</span></div>` : ""}`;
}

function location(p) {
  const rows = p.places.map((x) => `<li><span>${x[0]}</span><b>${x[1]} km</b></li>`);
  const hasLake = p.places.some((x) => /Lake/.test(x[0]));
  if (!hasLake) rows.push(`<li><span>Kodaikanal Lake and bus stand</span><b>about ${p.lakeKm} km</b></li>`);
  else if (p.id === "zill-breeze") rows.push(`<li><span>Bus stand</span><b>about ${p.lakeKm} km</b></li>`);
  const map = p.mapQ
    ? `<p><a class="hpp-link" href="https://www.google.com/maps?q=${p.mapQ}&z=17&hl=en" target="_blank" rel="noopener">Open in Google Maps &rarr;</a></p>`
    : "";
  const frame = p.mapQ
    ? `<iframe class="hpp-map" title="${esc(p.name)} on Google Maps" src="https://www.google.com/maps?q=${p.mapQ}&z=17&hl=en&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
    : `<div class="hpp-mapph" role="img" aria-label="Map coming soon"><b>Map coming soon</b><span>The exact location will appear here once the Google Maps link is added.</span></div>`;
  return `<div>
            <ul class="hpp-dist">
              ${rows.join("\n              ")}
            </ul>
            ${map}
            <div class="hpp-bridge">Want to see them all without driving the hill roads? <a href="#trip">Build your trip below.</a></div>
          </div>
          ${frame}`;
}

function tripPanels(p, d) {
  const isPark = ["park-day", "lake-park-day"].includes(p.trek.id);
  const around = [LOCAL_CAB];
  if (!isPark) around.push(PARK_TOUR);
  const t = p.trek;
  const trekCard = tc(t.img, t.alt, 1600, 900, t.title, t.text, t.priceN ? "From" : "Price", t.price.replace("From ", ""), t.link, addBtn(t.id, t.title, t.priceN));
  const doCards = [JEEP, BERIJAM, trekCard];
  if (p.lake) doCards.push(tc(p.lake.img, p.lake.alt, 1600, 900, p.lake.title, p.lake.text, "Price", p.lake.price, p.lake.link, addBtn(p.lake.id, p.lake.title)));
  if (p.fire) doCards.push(tc("images/properties/tent-campfire-evening.webp", "An evening campfire", 1600, 900, "Campfire", `Gather around a fire at your ${p.unitWord}.`, "Price", rs(p.fire), null, addBtn("campfire", "Campfire", p.fire)));
  else if (p.bbq) doCards.push(tc("images/properties/tent-campfire-evening.webp", "An evening outdoors", 1600, 900, "Barbecue evening", `Barbecue is available at ${p.name}. There is no campfire, so a barbecue is the way to spend the evening outdoors.`, "Price", "On request", null, addBtn("barbecue", "Barbecue")));
  return `<div class="hpp-panel" role="tabpanel" id="p-there" aria-labelledby="tab-there">
          <p class="hpp-panel-note">One-way cab fares to Kodaikanal. Add a return trip if the same driver should take you home.</p>
          <div class="hpp-cards">
            ${CAB_CARDS}
          </div>
        </div>

        <div class="hpp-panel" role="tabpanel" id="p-around" aria-labelledby="tab-around" hidden>
          <div class="hpp-cards">
            ${around.join("\n            ")}
          </div>
        </div>

        <div class="hpp-panel" role="tabpanel" id="p-do" aria-labelledby="tab-do" hidden>
          <div class="hpp-cards">
            ${doCards.join("\n            ")}
          </div>
        </div>

        <div class="hpp-panel" role="tabpanel" id="p-pack" aria-labelledby="tab-pack" hidden>
          <p class="hpp-panel-note">Prefer a ready plan? Stay, cab and sightseeing together. Prices are per couple.</p>
          <div class="hpp-cards">
            ${PACK_CARDS}
          </div>
        </div>`;
}

/* Plans: price = stay (one unit) + listed add-on prices, as on the approved page */
function plans(p) {
  const stay2 = p.rate.off * 2;
  const A = { cabM: 3800, cabL: 2500, jeep: 3200 };
  const hasFire = !!p.fire;
  const list = {
    weekend: { nights: 2, season: "off", add: hasFire ? ["campfire"] : ["cab-local"], price: stay2 + (hasFire ? p.fire : A.cabL), desc: hasFire ? "2 nights, non-season, with a campfire" : "2 nights, non-season, with a local sightseeing cab", name: p.planNames[0] },
    family: { nights: 2, season: "off", add: ["cab-madurai", "cab-local"], price: stay2 + A.cabM + A.cabL, desc: "2 nights, a Madurai pickup and a local sightseeing cab", name: p.planNames[1] },
    adventure: { nights: 2, season: "off", add: ["cab-madurai", "cab-local", "jeep"].concat(hasFire ? ["campfire"] : []), price: stay2 + A.cabM + A.cabL + A.jeep + (hasFire ? p.fire : 0), desc: `The ${p.planNames[1]}, plus a jeep safari${hasFire ? " and a campfire" : ""}`, name: p.planNames[2] },
  };
  const html = Object.keys(list).map((k) => `<article class="hpp-pl"><h3>${list[k].name}</h3><p>${list[k].desc}</p><div class="hpp-pl-price">${rs(list[k].price)} <small>estimate</small></div><button type="button" class="hpp-btn" data-plan="${k}">Use this plan</button></article>`).join("\n          ");
  const cfg = {};
  Object.keys(list).forEach((k) => (cfg[k] = { nights: list[k].nights, season: list[k].season, add: list[k].add, name: list[k].name }));
  return { html, cfg };
}

function faq(p, d) {
  const a = p.amen;
  const priceA = d.multi
    ? `${rs(p.rate.off)} outside peak season and ${rs(p.rate.peak)} in peak season, per ${p.unitWord}. The rate covers the stay only.`
    : `${rs(p.rate.off)} outside peak season and ${rs(p.rate.peak)} in peak season for the whole ${p.unitWord}. The rate covers the stay only. An extra person is ${rs(p.extra)}.`;
  const guestsA = d.multi
    ? `${p.optGuests[0].replace("guests", "").trim().replace("to", "to")} guests in each ${p.unitWord}. ${cap(WORD[p.units])} ${d.unitPlural} together take ${p.optGuests[p.units - 1].replace("Up to ", "up to ")}.`
    : `${cap(p.name)} suits ${p.optGuests[0]}.`;
  const foodA = a.food
    ? `Yes, homemade food, cooked when you order it ahead. There is no self-cooking kitchen.`
    : a.cook
    ? `Meals are not provided at ${p.name}, but a cook is available on the property. There is no self-cooking kitchen.`
    : `No. Meals are not provided at ${p.name}, and there is no self-cooking kitchen. Plan your meals in town.`;
  const hasLake = p.places.some((x) => /Lake/.test(x[0]));
  const lakeA = p.id === "zill-breeze" ? "The lake is about 2 km away. The bus stand is about 3.3 km away." : `About ${p.lakeKm} km from the lake and the bus stand, on a good road.`;
  const items = [
    [d.multi ? `How much does a ${p.unitWord} cost per night?` : `How much does ${p.name} cost per night?`, priceA],
    [d.multi ? `How many guests fit in a ${p.unitWord}?` : "How many guests can stay?", guestsA.replace(/^(\d+) to (\d+) guests guests/, "$1 to $2 guests")],
    ["Can we bring children?", "Yes. Children are welcome. The person booking must be 21 or older."],
    ["Is food available?", foodA],
    p.uniqueQ,
    ["How far is it from Kodaikanal Lake?", lakeA],
    ["What are the check-in and check-out times?", "Check-in from 12 PM and check-out at 10 AM. Early check-in is free when available. Ask a day before."],
  ];
  return items;
}

function guestsAnswerFix(items, p, d) {
  if (d.multi) {
    const first = p.optGuests[0].replace(" guests", "");
    items[1][1] = `${first} guests in each ${p.unitWord}. All ${WORD[p.units]} ${d.unitPlural} together take ${p.optGuests[p.units - 1].replace("Up to ", "up to ")}.`;
  }
  return items;
}

function rules(p, d) {
  const foodLine = d.food ? "Tell us before you arrive if you want homemade meals, and order them ahead." : p.amen.cook ? `Meals are not provided at ${p.name}. A cook is available on the property.` : `Meals are not provided at ${p.name}.`;
  return `<div class="hpp-rules">
          <div class="hpp-rule"><h3>Times</h3><ul><li>Check-in 12 PM, check-out 10 AM.</li><li>Early check-in is free when available. Ask a day before you arrive.</li></ul></div>
          <div class="hpp-rule"><h3>Paying</h3><ul><li>Pay 30% to confirm. Pay the balance at check-in.</li><li>Bookings are non-refundable. If plans change, ask us to move your dates, or pass the booking to family or friends. Tell us as early as you can.</li></ul></div>
          <div class="hpp-rule"><h3>Who can stay</h3><ul><li>The person booking must be 21 or older. Children are welcome.</li><li>Unmarried couples cannot stay.</li><li>No alcohol on the premises. No pets.</li><li>Illegal activity is not tolerated.</li></ul></div>
          <div class="hpp-rule"><h3>Food and safety</h3><ul><li>${foodLine}</li><li>You are responsible for your safety and belongings. Breaking these terms can end your stay without a refund.</li><li>If a tour you booked with us changes for operational reasons, we tell you before departure.</li></ul></div>
        </div>
        <ol class="hpp-steps" aria-label="How to book"><li>Send your dates</li><li>We check and quote</li><li>Pay 30% to hold your dates</li><li>Arrive from 12 PM</li></ol>`;
}

/* ---------- the page ---------- */
function build(p) {
  const d = derive(p);
  const h = p.hd;
  const g = gallery(p, d);
  const pl = plans(p);
  const faqItems = guestsAnswerFix(faq(p, d), p, d);
  const chooseLead = d.multi
    ? `Every ${p.unitWord} has the same layout: ${WORD[d.beds]} bedrooms with ${p.bedType}, ${WORD[d.baths]} attached bathrooms and a living room. Pick the number of ${d.unitPlural} that fits your group.`
    : `The whole ${p.unitWord} is yours: ${WORD[d.beds]} bedrooms with ${p.bedType}, ${WORD[d.baths]} attached bathrooms and ${d.livingText}. Pick the season that fits your dates and see your estimate.`;
  const kickerIncluded = d.multi ? `Inside each ${p.unitWord}` : `Inside the ${p.unitWord}`;
  const cardNote = `Stay only &middot; ${p.amen.wifi ? "Wi-Fi &middot; " : ""}${p.amen.parking ? "Parking &middot; " : ""}${p.amen.caretaker ? "Caretaker" : "Housekeeping"}`;
  const cotOptions = d.multi
    ? Array.from({ length: p.units }, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? d.unitPlural : p.unitWord}</option>`).join("")
    : `<option value="1">${p.whole}</option>`;
  const cotLabel = d.multi ? cap(d.unitPlural) : "Stay";
  const fireField = p.fire ? `<label class="hpp-check"><input type="checkbox" id="hpp-fire" /> Add a campfire (&#8377;${p.fire.toLocaleString("en-IN")})</label>` : "";
  const cfg = {
    name: p.name, units: p.units, unitWord: p.unitWord, unitPlural: d.unitPlural, whole: p.whole || "", beds: d.beds,
    rate: p.rate, fire: p.fire, guestFrom: p.guestFrom, perUnitMax: p.perUnitMax, siteMax: p.siteMax, plans: pl.cfg,
  };
  const otherCards = p.more.map((k) => {
    const o = OTHER[k];
    return `<a class="hpp-oc" href="${SITE}${o[0]}"><img src="${o[1]}" alt="${esc(o[2])}" width="${o[3]}" height="${o[4]}" loading="lazy" /><div><h3>${o[5]}</h3><p>${o[6]}</p><b>${o[7]}</b></div></a>`;
  }).join("\n          ");
  const optsClass = d.multi ? (p.units === 4 ? " hpp-opts--four" : "") : " hpp-opts--one";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- TEST PAGE: not for the live site. Not linked from any page, not in the sitemap. -->
  <meta name="robots" content="noindex, nofollow" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.meta)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css?v=hdr15" />
  <link rel="stylesheet" href="css/happy-points.css?v=23" />
  <link rel="stylesheet" href="css/property-pages.css?v=1" />
  <script>document.documentElement.className += " hpp-js";</script>
</head>
<body class="hpp-page">
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${SPRITE}

  <div id="site-header" data-include="partials/header.html"></div>

  <main id="main-content">

    <!-- 1. HERO -->
    <section class="hpp-hero" id="top">
      <div class="hpp-wrap">
        <nav class="hpp-crumb" aria-label="Breadcrumb"><a href="${SITE}">Home</a> &rarr; <a href="${SITE}home-stay-in-kodaikanal">Stays in Kodaikanal</a> &rarr; <span aria-current="page">${esc(p.name)}</span></nav>
        <div class="hpp-shell">
        <div class="hpp-hero-grid">
          <div class="hpp-main">
            <div class="hpp-mosaic">
              ${mosaic(p, d)}
            </div>
            <div class="hpp-titlebar">
              <div>
                <h1>${esc(h.h1)}</h1>
                <p class="hpp-addr">${esc(p.area)} &middot; ${p.lakeKm} km from Kodaikanal Lake</p>
              </div>
              <a class="hpp-seeall" href="#photos">All photos</a>
            </div>
            <dl class="hpp-facts">
              ${facts(p, d)}
            </dl>
            <h2 class="hpp-about-h">${esc(h.about)}</h2>
            <p class="hpp-sub">${p.about}</p>
            <div class="hpp-pkbar">
              <p class="hpp-pkbar-h"><b>Add a tour to your stay</b><a href="#trip">See all add-ons</a></p>
              ${PACKAGES}
              <p class="hpp-pkbar-note">Prices are per couple. We confirm what is included when you enquire.</p>
            </div>
          </div>

          <div class="hpp-card" id="book">
            <div class="hpp-card-head">
              <div><h2>${esc(p.name)}</h2><p class="hpp-card-note">${cardNote}</p></div>
              <p class="hpp-price-line"><b>&#8377;${p.rate.off.toLocaleString("en-IN")}</b><span>/ night</span></p>
            </div>
            <form class="hpp-form" id="hpp-form" novalidate aria-label="Check availability at ${esc(p.name)}">
              <div class="hpp-joined">
                <div class="hpp-field"><label for="hpp-in">Check in</label><input type="date" id="hpp-in" data-field="check_in" required /></div>
                <div class="hpp-field"><label for="hpp-out">Check out</label><input type="date" id="hpp-out" data-field="check_out" required /></div>
                <div class="hpp-field"><label for="hpp-cot">${cotLabel}</label>
                  <select id="hpp-cot">${cotOptions}</select>
                  <input type="hidden" id="hpp-cot-text" data-field="cottage" value="${d.multi ? "1 " + p.unitWord : p.whole}" /></div>
                <div class="hpp-field"><label for="hpp-guests">Guests</label><select id="hpp-guests" data-field="guests"></select></div>
              </div>
              <div class="hpp-policy">
                <h3>Rates and payment</h3>
                <div class="hpp-field"><span class="hpp-vh" id="hpp-season-l">Season</span>
                  <div class="hpp-seg" role="group" aria-labelledby="hpp-season-l">
                    <button type="button" data-season="off" aria-pressed="true">Non-season &#8377;${p.rate.off.toLocaleString("en-IN")}</button>
                    <button type="button" data-season="peak" aria-pressed="false">Peak season &#8377;${p.rate.peak.toLocaleString("en-IN")}</button>
                  </div></div>
                ${fireField}
                <p class="hpp-pol-line">30% advance holds your dates. Balance at check-in. No refunds, but you can reschedule or transfer.</p>
              </div>
              <div class="hpp-field"><label for="hpp-phone">Mobile number (optional)</label><input type="tel" id="hpp-phone" data-field="phone" inputmode="tel" autocomplete="tel" placeholder="So we can call if WhatsApp fails" /></div>
              <input type="hidden" id="hpp-msg" data-field="message" />
              <div class="hpp-est" aria-live="polite">
                <div class="hpp-est-top"><small id="est-label">Estimate, 1 night</small><b id="est-total">${rs(p.rate.off)}</b></div>
                <p class="hpp-est-line" id="est-adv">Advance to confirm (30%): ${rs(Math.round(p.rate.off * 0.3))}. Balance at check-in.</p>
                <p class="hpp-est-line" id="est-add" hidden></p>
                <p class="hpp-warn" id="est-warn" hidden></p>
              </div>
              <p class="hpp-err" id="hpp-err" role="alert"></p>
              <button type="submit" class="hpp-btn hpp-btn-dark hpp-btn-block"><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 1.5.4 2.9 1.1 4.2L3.5 20.5l4.5-1.1c1.2.6 2.6 1 4 1 4.7 0 8.5-3.8 8.5-8.5S16.7 3.5 12 3.5Z"/></svg>Check availability on WhatsApp</button>
              <p class="hpp-reassure">No payment now. The team confirms the final price for your dates.</p>
              <div class="hpp-time"><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><p>Check-in 12 PM &middot; Check-out 10 AM. Early check-in is free, subject to availability.</p></div>
              <div class="hpp-chips" aria-label="Booking rules">
                <span class="hpp-chip">Booker 21+</span><span class="hpp-chip hpp-chip--ok">Children welcome</span><span class="hpp-chip">No alcohol</span><span class="hpp-chip">No pets</span><span class="hpp-chip">No unmarried couples</span>
              </div>
            </form>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- 2. PHOTOS -->
    <section class="hpp-sec hpp-sec--alt" id="photos">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Photos</span><h2>${esc(h.photos)}</h2><p>Photos of ${esc(p.name)} are on their way. These placeholders show where each shot will appear.</p></header>
        <div class="hpp-filters" id="hpp-filters" role="group" aria-label="Filter photos">
          ${g.buttons}
        </div>
        <div class="hpp-grid" id="hpp-grid">
          ${g.tiles}
        </div>

        <p class="hpp-gallery-cta"><a class="hpp-btn" href="#choose">Like what you see? Choose your stay</a></p>
      </div>
    </section>

    <!-- 3. CHOOSE -->
    <section class="hpp-sec" id="choose">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Rooms and rates</span><h2>${esc(h.choose)}</h2><p>${chooseLead}</p></header>
        <div class="hpp-opts${optsClass}" role="group" aria-label="${d.multi ? "Number of " + d.unitPlural : "Your stay"}">
          ${options(p, d)}
        </div>
        <div class="hpp-good">
          <strong>Good to know</strong>
          <ul>
            ${goodToKnow(p)}
          </ul>
        </div>
        <p class="hpp-gallery-cta"><a class="hpp-btn" href="#book">See my estimate and check availability</a></p>
      </div>
    </section>

    <!-- 4. INCLUDED -->
    <section class="hpp-sec hpp-sec--alt" id="included">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">${kickerIncluded}</span><h2>${esc(h.included)}</h2></header>
        ${included(p, d)}
      </div>
    </section>

    <!-- 5. LOCATION -->
    <section class="hpp-sec" id="location">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Location</span><h2>${esc(h.location)}</h2><p>${p.locLead}</p></header>
        <div class="hpp-loc">
          ${location(p)}
        </div>
      </div>
    </section>

    <!-- 6. BUILD YOUR TRIP -->
    <section class="hpp-sec hpp-sec--alt" id="trip">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Build your trip</span><h2>${esc(h.trip)}</h2><p>${p.tripLead}</p></header>
        <div class="hpp-tabs" role="tablist" aria-label="Trip add-ons">
          <button type="button" class="hpp-tab" role="tab" id="tab-there" aria-controls="p-there" aria-selected="true">Getting there</button>
          <button type="button" class="hpp-tab" role="tab" id="tab-around" aria-controls="p-around" aria-selected="false" tabindex="-1">Getting around</button>
          <button type="button" class="hpp-tab" role="tab" id="tab-do" aria-controls="p-do" aria-selected="false" tabindex="-1">Things to do</button>
          <button type="button" class="hpp-tab" role="tab" id="tab-pack" aria-controls="p-pack" aria-selected="false" tabindex="-1">Packages</button>
        </div>

        ${tripPanels(p, d)}

        <div class="hpp-plan" aria-live="polite">
          <div><small>Your plan</small><b id="plan-text">${d.beds} bedrooms</b><small id="plan-hint">Cab and tour prices are quoted for your dates.</small></div>
          <a href="#book">See estimate and book &rarr;</a>
        </div>
      </div>
    </section>

    <!-- 7. SAMPLE PLANS -->
    <section class="hpp-sec" id="plans">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Sample plans</span><h2>${esc(h.plans)}</h2><p>Not sure what to add? Start with a plan and change it as you like. Shown for ${d.multi ? "one " + p.unitWord : "the whole " + p.unitWord}, before extras.</p></header>
        <div class="hpp-plans">
          ${pl.html}
        </div>
        <p class="hpp-fine">Plans are estimates. We confirm the final price for your dates.</p>
      </div>
    </section>

    <!-- 8. RULES -->
    <section class="hpp-sec hpp-sec--alt" id="rules">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Good to know</span><h2>${esc(h.rules)}</h2></header>
        ${rules(p, d)}
      </div>
    </section>

    <!-- 9. FAQ -->
    <section class="hpp-sec" id="faq">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Questions</span><h2>${esc(h.faq)}</h2></header>
        <div class="hpp-faq">
          ${faqItems.map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("\n          ")}
        </div>
      </div>
    </section>

    <!-- 10. FINAL + OTHER STAYS -->
    <section class="hpp-final" id="final">
      <div class="hpp-wrap">
        <h2>${esc(h.final)}</h2>
        <p>${p.finalP}</p>
        <div class="hpp-actions"><a class="hpp-btn hpp-btn-wa" data-wa href="#" target="_blank" rel="noopener">Check availability on WhatsApp</a><a class="hpp-btn hpp-btn-line" href="tel:+917502345777">Call +91 75023 45777</a></div>
      </div>
    </section>

    <section class="hpp-sec" id="other-stays">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">More stays</span><h2>${esc(h.other)}</h2><p>${p.otherLead}</p></header>
        <div class="hpp-other">
          ${otherCards}
        </div>
      </div>
    </section>
  </main>

  <!-- sticky bar -->
  <div class="hpp-bar" id="hpp-bar">
    <div class="hpp-bar-in">
      <div><small id="bar-label">Estimate, 1 night</small><b id="bar-total">${rs(p.rate.off)}</b><small class="hpp-bar-plan" id="bar-plan"></small></div>
      <a class="hpp-btn" href="#book">Book now</a>
    </div>
  </div>

  <dialog class="hpp-lb" id="hpp-lb" aria-label="Photo viewer">
    <div class="hpp-lb-in">
      <button type="button" class="hpp-lb-x" id="lb-x" aria-label="Close photo viewer">&times;</button>
      <button type="button" class="hpp-lb-p" id="lb-p" aria-label="Previous photo">&lsaquo;</button>
      <figure><img id="lb-img" alt="" /><figcaption id="lb-cap" aria-live="polite"></figcaption></figure>
      <button type="button" class="hpp-lb-n" id="lb-n" aria-label="Next photo">&rsaquo;</button>
    </div>
  </dialog>

  <div id="site-footer" data-include="partials/footer.html"></div>
  <div id="site-floating-cta" data-include="partials/floating-cta.html"></div>

  <script>window.HPP_PROPERTY = ${JSON.stringify(cfg)};</script>
  <script src="js/include.js"></script>
  <script src="js/main.js?v=lead4"></script>
  <script src="js/property-page.js?v=1"></script>
</body>
</html>
`;
}

props.forEach((p) => {
  fs.writeFileSync(path.join(ROOT, p.file), build(p));
  console.log("wrote", p.file);
});
