(function () {
  const C = window.VILLA || {};

  // ---------- Language: every page is written in its own (index.html Greek, en/index.html English) ----------
  const lang = document.documentElement.lang === "en" ? "en" : "el";
  const BASE = document.documentElement.dataset.base || "";
  document.querySelectorAll("[data-lang]").forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem("lang", a.dataset.lang); } catch (e) {}
  }));

  // ---------- Links from config ----------
  document.querySelectorAll(".airbnb-link").forEach((a) => { a.href = C.airbnbUrl || "#"; });
  document.querySelectorAll(".booking-link").forEach((a) => { if (C.bookingUrl) a.href = C.bookingUrl; else a.remove(); });
  document.querySelectorAll(".contact-phone").forEach((a) => {
    if (!C.phone) return a.remove();
    a.href = "tel:" + C.phone.replace(/\s/g, "");
    const pn = a.querySelector(".phone-num"); if (pn) pn.textContent = C.phone;
  });
  document.querySelectorAll(".contact-email").forEach((a) => {
    if (!C.email) return a.remove();
    a.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(lang === "en" ? "Booking request – Zen Villa" : "Κράτηση Zen Villa");
    const e = a.querySelector(".email-addr"); if (e) e.textContent = C.email;
  });
  document.querySelectorAll(".contact-whatsapp").forEach((a) => {
    if (!C.whatsapp) return a.remove();
    const msg = lang === "en" ? "Hello! I am interested in Zen Villa." : "Γεια σας! Ενδιαφέρομαι για τη Zen Villa.";
    a.href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg);
  });
  document.querySelectorAll(".instagram-link").forEach((a) => {
    if (C.instagram) a.href = C.instagram; else a.remove();
  });

  // ---------- Gallery (tabs) + lightbox ----------
  const G = C.galleries || {};
  const grid = document.getElementById("galleryGrid");
  const tabs = document.querySelectorAll("[data-tab]");
  let group = "garden";
  const list = () => G[group] || [];
  const cap = (p) => (lang === "en" ? p.en : p.el) || "";
  const full = (p) => BASE + "images/gallery/" + p.src + ".jpg";
  const thumb = (p) => BASE + "images/gallery/thumbs/" + p.src + ".jpg";

  function renderGallery() {
    tabs.forEach((t) => {
      const on = t.dataset.tab === group;
      t.classList.toggle("active", on);
      t.setAttribute("aria-pressed", on);
      const n = (G[t.dataset.tab] || []).length;
      t.dataset.count = n;
    });
    grid.innerHTML = "";
    list().forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "ph";
      const img = document.createElement("img");
      img.src = thumb(p); img.alt = cap(p) || "Zen Villa"; img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", () => openLb(i));
      b.style.transitionDelay = (i % 4) * 0.08 + "s";
      grid.appendChild(b);
      if (window.__revealObs) window.__revealObs.observe(b); else b.classList.add("in");
    });
  }
  function selectGroup(g, scroll) {
    if (!G[g]) return;
    group = g; renderGallery();
    if (scroll) document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
  }
  tabs.forEach((t) => t.addEventListener("click", () => selectGroup(t.dataset.tab)));
  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => selectGroup(b.dataset.open, true)));

  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  let cur = 0, lbFrom = null;
  function show(i) {
    const L = list();
    cur = (i + L.length) % L.length;
    lbImg.src = full(L[cur]); lbImg.alt = cap(L[cur]);
    lbCap.textContent = (cap(L[cur]) ? cap(L[cur]) + " · " : "") + `${cur + 1}/${L.length}`;
  }
  function openLb(i) { lbFrom = document.activeElement; show(i); lb.hidden = false; lb.querySelector(".lb-close").focus(); document.body.style.overflow = "hidden"; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; if (lbFrom) lbFrom.focus({ preventScroll: true }); }
  lb.querySelector(".lb-close").addEventListener("click", closeLb);
  lb.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(cur - 1); });
  lb.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "Tab") { // stay inside the open photo
      const b = [...lb.querySelectorAll("button")], i = b.indexOf(document.activeElement);
      e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    }
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });


  // ---------- Availability calendar + booking request (data/availability.json, synced from Airbnb) ----------
  const calMonths = document.getElementById("calMonths");
  const calPrev = document.getElementById("calPrev"), calNext = document.getElementById("calNext");
  const calUpdated = document.getElementById("calUpdated");
  const calHint = document.getElementById("calHint");
  const MAX_AHEAD = 12; // months shown ahead
  const MIN_NIGHTS = C.minNights || 1;
  let booked = [], updatedAt = null, offset = 0, selIn = null, selOut = null, hintKey = "pickIn";
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const isBooked = (k) => booked.some(([s, e]) => k >= s && k < e); // nights: check-out day stays free
  const freeNight = (d) => d >= today && !isBooked(iso(d));
  const nightsBetween = (x, y) => Math.round((y - x) / 86400000);
  // Minimum nights for an arrival date (same rule as Airbnb and Booking.com)
  const minFor = (d) => {
    const k = iso(d);
    return C.oneNightUntil && k <= C.oneNightUntil && !(C.oneNightExcept || []).includes(k) ? 1 : MIN_NIGHTS;
  };
  function canCheckout(d) {
    if (!selIn || d <= selIn || nightsBetween(selIn, d) < minFor(selIn)) return false;
    for (let x = new Date(selIn); x < d; x.setDate(x.getDate() + 1)) if (!freeNight(x)) return false;
    return true;
  }
  const HINT = {
    el: { pickIn: "Πατήστε την ημερομηνία άφιξης.", pickOut: "Τώρα πατήστε την ημερομηνία αναχώρησης.", done: "Οι ημερομηνίες σας επιλέχθηκαν. Συμπληρώστε τα στοιχεία σας παρακάτω.", min: "Για αυτή την άφιξη η ελάχιστη διαμονή είναι " + MIN_NIGHTS + " βράδια.", gap: "Κάποιες από αυτές τις μέρες είναι κλεισμένες. Διαλέξτε άλλη ημερομηνία." },
    en: { pickIn: "Tap your arrival date.", pickOut: "Now tap your departure date.", done: "Your dates are selected. Fill in your details below.", min: "The minimum stay for this arrival date is " + MIN_NIGHTS + " nights.", gap: "Some of those days are booked. Please choose another date." },
  };
  const setHint = (k) => { hintKey = k; if (calHint) calHint.textContent = HINT[lang][k]; };
  function perView() { return window.matchMedia("(max-width: 960px)").matches ? 1 : 2; }
  function renderCalendar() {
    if (!calMonths) return;
    const loc = lang === "en" ? "en-GB" : "el-GR";
    const todayKey = iso(today);
    const n = perView();
    offset = Math.max(0, Math.min(offset, MAX_AHEAD - n));
    calPrev.disabled = offset === 0; calNext.disabled = offset >= MAX_AHEAD - n;
    const dows = [];
    for (let i = 0; i < 7; i++) dows.push(new Date(2024, 0, 1 + i).toLocaleDateString(loc, { weekday: "short" })); // Mon..Sun
    calMonths.innerHTML = "";
    for (let m = 0; m < n; m++) {
      const first = new Date(today.getFullYear(), today.getMonth() + offset + m, 1);
      const box = document.createElement("div"); box.className = "cal-month";
      const h = document.createElement("h3");
      h.textContent = first.toLocaleDateString(loc, { month: "long", year: "numeric" });
      const grid = document.createElement("div"); grid.className = "cal-grid";
      dows.forEach((w) => { const c = document.createElement("div"); c.className = "dow"; c.textContent = w.replace(".", ""); grid.appendChild(c); });
      const lead = (first.getDay() + 6) % 7;
      for (let i = 0; i < lead; i++) grid.appendChild(document.createElement("div"));
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= days; d++) {
        const date = new Date(first.getFullYear(), first.getMonth(), d);
        const k = iso(date);
        const c = document.createElement("div"); c.className = "d"; c.textContent = d;
        const past = date < today, bk = !past && isBooked(k);
        if (past) c.classList.add("past");
        else if (bk) { c.classList.add("booked"); c.title = lang === "en" ? "Booked" : "Κλεισμένη"; }
        if (k === todayKey) c.classList.add("today");
        const t = date.getTime();
        if (selIn && t === selIn.getTime()) c.classList.add("sel-in");
        else if (selOut && t === selOut.getTime()) c.classList.add("sel-out");
        else if (selIn && selOut && date > selIn && date < selOut) c.classList.add("sel-mid");
        const clickable = (!past && !bk) || (selIn && !selOut && canCheckout(date));
        if (clickable) { c.dataset.k = k; c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", date.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })); c.classList.add("pick"); }
        grid.appendChild(c);
      }
      box.append(h, grid); calMonths.appendChild(box);
    }
    calUpdated.textContent = updatedAt
      ? (lang === "en" ? "Last updated: " : "Τελευταία ενημέρωση: ") +
        updatedAt.toLocaleString(loc, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
      : "";
    setHint(hintKey); updateForm();
  }
  function pick(k) {
    const d = parseKey(k);
    if (!selIn || selOut) { selIn = d; selOut = null; setHint("pickOut"); }
    else if (canCheckout(d)) { selOut = d; setHint("done"); }
    else if (d > selIn && nightsBetween(selIn, d) < minFor(selIn)) { setHint("min"); return; }
    else if (freeNight(d)) { selIn = d; setHint("pickOut"); }
    else { setHint("gap"); return; }
    renderCalendar();
  }

  // ---- booking request form: WhatsApp and/or email ----
  const form = document.getElementById("req");
  const $ = (id) => document.getElementById(id);
  const WDAY = { el: ["Κυρ", "Δευ", "Τρι", "Τετ", "Πεμ", "Παρ", "Σαβ"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const fmt = (d) => `${WDAY[lang][d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  function updateForm() {
    if (!form) return;
    $("reqIn").textContent = selIn ? fmt(selIn) : "—";
    $("reqOut").textContent = selOut ? fmt(selOut) : "—";
    $("reqNights").textContent = selIn && selOut ? String(nightsBetween(selIn, selOut)) : "—";
  }
  if (form) {
    ["reqName", "reqPhone", "reqEmail"].forEach((id) => $(id).addEventListener("input", (e) => e.target.classList.remove("invalid")));
    $("reqClear").addEventListener("click", () => { selIn = selOut = null; setHint("pickIn"); renderCalendar(); });
    const showError = (msg) => { const el = $("reqError"); el.textContent = msg; el.hidden = !msg; };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const via = (e.submitter && e.submitter.dataset.via) || "wa";
      showError("");
      if (!selIn || !selOut) {
        showError(lang === "el" ? "Διαλέξτε πρώτα ημερομηνία άφιξης και αναχώρησης στο ημερολόγιο." : "Please pick your arrival and departure dates on the calendar first.");
        document.getElementById("calendar").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const fields = ["reqName", "reqPhone", "reqEmail"].map($);
      let bad = null;
      fields.forEach((f) => { const ok = f.value.trim() && f.checkValidity(); f.classList.toggle("invalid", !ok); if (!ok && !bad) bad = f; });
      if (bad) { showError(lang === "el" ? "Συμπληρώστε όνομα, τηλέφωνο και ένα σωστό email." : "Please fill in your name, phone and a valid email."); bad.focus(); return; }
      if (form.botcheck.checked) return;

      const d = {
        name: $("reqName").value.trim(), phone: $("reqPhone").value.trim(), email: $("reqEmail").value.trim(),
        guests: $("reqGuests").value, message: $("reqMsg").value.trim(),
        checkin: fmt(selIn), checkout: fmt(selOut), nights: String(nightsBetween(selIn, selOut)),
      };
      const L = lang === "el"
        ? ["Αίτημα κράτησης – Zen Villa", "Άφιξη", "Αναχώρηση", "Βράδια", "Άτομα", "Όνομα", "Τηλέφωνο", "Email", "Μήνυμα"]
        : ["Booking request – Zen Villa", "Arrival", "Departure", "Nights", "Guests", "Name", "Phone", "Email", "Message"];
      const text = [L[0], "", `${L[1]}: ${d.checkin}`, `${L[2]}: ${d.checkout}`, `${L[3]}: ${d.nights}`, `${L[4]}: ${d.guests}`, `${L[5]}: ${d.name}`, `${L[6]}: ${d.phone}`, `${L[7]}: ${d.email}`]
        .concat(d.message ? [`${L[8]}: ${d.message}`] : []).join("\n");
      const subject = `${L[0]}: ${d.checkin} – ${d.checkout} (${d.guests} ${lang === "el" ? "άτομα" : "guests"})`;

      // Open WhatsApp / the mail app straight from the click, or the browser may block it.
      if (via === "wa" && C.whatsapp) window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      if (via === "mail" && C.email) window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n"));

      // Copy to the villa's inbox in the background (Web3Forms), when a key is set in config.js.
      if (C.formKey) {
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: C.formKey, subject, from_name: "Zen Villa – site", replyto: d.email,
            // Plain field names, and the whole request as text in "message", so the email always shows it.
            name: d.name, email: d.email, phone: d.phone, message: text,
          }),
        }).catch(() => {});
      }
      form.classList.add("sent");
      $("reqDone").hidden = false;
    });
  }

  if (calMonths) {
    calPrev.addEventListener("click", () => { offset -= perView(); renderCalendar(); });
    calNext.addEventListener("click", () => { offset += perView(); renderCalendar(); });
    calMonths.addEventListener("click", (e) => { const c = e.target.closest("[data-k]"); if (c) pick(c.dataset.k); });
    calMonths.addEventListener("keydown", (e) => { const c = e.target.closest("[data-k]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const k = c.dataset.k; pick(k); const again = calMonths.querySelector(`[data-k="${k}"]`); if (again) again.focus(); } });
    window.matchMedia("(max-width: 960px)").addEventListener("change", renderCalendar);
    fetch(BASE + "data/availability.json?t=" + Date.now(), { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return;
        booked = Array.isArray(j.booked) ? j.booked : [];
        updatedAt = j.updated ? new Date(j.updated) : null;
        renderCalendar();
      })
      .catch(() => {});
  }

  // ---------- Header on scroll, menu overlay ----------
  const nav = document.getElementById("top");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const menu = document.getElementById("menu");
  function openMenu() { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("open")); document.body.style.overflow = "hidden"; }
  function closeMenu() { menu.classList.remove("open"); document.body.style.overflow = ""; setTimeout(() => { menu.hidden = true; }, 350); }
  document.getElementById("menuOpen").addEventListener("click", openMenu);
  document.getElementById("menuClose").addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) closeMenu(); });

  // ---------- Reveal on scroll ----------
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    window.__revealObs = obs;
    document.querySelectorAll(".reveal, .reveal-img, .ph").forEach((el) => obs.observe(el));
  } else {
    document.querySelectorAll(".reveal, .reveal-img, .ph").forEach((el) => el.classList.add("in"));
  }

  renderGallery();
  renderCalendar();

  document.getElementById("year").textContent = new Date().getFullYear();
})();
