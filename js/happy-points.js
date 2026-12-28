// Happy Points Cottages page (css/happy-points.css, hpp- prefix). This page only.
// Every Happy Points price lives in CONFIG below, so the form, the option cards,
// the sticky bar and the WhatsApp message always agree.
//   form#hpp-form        dates, cottages, guests, season, campfire -> estimate
//   [data-pick]         cottage option cards (1, 2 or 3 cottages)
//   .hpp-add[data-add]   add-on buttons; data-price is the "from" price (none = free quote)
//   [data-plan]         sample plans that fill the add-ons
//   #hpp-grid / #hpp-lb   photo gallery with filters and lightbox
(function () {
  "use strict";

  var CONFIG = {
    number: "917502345777",
    rate: { off: 3000, peak: 5000 },   // per cottage, per night (source: owner's sheet)
    fire: 1500,                        // campfire, extra
    advance: 0.3,                      // 30% to confirm
    peakMinNights: 2,
    maxGuests: { 1: 7, 2: 14, 3: 20 }, // form limits only; capacity wording on the page follows the sheet
    plans: {
      weekend:   { nights: 2, season: "off", add: ["campfire"], name: "Weekend Escape" },
      family:    { nights: 2, season: "off", add: ["cab-madurai", "cab-local"], name: "Family Trip" },
      adventure: { nights: 2, season: "off", add: ["cab-madurai", "cab-local", "jeep", "campfire"], name: "Adventure Weekend" }
    }
  };

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var rs = function (n) { return "\u20B9" + Math.round(n).toLocaleString("en-IN"); };

  var state = { cottages: 1, season: "off", fire: false, add: {}, plan: "" };

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function pretty(v) {
    if (!v) return "";
    var d = new Date(v + "T00:00:00");
    return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function nightsBetween(a, b) {
    if (!a || !b) return 0;
    var n = Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
    return n > 0 ? n : 0;
  }

  /* ---------- estimate ---------- */
  function quote() {
    var inV = $("hpp-in").value, outV = $("hpp-out").value;
    var nights = nightsBetween(inV, outV);
    var billed = nights || 1;
    var stay = CONFIG.rate[state.season] * state.cottages * billed;
    var fire = state.fire ? CONFIG.fire : 0;
    var addTotal = 0, addNames = [];
    Object.keys(state.add).forEach(function (k) {
      if (k === "campfire") return;
      var a = state.add[k];
      addNames.push(a.label + (a.price ? " (from " + rs(a.price) + ")" : " (free quote)"));
      addTotal += a.price || 0;
    });
    var total = stay + fire;
    return { inV: inV, outV: outV, nights: nights, billed: billed, stay: stay, fire: fire, total: total,
             adv: total * CONFIG.advance, addTotal: addTotal, addNames: addNames };
  }

  function planText() {
    var parts = [state.cottages * 2 + " bedrooms"];
    if (state.fire) parts.push("Campfire");
    Object.keys(state.add).forEach(function (k) { if (k !== "campfire") parts.push(state.add[k].label); });
    return parts.join(" + ");
  }

  function message() {
    var q = quote();
    var lines = ["Hi, I'd like to check availability at Happy Points Cottages."];
    if (q.inV) lines.push("Check-in: " + pretty(q.inV));
    if (q.outV) lines.push("Check-out: " + pretty(q.outV) + (q.nights ? " (" + q.nights + " night" + (q.nights > 1 ? "s" : "") + ")" : ""));
    lines.push("Cottages: " + state.cottages + " (" + state.cottages * 2 + " bedrooms)");
    lines.push("Guests: " + $("hpp-guests").value);
    lines.push("Season: " + (state.season === "peak" ? "Peak" : "Non-season"));
    if (state.fire) lines.push("Campfire: yes");
    lines.push("Stay estimate: " + rs(q.total) + " (advance " + rs(q.adv) + ")");
    if (q.addNames.length) lines.push("Add-ons (please quote for my dates): " + q.addNames.join(", "));
    if (state.plan) lines.push("Plan: " + state.plan);
    var ph = $("hpp-phone").value.trim();
    if (ph) lines.push("My number: " + ph);
    return lines.join("\n");
  }

  function waHref() { return "https://wa.me/" + CONFIG.number + "?text=" + encodeURIComponent(message()); }
  function refreshLinks() { all("[data-wa]").forEach(function (a) { a.href = waHref(); }); }

  function render() {
    var q = quote();
    var peakShort = state.season === "peak" && q.nights > 0 && q.nights < CONFIG.peakMinNights;
    var n = q.billed;
    $("est-label").textContent = "Estimate, " + n + " night" + (n > 1 ? "s" : "") + (q.nights ? "" : " (pick dates)");
    $("est-total").textContent = rs(q.total);
    $("est-adv").textContent = "Advance to confirm (30%): " + rs(q.adv) + ". Balance at check-in.";
    var addEl = $("est-add");
    if (q.addNames.length) {
      addEl.hidden = false;
      addEl.textContent = "Plus add-ons, quoted for your dates: " + q.addNames.length + " selected" + (q.addTotal ? " (from " + rs(q.addTotal) + ")" : "") + ".";
    } else addEl.hidden = true;
    var w = $("est-warn");
    if (peakShort) { w.hidden = false; w.textContent = "Peak season needs at least 2 nights."; } else w.hidden = true;

    $("hpp-cot").value = String(state.cottages);
    $("hpp-cot-text").value = state.cottages + " cottage" + (state.cottages > 1 ? "s" : "");
    all("[data-pick]").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-pick") === state.cottages)); });
    all("[data-season]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-season") === state.season)); });
    $("hpp-fire").checked = state.fire;
    all(".hpp-add").forEach(function (b) {
      var k = b.getAttribute("data-add");
      var on = k === "campfire" ? state.fire : !!state.add[k];
      b.setAttribute("aria-pressed", String(on));
      if (b.textContent.indexOf("campfire") > -1 && b.closest("#included")) b.textContent = on ? "\u2713 Added campfire" : "+ Add campfire \u20B91,500";
      else b.textContent = on ? "\u2713 Added" : "+ Add";
    });
    $("plan-text").textContent = planText();
    $("plan-hint").textContent = q.addNames.length ? "Cab and tour prices are quoted for your dates." : "Add a cab or a tour and we will quote it with your stay.";
    $("bar-label").textContent = $("est-label").textContent;
    $("bar-total").textContent = rs(q.total);
    $("bar-plan").textContent = planText();
    $("hpp-msg").value = message();
    refreshLinks();
  }

  /* ---------- form ---------- */
  function fillGuests() {
    var sel = $("hpp-guests"), max = CONFIG.maxGuests[state.cottages], cur = +sel.value || 0, html = "";
    var def = Math.min(state.cottages * 4, max);
    for (var i = 1; i <= max; i++) html += "<option value=\"" + i + "\">" + i + " guest" + (i > 1 ? "s" : "") + "</option>";
    sel.innerHTML = html;
    sel.value = String(cur && cur <= max ? cur : def);
  }

  function setCottages(n, fromPick) {
    state.cottages = n;
    fillGuests();
    render();
    if (fromPick && window.gtag) gtag("event", "plan_select", { cottages: n });
  }

  function initForm() {
    var form = $("hpp-form"), today = new Date();
    $("hpp-in").min = iso(today);
    $("hpp-in").addEventListener("change", function () {
      var d = new Date(this.value + "T00:00:00");
      if (!isNaN(d.getTime())) {
        d.setDate(d.getDate() + 1);
        $("hpp-out").min = iso(d);
        if (!$("hpp-out").value || $("hpp-out").value < iso(d)) {
          var n = (state.season === "peak") ? CONFIG.peakMinNights : 1;
          var o = new Date(this.value + "T00:00:00"); o.setDate(o.getDate() + n);
          $("hpp-out").value = iso(o);
        }
      }
      render();
    });
    ["hpp-out", "hpp-guests", "hpp-phone"].forEach(function (id) { $(id).addEventListener("change", render); });
    $("hpp-phone").addEventListener("input", refreshLinks);
    $("hpp-cot").addEventListener("change", function () { setCottages(+this.value, false); });
    $("hpp-fire").addEventListener("change", function () { toggleAdd("campfire", { label: "Campfire", price: CONFIG.fire }, this.checked); });
    all("[data-season]").forEach(function (b) {
      b.addEventListener("click", function () { state.season = b.getAttribute("data-season"); render(); });
    });
    all("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () { setCottages(+b.getAttribute("data-pick"), true); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("hpp-err");
      err.textContent = "";
      var q = quote();
      if (!q.inV || !q.outV) { err.textContent = "Please choose your check-in and check-out dates."; (q.inV ? $("hpp-out") : $("hpp-in")).focus(); return; }
      if (!q.nights) { err.textContent = "Check-out must be after check-in."; $("hpp-out").focus(); return; }
      if (state.season === "peak" && q.nights < CONFIG.peakMinNights) { err.textContent = "Peak season needs at least 2 nights."; $("hpp-out").focus(); return; }
      $("hpp-msg").value = message();
      if (window.ckLeadForm) window.ckLeadForm(form);
      if (window.gtag) gtag("event", "generate_lead", { form_id: "hpp-form", value: q.total, currency: "INR" });
      window.open(waHref(), "_blank", "noopener");
      if (window.ckThankYouUrl) location.href = window.ckThankYouUrl("Happy Points Cottages");
    });
    document.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest("[data-wa]")) refreshLinks(); });
  }

  /* ---------- add-ons and plans ---------- */
  function toggleAdd(key, info, on) {
    if (key === "campfire") {
      state.fire = on;
      if (on) state.add.campfire = info; else delete state.add.campfire;
    } else if (on) state.add[key] = info; else delete state.add[key];
    state.plan = state.plan && !on ? "" : state.plan;
    if (window.gtag) gtag("event", "add_on_toggle", { item: key, added: on });
    render();
  }

  function addInfo(btn) {
    var p = btn.getAttribute("data-price");
    return { label: btn.getAttribute("data-label"), price: p ? +p : 0 };
  }

  function initAdds() {
    all(".hpp-add").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-add");
        var on = k === "campfire" ? !state.fire : !state.add[k];
        toggleAdd(k, addInfo(b), on);
      });
    });
    all("[data-plan]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = CONFIG.plans[b.getAttribute("data-plan")];
        state.add = {}; state.fire = false;
        state.cottages = 1; state.season = p.season; fillGuests();
        p.add.forEach(function (k) {
          var src = document.querySelector('.hpp-add[data-add="' + k + '"]');
          if (!src) return;
          state.add[k] = addInfo(src);
          if (k === "campfire") state.fire = true;
        });
        state.plan = p.name;
        var inV = $("hpp-in").value;
        if (inV) { var o = new Date(inV + "T00:00:00"); o.setDate(o.getDate() + p.nights); $("hpp-out").value = iso(o); }
        render();
        if (window.gtag) gtag("event", "plan_select", { plan: p.name });
        var t = $("book"); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    });
  }

  /* ---------- trip tabs ---------- */
  function initTabs() {
    var tabs = all(".hpp-tab");
    function show(i, focus) {
      tabs.forEach(function (t, n) {
        var on = n === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        $(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, n) {
      t.addEventListener("click", function () { show(n); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); show((n + 1) % tabs.length, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); show((n - 1 + tabs.length) % tabs.length, true); }
      });
    });
  }

  /* ---------- gallery and lightbox ---------- */
  function initGallery() {
    var grid = $("hpp-grid"), lb = $("hpp-lb"), cur = 0, list = [];
    var tiles = all(".hpp-tile", grid);

    function visible() { return tiles.filter(function (t) { return !t.hidden; }); }
    all("#hpp-filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = b.getAttribute("data-g");
        all("#hpp-filters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        tiles.forEach(function (t) { t.hidden = !(g === "all" || t.getAttribute("data-g") === g); });
      });
    });
    function show() {
      var t = list[cur], img = t.querySelector("img");
      $("lb-img").src = img.currentSrc || img.src;
      $("lb-img").alt = img.alt;
      $("lb-cap").textContent = t.getAttribute("data-cap") || img.alt;
    }
    function step(d) { cur = (cur + d + list.length) % list.length; show(); }
    function openAt(id) {
      list = visible();
      var i = list.map(function (t) { return t.getAttribute("data-id"); }).indexOf(id);
      if (i < 0) { all("#hpp-filters button")[0].click(); list = visible(); i = list.map(function (t) { return t.getAttribute("data-id"); }).indexOf(id); }
      cur = Math.max(i, 0);
      show();
      if (lb.showModal) lb.showModal();
    }
    tiles.forEach(function (t) { t.addEventListener("click", function () { openAt(t.getAttribute("data-id")); }); });
    all("[data-open]").forEach(function (t) { t.addEventListener("click", function () { openAt(t.getAttribute("data-open")); }); });
    $("lb-x").addEventListener("click", function () { lb.close(); });
    $("lb-p").addEventListener("click", function () { step(-1); });
    $("lb-n").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- sticky bar and reveal ---------- */
  function initChrome() {
    var bar = $("hpp-bar"), book = $("book");
    if (bar && book && "IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { bar.classList.toggle("is-hidden", e[0].isIntersecting); }, { threshold: 0.15 }).observe(book);
    }
    var els = all(".hpp-rv");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  function init() {
    fillGuests();
    initForm();
    initAdds();
    initTabs();
    initGallery();
    initChrome();
    render();
  }

  if (document.getElementById("site-header")) document.addEventListener("partials:loaded", init, { once: true });
  else init();
})();
