/* Adds the "featured stays" sections to index.html and home-stay-in-kodaikanal.html.
   Run from the project root:  node property-pages-build/featured.js
   Re-running replaces the section between the markers. Cards link to the property pages as they are named now
   (the property page files); update PAGE_URL() when the pages get their live URLs. */
const fs = require("fs");
const path = require("path");
const props = require("./data.js");
const photos = JSON.parse(fs.readFileSync(path.join(__dirname, "photos.json"), "utf8"));
const ROOT = path.join(__dirname, "..");
const rs = (n) => "₹" + n.toLocaleString("en-IN");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PAGE_URL = (id, file) => file;
const ALL_STAYS = "all-stays-in-kodaikanal.html";
/* There will be about 32 stays, so the home page and home stay page show a fixed handful and link to the full list page.
   Change the picks here; the order is the display order. */
const HOME_PICKS = ["happy-points", "vacation-villa", "be-vista", "glad-stone", "hide-away", "tulips-villa"];
const STAYS_PICKS = ["happy-points", "vacation-villa", "be-vista", "glad-stone", "hide-away", "tulips-villa"];

const HP = { id: "happy-points", file: "happy-points-cottages-kodaikanal.html", name: "Happy Points", area: "Parapatti, Attuvampatti", lakeKm: "6.5", units: 3, bedsPerUnit: 2, rate: { off: 3000 }, guests: "4 to 7 guests per cottage", img: "images/properties/happy-points/front.webp", w: 1280, h: 582, tag: "3 cottages" };

const ICON = {
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-5.7 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15.3 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 15h18M6 10V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>',
  people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.2 6-5.2s5.4 1.8 6 5.2M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.8c1.9.6 3.2 2.2 3.6 4.6"/></svg>',
  lake: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9c3-2 6 2 9 0s6 2 9 0M3 14c3-2 6 2 9 0s6 2 9 0M3 19c3-2 6 2 9 0s6 2 9 0"/></svg>',
};
const stays = [Object.assign({}, HP, { url: HP.file, alt: "Happy Points cottages in Attuvampatti, Kodaikanal", from: HP.rate.off, size: "multi", cap: 21, bedsText: "3 cottages × 2 bedrooms", guestsText: "4 to 7 guests each" })];
props.forEach((p) => {
  const ph = photos[p.id] || [];
  const hero = ph.find((x) => x.name === "front") || ph[0];
  const multi = p.units > 1;
  const beds = (p.bedsPerUnit || 2) * p.units;
  stays.push({
    id: p.id, name: p.name, area: p.area, lakeKm: p.lakeKm, from: p.rate.off, url: PAGE_URL(p.id, p.file),
    img: hero ? `images/properties/${p.id}/${hero.name}.webp` : "images/properties/placeholder-wide.svg",
    w: hero ? hero.w : 1280, h: hero ? hero.h : 582, alt: `${p.name} in ${p.area}, Kodaikanal`,
    tag: multi ? `${p.units} cottages` : `${beds} bedrooms`, cap: multi ? p.units * p.perUnitMax : p.siteMax, size: multi ? "multi" : beds >= 4 ? "4" : String(beds),
    bedsText: multi ? `${p.units} cottages × ${p.bedsPerUnit} bedrooms` : `${beds} bedrooms`, guestsText: multi ? `${p.optGuests[0].replace(" guests", "")} guests each` : p.optGuests[0],
  });
});
const byId = Object.fromEntries(stays.map((s) => [s.id || "happy-points", s]));
byId["happy-points"] = stays[0];

/* Photo card with the details on the photo, used by the all-stays list */
function overlayCard(s) {
  return `<a class="fs-card fs-card--ov" href="${s.url}" data-size="${s.size}" data-price="${s.from}" data-cap="${s.cap}" data-q="${esc([s.name, s.area, s.tag, s.bedsText, s.guestsText].join(" ").toLowerCase())}" aria-label="${esc(s.name)}, from ${rs(s.from)} a night"><img src="${s.img}" alt="${esc(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy" /><span class="fs-ov"><span class="fs-tag">${esc(s.tag)}</span><span class="fs-panel"><b>${esc(s.name)}</b><em>${ICON.pin}${esc(s.area)}</em><span class="fs-chips"><i>${ICON.people}${esc(s.guestsText)}</i><i>${ICON.lake}${esc(s.lakeKm)} km to lake</i></span><span class="fs-foot"><u><small>From</small> ${rs(s.from)}<small>/night</small></u><span class="fs-go">View stay &rarr;</span></span></span></span></a>`;
}

function section(kind) {
  const home = kind === "home";
  const picks = (home ? HOME_PICKS : STAYS_PICKS).map((i) => byId[i]);
  const head = home
    ? ["Book a Private Villa or Cottage in Kodaikanal: Our Featured Stays", "Hand-picked stays for couples, families and groups, from a two-bedroom cottage to a large private villa. Compare the price per night, the size and the distance to the lake, then book on WhatsApp."]
    : ["Find Your Kodaikanal Homestay by Size, Price and Location", "Every stay below has its own page with real photos, rates, what is included and how far it is from the lake. Pick the one that fits your group and check dates on WhatsApp."];
  const foot = `<p class="fs-more"><a class="fs-btn fs-btn--line" href="${ALL_STAYS}">See all stays</a></p>`;
  return `<!-- featured-stays:start -->
    <section class="fs-section" id="${home ? "featured-stays" : "our-stays"}" aria-labelledby="fs-heading-${kind}">
      <div class="container section-heading">
        <h2 id="fs-heading-${kind}">${head[0]}</h2>
        <p>${head[1]}</p>
      </div>
      <div class="container fs-grid fs-grid--rows">
        ${picks.map(overlayCard).join("\n        ")}
      </div>
      <div class="container">${foot}</div>
    </section>
    <!-- featured-stays:end -->`;
}

function inject(file, kind, anchorRe, cssAfter) {
  const f = path.join(ROOT, file);
  let h = fs.readFileSync(f, "utf8");
  h = h.replace(/\n?\s*<!-- featured-stays:start -->[\s\S]*?<!-- featured-stays:end -->\n?/, "\n");
  const m = anchorRe.exec(h);
  if (!m) throw new Error("anchor not found in " + file);
  const end = h.indexOf("</section>", m.index) + "</section>".length;
  h = h.slice(0, end) + "\n\n    " + section(kind) + h.slice(end);
  if (!/featured-stays\.css/.test(h)) h = h.replace(cssAfter, (x) => x + '\n  <link rel="stylesheet" href="css/featured-stays.css?v=5" />');
  fs.writeFileSync(f, h);
  console.log("updated", file, kind);
}
inject("index.html", "home", /<section class="featured-cottages"/, '<link rel="stylesheet" href="css/home-new.css?v=60" />');
inject("home-stay-in-kodaikanal.html", "stays", /<section class="bg-alt" id="why-homestay"/, '<link rel="stylesheet" href="css/stays.css?v=5" />');

/* ---- Full list page: hero, search, size filters, sort and "show more", built from the same data, so it grows to 32+ stays ---- */
(function directory() {
  const SUGGEST = ["Villa", "Cottage", "Home stay", "Apartment", "Attuvampatti", "Parapatti", "Panchayat Road"];
  const FILTERS = [["all", "All stays"], ["2", "2 bedrooms"], ["3", "3 bedrooms"], ["4", "4+ bedrooms"], ["multi", "Several cottages"]];
  const minPrice = Math.min.apply(null, stays.map((x) => x.from));
  const maxCap = Math.max.apply(null, stays.map((x) => x.cap));
  const wa = "https://wa.me/917502345777?text=" + encodeURIComponent("Hi, I'd like help choosing a stay in Kodaikanal. Dates: ___ Guests: ___");
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <title>All Kodaikanal Stays: Cottages, Villas and Homestays | Cottages Kodaikanal</title>
  <meta name="description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://www.cottageskodaikanal.com/all-stays-in-kodaikanal" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="All Kodaikanal Stays: Cottages, Villas and Homestays | Cottages Kodaikanal" />
  <meta property="og:description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta property="og:image" content="https://www.cottageskodaikanal.com/images/properties/happy-points/front.webp" />
  <meta property="og:url" content="https://www.cottageskodaikanal.com/all-stays-in-kodaikanal" />
  <meta property="og:site_name" content="Cottages Kodaikanal" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="All Kodaikanal Stays: Cottages, Villas and Homestays | Cottages Kodaikanal" />
  <meta name="twitter:description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta name="twitter:image" content="https://www.cottageskodaikanal.com/images/properties/happy-points/front.webp" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css?v=hdr15" />
  <link rel="stylesheet" href="css/featured-stays.css?v=38" />
  <link rel="stylesheet" href="css/all-stays.css?v=12" />

  <script async src="https://www.googletagmanager.com/gtag/js?id=G-5SH1V9KRG7"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-5SH1V9KRG7');
  </script>
</head>
<body class="fs-page">
  <div id="site-header" data-include="partials/header.html"></div>
  <main id="main-content">
    <section class="fs-hero">
      <div class="fs-frame">
        <div class="fs-wrap2">
          <nav class="fs-crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> &rarr; All stays</nav>
          <div class="fs-split">
            <div class="fs-split-text">
              <span class="fs-kicker">Kodaikanal &middot; ${stays.length} stays</span>
              <h1>All Kodaikanal Stays: Cottages, Villas and Homestays We Manage</h1>
              <p>Every stay has its own page with photos, rates, what is included and the distance to the lake. Filter by size, compare prices and book on WhatsApp.</p>
              <div class="fs-split-btns"><a class="fs-sbtn fs-sbtn--solid" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="fs-sbtn" href="#fs-grid">Browse all stays</a></div>
              <button type="button" class="fs-next" id="fs-snext" aria-label="Show next stay photo"><small>Next</small><span id="fs-snext-t"></span><i aria-hidden="true">&rsaquo;</i></button>
            </div>
            <div class="fs-split-photo" id="fs-sphoto">
              <svg width="0" height="0" aria-hidden="true" focusable="false"><defs><clipPath id="fs-clip" clipPathUnits="objectBoundingBox"><path d="M0.3 0 H1 V1 H0.78 C0.66 1 0.6 0.93 0.54 0.76 C0.46 0.54 0.38 0.24 0.3 0 Z"/></clipPath></defs></svg>
              ${stays.filter((x) => !/placeholder/.test(x.img)).map((x, i) => `<a class="fs-sp${i === 0 ? " is-on" : ""}" href="${x.url}" data-name="${esc(x.name)}" tabindex="${i === 0 ? 0 : -1}"><img src="${x.img}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}"${i === 0 ? "" : ' loading="lazy"'} /><span class="fs-sp-cap"><b>${esc(x.name)}</b> from ${rs(x.from)} a night</span></a>`).join("\n              ")}
            </div>
          </div>
          <ul class="fs-stats">
            <li><b>${stays.length}</b> stays</li>
            <li>From <b>${rs(minPrice)}</b> a night</li>
            <li>Groups of up to <b>${maxCap}</b></li>
            <li>Book directly on <b>WhatsApp</b></li>
          </ul>
          <h2 class="fs-popular">Popular right now</h2>
        </div>
        <div class="fs-reel" id="fs-reel" aria-roledescription="carousel" aria-label="Our stays"><div class="fs-track" id="fs-track">
          ${stays.filter((x) => !/placeholder/.test(x.img)).map((x) => `<a class="fs-reel-card" href="${x.url}" aria-label="${x.name}, from ${rs(x.from)} a night"><img src="${x.img}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" /><span class="fs-ov"><span class="fs-tag">${esc(x.tag)}</span><span class="fs-panel"><b>${esc(x.name)}</b><em>${ICON.pin}${esc(x.area)}</em><span class="fs-chips"><i>${ICON.people}${esc(x.guestsText)}</i><i>${ICON.lake}${esc(x.lakeKm)} km to lake</i></span><span class="fs-foot"><u><small>From</small> ${rs(x.from)}<small>/night</small></u><span class="fs-go">View stay &rarr;</span></span></span></span></a>`).join("\n          ")}
          </div>
          <button type="button" class="fs-arr fs-arr--prev" id="fs-prev" aria-label="Previous stay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
          <button type="button" class="fs-arr fs-arr--next" id="fs-next" aria-label="Next stay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
        </div>
      </div>
    </section>
    <section class="fs-section fs-section--list">
      <div class="container">
        <div class="fs-bar">
          <div class="fs-bar-head"><h2>Find your stay</h2><p class="fs-count" id="fs-count" aria-live="polite"></p></div>
          <div class="fs-toolbar">
            <label class="fs-search"><span class="fs-vh">Search stays</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="fs-q" placeholder="Search name, area or type, e.g. villa" autocomplete="off" /><kbd class="fs-kbd" id="fs-kbd" aria-hidden="true">/</kbd><button type="button" class="fs-clear" id="fs-clear" aria-label="Clear search" hidden>&times;</button></label>
            <label class="fs-sort fs-sort--g"><span class="fs-sort-l">Group size</span><select id="fs-guests" aria-label="Group size"><option value="0">Any size</option><option value="4">4+ guests</option><option value="8">8+ guests</option><option value="12">12+ guests</option><option value="20">20+ guests</option></select></label>
            <label class="fs-sort"><span class="fs-sort-l">Sort by</span><select id="fs-sort"><option value="rec">Recommended</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="cap">Biggest group first</option></select></label>
          </div>
          <div class="fs-suggest" id="fs-suggest" aria-label="Quick searches"><span>Try</span>${SUGGEST.map((t) => `<button type="button" data-s="${t.toLowerCase()}">${t}</button>`).join("")}<button type="button" class="fs-reset" id="fs-reset" hidden>Reset all</button></div>
          <div class="fs-filters" id="fs-filters" role="group" aria-label="Filter stays by size">${FILTERS.map((f, i) => { const n = f[0] === "all" ? stays.length : stays.filter((x) => x.size === f[0]).length; return `<button type="button" data-f="${f[0]}" aria-pressed="${i === 0}">${f[1]}<span class="fs-n">${n}</span></button>`; }).join("")}</div>
        </div>
      </div>
      <div class="container fs-grid fs-grid--rows" id="fs-grid">
        ${stays.map(overlayCard).join("\n        ")}
      </div>
      <div class="container">
        <p class="fs-empty" id="fs-empty" hidden>No stay matches that search. Try another size, or ask us on WhatsApp and we will suggest one.</p>
        <p class="fs-more"><button type="button" class="fs-btn fs-btn--line" id="fs-more" hidden>Show more stays</button></p>
      </div>
    </section>
    <section class="fs-help">
      <div class="container fs-help-in">
        <div><h2>Not sure which stay fits your group?</h2><p>Tell us your dates and how many are travelling. We suggest the right stay and send one price for the stay, cab and sightseeing.</p></div>
        <div class="fs-help-btns"><a class="fs-btn fs-btn--wa" href="${wa}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="fs-btn fs-btn--ghost" href="tel:+917502345777">Call +91 75023 45777</a></div>
      </div>
    </section>
  </main>
  <div id="site-footer" data-include="partials/footer.html"></div>
  <div id="site-floating-cta" data-include="partials/floating-cta.html"></div>
  <script src="js/include.js"></script>
  <script src="js/main.js?v=lead4"></script>
  <script>
  (function () {
    var box = document.getElementById("fs-sphoto"), slides = [].slice.call(box.querySelectorAll(".fs-sp")), i = 0, t;
    var label = document.getElementById("fs-snext-t");
    function show(n) { slides[i].classList.remove("is-on"); slides[i].tabIndex = -1; i = (n + slides.length) % slides.length; slides[i].classList.add("is-on"); slides[i].tabIndex = 0; label.textContent = slides[(i + 1) % slides.length].getAttribute("data-name"); }
    function play() { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; clearInterval(t); t = setInterval(function () { show(i + 1); }, 4500); }
    document.getElementById("fs-snext").addEventListener("click", function () { show(i + 1); play(); });
    label.textContent = slides[1 % slides.length].getAttribute("data-name"); play();
  })();
  </script>
  <script>
  (function () {
    var reel = document.getElementById("fs-reel"), track = document.getElementById("fs-track");
    var cards = [].slice.call(track.children), n = cards.length, cur = Math.floor(n / 2), timer, drag = null, moved = false;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function layout() {
      var w = cards[0].offsetWidth, gap = 12, small = window.innerWidth < 760, half = Math.floor(n / 2);
      var sc = small ? [1, .86, .74] : [1, .88, .78, .7, .64];
      function S(k) { return sc[Math.min(k, sc.length - 1)]; }
      track.style.height = cards[0].offsetHeight + 24 + "px";
      cards.forEach(function (c, i) {
        var d = ((i - cur + n + half) % n) - half;
        if (n % 2 === 0 && d === -half) d = half;
        var jump = c._d !== undefined && Math.abs(d - c._d) > 1;
        c.style.transition = jump ? "none" : "";
        c._d = d;
        var ad = Math.abs(d), x = 0, k;
        for (k = 0; k < ad; k++) x += (w * S(k) + w * S(k + 1)) / 2 + gap;
        x *= d < 0 ? -1 : 1;
        c.style.marginLeft = (-w / 2) + "px";
        c.style.transform = "translateX(" + x + "px) scale(" + S(ad) + ")";
        c.style.zIndex = String(10 - ad);
        c.style.opacity = ad > Math.min(small ? 2 : 4, half) ? "0" : "1";
        c.style.pointerEvents = c.style.opacity === "0" ? "none" : "";
      });
    }
    function go(i) { cur = (i + n) % n; layout(); }
    function play() { if (calm) return; clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 3500); }
    function stop() { clearInterval(timer); }
    document.getElementById("fs-prev").addEventListener("click", function () { go(cur - 1); play(); });
    document.getElementById("fs-next").addEventListener("click", function () { go(cur + 1); play(); });
    reel.addEventListener("mouseenter", stop); reel.addEventListener("mouseleave", play);
    reel.addEventListener("focusin", stop); reel.addEventListener("focusout", play);
    reel.addEventListener("pointerdown", function (e) { drag = e.clientX; moved = false; });
    reel.addEventListener("pointerup", function (e) { if (drag === null) return; var dx = e.clientX - drag; drag = null; if (Math.abs(dx) > 40) { moved = true; go(cur + (dx < 0 ? 1 : -1)); play(); } });
    reel.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    window.addEventListener("resize", layout);
    window.addEventListener("load", function () { layout(); play(); });
    layout(); play();
  })();
  </script>
  <script>
  (function () {
    var STEP = 12, shown = STEP, filter = "all", term = "", sort = "rec", minGuests = 0;
    var grid = document.getElementById("fs-grid");
    var cards = [].slice.call(grid.querySelectorAll(".fs-card"));
    cards.forEach(function (c, i) { c._i = i; });
    var reset = document.getElementById("fs-reset"), more = document.getElementById("fs-more"), count = document.getElementById("fs-count"), empty = document.getElementById("fs-empty");
    function n(c, k) { return +c.getAttribute("data-" + k); }
    function render() {
      var terms = term ? term.split(/\s+/) : [];
      var list = cards.filter(function (c) {
        var hay = c.getAttribute("data-q");
        return (filter === "all" || c.getAttribute("data-size") === filter) && n(c, "cap") >= minGuests && terms.every(function (t) { return hay.indexOf(t) > -1; });
      });
      list.sort(function (a, b) {
        if (sort === "pa") return n(a, "price") - n(b, "price") || a._i - b._i;
        if (sort === "pd") return n(b, "price") - n(a, "price") || a._i - b._i;
        if (sort === "cap") return n(b, "cap") - n(a, "cap") || a._i - b._i;
        return a._i - b._i;
      });
      cards.forEach(function (c) { c.hidden = true; });
      list.slice(0, shown).forEach(function (c) { c.hidden = false; grid.appendChild(c); });
      more.hidden = list.length <= shown;
      empty.hidden = list.length > 0;
      count.textContent = list.length ? "Showing " + Math.min(shown, list.length) + " of " + list.length + " stay" + (list.length === 1 ? "" : "s") : "No stays found";
      reset.hidden = !(term || filter !== "all" || minGuests || sort !== "rec");
    }
    document.getElementById("fs-filters").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      filter = b.getAttribute("data-f"); shown = STEP;
      [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
    var q = document.getElementById("fs-q"), clr = document.getElementById("fs-clear");
    q.addEventListener("input", function () { term = this.value.trim().toLowerCase(); clr.hidden = !this.value; shown = STEP; render(); });
    clr.addEventListener("click", function () { q.value = ""; q.dispatchEvent(new Event("input")); q.focus(); });
    document.getElementById("fs-guests").addEventListener("change", function () { minGuests = +this.value; shown = STEP; render(); });
    document.getElementById("fs-suggest").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-s]"); if (!b) return;
      q.value = b.getAttribute("data-s"); q.dispatchEvent(new Event("input")); q.focus();
    });
    reset.addEventListener("click", function () {
      q.value = ""; term = ""; clr.hidden = true; filter = "all"; minGuests = 0; sort = "rec"; shown = STEP;
      document.getElementById("fs-guests").value = "0"; document.getElementById("fs-sort").value = "rec";
      [].forEach.call(document.getElementById("fs-filters").children, function (x, i) { x.setAttribute("aria-pressed", String(i === 0)); });
      render();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName || "")) { e.preventDefault(); q.focus(); }
      if (e.key === "Escape" && document.activeElement === q && q.value) { q.value = ""; q.dispatchEvent(new Event("input")); }
    });
    q.addEventListener("focus", function () { document.getElementById("fs-kbd").hidden = true; });
    q.addEventListener("blur", function () { document.getElementById("fs-kbd").hidden = false; });
    document.getElementById("fs-sort").addEventListener("change", function () { sort = this.value; shown = STEP; render(); });
    more.addEventListener("click", function () { shown += STEP; render(); });
    render();
  })();
  </script>
  <script type="application/ld+json">
  ${JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.cottageskodaikanal.com/" }, { "@type": "ListItem", position: 2, name: "All stays" }] })}
  </script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "all-stays-in-kodaikanal.html"), html);
  console.log("wrote all-stays-in-kodaikanal.html (" + stays.length + " stays)");
})();
