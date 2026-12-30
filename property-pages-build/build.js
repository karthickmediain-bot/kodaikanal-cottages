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
/* Pages live in /property/, so shared css, js, images and partials are linked from the site root. */
const absPaths = (h) => h.replace(/\b(href|src|data-include)="(css|js|images|partials)\//g, '$1="/$2/');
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

const { mosaic, gallery } = require("./gallery.js");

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
  const ic = (d) => `<span class="hpp-gk-i"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span>`;
  const item = (icon, title, text) => `<li>${ic(icon)}<div><b>${title}</b><span>${text}</span></div></li>`;
  const extraT = p.extra === p.extraBed ? `<em>${rs(p.extra)}</em> for an extra bed or an extra person.` : `Extra person <em>${rs(p.extra)}</em>. Extra bed <em>${rs(p.extraBed)}</em>.`;
  let fireTitle, fireText;
  if (p.fire && p.bbq) { fireTitle = "Campfire and barbecue"; fireText = `Campfire is <em>${rs(p.fire)}</em> extra. Barbecue is available.`; }
  else if (p.bbq) { fireTitle = "No campfire"; fireText = "Barbecue is available."; }
  else if (p.fire) { fireTitle = "Campfire"; fireText = `Campfire is <em>${rs(p.fire)}</em> extra.`; }
  else { fireTitle = "No campfire or barbecue"; fireText = "There is no campfire or barbecue at this stay."; }
  return [
    item('<path d="M3.5 12.5 12 4h7.5v7.5L11 20Z"/><circle cx="15.5" cy="8.5" r="1.2"/>', "Rates per night", "Rates are per night and cover the stay only."),
    item('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', "Peak season", "Peak season needs at least <em>2 nights</em>."),
    item('<path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 15h18M6 10V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>', "Extra bed or person", extraT),
    item('<path d="M12 3c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.3.8 2 1.6 2.3C10.2 8 10.8 5.5 12 3Z"/>', fireTitle, fireText),
  ].join("\n            ");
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
  const BI = {"home":"<path d=\"M4 11 12 4l8 7M6 10v9h12v-9M10 19v-5h4v5\"/>","care":"<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z\"/>","fire":"<path d=\"M12 3c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.3.8 2 1.6 2.3C10.2 8 10.8 5.5 12 3Z\"/>"};
  const box = (title, items, k) => (items.length ? `<div class="hpp-incl-box"><div class="hpp-incl-head"><span class="hpp-incl-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${BI[k]}</svg></span><h3>${title}</h3><span class="hpp-incl-n">${items.length}</span></div><ul class="hpp-list">\n            ${items.join("")}</ul></div>` : "");
  const no = ["A self-cooking kitchen"];
  if (!a.garden && !a.play) no.push("A garden or a children's play area");
  else if (a.garden && !a.play) no.push("A children's play area");
  if (!a.power) no.push("Power backup");
  if (!a.food) no.push("Meals (there is no food service)");
  if (!a.cook) no.push("A cook");
  if (!a.roomservice) no.push("Room service");
  if (!p.fire) no.push("A campfire");
  if (!p.bbq) no.push("A barbecue");
  no.push("Bathroom accessories");
  return `<div class="hpp-incl">
          ${box("Inside", inside, "home")}
          ${box("Looked after", care, "care")}
          ${box("Food and fire", fire, "fire")}
        </div>
        <div class="hpp-no hpp-no--x"><h3>Not available at this stay</h3><ul>${no.map((x) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>${x}</li>`).join("")}</ul></div>
        ${p.fire ? `<div class="hpp-quick hpp-quick--promo"><span class="hpp-quick-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3.5 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.3.8 2 1.6 2.3C10.2 8 10.8 5.5 12 3Z"/></svg></span><div class="hpp-quick-txt"><b>Make the evening special</b><span>Add a campfire. It is added to your estimate and your WhatsApp message.</span></div><button type="button" class="hpp-add" data-add="campfire" data-label="Campfire" data-price="${p.fire}" aria-pressed="false">+ Add campfire ${rs(p.fire)}</button></div>` : ""}`;
}

function location(p) {
  const PIN = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s6.5-5.7 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15.3 12 21 12 21Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/></svg>";
  const list = p.places.map((x) => ({ n: x[0], km: x[1], t: x[1] + " km" }));
  const hasLake = p.places.some((x) => /Lake/.test(x[0]));
  if (!hasLake) list.push({ n: "Kodaikanal Lake and bus stand", km: +p.lakeKm, t: "about " + p.lakeKm + " km" });
  else if (p.id === "zill-breeze" || p.busRow) list.push({ n: "Bus stand", km: +p.lakeKm, t: "about " + p.lakeKm + " km" });
  const maxKm = Math.max.apply(null, list.map((x) => x.km));
  const rows = list.map((x) => `<li><span class="hpp-dist-ico">${PIN}</span><div class="hpp-dist-main"><span>${x.n}</span><i class="hpp-dist-bar"><u style="width:${Math.max(10, Math.round((x.km / maxKm) * 100))}%"></u></i></div><b>${x.t}</b></li>`);
  const map = p.mapQ
    ? `<a class="hpp-maplink" href="https://www.google.com/maps?q=${p.mapQ}&z=17&hl=en" target="_blank" rel="noopener">${PIN}Open in Google Maps<span aria-hidden="true">&rarr;</span></a>`
    : "";
  const frame = p.mapQ
    ? `<iframe class="hpp-map" title="${esc(p.name)} on Google Maps" src="https://www.google.com/maps?q=${p.mapQ}&z=17&hl=en&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
    : `<div class="hpp-mapph" role="img" aria-label="Map coming soon"><b>Map coming soon</b><span>The exact location will appear here once the Google Maps link is added.</span></div>`;
  return `<div>
            <ul class="hpp-dist">
              ${rows.join("\n              ")}
            </ul>
            ${map}
            <div class="hpp-bridge hpp-bridge--cta"><span class="hpp-bridge-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16V11l2-4.5h10L19 11v5M3.5 16h17M7.5 16v2.5M16.5 16v2.5"/></svg></span><p>Want to see them all without driving the hill roads?</p><a href="#trip">Build your trip below &darr;</a></div>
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
  const CH = { campfire: "Campfire", "cab-madurai": "Madurai pickup", "cab-local": "Local sightseeing cab", jeep: "Jeep safari" };
  const TIER_ICON = [
    "<path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z\"/>",
    "<path d=\"M5 16V11l2-4.5h10L19 11v5M3.5 16h17M7.5 16v2.5M16.5 16v2.5\"/><circle cx=\"8\" cy=\"12.5\" r=\".8\"/><circle cx=\"16\" cy=\"12.5\" r=\".8\"/>",
    "<path d=\"m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z\"/>",
  ];
  const html = Object.keys(list).map((k, i) => {
    const l = list[k];
    const chips = ["2 nights stay"].concat(l.add.map((x) => CH[x])).map((c) => `<li>${c}</li>`).join("");
    return `<article class="hpp-pl hpp-pl--${i + 1}"><div class="hpp-pl-top"><span class="hpp-pl-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${TIER_ICON[i]}</svg></span><h3>${l.name}</h3></div><p>${l.desc}</p><ul class="hpp-pl-inc">${chips}</ul><div class="hpp-pl-price"><small>Estimate from</small> ${rs(l.price)}</div><button type="button" class="hpp-btn" data-plan="${k}">Use this plan</button></article>`;
  }).join("\n          ");
  const cfg = {};
  Object.keys(list).forEach((k) => (cfg[k] = { nights: list[k].nights, season: list[k].season, add: list[k].add, name: list[k].name }));
  return { html, cfg };
}

function faq(p, d) {
  const a = p.amen;
  const v = [...p.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 3; // picks one of three equivalent wordings per page
  const guests = p.optGuests[0];
  const plural = d.unitPlural;
  const priceA = d.multi
    ? `One ${p.unitWord} at ${p.name} is ${rs(p.rate.off)} a night outside peak season and ${rs(p.rate.peak)} in peak season. The rate covers the stay only, so cabs and tours are quoted separately. Two ${plural} cost ${rs(p.rate.off * 2)} off season.`
    : [
        `${p.name} is ${rs(p.rate.off)} a night outside peak season and ${rs(p.rate.peak)} in peak season for the whole ${p.unitWord}. The rate covers the stay only, so cabs and tours are quoted separately. An extra person is ${rs(p.extra)}.`,
        `The whole ${p.unitWord} costs ${rs(p.rate.off)} a night outside peak season and ${rs(p.rate.peak)} in peak season at ${p.name}. That covers the stay only, with cabs and tours quoted on top. Each extra person is ${rs(p.extra)}.`,
        `Outside peak season ${p.name} is ${rs(p.rate.off)} a night, rising to ${rs(p.rate.peak)} in peak season, for the entire ${p.unitWord}. The rate covers the stay only, and cabs and tours are quoted separately. An extra person is ${rs(p.extra)}.`,
      ][v];
  const guestsA = d.multi
    ? `Each ${p.unitWord} takes ${guests.replace(" guests", "")} guests, with ${WORD[d.beds]} bedrooms, ${p.bedType} and ${WORD[d.baths]} attached bathrooms. The rate is per ${p.unitWord}, so a smaller group books fewer ${plural}, and a larger group can book several together at ${p.name}.`
    : `${p.name} suits ${guests}, with ${WORD[d.beds]} bedrooms with ${p.bedType}, ${WORD[d.baths]} attached bathrooms and ${d.livingText}. The whole ${p.unitWord} is yours, so nobody outside your group shares it. An extra person is ${rs(p.extra)}.`;
  const childA = a.garden && a.play
    ? `Yes, children are welcome at ${p.name}. The garden and the children's play area give them room to play outside while you relax. The person booking must be 21 or older, and you are responsible for your family's safety.`
    : a.garden
    ? `Yes, children are welcome at ${p.name}, and the garden gives them space to play outdoors. There is no separate children's play area. The person booking must be 21 or older, and you are responsible for your family's safety.`
    : [
        `Yes, children are welcome at ${p.name}. With ${WORD[d.baths]} attached bathrooms and ${d.livingText}, a family has its own space to settle in. The person booking must be 21 or older.`,
        `Yes, the ${p.unitWord} is open to families with children. There is no garden or children's play area, but ${WORD[d.baths]} attached bathrooms and ${d.livingText} give everyone room indoors. The person booking must be 21 or older.`,
        `Yes. Families with children are welcome here, and the ${p.unitWord} has ${WORD[d.beds]} bedrooms and ${d.livingText} for them. It has no garden or play area. The person booking must be 21 or older.`,
      ][v];
  const foodA = a.food
    ? `Yes. Homemade meals are cooked at ${p.name} when you order them ahead, so tell us before you arrive. There is no self-cooking kitchen, so order meals rather than cooking them yourselves.`
    : a.cook
    ? `Meals are not provided at ${p.name}, but a cook is available on the property. There is no self-cooking kitchen, so ask us before you arrive how to arrange food.`
    : `No. Meals are not provided at ${p.name}, and there is no self-cooking kitchen. Plan your meals in town, where the lake is 2 km away and the bus stand about 3.3 km.`;
  const near = p.places.slice(0, 2).map((x) => `${x[0]} ${x[1]} km`).join(", ");
  const lakeFirst = p.lakeFaq ? p.lakeFaq : p.id === "zill-breeze" ? "The lake is about 2 km away, and the bus stand is about 3.3 km away." : `${p.name} is about ${p.lakeKm} km from the lake and the bus stand, on a good road.`;
  const lakeA = `${lakeFirst} Nearby: ${near}. We also run cabs from Madurai, Coimbatore, Dindigul, Kodai Road and Palani.`;
  const timeA = [
    `Check-in at ${p.name} is from 12 PM and check-out is at 10 AM. Early check-in is free when available, so message us a day before. Pay 30% to hold your dates, and the balance at check-in.`,
    `You can check in from 12 PM and must check out by 10 AM. Early check-in costs nothing when it is available, so ask a day ahead. The 30% advance holds your dates, and the rest is due on arrival.`,
    `Arrive from 12 PM and leave by 10 AM. If you want to come earlier, ask a day before: early check-in is free when available. A 30% advance confirms the booking, and the balance is due when you check in.`,
  ][v];
  return [
    [d.multi ? `How much does a ${p.unitWord} cost per night?` : `How much does ${p.name} cost per night?`, priceA],
    [d.multi ? `How many guests fit in a ${p.unitWord}?` : "How many guests can stay?", guestsA],
    ["Can we bring children?", childA],
    ["Is food available?", foodA],
    p.uniqueQ,
    ["How far is it from Kodaikanal Lake?", lakeA],
    ["What are the check-in and check-out times?", timeA],
  ];
}

function guestsAnswerFix(items, p, d) {
  return items;
}

function rules(p, d) {
  const foodLine = d.food ? "Tell us before you arrive if you want homemade meals, and order them ahead." : p.amen.cook ? `Meals are not provided at ${p.name}. A cook is available on the property.` : `Meals are not provided at ${p.name}.`;
  return `<div class="hpp-rules">
          <div class="hpp-rule"><h3>Times</h3><ul><li>Check-in 12 PM, check-out 10 AM.</li><li>Early check-in is free when available. Ask a day before you arrive.</li></ul></div>
          <div class="hpp-rule"><h3>Paying</h3><ul><li>Pay 30% to confirm. Pay the balance at check-in.</li><li>Bookings are non-refundable. If plans change, ask us to move your dates, or pass the booking to family or friends. Tell us as early as you can.</li></ul></div>
          <div class="hpp-rule"><h3>Who can stay</h3><ul><li>The person booking must be 21 or older. Children are welcome.</li><li>Please look after the property and respect the neighbours.</li><li>Illegal activity is not tolerated.</li></ul></div>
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
  const pageUrl = SITE + "property/" + p.file.replace(/\.html$/, "");
  const imgDir = path.join(ROOT, "images", "properties", p.id);
  const ogFile = fs.existsSync(path.join(imgDir, "front.webp")) ? "images/properties/" + p.id + "/front.webp" : "images/properties/" + p.id + "-cottage.webp";
  const ogImg = SITE + ogFile;
  const [geoLat, geoLng] = (p.mapQ || "").split(",").map(Number);
  const rsPlain = (n) => "\u20B9" + n.toLocaleString("en-IN");
  const jsonLd = (o) => '  <script type="application/ld+json">\n  ' + JSON.stringify(o, null, 2).replace(/\n/g, "\n  ") + "\n  </script>";
  const amenityFeature = [["Wi-Fi", p.amen.wifi], ["Parking", p.amen.parking], ["Hot water", p.amen.hotwater], ["Power backup", p.amen.power]].filter((a) => a[1]).map((a) => ({ "@type": "LocationFeatureSpecification", name: a[0], value: true }));
  const schemaBlocks = [
    Object.assign({ "@context": "https://schema.org", "@type": "LodgingBusiness", name: p.name, description: p.meta, url: pageUrl, image: ogImg, telephone: "+91-7502345777",
      priceRange: rsPlain(p.rate.off) + " - " + rsPlain(p.rate.peak) + " per " + p.unitWord + " per night" },
      geoLat ? { geo: { "@type": "GeoCoordinates", latitude: geoLat, longitude: geoLng } } : {},
      { address: { "@type": "PostalAddress", streetAddress: p.area, addressLocality: "Kodaikanal", addressRegion: "Tamil Nadu", addressCountry: "IN" }, checkinTime: "12:00", checkoutTime: "10:00", amenityFeature }),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Stays in Kodaikanal", item: SITE + "home-stay-in-kodaikanal" },
      { "@type": "ListItem", position: 3, name: p.name } ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) }
  ].map(jsonLd).join("\n");
  const chooseLead = d.multi
    ? `Each ${p.unitWord} has ${WORD[d.beds]} bedrooms with ${p.bedType}, ${WORD[d.baths]} attached bathrooms and ${d.livingText}, for ${p.optGuests[0]}. Choose how many ${d.unitPlural} you need to see your estimate.`
    : `${cap(WORD[d.beds])} bedrooms with ${p.bedType}, ${WORD[d.baths]} attached bathrooms and ${d.livingText}, for ${p.optGuests[0]}. Choose peak or non-season dates to see what ${esc(p.name)} costs for your stay.`;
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
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.meta)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${pageUrl}" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.meta)}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:site_name" content="Cottages Kodaikanal" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.title)}" />
  <meta name="twitter:description" content="${esc(p.meta)}" />
  <meta name="twitter:image" content="${ogImg}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css?v=hdr15" />
  <link rel="stylesheet" href="css/happy-points.css?v=26" />
  <link rel="stylesheet" href="css/property-pages.css?v=24" />
  <script>document.documentElement.className += " hpp-js";</script>

  <script async src="https://www.googletagmanager.com/gtag/js?id=G-5SH1V9KRG7"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-5SH1V9KRG7');
  </script>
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
            <form class="hpp-form hpp-form--steps" id="hpp-form" novalidate aria-label="Check availability at ${esc(p.name)}">
              <fieldset class="hpp-step">
                <legend class="hpp-step-h"><span class="hpp-step-n">1</span>Pick your dates</legend>
                <div class="hpp-joined">
                  <div class="hpp-field"><label for="hpp-in">Check in</label><input type="date" id="hpp-in" data-field="check_in" required /></div>
                  <div class="hpp-field"><label for="hpp-out">Check out</label><input type="date" id="hpp-out" data-field="check_out" required /></div>
                </div>
              </fieldset>
              <fieldset class="hpp-step">
                <legend class="hpp-step-h"><span class="hpp-step-n">2</span>Choose your stay</legend>
                <div class="hpp-joined">
                  <div class="hpp-field"><label for="hpp-cot">${cotLabel}</label>
                    <select id="hpp-cot"${d.multi ? "" : " disabled"}>${cotOptions}</select>
                    <input type="hidden" id="hpp-cot-text" data-field="cottage" value="${d.multi ? "1 " + p.unitWord : p.whole}" /></div>
                  <div class="hpp-field"><label for="hpp-guests">Guests</label><select id="hpp-guests" data-field="guests"></select></div>
                </div>
                <div class="hpp-field"><span class="hpp-step-l" id="hpp-season-l">Season</span>
                  <div class="hpp-seg" role="group" aria-labelledby="hpp-season-l">
                    <button type="button" data-season="off" aria-pressed="true">Non-season<b>&#8377;${p.rate.off.toLocaleString("en-IN")}</b></button>
                    <button type="button" data-season="peak" aria-pressed="false">Peak season<b>&#8377;${p.rate.peak.toLocaleString("en-IN")}</b></button>
                  </div></div>
                ${fireField}
              </fieldset>
              <div class="hpp-step hpp-step--last">
                <h3 class="hpp-step-h"><span class="hpp-step-n">3</span>Your estimate</h3>
                <div class="hpp-est" aria-live="polite">
                  <div class="hpp-est-top"><small id="est-label">Estimate, 1 night</small><b id="est-total">${rs(p.rate.off)}</b></div>
                  <p class="hpp-est-line" id="est-adv">Advance to confirm (30%): ${rs(Math.round(p.rate.off * 0.3))}. Balance at check-in.</p>
                  <p class="hpp-est-line" id="est-add" hidden></p>
                  <p class="hpp-warn" id="est-warn" hidden></p>
                </div>
                <div class="hpp-field hpp-phone"><label for="hpp-phone">Your mobile number</label><input type="tel" id="hpp-phone" data-field="phone" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number" required /></div>
                <input type="hidden" id="hpp-msg" data-field="message" />
                <p class="hpp-err" id="hpp-err" role="alert"></p>
                <button type="submit" class="hpp-btn hpp-btn-dark hpp-btn-block"><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 1.5.4 2.9 1.1 4.2L3.5 20.5l4.5-1.1c1.2.6 2.6 1 4 1 4.7 0 8.5-3.8 8.5-8.5S16.7 3.5 12 3.5Z"/></svg>Check availability on WhatsApp</button>
                <p class="hpp-reassure">No payment now. The team confirms the final price for your dates.</p>
              </div>
              <div class="hpp-know">
                <h3 class="hpp-know-h">Before you book</h3>
                <ul class="hpp-kbf">
                  <li><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17M7 15h3"/></svg><div><b>Pay 30% to hold</b><span>Balance at check-in</span></div></li>
                  <li><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18.5 3v4h-4M5.5 21v-4h4"/></svg><div><b>Reschedule or transfer</b><span>No refunds</span></div></li>
                  <li><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><div><b>Check-in 12 PM</b><span>Early check-in is free, subject to availability</span></div></li>
                  <li><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><div><b>Check-out 10 AM</b></div></li>
                </ul>
                <ul class="hpp-kbr" aria-label="Booking rules">
                  <li class="hpp-kbr-ok"><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Children welcome</li>
                  <li><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.5 3.5-5.5 7-5.5s6.2 2 7 5.5"/></svg>Booker must be 21+</li>
                  ${[p.amen.parking ? "Parking on site" : null, p.amen.caretaker ? "Caretaker on site" : "Housekeeping included", p.amen.wifi ? "Wi-Fi included" : null].filter(Boolean).map((t) => `<li class="hpp-kbr-ok"><svg class="hpp-i" aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>${t}</li>`).join("\n                  ")}
                </ul>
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
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Photos</span><h2>${esc(h.photos)}</h2><p>${g.allReal ? `Bedrooms with ${p.bedType}, ${d.livingText} and the surroundings in ${esc(p.area)}: see ${esc(p.name)} before you book.` : `Some photos of ${esc(p.name)} are still on their way. Placeholders show where each shot will appear.`}</p></header>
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
        <div class="hpp-good hpp-good--cards">
          <strong>Good to know</strong>
          <ul>
            ${goodToKnow(p)}
          </ul>
        </div>
        <p class="hpp-gallery-cta hpp-gallery-cta--two"><a class="hpp-btn hpp-btn-wa" data-wa href="#" target="_blank" rel="noopener">Check availability on WhatsApp</a><a class="hpp-btn hpp-btn-line" href="tel:+917502345777">Call +91 75023 45777</a></p>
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
          <a data-wa href="#" target="_blank" rel="noopener">Book on WhatsApp &rarr;</a>
        </div>
      </div>
    </section>

    <!-- 7. SAMPLE PLANS -->
    <section class="hpp-sec" id="plans">
      <div class="hpp-wrap">
        <header class="hpp-head hpp-rv"><span class="hpp-kicker">Sample plans</span><h2>${esc(h.plans)}</h2><p>Each plan is two non-season nights at ${rs(p.rate.off)} a night${d.multi ? " for one " + p.unitWord : ""}, plus the add-ons listed. Change any plan to fit your group.</p></header>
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
      <div class="hpp-bar-btns"><a class="hpp-btn" data-wa href="#" target="_blank" rel="noopener">Book on WhatsApp</a><a class="hpp-bar-call" href="tel:+917502345777" aria-label="Call +91 75023 45777"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg></a></div>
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
  <script src="js/property-page.js?v=3"></script>
${schemaBlocks}
</body>
</html>
`;
}

props.forEach((p) => {
  fs.mkdirSync(path.join(ROOT, "property"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "property", p.file), absPaths(build(p)));
  console.log("wrote", p.file);
});
