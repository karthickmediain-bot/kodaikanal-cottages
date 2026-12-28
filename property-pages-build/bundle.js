/* Bundles the property pages for a Netlify preview (drag the folder or the zip onto Netlify).
   Run from the project root:  node property-pages-build/bundle.js
   Output: netlify-property-pages/  (and netlify-property-pages.zip when tar is available) */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "netlify-property-pages");
const SITE = "https://www.cottageskodaikanal.com/";

const pages = ["happy-points-cottages-kodaikanal.html"].concat(
  fs.readdirSync(ROOT).filter((f) => /^test-property-.*\.html$/.test(f)).sort()
);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const copied = new Set();
function copyAsset(rel) {
  rel = rel.split("#")[0].split("?")[0];
  if (!rel || copied.has(rel)) return;
  const src = path.join(ROOT, rel);
  if (!fs.existsSync(src) || !fs.statSync(src).isFile()) return;
  copied.add(rel);
  const dst = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  if (/\.css$/.test(rel)) scanCss(rel, fs.readFileSync(src, "utf8"));
  if (/\.(html)$/.test(rel) && rel.startsWith("partials/")) scanHtml(fs.readFileSync(src, "utf8"));
}
function isLocal(u) { return u && !/^(https?:|mailto:|tel:|data:|#|\/\/|javascript:)/.test(u); }
function scanHtml(html) {
  const re = /(?:src|href|data-include|poster)="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    let u = m[1];
    if (!isLocal(u)) continue;
    u = u.replace(/^\//, "");
    if (/\.html?$/.test(u) && !u.startsWith("partials/")) continue; // site pages are not bundled
    copyAsset(u);
  }
  const srcset = /srcset="([^"]+)"/g;
  while ((m = srcset.exec(html))) m[1].split(",").forEach((s) => { const u = s.trim().split(/\s+/)[0]; if (isLocal(u)) copyAsset(u.replace(/^\//, "")); });
}
function scanCss(rel, css) {
  const dir = path.dirname(rel);
  const re = /url\(\s*['"]?([^'")]+)['"]?\s*\)/g;
  let m;
  while ((m = re.exec(css))) {
    if (!isLocal(m[1])) continue;
    copyAsset(path.posix.normalize(path.posix.join(dir.split(path.sep).join("/"), m[1])));
  }
}

pages.forEach((file) => {
  let html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const out = file === "happy-points-cottages-kodaikanal.html" ? file : file;
  if (file === "happy-points-cottages-kodaikanal.html") {
    // The approved page is live-ready: for the preview, keep it out of search and off the live lead sheet.
    html = html
      .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, nofollow" />')
      .replace(/\s*<link rel="canonical"[^>]*>/, "")
      .replace(/\s*<script async src="https:\/\/www\.googletagmanager\.com[^>]*><\/script>\s*<script>[\s\S]*?<\/script>/, "")
      .replace(/\s*<script src="js\/lead-form\.js[^>]*><\/script>/, "")
      .replace(/\s*<script src="js\/wa-context\.js[^>]*><\/script>/, "")
      .replace(/\sdata-lead(?:-[a-z]+)?="[^"]*"/g, "")
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");
    // root-relative site links point at the live site
    html = html.replace(/href="\/(?!\/)([^"]*)"/g, (m, p) => (/\.(ico|png|webp|svg|css|js)$/.test(p) ? m : p ? `href="${SITE}${p}"` : 'href="#"'));
  }
  scanHtml(html);
  fs.writeFileSync(path.join(OUT, out), html);
});

// shared scripts the pages load at run time
["js/include.js", "js/main.js", "partials/header.html", "partials/footer.html", "partials/floating-cta.html", "favicon.ico", "favicon-32.png", "apple-touch-icon.png", "icon-192.png"].forEach(copyAsset);

const label = (f) => f.replace(/^test-property-|\.html$/g, "").replace(/happy-points-cottages-kodaikanal/, "happy-points").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
fs.writeFileSync(path.join(OUT, "index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Property pages preview</title>
<style>body{font-family:system-ui,sans-serif;max-width:560px;margin:48px auto;padding:0 20px;color:#103e4e}li{margin:10px 0}a{color:#145066;font-weight:600}</style></head>
<body><h1>Property pages preview</h1><p>Test pages for individual properties. Not for the live site.</p><ul>
${pages.map((f) => `<li><a href="${f}">${label(f)}</a></li>`).join("\n")}
</ul></body></html>
`);
fs.writeFileSync(path.join(OUT, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");

let size = 0;
(function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : (size += fs.statSync(path.join(d, e.name)).size))); })(OUT);
console.log(`Bundled ${pages.length} pages, ${copied.size} assets, ${(size / 1048576).toFixed(1)} MB -> netlify-property-pages/`);

try {
  const zip = path.join(ROOT, "netlify-property-pages.zip");
  fs.rmSync(zip, { force: true });
  execFileSync("tar", ["-a", "-c", "-f", zip, "-C", OUT, "."]);
  console.log("Zip:", zip);
} catch (e) { console.log("Zip skipped:", e.message.split("\n")[0]); }
