/* Preview server: serves only the test property pages and their assets. */
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const port = +process.argv[2] || 8765;
const mt = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".json": "application/json" };
const pages = fs.readdirSync(root).filter((f) => /^(test-property-.*|happy-points-cottages-kodaikanal)\.html$/.test(f));
const okPath = (p) => /^\/(test-property-[a-z-]+|happy-points-cottages-kodaikanal)\.html$/.test(p) || /^\/(css|js|partials|images)\//.test(p) || /^\/(favicon\.ico|favicon-32\.png|icon-192\.png|apple-touch-icon\.png)$/.test(p);
http.createServer((q, s) => {
  const p = decodeURIComponent(q.url.split("?")[0]);
  if (p === "/") {
    s.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return s.end("<!doctype html><meta charset=utf-8><title>Property test pages</title><body style='font-family:sans-serif;max-width:560px;margin:40px auto'><h1>Property test pages</h1><ul>" + pages.map((f) => `<li style='margin:8px 0'><a href='/${f}'>${f.replace(/^test-property-|\.html$/g, "")}</a></li>`).join("") + "</ul>");
  }
  if (!okPath(p) || p.includes("..")) { s.writeHead(404); return s.end("Not found"); }
  const f = path.join(root, p);
  fs.readFile(f, (e, d) => {
    if (e) { s.writeHead(404); return s.end("Not found"); }
    s.writeHead(200, { "Content-Type": mt[path.extname(f)] || "application/octet-stream" });
    s.end(d);
  });
}).listen(port, () => console.log("Property pages at http://localhost:" + port));
