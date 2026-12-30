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
const PAGE_URL = (id, file) => "/property/" + file;
const ALL_STAYS = "/property/all-stays-in-kodaikanal.html";
const absPaths = (h) => h.replace(/\b(href|src|data-include)="(css|js|images|partials)\//g, '$1="/$2/');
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
const stays = [Object.assign({}, HP, { url: "/property/" + HP.file, alt: "Happy Points cottages in Attuvampatti, Kodaikanal", from: HP.rate.off, size: "multi", type: "cottage", cap: 21, bedsText: "3 cottages × 2 bedrooms", guestsText: "4 to 7 guests each" })];
props.forEach((p) => {
  const ph = photos[p.id] || [];
  const hero = ph.find((x) => x.name === "front") || ph[0];
  const multi = p.units > 1;
  const beds = (p.bedsPerUnit || 2) * p.units;
  stays.push({
    id: p.id, name: p.name, area: p.area, lakeKm: p.lakeKm, from: p.rate.off, url: PAGE_URL(p.id, p.file),
    img: hero ? `images/properties/${p.id}/${hero.name}.webp` : "images/properties/placeholder-wide.svg",
    w: hero ? hero.w : 1280, h: hero ? hero.h : 582, alt: `${p.name} in ${p.area}, Kodaikanal`,
    tag: multi ? `${p.units} cottages` : `${beds} bedrooms`, type: p.unitWord, cap: multi ? p.units * p.perUnitMax : p.siteMax, size: multi ? "multi" : beds >= 4 ? "4" : String(beds),
    bedsText: multi ? `${p.units} cottages × ${p.bedsPerUnit} bedrooms` : `${beds} bedrooms`, guestsText: multi ? `${p.optGuests[0].replace(" guests", "")} guests each` : p.optGuests[0],
  });
});
const byId = Object.fromEntries(stays.map((s) => [s.id || "happy-points", s]));
byId["happy-points"] = stays[0];

/* Photo card with the details on the photo, used by the all-stays list */
function overlayCard(s) {
  return `<a class="fs-card fs-card--ov" href="${s.url}" data-size="${s.size}" data-price="${s.from}" data-cap="${s.cap}" data-type="${esc(s.type)}" data-area="${esc(s.area.toLowerCase())}" data-q="${esc([s.name, s.area, s.tag, s.bedsText, s.guestsText].join(" ").toLowerCase())}" aria-label="${esc(s.name)}, from ${rs(s.from)} a night"><img src="${s.img}" alt="${esc(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy" /><span class="fs-ov"><span class="fs-tag">${esc(s.tag)}</span><span class="fs-panel"><b>${esc(s.name)}</b><em>${ICON.pin}${esc(s.area)}</em><span class="fs-chips"><i>${ICON.people}${esc(s.guestsText)}</i><i>${ICON.lake}${esc(s.lakeKm)} km to lake</i></span><span class="fs-foot"><u><small>From</small> ${rs(s.from)}<small>/night</small></u><span class="fs-go">View stay &rarr;</span></span></span></span></a>`;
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
  const TYPES = [["villa", "Villa"], ["cottage", "Cottage"], ["home stay", "Home stay"], ["apartment", "Apartment"]];
  const AREAS = ["Parapatti", "Attuvampatti", "Panchayat Road"];
const catTile = (kind, key, label, eyebrow, list) => { const th = list.filter((x) => !/placeholder/.test(x.img)).slice(0, 3).map((x) => `<img src="${x.img}" alt="" width="${x.w}" height="${x.h}" loading="lazy" />`).join(""); return `<button type="button" class="fs-cat" data-k="${kind}" data-v="${key}" aria-pressed="false"><span class="fs-cat-t"><small>${eyebrow}</small><b>${label}</b><em>${list.length} stay${list.length === 1 ? "" : "s"}</em></span><span class="fs-cat-th">${th}</span></button>`; };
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
  <title>All Stays in Kodaikanal: Cottages, Villas | Cottages Kodaikanal</title>
  <meta name="description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://www.cottageskodaikanal.com/property/all-stays-in-kodaikanal" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="All Stays in Kodaikanal: Cottages, Villas | Cottages Kodaikanal" />
  <meta property="og:description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta property="og:image" content="https://www.cottageskodaikanal.com/images/properties/happy-points/front.webp" />
  <meta property="og:url" content="https://www.cottageskodaikanal.com/property/all-stays-in-kodaikanal" />
  <meta property="og:site_name" content="Cottages Kodaikanal" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="All Stays in Kodaikanal: Cottages, Villas | Cottages Kodaikanal" />
  <meta name="twitter:description" content="Browse every stay managed by Cottages Kodaikanal by size and price, with photos, distance to the lake and a WhatsApp booking." />
  <meta name="twitter:image" content="https://www.cottageskodaikanal.com/images/properties/happy-points/front.webp" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css?v=hdr15" />
  <link rel="stylesheet" href="css/featured-stays.css?v=38" />
  <link rel="stylesheet" href="css/all-stays.css?v=28" />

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
    <section class="fs-explore">
      <div class="container">
        <nav class="fs-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rarr; All stays</nav>
        <span class="fs-kicker">Kodaikanal &middot; ${stays.length} stays</span>
        <h1>All Kodaikanal Stays: Cottages, Villas and Homestays We Manage</h1>
        <p class="fs-lead">Every stay has its own page with photos, rates, what is included and the distance to the lake. Filter by size, compare prices and book on WhatsApp.</p>
        <div class="fs-pill">
          <div class="fs-toolbar">
            <label class="fs-search"><span class="fs-vh">Search stays</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="fs-q" placeholder="Search stays, e.g. villa" autocomplete="off" /><kbd class="fs-kbd" id="fs-kbd" aria-hidden="true">/</kbd><button type="button" class="fs-clear" id="fs-clear" aria-label="Clear search" hidden>&times;</button></label>
            <div class="fs-fwrap">
              <button type="button" class="fs-fbtn" id="fs-ftoggle" aria-expanded="false" aria-controls="fs-fpanel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span><b class="fs-fbadge" id="fs-fbadge" hidden>0</b></button>
              <div class="fs-fpanel" id="fs-fpanel" hidden>
                <div class="fs-facet" id="fs-types" role="group" aria-label="Filter by stay type"><span class="fs-facet-l">Type</span>${TYPES.map((t) => `<button type="button" data-t="${t[0]}" aria-pressed="false">${t[1]}<span class="fs-n">${stays.filter((x) => x.type === t[0]).length}</span></button>`).join("")}</div>
                <div class="fs-facet" id="fs-areas" role="group" aria-label="Filter by area"><span class="fs-facet-l">Area</span>${AREAS.map((t) => `<button type="button" data-a="${t.toLowerCase()}" aria-pressed="false">${t}<span class="fs-n">${stays.filter((x) => x.area.toLowerCase().indexOf(t.toLowerCase()) > -1).length}</span></button>`).join("")}</div>
                <div class="fs-facet fs-filters" id="fs-filters" role="group" aria-label="Filter by bedrooms"><span class="fs-facet-l">Bedrooms</span>${FILTERS.map((f, i) => { const n = f[0] === "all" ? stays.length : stays.filter((x) => x.size === f[0]).length; return `<button type="button" data-f="${f[0]}" aria-pressed="${i === 0}">${f[1]}<span class="fs-n">${n}</span></button>`; }).join("")}</div>
                <div class="fs-facet" id="fs-gsize" role="group" aria-label="Filter by group size"><span class="fs-facet-l">Group size</span><button type="button" data-g="0" aria-pressed="true">Any</button><button type="button" data-g="4" aria-pressed="false">4+ guests</button><button type="button" data-g="8" aria-pressed="false">8+ guests</button><button type="button" data-g="12" aria-pressed="false">12+ guests</button><button type="button" data-g="20" aria-pressed="false">20+ guests</button></div>
                <div class="fs-fpanel-foot"><button type="button" class="fs-reset" id="fs-reset" hidden>Reset all</button><button type="button" class="fs-fdone" id="fs-fdone">Show stays</button></div>
              </div>
            </div>
          </div>
        </div>
        <div class="fs-meta">
          <p class="fs-count" id="fs-count" aria-live="polite"></p>
          <label class="fs-sort"><span class="fs-sort-l">Sort by</span><select id="fs-sort"><option value="rec">Recommended</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="cap">Biggest group first</option></select></label>
        </div>
        <div class="fs-cats-wrap">
          <p class="fs-cats-h">Browse by type or area</p>
          <div class="fs-cats" id="fs-cats" role="group" aria-label="Quick filters by type or area">
            ${TYPES.map((t) => catTile("t", t[0], t[1], "Type", stays.filter((x) => x.type === t[0]))).join("\n            ")}
            ${AREAS.map((a) => catTile("a", a.toLowerCase(), a, "Area", stays.filter((x) => x.area.toLowerCase().indexOf(a.toLowerCase()) > -1))).join("\n            ")}
          </div>
        </div>
      </div>
    </section>
    <section class="fs-section fs-section--list">
      <div class="container"><div class="fs-gh"><h2>Find your stay</h2></div></div>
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
    /* Site header: slides away while scrolling down, comes back on scroll up or at the top of the page. */
    var hdr = null, last = window.pageYOffset, tick = false;
    function find() { return hdr || (hdr = document.querySelector(".site-header")); }
    function update() {
      tick = false; var h = find(); if (!h) return;
      var y = window.pageYOffset, d = y - last;
      if (y < 120 || d < -6) h.classList.remove("is-hidden");
      else if (d > 6) h.classList.add("is-hidden");
      if (Math.abs(d) > 6) last = y;
    }
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  })();
  </script>
  <script>
  (function () {
    /* Glass dropdowns: the native list cannot be styled, so each select gets a styled button and list. The select stays in the page and keeps the value. */
    var open = null;
    function close(m) { if (!m) return; m.wrap.classList.remove("is-open"); m.btn.setAttribute("aria-expanded", "false"); if (open === m) open = null; }
    [].forEach.call(document.querySelectorAll(".fs-sort select"), function (sel) {
      var wrap = sel.parentNode, labelEl = wrap.querySelector(".fs-sort-l");
      var btn = document.createElement("button"); btn.type = "button"; btn.className = "fs-dd-btn"; btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
      var list = document.createElement("ul"); list.className = "fs-dd-list"; list.setAttribute("role", "listbox"); list.tabIndex = -1;
      var m = { wrap: wrap, btn: btn };
      [].forEach.call(sel.options, function (o, i) {
        var li = document.createElement("li"); li.setAttribute("role", "option"); li.setAttribute("data-i", i); li.innerHTML = "<span>" + o.text + "</span><svg viewBox='0 0 24 24' aria-hidden='true'><path d='m5 12.5 4.5 4.5L19 7.5'/></svg>";
        list.appendChild(li);
      });
      sel.setAttribute("tabindex", "-1"); sel.setAttribute("aria-hidden", "true"); wrap.classList.add("fs-dd");
      wrap.appendChild(btn); wrap.appendChild(list);
      var cur = sel.selectedIndex, hi = cur;
      function paint() {
        btn.textContent = sel.options[sel.selectedIndex].text; cur = sel.selectedIndex;
        [].forEach.call(list.children, function (li, i) { li.setAttribute("aria-selected", String(i === cur)); li.classList.toggle("is-hi", i === hi); });
      }
      function choose(i) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); } paint(); close(m); btn.focus(); }
      function show() { if (open && open !== m) close(open); hi = sel.selectedIndex; paint(); wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); open = m; }
      btn.addEventListener("click", function () { wrap.classList.contains("is-open") ? close(m) : show(); });
      list.addEventListener("click", function (e) { var li = e.target.closest("li"); if (li) choose(+li.getAttribute("data-i")); });
      list.addEventListener("mousemove", function (e) { var li = e.target.closest("li"); if (li) { hi = +li.getAttribute("data-i"); paint(); } });
      btn.addEventListener("keydown", function (e) {
        var isOpen = wrap.classList.contains("is-open");
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!isOpen) { show(); return; } hi = Math.max(0, Math.min(sel.options.length - 1, hi + (e.key === "ArrowDown" ? 1 : -1))); paint(); }
        else if ((e.key === "Enter" || e.key === " ") && isOpen) { e.preventDefault(); choose(hi); }
        else if (e.key === "Escape" && isOpen) { e.preventDefault(); close(m); }
        else if (e.key === "Tab" && isOpen) { close(m); }
      });
      sel.addEventListener("change", paint);
      paint();
      /* reset button changes the select value in code, so keep the label in step */
      sel._fsPaint = paint;
    });
    document.addEventListener("click", function (e) { if (open && !open.wrap.contains(e.target)) close(open); });
  })();
  </script>
  <script>
  (function () {
    var STEP = 12, shown = STEP, filter = "all", term = "", sort = "rec", minGuests = 0, types = [], areas = [];
    var grid = document.getElementById("fs-grid");
    var cards = [].slice.call(grid.querySelectorAll(".fs-card"));
    cards.forEach(function (c, i) { c._i = i; });
    var reset = document.getElementById("fs-reset"), more = document.getElementById("fs-more"), count = document.getElementById("fs-count"), empty = document.getElementById("fs-empty");
    function n(c, k) { return +c.getAttribute("data-" + k); }
    function render() {
      var terms = term ? term.split(/\s+/) : [];
      var list = cards.filter(function (c) {
        var hay = c.getAttribute("data-q");
        return (filter === "all" || c.getAttribute("data-size") === filter) && n(c, "cap") >= minGuests && (!types.length || types.indexOf(c.getAttribute("data-type")) > -1) && (!areas.length || areas.some(function (a) { return c.getAttribute("data-area").indexOf(a) > -1; })) && terms.every(function (t) { return hay.indexOf(t) > -1; });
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
      var nAct = (filter !== "all" ? 1 : 0) + types.length + areas.length + (minGuests ? 1 : 0);
      var bd = document.getElementById("fs-fbadge"); if (bd) { bd.textContent = nAct; bd.hidden = !nAct; }
      [].forEach.call(document.querySelectorAll("#fs-cats .fs-cat"), function (t) { var l = t.getAttribute("data-k") === "t" ? types : areas; t.setAttribute("aria-pressed", String(l.indexOf(t.getAttribute("data-v")) > -1)); });
      reset.hidden = !(term || filter !== "all" || minGuests || types.length || areas.length || sort !== "rec");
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
    document.getElementById("fs-gsize").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-g]"); if (!b) return;
      minGuests = +b.getAttribute("data-g"); shown = STEP;
      [].forEach.call(this.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
    var ft = document.getElementById("fs-ftoggle"), fp = document.getElementById("fs-fpanel"), fbadge = document.getElementById("fs-fbadge");
    function fpanel(open) { fp.hidden = !open; ft.setAttribute("aria-expanded", String(open)); ft.classList.toggle("is-on", open); }
    ft.addEventListener("click", function () { fpanel(fp.hidden); });
    document.addEventListener("click", function (e) { if (!fp.hidden && !e.target.closest(".fs-fwrap")) fpanel(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fp.hidden) { fpanel(false); ft.focus(); } });
    document.getElementById("fs-fdone").addEventListener("click", function () { fpanel(false); ft.focus(); });
    function facet(id, list, attr) {
      document.getElementById(id).addEventListener("click", function (e) {
        var b = e.target.closest("button[" + attr + "]"); if (!b) return;
        var v = b.getAttribute(attr), i = list.indexOf(v);
        if (i > -1) list.splice(i, 1); else list.push(v);
        b.setAttribute("aria-pressed", String(i === -1)); shown = STEP; render();
      });
    }
    document.getElementById("fs-cats").addEventListener("click", function (e) { var t = e.target.closest(".fs-cat"); if (!t) return; var isT = t.getAttribute("data-k") === "t"; var btns = document.querySelectorAll(isT ? "#fs-types button" : "#fs-areas button[data-a]"); [].forEach.call(btns, function (b) { if (b.getAttribute(isT ? "data-t" : "data-a") === t.getAttribute("data-v")) b.click(); }); });
    facet("fs-types", types, "data-t"); facet("fs-areas", areas, "data-a");
    reset.addEventListener("click", function () {
      q.value = ""; term = ""; clr.hidden = true; filter = "all"; minGuests = 0; sort = "rec"; shown = STEP; types.length = 0; areas.length = 0;
      [].forEach.call(document.querySelectorAll("#fs-types button, #fs-areas button[data-a]"), function (x) { x.setAttribute("aria-pressed", "false"); });
      [].forEach.call(document.querySelectorAll("#fs-gsize button"), function (x, i) { x.setAttribute("aria-pressed", String(i === 0)); }); document.getElementById("fs-sort").value = "rec"; [].forEach.call(document.querySelectorAll(".fs-sort select"), function (x) { x._fsPaint && x._fsPaint(); });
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
  ${JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "All Kodaikanal stays", url: "https://www.cottageskodaikanal.com/property/all-stays-in-kodaikanal", isPartOf: { "@type": "WebSite", name: "Cottages Kodaikanal", url: "https://www.cottageskodaikanal.com/" }, mainEntity: { "@type": "ItemList", numberOfItems: stays.length, itemListElement: stays.map((x, k) => ({ "@type": "ListItem", position: k + 1, name: x.name, url: "https://www.cottageskodaikanal.com" + x.url.replace(/\.html$/, "") })) } })}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.cottageskodaikanal.com/" }, { "@type": "ListItem", position: 2, name: "All stays" }] })}
  </script>
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, "property"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "property", "all-stays-in-kodaikanal.html"), absPaths(html));
  console.log("wrote property/all-stays-in-kodaikanal.html (" + stays.length + " stays)");
})();
