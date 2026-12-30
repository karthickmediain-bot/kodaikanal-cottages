/* Converts the supplied property photos (a folder per property) to web-sized WebP in
   images/properties/<id>/ and writes property-pages-build/photos.json (used by build.js).
   Usage: node property-pages-build/photos.js "<folder with one sub-folder per property>"
   Needs ffmpeg on PATH. Properties without a folder keep their placeholders. */
const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const SRC = process.argv[2];
const ROOT = path.join(__dirname, "..");
const FOLDERS = { "APPOLO COTTAGE": "apollo", BEVISTA: "be-vista", "GLADSTONE COTTAGE": "glad-stone", "HIDE AWAY": "hide-away", "JK COTTAGE": "jk-cottage", "STONE CREST": "stone-crest", "TULIPS VILLA": "tulips-villa", "VACATION VILLA": "vacation-villa", "ZHILL BREEZE HOLIDAYS": "zill-breeze", "BLUE HEAVEN": "blue-heaven", "RYAN COTTAGE": "ryan" };
const OVERRIDE = { "IMG_6759.jpg": "bedroom", "IMG_20230313_185321.jpg": "front", "Z.jpg": "bathroom" };
const kind = (f) => {
  if (OVERRIDE[f]) return OVERRIDE[f];
  const n = f.toUpperCase();
  if (/FRONT/.test(n)) return "front";
  if (/BED/.test(n)) return "bedroom";
  if (/LIVING/.test(n)) return "living";
  if (/KITCHEN/.test(n)) return "kitchen";
  if (/DINN?ING/.test(n)) return "dining";
  if (/TOILET|REST ?ROOM|BATH/.test(n)) return "bathroom";
  if (/GARDEN/.test(n)) return "garden";
  if (/BALCONY/.test(n)) return "balcony";
  if (/POOL/.test(n)) return "pool";
  if (/CAMPFIRE/.test(n)) return "campfire";
  if (/VIEW/.test(n)) return "view";
  return "other";
};
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const probe = (f) => cp.execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", f]).toString().trim().split(",").map(Number);
let out = {};
try { out = JSON.parse(fs.readFileSync(path.join(__dirname, "photos.json"), "utf8")); } catch (e) {} // keep properties not in this run
for (const [dir, id] of Object.entries(FOLDERS)) {
  const d = path.join(SRC, dir);
  if (!fs.existsSync(d)) continue;
  let files = fs.readdirSync(d).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort(natural);
  // drop a .png that duplicates a .jpg of the same name
  files = files.filter((f) => !(/\.png$/i.test(f) && files.includes(f.replace(/\.png$/i, ".jpg"))));
  const dest = path.join(ROOT, "images", "properties", id);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  const items = files.map((f) => { const [w, h] = probe(path.join(d, f)); return { f, k: kind(f), w, h }; });
  const fronts = items.filter((i) => i.k === "front").sort((a, b) => b.w / b.h - a.w / a.h);
  const count = {};
  const photos = [];
  const emit = (it, name, hero) => {
    const maxW = hero ? 1600 : 1000;
    const scale = hero ? `scale='min(${maxW},iw)':-2` : `scale='if(gt(iw,ih),min(${maxW},iw),-2)':'if(gt(iw,ih),-2,min(${maxW},ih))'`;
    const o = path.join(dest, name + ".webp");
    cp.execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", path.join(d, it.f), "-vf", scale, "-q:v", "80", o]);
    const [w, h] = probe(o);
    photos.push({ k: it.k, name, w, h });
  };
  if (fronts[0]) emit(fronts[0], "front", true);
  fronts.slice(1).forEach((it, i) => emit(it, "outside-" + (i + 2), false));
  for (const it of items) {
    if (it.k === "front") continue;
    count[it.k] = (count[it.k] || 0) + 1;
    emit(it, it.k + "-" + count[it.k], false);
  }
  out[id] = photos;
  console.log(id, photos.length, "photos");
}
fs.writeFileSync(path.join(__dirname, "photos.json"), JSON.stringify(out, null, 1));
