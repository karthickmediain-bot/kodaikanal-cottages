/* Photo mosaic + gallery tiles for the property pages.
   Uses the real photos listed in photos.json (made by photos.js); any slot without a photo keeps its placeholder. */
const fs = require("fs");
const path = require("path");
const PH = "images/placeholder-photo.svg";
const PHW = "images/properties/placeholder-wide.svg";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PJ = path.join(__dirname, "photos.json");
const PHOTOS = fs.existsSync(PJ) ? JSON.parse(fs.readFileSync(PJ, "utf8")) : {};

/* Gallery groups in display order: [group, filter label] */
const GROUPS = [["outside", "Outside"], ["bedrooms", "Bedrooms"], ["living", "Living room"], ["bathroom", "Bathroom"], ["garden", "Garden"], ["pool", "Pool"], ["campfire", "Campfire"], ["views", "Views"]];
const KIND_GROUP = { front: "outside", outside: "outside", bedroom: "bedrooms", living: "living", kitchen: "living", dining: "living", bathroom: "bathroom", garden: "garden", pool: "pool", campfire: "campfire", view: "views", balcony: "views", other: "views" };
const MAX_BEDROOMS = 6;

/* Returns the ordered tile list [{g, id, src, w, h, cap, alt, cls, real}] for a property. */
function tiles(p, d) {
  const list = (PHOTOS[p.id] || []).map((x) => ({ ...x, g: x.name === "front" ? "outside" : KIND_GROUP[x.name.replace(/-\d+$/, "")] || "views" }));
  const out = [];
  const label = (name) => {
    const k = name.replace(/-\d+$/, "");
    const n = (name.match(/-(\d+)$/) || [])[1];
    return { front: `${p.name} from outside`, outside: `${p.name} from outside`, bedroom: `Bedroom ${n}`, living: "Living room", kitchen: "Kitchen", dining: "Dining area", bathroom: "Attached bathroom", garden: "Garden", pool: "Swimming pool", campfire: "Campfire area", view: `View from ${p.name}`, balcony: "Balcony", other: "More photos" }[k];
  };
  const real = (name) => list.find((x) => x.name === name);
  for (const [g] of GROUPS) {
    let mine = list.filter((x) => x.g === g);
    if (g === "bedrooms") mine = mine.slice(0, MAX_BEDROOMS);
    if (mine.length) {
      mine.forEach((x) => out.push({ g, id: x.name, src: `images/properties/${p.id}/${x.name}.webp`, w: x.w, h: x.h, cap: label(x.name), alt: `${label(x.name)} at ${p.name}`, cls: x.name === "front" ? "hpp-tile--wide" : g === "views" ? "hpp-tile--views" : "", real: 1 }));
      continue;
    }
    /* No photo for this group yet: keep the placeholder slots */
    if (g === "outside") out.push({ g, id: "front", src: PHW, w: 1280, h: 582, cap: `${p.name} from outside`, alt: `${p.name} from outside, photo coming soon`, cls: "hpp-tile--wide" });
    else if (g === "bedrooms") for (let i = 1; i <= Math.min(d.totalBeds, 4); i++) out.push({ g, id: "bedroom-" + i, src: PH, w: 600, h: 750, cap: `Bedroom ${i}`, alt: `Bedroom ${i} at ${p.name}, photo coming soon` });
    else if (g === "living") out.push({ g, id: "living-1", src: PH, w: 600, h: 750, cap: "Living room", alt: "Living room, photo coming soon" });
    else if (g === "bathroom") out.push({ g, id: "bathroom-1", src: PH, w: 600, h: 750, cap: "Attached bathroom", alt: "Attached bathroom, photo coming soon" });
    else if (g === "garden" && p.amen.garden) out.push({ g, id: "garden-1", src: PH, w: 600, h: 750, cap: "Garden", alt: "Garden, photo coming soon" });
    else if (g === "views") for (let i = 1; i <= 2; i++) out.push({ g, id: "view-" + i, src: PH, w: 600, h: 750, cap: `View from ${p.name}`, alt: `View from ${p.name}, photo coming soon`, cls: "hpp-tile--views" });
  }
  /* A property with real photos shows only those; placeholders are for properties with no photos yet */
  return out.some((x) => x.real) ? out.filter((x) => x.real) : out;
}

function mosaic(p, d) {
  const all = tiles(p, d);
  const first = (g) => all.find((x) => x.g === g);
  const picks = [first("outside"), first("bedrooms"), first("living"), first("bathroom"), first("views") || first("garden") || first("pool")].filter(Boolean);
  for (const x of all) if (picks.length < 5 && !picks.includes(x)) picks.splice(picks.length - 1, 0, x);
  return picks
    .map((x, i) => `<button type="button" class="hpp-tile${x.cls && !/wide/.test(x.cls) ? " " + x.cls : ""}" data-open="${x.id}"><img src="${x.src}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}"${i === 0 ? ' fetchpriority="high"' : ""} />${i === picks.length - 1 ? '<span class="hpp-more">See all photos</span>' : ""}</button>`)
    .join("\n              ");
}

function gallery(p, d) {
  const all = tiles(p, d);
  const present = GROUPS.filter(([g]) => all.some((x) => x.g === g));
  return {
    buttons: [["all", "All"], ...present].map((f) => `<button type="button" data-g="${f[0]}" aria-pressed="${f[0] === "all"}">${f[1]}</button>`).join("\n          "),
    tiles: all.map((x) => `<button type="button" class="hpp-tile${x.cls ? " " + x.cls : ""}" data-g="${x.g}" data-cap="${esc(x.cap)}" data-id="${x.id}"><img src="${x.src}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" /><span class="hpp-cap">${esc(x.cap)}</span></button>`).join("\n          "),
    allReal: all.every((x) => x.real),
  };
}
module.exports = { mosaic, gallery };
