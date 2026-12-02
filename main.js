/* =========================================================
   statio – gemeinsames script
   navigation, footer, warenkorb, suche, kleine helfer
   ========================================================= */

/* ---------- produktdaten (einheitlich über alle seiten) ---------- */
const PRODUKTE = {
  regenjacke:       { name: "regenjacke", text: "leichte, wasserdichte jacke", preis: 89.90, bild: "bilder/p_regenjacke.png", link: "produktdetails.html" },
  rucksack:         { name: "expeditionsrucksack", text: "wasserdicht, mit viel stauraum", preis: 180.00, bild: "bilder/p_rucksack.png" },
  muetze:           { name: "wärmmütze", text: "wärmhaltende mütze", preis: 90.90, bild: "bilder/p_muetze.png" },
  longsleeve:       { name: "thermo-longsleeve", text: "wärmhaltendes longsleeve", preis: 90.95, bild: "bilder/p_longsleeve.png" },
  regenhose:        { name: "regenhose", text: "leichte, wasserfeste regenhose", preis: 140.00, bild: "bilder/p_regenhose.png" },
  trekkingschuh:    { name: "trekkingschuh", text: "robuster wanderschuh", preis: 189.90, bild: "bilder/p_trekkingschuh.png" },
  isojacke:         { name: "isolationsjacke", text: "wärmende isolationsjacke", preis: 245.30, bild: "bilder/p_isojacke.png" },
  handschuhe:       { name: "griffhandschuhe", text: "robuste handschuhe mit verstärkung", preis: 49.00, bild: "bilder/p_handschuhe.png" },
  kappe:            { name: "expeditionskappe", text: "leichte expeditionskappe mit uv-schutz", preis: 39.60, bild: "bilder/p_kappe.png" },
  seil:             { name: "expeditionsseil 60\u00a0m", text: "belastbares expeditionsseil", preis: 180.90, bild: "bilder/a_seil.jpg" },
  tuch:             { name: "multifunktionstuch", text: "vielseitig als schal, kopfschutz, maske.", preis: 19.90, bild: "bilder/p_tuch.png" },
  paket:            { name: "einsteiger-paket", text: "alles, was du für deine erste tour brauchst.", preis: 184.00, bild: "bilder/e_paket.png", link: "paketdetails.html" },
  moskitonetz:      { name: "moskitonetz", text: "schützt vor insekten.", preis: 89.90, bild: "bilder/e_moskitonetz.png" },
  erstehilfe:       { name: "erste-hilfe-set", text: "für den notfall vorbereitet.", preis: 34.90, bild: "bilder/e_erstehilfe.png" },
  stirnlampe:       { name: "stirnlampe", text: "freie sicht, auch nachts.", preis: 44.90, bild: "bilder/e_stirnlampe.png" },
  drybag:           { name: "dry bag", text: "alles bleibt trocken.", preis: 29.90, bild: "bilder/e_drybag.png" },
  kompass:          { name: "kompass", text: "immer die richtige richtung.", preis: 19.90, bild: "bilder/e_kompass.png" },
  tarp:             { name: "tarp", text: "schutz bei jedem wetter.", preis: 59.40, bild: "bilder/e_tarp.png" },
  wasserfilter:     { name: "wasserfilter", text: "sauberes wasser, überall.", preis: 55.00, bild: "bilder/e_wasserfilter.png" },
  fleecejacke:      { name: "fleecejacke", text: "wärme für kühle momente.", preis: 57.30, bild: "bilder/e_fleece.png" },
  messingschale:    { name: "messingschale aru", text: "fundstück nr. 001", preis: 680.00, bild: "bilder/f_messingschale.png", fund: true, link: "fundstueckdetails.html" },
  feldspaten:       { name: "feldspaten tefé", text: "fundstück nr. 002", preis: 760.40, bild: "bilder/f_feldspaten.png", fund: true },
  buegelkanne:      { name: "bügelkanne ucayali", text: "fundstück nr. 003", preis: 1240.00, bild: "bilder/f_buegelkanne.png", fund: true },
  feldstecher:      { name: "messing-feldstecher", text: "fundstück nr. 004", preis: 420.00, bild: "bilder/f_feldstecher.png", fund: true },
  ammonit:          { name: "ammonit marañón", text: "fundstück nr. 005", preis: 980.00, bild: "bilder/f_ammonit.png", fund: true },
  schere:           { name: "eisenschere aruma", text: "fundstück nr. 006", preis: 540.00, bild: "bilder/f_schere.png", fund: true },
  schriftrolle:     { name: "schriftrolle iquitos", text: "fundstück nr. 007", preis: 890.00, bild: "bilder/f_schriftrolle.png", fund: true },
  handtrommel:      { name: "handtrommel napo", text: "fundstück nr. 008", preis: 360.00, bild: "bilder/f_handtrommel.png", fund: true },
  buegelsaege:      { name: "bügelsäge madeira", text: "fundstück nr. 009", preis: 620.20, bild: "bilder/f_buegelsaege.png", fund: true },
};
const GRATIS_AB = 330;
const VERSAND = 6.90;

const chf = n => "CHF " + n.toFixed(2);

/* ---------- symbole ---------- */
const ICON = {
  suche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  herz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.2 4.4 6.6C19.5 15.4 12 20 12 20Z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/></svg>',
  korb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1L21 8H7"/><circle cx="10" cy="20" r="1.3" fill="currentColor"/><circle cx="17" cy="20" r="1.3" fill="currentColor"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h12"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  pfeil: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',
  lkw: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1 5h11v9H1zM12 8h4l3 3v3h-7z"/><circle cx="5" cy="15" r="1.6" fill="#EEEFE3"/><circle cx="15" cy="15" r="1.6" fill="#EEEFE3"/></svg>',
  chevron: '<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l4 4 4-4"/></svg>',
  zurueck: '<svg viewBox="0 0 10 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4.5H1M4.5 1 1 4.5 4.5 8"/></svg>',
  echt: '<svg viewBox="0 0 10 7" fill="none" stroke="#F43218" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3.5 3.8 6 9 1"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  haken: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  filter: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h9M16 6h1M3 14h3M10 14h7"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="14" r="2"/></svg>',
  auge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  glocke: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/></svg>',
  stern: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill="#F43218"/></svg>',
  sternLeer: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill="none" stroke="#F43218" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  notizpfeil: '<svg viewBox="0 0 70 70" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 8c18 4 40 18 50 48"/><path d="M44 50l12 8 4-14"/></svg>',
};
const sterne = (n = 5) => '<span class="sterne" aria-label="' + n + ' von 5 sternen">' + Array.from({length:5}, (_, i) => i < n ? ICON.stern : ICON.sternLeer).join("") + '</span>';

/* ---------- speicher (warenkorb) ---------- */
const speicher = {
  lesen(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return this._m[k] ?? f; } },
  schreiben(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { this._m[k] = v; } },
  _m: {},
};
/* grössen pro produkt (für die schnellauswahl beim warenkorb-icon) */
const KL = ["xs", "s", "m", "l", "xl"];
const GROESSEN = { regenjacke: KL, longsleeve: KL, regenhose: KL, isojacke: KL, fleecejacke: KL, rucksack: ["45 l", "60 l"], trekkingschuh: ["38", "39", "40", "41", "42", "43", "44", "45", "46"], handschuhe: ["s", "m", "l", "xl"], kappe: ["s/m", "l/xl"] };
const KorbGr = { get() { return speicher.lesen("statio-korb-gr", { regenjacke: "s" }); }, set(id, g) { const m = KorbGr.get(); m[id] = g; speicher.schreiben("statio-korb-gr", m); } };
function korbKnopf(id) {
  const knopf = `<button type="button" data-in-korb="${id}" aria-label="in den warenkorb">${ICON.korb}</button>`;
  const gr = GROESSEN[id]; if (!gr) return knopf;
  return `<span class="korb-wrap">${knopf}<span class="gr-pop" role="group" aria-label="grösse wählen"><span class="gr-pop__titel">grösse wählen</span><span class="gr-pop__liste">${gr.map(g => `<button type="button" data-gr-wahl="${id}" data-gr="${g}">${g}</button>`).join("")}</span></span></span>`;
}
const Korb = {
  get() { return speicher.lesen("statio-korb", { paket: 1, regenjacke: 1 }); },
  set(k) { speicher.schreiben("statio-korb", k); Korb.render(); },
  add(id, n = 1) { const k = Korb.get(); k[id] = (k[id] || 0) + n; Korb.set(k); },
  menge(id, d) { const k = Korb.get(); k[id] = Math.max(0, (k[id] || 0) + d); if (!k[id]) delete k[id]; Korb.set(k); },
  weg(id) { const k = Korb.get(); delete k[id]; Korb.set(k); },
  anzahl() { return Object.values(Korb.get()).reduce((a, b) => a + b, 0); },
  summe() { return Object.entries(Korb.get()).reduce((s, [id, n]) => s + (PRODUKTE[id] ? PRODUKTE[id].preis * n : 0), 0); },
  render() {
    document.querySelectorAll("[data-korb-anzahl]").forEach(b => { const a = Korb.anzahl(); b.textContent = a; b.dataset.leer = a === 0; });
    const liste = document.getElementById("korb-liste"); if (!liste) return;
    const k = Korb.get(); const ids = Object.keys(k);
    document.getElementById("korb-artikel").textContent = Korb.anzahl() + " artikel";
    if (!ids.length) { liste.innerHTML = '<div class="leer"><p class="h3">dein warenkorb ist leer.</p><p class="ft" style="margin-top:calc(8 * var(--tu))">zeit, die ausrüstung zusammenzustellen.</p><p style="margin-top:calc(24 * var(--tu))"><a class="btn btn--primaer" href="ausruestung.html">zur ausrüstung ' + ICON.pfeil + '</a></p></div>'; }
    else liste.innerHTML = ids.map(id => { const p = PRODUKTE[id]; return `
      <div class="posten">
        <div class="posten__bild"><img src="${p.bild}" alt=""></div>
        <div class="posten__mitte"><a class="h4" style="display:block" href="${produktLink(id)}">${p.name}</a><p class="ft o7" style="margin-top:calc(6 * var(--tu))">${p.text}${KorbGr.get()[id] ? "<br>grösse " + KorbGr.get()[id] + (id === "regenjacke" ? " · orange" : "") : ""}</p>
          <div class="menge"><button aria-label="weniger" data-menge="${id}" data-d="-1">–</button><span>${k[id]}</span><button aria-label="mehr" data-menge="${id}" data-d="1">+</button></div></div>
        <div class="posten__rechts"><p class="h4">${chf(p.preis * k[id])}</p><button class="ft o7 unterstr" data-weg="${id}">entfernen</button></div>
      </div>`; }).join("");
    const s = Korb.summe(); const rest = Math.max(0, GRATIS_AB - s);
    document.getElementById("korb-zwischen").textContent = chf(s);
    document.getElementById("korb-gratis").textContent = rest > 0 ? `noch ${chf(rest)} bis zum gratisversand` : "dein versand ist gratis!";
    document.getElementById("korb-balken").style.width = Math.min(100, s / GRATIS_AB * 100) + "%";
    const kasse = document.getElementById("korb-kasse"); kasse.querySelector("span").textContent = "zur kasse · " + chf(s);
    kasse.style.pointerEvents = ids.length ? "" : "none"; kasse.style.opacity = ids.length ? "" : ".4";
  },
};

/* ---------- merkliste ---------- */
const Merk = {
  get() { return speicher.lesen("statio-merk", ["messingschale", "feldspaten", "ammonit"]); },
  hat(id) { return Merk.get().includes(id); },
  umschalten(id) { let m = Merk.get(); m = m.includes(id) ? m.filter(x => x !== id) : [id, ...m]; speicher.schreiben("statio-merk", m); Merk.render(); return m.includes(id); },
  weg(id) { speicher.schreiben("statio-merk", Merk.get().filter(x => x !== id)); Merk.render(); },
  render() { document.querySelectorAll("[data-merken]").forEach(b => b.classList.toggle("an", Merk.hat(b.dataset.merken))); },
};

/* ---------- aktionen auf produktbildern (warenkorb + merken) ---------- */
function aktionenSetzen() {
  document.querySelectorAll("[data-produkt]").forEach(el => {
    if (el.querySelector(".aktionen") || el.dataset.ebene) return;
    const id = el.dataset.produkt;
    // kacheln, deren produktbild als eigenes element darüber liegt: knöpfe in eine eigene ebene über allem legen
    const ebene = el.classList.contains("bx") && el.classList.contains("kachel") && el.parentElement && el.parentElement.closest("main.cv");
    if (ebene) {
      const h = document.createElement("div");
      h.className = "bx aktionen-ebene" + (el.classList.contains("komp") ? " komp" : "") + (el.hasAttribute("data-nach") ? "" : "");
      h.setAttribute("style", el.getAttribute("style").replace(/background:[^;]*;?/, ""));
      h.innerHTML = `<span class="aktionen"><button type="button" data-merken="${id}" aria-label="merken">${ICON.herz}</button>${korbKnopf(id)}</span>`;
      el.parentElement.appendChild(h); el.dataset.ebene = "1"; el._ebene = h;
      const an = () => { h.style.translate = el.style.translate; const r = el.getBoundingClientRect(), ueber = Math.max(0, r.right - document.documentElement.clientWidth);
        h.querySelector(".aktionen").style.right = `calc(${ueber}px + 16 * var(--tu))`; h.classList.add("sicht"); };
      const aus = e => { if (!h.contains(e.relatedTarget) && e.relatedTarget !== el) h.classList.remove("sicht"); };
      el.addEventListener("mouseenter", an); el.addEventListener("mouseleave", aus); h.addEventListener("mouseleave", aus);
      el.addEventListener("focusin", an);
      return;
    }
    el.insertAdjacentHTML("beforeend", `<span class="aktionen"><button type="button" data-merken="${id}" aria-label="merken">${ICON.herz}</button>${korbKnopf(id)}</span>`);
  });
  Merk.render(); linksSetzen();
}

/* ---------- produktlinks: jedes produkt führt auf seine eigene detailseite ---------- */
function produktLink(id) {
  const p = PRODUKTE[id]; if (!p) return "ausruestung.html";
  if (id === "paket") return "paketdetails.html";
  return (p.fund ? "fundstueckdetails.html" : "produktdetails.html") + "?p=" + id;
}
function produktAusText(t) {
  t = (t || "").toLowerCase(); let best = null;
  for (const [id, p] of Object.entries(PRODUKTE)) if (t.includes(p.name) && (!best || p.name.length > PRODUKTE[best].name.length)) best = id;
  return best;
}
function linksSetzen() {
  document.querySelectorAll('a[href="produktdetails.html"], a[href="fundstueckdetails.html"]').forEach(a => {
    const innen = a.querySelector("[data-produkt]");
    let id = a.dataset.produkt || a.dataset.id || (innen && innen.dataset.produkt);
    if (!PRODUKTE[id]) id = produktAusText(a.getAttribute("aria-label")) || produktAusText(a.textContent) || produktAusText(a.querySelector("img") && a.querySelector("img").alt);
    if (id && PRODUKTE[id]) a.setAttribute("href", produktLink(id));
  });
}

/* ---------- listenmodus: gefilterte / sortierte produkte lückenlos zeigen ---------- */
function listenModus(an, html) {
  if (innerWidth <= 820) an = true;            // auf dem handy immer als saubere produktliste
  const cv = document.querySelector("main.cv"), liste = document.getElementById("liste"); if (!cv || !liste) return;
  const nach = [...document.querySelectorAll("[data-nach]")];
  cv.dataset.h0 = cv.dataset.h0 || cv.style.height;
  cv.classList.toggle("listenmodus", an);
  if (!an) { liste.style.display = "none"; nach.forEach(e => e.style.translate = ""); cv.style.height = cv.dataset.h0; return; }
  liste.innerHTML = html; liste.style.display = "grid"; aktionenSetzen();
  if (innerWidth <= 820) return;
  const rem = innerWidth / 1440;
  const start = Math.min(...nach.map(e => parseFloat(getComputedStyle(e).getPropertyValue("--y")) || 1e9));
  const delta = liste.offsetTop + liste.offsetHeight + 140 * rem - start * rem;
  nach.forEach(e => e.style.translate = `0 ${delta}px`);
  cv.style.height = `calc(${cv.dataset.h0} + ${delta}px)`;
}

/* ---------- auswahlliste (sortieren) ---------- */
function auswahlSetzen() {
  document.querySelectorAll(".auswahl[data-optionen]").forEach(el => {
    if (el.dataset.fertig) return; el.dataset.fertig = 1;
    const opt = el.dataset.optionen.split("|").map(o => o.split(":"));
    el.innerHTML = `<button type="button" class="auswahl__knopf"><span class="ft auswahl__vor">${el.dataset.vor || ""}</span><span class="ft auswahl__wert">${opt[0][1]}</span>${ICON.chevron}</button>
      <ul class="auswahl__liste">${opt.map(([w, t], i) => `<li><button type="button" class="ft${i ? "" : " an"}" data-wert="${w}">${t}</button></li>`).join("")}</ul>`;
    el.querySelector(".auswahl__knopf").onclick = e => { e.stopPropagation(); document.querySelectorAll(".auswahl.offen").forEach(x => x !== el && x.classList.remove("offen")); el.classList.toggle("offen"); };
    el.querySelectorAll("[data-wert]").forEach(b => b.onclick = () => {
      el.querySelectorAll("[data-wert]").forEach(x => x.classList.toggle("an", x === b));
      el.querySelector(".auswahl__wert").textContent = b.textContent; el.classList.remove("offen"); el.dataset.wert = b.dataset.wert;
      el.dispatchEvent(new CustomEvent("wahl", { detail: b.dataset.wert }));
    });
  });
}
document.addEventListener("click", () => document.querySelectorAll(".auswahl.offen").forEach(x => x.classList.remove("offen")));

/* ---------- navigation & footer einsetzen (masse aus figma) ---------- */
const angemeldet = () => speicher.lesen("statio-angemeldet", false);
function navHTML(seite, dunkel) {
  const l = (h, t, k) => `<a href="${h}" class="nav-txt ${seite === k ? "aktiv" : ""}">${t}</a>`;
  return `
  <header class="nav ${dunkel ? "nav--dunkel" : ""}">
    <a href="index.html" class="nav__logo" aria-label="statio – zur startseite"><img src="bilder/wortmarke.png" alt="statio"></a>
    <nav class="nav__links" id="nav-links">
      ${l("einsteiger.html", "einsteiger", "einsteiger")}
      ${l("ausruestung.html", "ausrüstung", "ausruestung")}
      ${l("fundstuecke.html", "fundstücke", "fundstuecke")}
      <span class="nav__mobil"><a href="merkliste.html">merkliste</a><a href="bestellungen.html">meine bestellungen</a><a href="ueber-uns.html">über statio</a><a href="hilfe.html">hilfe &amp; support</a></span>
    </nav>
    <div class="nav__icons">
    <button class="nav__ic" data-suche aria-label="suche">${ICON.suche}</button>
    <a class="nav__ic nur-desktop ${seite === "merkliste" ? "aktiv" : ""}" href="merkliste.html" aria-label="merkliste">${ICON.herz}</a>
    <button class="nav__ic nur-desktop ${angemeldet() ? "nav__ic--an" : ""} ${seite === "konto" ? "aktiv" : ""}" data-konto aria-label="${angemeldet() ? "mein konto" : "anmelden"}">${ICON.person}</button>
    <button class="nav__ic" data-korb-oeffnen aria-label="warenkorb">${ICON.korb}<span class="badge" data-korb-anzahl></span></button>
    <button class="nav__ic nav__menu" data-menu aria-label="menü">${ICON.menu}</button>
    </div>
  </header>`;
}
function footerHTML() {
  return `
  <footer class="footer">
    <div class="footer__news">
      <p class="footer__titel">werde teil der expedition</p>
      <p class="footer__text" data-mtext="10% auf deine erste bestellung.">erfahre als erste oder erster, wenn neue fundstücke auftauchen, bevor sie wieder verschollen sind. dazu tipps für deine vorbereitung und 10% auf deine erste bestellung</p>
      <form class="footer__form" data-newsletter>
        <input class="footer__mail" type="email" placeholder="e-mail-adresse" aria-label="e-mail-adresse" required>
        <button class="footer__anmelden" type="submit">anmelden</button>
      </form>
      <p class="footer__danke">danke! wir melden uns, sobald etwas neues auftaucht.</p>
      <p class="footer__hinweis" data-mtext="">mit der anmeldung stimmst du unserer datenschutzerklärung zu. du kannst dich jederzeit abmelden.</p>
    </div>
    <div class="footer__sp" style="left:661rem"><p class="kopf">shop</p><a href="ausruestung.html">ausrüstung</a><a href="fundstuecke.html">fundstücke</a><a href="einsteiger.html">einsteiger</a></div>
    <div class="footer__sp" style="left:907rem"><p class="kopf">service</p><a href="hilfe.html#versand">versand</a><a href="hilfe.html#rueckgabe">rückgabe</a><a href="hilfe.html">hilfe &amp; support</a></div>
    <div class="footer__sp" style="left:1153rem"><p class="kopf">statio</p><a href="ueber-uns.html">über uns</a><a href="ueber-uns.html#impressum">impressum</a><a href="ueber-uns.html#datenschutz">datenschutz</a></div>
    <p class="footer__copy">© Noemi Egli 2026</p>
    <img class="footer__wort" src="bilder/wortmarke.png" alt="">
  </footer>`;
}
function korbHTML() {
  return `
  <div class="schleier" data-schleier></div>
  <aside class="schublade" id="korb" aria-label="warenkorb">
    <div class="schublade__kopf"><div><p class="h2">warenkorb</p><p class="ft o65" id="korb-artikel" style="margin-top:calc(24 * var(--tu))"></p></div>
      <button class="schliessen" data-schliessen aria-label="schliessen">${ICON.x}</button></div>
    <div class="gratis"><p class="ft"><span class="gratis__ic">${ICON.lkw}</span><span id="korb-gratis"></span></p><div class="gratis__balken"><span id="korb-balken"></span></div></div>
    <div id="korb-liste" style="flex:1"></div>
    <div class="korb__fuss">
      <div class="summe-zeile"><p class="ft">zwischensumme</p><p class="h4" id="korb-zwischen"></p></div>
      <div class="summe-zeile"><p class="ft o7">versand</p><p class="ft o7">wird im checkout berechnet</p></div>
      <a href="checkout.html" class="btn btn--primaer" id="korb-kasse" style="width:100%;margin-top:calc(32 * var(--tu))"><span>zur kasse</span><i data-icon="pfeil"></i></a>
      <p style="text-align:center;margin-top:calc(9 * var(--tu))"><button class="ft unterstr" data-schliessen>weiter einkaufen</button></p>
    </div>
  </aside>
  <div class="suche" id="suche" role="dialog" aria-label="suche">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:calc(20 * var(--tu))">
      <input type="search" placeholder="wonach suchst du?" id="suche-feld" autocomplete="off">
      <button class="schliessen" data-schliessen style="color:#fff">${ICON.x}</button>
    </div>
    <div class="suche__treffer" id="suche-treffer"></div>
  </div>
  <div class="toast" id="toast"></div>
  <div class="konto-pop" id="konto">
    <span class="konto-pop__spitze"></span>
    <div class="konto-pop__aus">
      <p class="h3">willkommen bei<br>statio.</p>
      <p class="ft konto-pop__text">melde dich an, um deine bestellungen und deine merkliste zu verwalten.</p>
      <button class="btn btn--primaer" data-login="anmelden" style="width:100%">anmelden</button>
      <p class="ft konto-pop__neu">noch kein konto?<br><button class="ft" data-login="erstellen">konto erstellen →</button></p>
    </div>
    <div class="konto-pop__an">
      <p class="h3">mein konto</p>
      <p class="ft konto-pop__text" style="margin-bottom:calc(10 * var(--tu))">hallo lena</p>
      <nav class="konto-pop__liste">
        <a class="ft" href="persoenliche-daten.html">persönliche daten</a>
        <a class="ft" href="bestellungen.html">meine bestellungen</a>
        <a class="ft" href="einstellungen.html">einstellungen</a>
        <a class="ft" href="hilfe.html">hilfe &amp; support</a>
      </nav>
      <button class="ft konto-pop__ab" data-abmelden>abmelden</button>
    </div>
  </div>
  <div class="pop" id="login" role="dialog" aria-label="anmelden">
    <div class="login__links"><svg class="login__topo" viewBox="0 0 440 640" fill="none" stroke="#D1D3B3">${[0,1,2,3,4,5,6,7,8,9].map(i => `<ellipse cx="280" cy="420" rx="${40 + i * 55}" ry="${30 + i * 42}" stroke-opacity="${i % 3 === 0 ? .3 : .13}" transform="rotate(${i * 7 - 20} 280 420)"/>`).join("")}</svg>
      <p class="h4 c-orange" id="login-dach">zurück im basislager</p><p class="ueS c-weiss" id="login-titel" style="margin-top:calc(8 * var(--tu));font-size:calc(40 * var(--tu));line-height:1.05;letter-spacing:calc(-0.8 * var(--tu))">willkommen<br>zurück.</p>
      <p class="ft c-salbei" id="login-text" style="margin-top:calc(24 * var(--tu))">melde dich bei deinem konto an, um deine bestellungen, merkliste und mehr zu verwalten.</p></div>
    <form class="login__rechts" id="login-form" novalidate>
      <button class="schliessen" type="button" data-schliessen style="position:absolute;right:calc(24 * var(--tu));top:calc(24 * var(--tu))" aria-label="schliessen">${ICON.x}</button>
      <div class="reiter"><button type="button" class="an" data-tab="anmelden">anmelden</button><button type="button" data-tab="erstellen">konto erstellen</button></div>
      <div class="login__felder">
        <div class="nur-neu login__zwei"><label class="feld"><span>vorname</span><input name="vorname" placeholder="lena"></label><label class="feld"><span>nachname</span><input name="nachname" placeholder="vogt"></label></div>
        <label class="feld"><span>e-mail-adresse</span><input name="mail" type="email" required placeholder="name@beispiel.ch" autocomplete="email"></label>
        <label class="feld"><span>passwort</span><span class="pw"><input name="pw" type="password" required placeholder="passwort" minlength="6" autocomplete="current-password"><button type="button" class="pw__auge" aria-label="passwort anzeigen">${ICON.auge}</button></span></label>
        <div class="login__zeile nur-login"><label class="check"><i>${ICON.haken}</i><span class="ft">angemeldet bleiben</span></label><button type="button" class="ft" style="text-decoration:underline;text-underline-offset:3px" data-toast="wir haben dir einen link zum zurücksetzen geschickt.">passwort vergessen?</button></div>
        <label class="check nur-neu"><i>${ICON.haken}</i><span class="ft">ich akzeptiere die agb und die datenschutzerklärung.</span></label>
      </div>
      <p class="ft c-orange" id="login-fehler"></p>
      <button class="btn btn--primaer" type="submit" style="width:100%" id="login-knopf">anmelden</button>
      <p class="ft o8 c login__wechsel"><span class="nur-login">noch kein konto? <button type="button" class="ft" data-tab="erstellen">jetzt konto erstellen</button></span><span class="nur-neu">schon ein konto? <button type="button" class="ft" data-tab="anmelden">jetzt anmelden</button></span></p>
    </form>
  </div>
  <div class="pop" id="benachrichtigung" role="dialog" aria-label="benachrichtigung">
    <div id="ben-form-wrap">
      <div class="ben__kopf"><span class="ben__ic">${ICON.glocke}</span>
        <button class="schliessen" type="button" data-schliessen style="position:absolute;right:calc(44 * var(--tu));top:calc(46 * var(--tu));background:rgba(255,255,255,.12);box-shadow:none;color:#fff">${ICON.x}</button>
        <p class="stk ben__titel c-orange" style="margin-top:calc(18 * var(--tu))">kein fundstück<br>mehr verpassen.</p>
        <p class="ft c-weiss" style="margin-top:calc(14 * var(--tu))">wir schreiben dir, sobald etwas eintrifft. du bestimmst worüber.</p></div>
      <form class="ben__form" id="ben-form">
        <p class="h4">e-mail-adresse</p><input class="pop__feld" id="ben-mail" type="email" required placeholder="name@beispiel.ch" style="height:calc(58 * var(--tu))">
        <p class="h4" style="margin-top:calc(32 * var(--tu))">worüber möchtest du informiert werden?</p>
        <div class="themen">
          <button type="button" data-thema="neue fundstücke"><i>${ICON.haken}</i><svg class="th-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg><span>neue fundstücke</span></button>
          <button type="button" data-thema="limitierte fundstücke"><i>${ICON.haken}</i><svg class="th-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg><span>limitierte fundstücke</span></button>
          <button type="button" data-thema="wieder verfügbar"><i>${ICON.haken}</i><svg class="th-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/></svg><span>wieder verfügbar</span></button>
        </div>
        <p class="h4" style="margin-top:calc(32 * var(--tu))">wie oft?</p>
        <div class="haeufig"><button type="button">sofort</button><button type="button">täglich</button><button type="button">wöchentlich</button></div>
        <label class="ft" style="display:flex;gap:calc(13 * var(--tu));align-items:center;margin-top:calc(32 * var(--tu));cursor:pointer"><input type="checkbox" id="ben-ok" style="width:calc(22 * var(--tu));height:calc(22 * var(--tu));accent-color:#2B1511">ich stimme der datenschutzerklärung zu. abmelden ist jederzeit möglich.</label>
        <button class="btn btn--primaer" type="submit" style="width:100%;margin-top:calc(34 * var(--tu))">benachrichtigung aktivieren</button>
      </form>
    </div>
    <div id="ben-ok-wrap" class="ben__ok" style="display:none">
      <button class="schliessen" type="button" data-schliessen style="position:absolute;right:calc(28 * var(--tu));top:calc(28 * var(--tu));background:rgba(255,255,255,.12);box-shadow:none;color:#fff">${ICON.x}</button>
      <span class="ben__haken">${ICON.haken}</span>
      <p class="stk ben__titel c-orange c" style="margin-top:calc(24 * var(--tu))">benachrichtigung<br>aktiviert.</p>
      <p class="ft c-weiss c" style="margin-top:calc(24 * var(--tu))" id="ben-text"></p>
      <div class="ben__chips" id="ben-chips"></div>
      <button class="ft c-salbei" type="button" id="ben-aendern" style="display:block;margin:calc(24 * var(--tu)) auto 0;text-decoration:underline">einstellungen ändern</button>
      <button class="btn btn--kontur-hell" type="button" data-schliessen style="width:100%;margin-top:calc(22 * var(--tu))">schliessen</button>
    </div>
  </div>`;
}

function loginTab(t) {
  const neu = t === "erstellen";
  document.querySelectorAll(".reiter button").forEach(b => b.classList.toggle("an", b.dataset.tab === t));
  document.getElementById("login").classList.toggle("neu", neu);
  document.getElementById("login-knopf").textContent = neu ? "konto erstellen" : "anmelden";
  document.getElementById("login-dach").textContent = neu ? "neu im basislager" : "zurück im basislager";
  document.getElementById("login-titel").innerHTML = neu ? "konto<br>erstellen." : "willkommen<br>zurück.";
  document.getElementById("login-text").textContent = neu ? "mit deinem konto verfolgst du bestellungen, speicherst deine merkliste und erhältst 10% auf die erste bestellung." : "melde dich bei deinem konto an, um deine bestellungen, merkliste und mehr zu verwalten.";
  document.getElementById("login-fehler").textContent = "";
}
function toast(t, link) {
  const el = document.getElementById("toast"); if (!el) return;
  el.innerHTML = t + (link ? ` <a href="${link[1]}">${link[0]}</a>` : "");
  el.classList.add("zeigen"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("zeigen"), 2800);
}
function oeffne(id) { if (id !== "konto") { document.getElementById("konto").classList.remove("offen"); kontoIconSync(); } document.getElementById(id).classList.add("offen"); if (id === "konto") return; document.querySelector("[data-schleier]").classList.add("offen"); if (id === "suche") setTimeout(() => document.getElementById("suche-feld").focus(), 200); }
function kontoIconSync() { const k = document.getElementById("konto"), i = document.querySelector(".nav [data-konto]"); if (k && i) i.classList.toggle("offen", k.classList.contains("offen")); }
function schliesseAlles() { document.querySelectorAll(".schublade.offen,.suche.offen,[data-schleier].offen,.nav__links.offen,.pop.offen,.konto-pop.offen").forEach(e => e.classList.remove("offen")); kontoIconSync(); }

/* höhenlinien erzeugen */
function topo(el, cx = 0.75, cy = 0.45, farbe = "#D1D3B3", n = 12, op = 0.14) {
  const w = 1440, h = 900; let p = "";
  for (let i = 1; i <= n; i++) { const r = i * 46; let d = "";
    for (let k = 0; k <= 56; k++) { const a = k / 56 * Math.PI * 2, wb = 1 + .14 * Math.sin(3 * a + i * .8) + .06 * Math.cos(5 * a - i);
      d += (k ? "L" : "M") + (cx * w + Math.cos(a) * r * 1.35 * wb).toFixed(1) + " " + (cy * h + Math.sin(a) * r * wb).toFixed(1); }
    p += `<path d="${d}Z" stroke="${farbe}" stroke-opacity="${i % 4 === 0 ? op * 2.2 : op}" stroke-width="${i % 4 === 0 ? 1.6 : 1}" fill="none"/>`; }
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${p}</svg>`;
}

/* ---------- start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const b = document.body;
  const navPlatz = document.getElementById("nav"); if (navPlatz) navPlatz.outerHTML = navHTML(b.dataset.seite, b.dataset.nav === "dunkel");
  const fPlatz = document.getElementById("footer"); if (fPlatz) fPlatz.outerHTML = footerHTML();
  b.insertAdjacentHTML("beforeend", korbHTML());

  document.querySelectorAll("[data-icon]").forEach(e => e.insertAdjacentHTML(e.dataset.vorne !== undefined ? "afterbegin" : "beforeend", ICON[e.dataset.icon]));
  document.querySelectorAll("[data-sterne]").forEach(e => e.innerHTML = sterne(+e.dataset.sterne));

  Korb.render();
  aktionenSetzen(); auswahlSetzen();

  document.addEventListener("click", e => {
    if (!e.target.closest(".korb-wrap")) document.querySelectorAll(".korb-wrap.offen").forEach(w => w.classList.remove("offen"));
    const t = e.target.closest("button, a"); if (!t) return;
    if (t.matches("[data-korb-oeffnen]")) { e.preventDefault(); oeffne("korb"); }
    else if (t.matches("[data-schliessen]")) schliesseAlles();
    else if (t.matches("[data-suche]")) oeffne("suche");
    else if (t.matches("[data-menu]")) document.getElementById("nav-links").classList.toggle("offen");
    else if (t.matches("[data-menge]")) Korb.menge(t.dataset.menge, +t.dataset.d);
    else if (t.matches("[data-weg]")) Korb.weg(t.dataset.weg);
    else if (t.matches("[data-gr-wahl]")) {
      e.preventDefault(); e.stopPropagation(); const id = t.dataset.grWahl; KorbGr.set(id, t.dataset.gr); Korb.add(id, 1);
      document.querySelectorAll(".korb-wrap.offen").forEach(w => w.classList.remove("offen")); oeffne("korb");
    }
    else if (t.matches("[data-in-korb]") && t.parentElement.classList.contains("korb-wrap")) {
      e.preventDefault(); e.stopPropagation(); const w = t.parentElement, an = !w.classList.contains("offen");
      document.querySelectorAll(".korb-wrap.offen").forEach(x => x.classList.remove("offen")); w.classList.toggle("offen", an);
    }
    else if (t.matches("[data-in-korb]")) {
      e.preventDefault(); const id = t.dataset.inKorb; Korb.add(id, +(t.dataset.anzahl || 1));
      oeffne("korb");
    }
    else if (t.matches("[data-merken]")) { e.preventDefault(); const an = Merk.umschalten(t.dataset.merken); toast(an ? "auf deiner merkliste gespeichert." : "von der merkliste entfernt.", an ? ["merkliste", "merkliste.html"] : null); }
    else if (t.matches("[data-toast]")) { e.preventDefault(); toast(t.dataset.toast); }
    else if (t.matches("[data-pfad-konto]")) { e.stopPropagation(); const n = document.querySelector(".nav [data-konto]"); scrollTo({ top: 0, behavior: "smooth" }); n && n.click(); }
    else if (t.matches("[data-konto]")) { e.stopPropagation(); const k = document.getElementById("konto"); k.classList.toggle("ist-an", !!angemeldet()); k.classList.toggle("offen"); kontoIconSync(); }
    else if (t.matches("[data-login]")) { loginTab(t.dataset.login); oeffne("login"); }
    else if (t.matches("[data-tab]")) loginTab(t.dataset.tab);
    else if (t.matches("[data-benachrichtigung]")) { e.preventDefault(); document.getElementById("ben-form-wrap").style.display = ""; document.getElementById("ben-ok-wrap").style.display = "none"; document.getElementById("benachrichtigung").classList.remove("klein"); oeffne("benachrichtigung"); }
    else if (t.matches("[data-abmelden]")) { e.preventDefault(); speicher.schreiben("statio-angemeldet", false); if (/bestell|merkliste/.test(location.pathname)) location.href = "index.html"; else { schliesseAlles(); document.querySelectorAll("[data-konto]").forEach(b => b.classList.remove("nav__ic--an")); toast("du bist abgemeldet."); } }
  });
  document.querySelector("[data-schleier]").addEventListener("click", schliesseAlles);
  document.addEventListener("keydown", e => { if (e.key === "Escape") schliesseAlles(); });

  document.querySelectorAll("[data-newsletter]").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); f.style.display = "none"; document.querySelector(".footer__danke").style.display = "block"; }));

  const feld = document.getElementById("suche-feld"), treffer = document.getElementById("suche-treffer");
  const zeigeTreffer = q => {
    const liste = Object.entries(PRODUKTE).filter(([, p]) => !q || p.name.includes(q.toLowerCase()) || p.text.includes(q.toLowerCase())).slice(0, 12);
    treffer.innerHTML = liste.length ? liste.map(([id, p]) => `<a href="${produktLink(id)}">${p.name} · ${chf(p.preis)}</a>`).join("") : '<p class="text">nichts gefunden – versuch es mit «jacke» oder «messing».</p>';
  };
  feld.addEventListener("input", () => zeigeTreffer(feld.value.trim())); zeigeTreffer("");

  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("sichtbar"); io.unobserve(x.target); } }), { threshold: .12 }) : null;
  document.querySelectorAll(".einblenden").forEach(e => io ? io.observe(e) : e.classList.add("sichtbar"));

  document.addEventListener("click", e => { const k = document.getElementById("konto"); if (k.classList.contains("offen") && !e.target.closest("#konto,[data-konto],[data-pfad-konto]")) k.classList.remove("offen"); kontoIconSync(); });
  document.querySelectorAll("#login .check").forEach(c => c.onclick = e => { e.preventDefault(); c.classList.toggle("an"); });
  document.querySelector(".pw__auge").onclick = () => { const i = document.querySelector("[name=pw]"); i.type = i.type === "password" ? "text" : "password"; };
  document.getElementById("login-form").onsubmit = e => { e.preventDefault(); const f = e.target, neu = document.getElementById("login").classList.contains("neu");
    const pflicht = [f.mail, f.pw, ...(neu ? [f.vorname, f.nachname] : [])];
    const leer = pflicht.filter(i => !i.value.trim() || !i.checkValidity());
    pflicht.forEach(i => i.classList.toggle("fehler", leer.includes(i)));
    const agb = f.querySelector(".check.nur-neu");
    const fe = document.getElementById("login-fehler");
    if (leer.length) { fe.textContent = f.pw.value && f.pw.value.length < 6 ? "das passwort braucht mindestens 6 zeichen." : "bitte fülle die markierten felder aus."; return; }
    if (neu && !agb.classList.contains("an")) { fe.textContent = "bitte akzeptiere die agb."; return; }
    speicher.schreiben("statio-angemeldet", true); schliesseAlles();
    toast(neu ? "willkommen bei statio! dein konto ist erstellt." : "du bist angemeldet.");
    document.querySelectorAll("[data-konto]").forEach(b => { b.classList.add("nav__ic--an"); b.setAttribute("aria-label", "mein konto"); });
  };
  document.querySelectorAll(".themen button,.haeufig button").forEach(b => b.onclick = () => { if (b.parentElement.classList.contains("haeufig")) b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("an", x === b)); else b.classList.toggle("an"); });
  document.getElementById("ben-form").onsubmit = e => { e.preventDefault();
    if (!document.querySelector(".themen .an")) { toast("bitte wähle mindestens ein thema aus."); return; }
    if (!document.querySelector(".haeufig .an")) { toast("bitte wähle aus, wie oft wir dir schreiben sollen."); return; }
    if (!document.getElementById("ben-ok").checked) { toast("bitte stimme der datenschutzerklärung zu."); return; }
    const mail = document.getElementById("ben-mail").value;
    document.getElementById("ben-text").textContent = `wir schreiben dir an ${mail}, sobald es etwas neues gibt.`;
    document.getElementById("ben-chips").innerHTML = [...document.querySelectorAll(".themen .an")].map(b => `<span>${b.dataset.thema}</span>`).join("") + `<span>${document.querySelector(".haeufig .an").textContent}</span>`;
    document.getElementById("ben-form-wrap").style.display = "none"; document.getElementById("ben-ok-wrap").style.display = ""; document.getElementById("benachrichtigung").classList.add("klein"); };
  document.getElementById("ben-aendern").onclick = () => { document.getElementById("ben-form-wrap").style.display = ""; document.getElementById("ben-ok-wrap").style.display = "none"; document.getElementById("benachrichtigung").classList.remove("klein"); };
  if (location.hash === "#warenkorb") oeffne("korb");
  if (location.hash === "#benachrichtigung") document.querySelector("[data-benachrichtigung]") ? document.querySelector("[data-benachrichtigung]").click() : oeffne("benachrichtigung");
  if (location.hash === "#anmelden") { loginTab("anmelden"); oeffne("login"); }
  if (typeof seiteStart === "function") seiteStart();
  interaktiv();
  mobilAufbau(); setTimeout(mobilTexte, 350); setTimeout(mobilHero, 400);
  const autoH = () => document.querySelectorAll("[data-auto-hoehe]").forEach(cv => {
    if (innerWidth <= 820) { cv.style.height = ""; return; }
    const top = cv.getBoundingClientRect().top;
    const unten = Math.max(...[...cv.querySelectorAll(".a, .bx")].map(k => k.getBoundingClientRect().bottom - top));
    cv.style.height = (unten + innerWidth / 1440 * 140) + "px";
  });
  autoH(); addEventListener("resize", autoH); addEventListener("load", autoH);
  /* riesige wörter genau bündig auf die kacheln darunter setzen */
  const buendig = () => document.querySelectorAll("[data-unten]").forEach(el => {
    if (innerWidth <= 820) { el.style.top = ""; return; }
    const cs = getComputedStyle(el), ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText(el.textContent), fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs * 1.2;
    const grundlinie = (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
    el.style.top = (+el.dataset.unten * innerWidth / 1440 - grundlinie + fs * 0.005) + "px";
  });
  /* titelbild füllt genau den bildschirm – darunter rückt alles nach */
  const hero = () => { const h = document.querySelector("[data-hero]"), cv = document.querySelector("main.cv"); if (!h || !cv) return;
    cv.dataset.h0 = cv.dataset.h0 || cv.style.height;
    const istSvg = e => e instanceof SVGSVGElement && e.parentElement && e.parentElement.offsetParent === cv;
    const els = [...cv.querySelectorAll("*")].filter(e => (e.offsetParent === cv || istSvg(e)) && e !== h);
    const oben = e => istSvg(e) ? parseFloat(getComputedStyle(e).top) : e.offsetTop;
    if (innerWidth <= 820) { h.style.height = ""; els.forEach(e => e.style.translate = ""); cv.style.height = cv.dataset.h0; return; }
    const rem = innerWidth / 1440, orig = +h.dataset.hero * rem;
    const ziel = Math.max(480, Math.min(innerHeight, orig * 1.15)), d = ziel - orig;
    h.style.height = ziel + "px";
    els.forEach(e => { if ((e.dataset && e.dataset.mit !== undefined) || oben(e) >= orig - 2) e.style.translate = `0 ${d}px`; });
    cv.style.height = `calc(${cv.dataset.h0} + ${d}px)`;
  };
  hero(); addEventListener("resize", hero);
  buendig(); addEventListener("resize", buendig); document.fonts && document.fonts.ready.then(buendig);
});

/* notiz-pfeile: nie aufs produkt, nie auf den notiztext, nie auf die beschreibung */
function pfeileFrei(behaelter, img) {
  const boxen = typeof behaelter === "string" ? [...document.querySelectorAll(behaelter)] : [behaelter];
  if (!img || !img.naturalWidth || !boxen.length) return;
  const name = (img.getAttribute("src") || "").split("/").pop().replace(/\.png$/, "").replace(/_(salbei|schwarz)$/, "");
  const M = (typeof MASKEN !== "undefined" && MASKEN[name]) || null, N = 48;
  const alle = boxen.flatMap(b => [...b.querySelectorAll(".stk, .pfeil")]);
  const alt = alle.map(e => e.style.translate); alle.forEach(e => e.style.translate = "none");
  const imgTr = img.style.transform; img.style.transform = "none";
  // gezeichnete bildfläche (object-fit: contain + object-position)
  const r = img.getBoundingClientRect(), k = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
  const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
  const op = getComputedStyle(img).objectPosition.split(" ").map(v => parseFloat(v) / 100);
  const L = r.left + (r.width - dw) * (isNaN(op[0]) ? .5 : op[0]), T = r.top + (r.height - dh) * (isNaN(op[1]) ? .5 : op[1]);
  const rem = innerWidth / 1440, rand = 14 * rem;
  const voll = (x, y) => {           // liegt der punkt (mit rand) auf dem produkt?
    for (const [ox, oy] of [[0, 0], [rand, 0], [-rand, 0], [0, rand], [0, -rand]]) {
      const u = (x + ox - L) / dw, v = (y + oy - T) / dh;
      if (u < 0 || v < 0 || u >= 1 || v >= 1) continue;
      if (!M) return true;
      const zeile = M[Math.floor(v * N)], bit = Math.floor(u * N);
      if (zeile && (parseInt(zeile.slice(Math.floor(bit / 4), Math.floor(bit / 4) + 1), 16) >> (3 - bit % 4)) & 1) return true;
    }
    return false;
  };
  const textRects = el => { const rg = document.createRange(); rg.selectNodeContents(el); return [...rg.getClientRects()]; };
  // beschreibung & alle übrigen texte im sichtfeld
  const fremd = [...document.querySelectorAll("main p, main h1, main h2, main h3, main .btn, main .auswahl, main .farben, main .menge")]
    .filter(e => !boxen.some(b => b.contains(e)) && e.offsetParent && e.getBoundingClientRect().top < T + dh + 80 * rem)
    .flatMap(e => e.matches(".btn, .auswahl, .farben, .menge") ? [e.getBoundingClientRect()] : textRects(e));
  const drin = (x, y, rs, g) => rs.some(q => x > q.left - g && x < q.right + g && y > q.top - g && y < q.bottom + g);
  alle.filter(e => e.classList.contains("pfeil")).forEach(p => {
    const notiz = p.previousElementSibling && p.previousElementSibling.classList.contains("stk") ? p.previousElementSibling : null;
    p.style.marginLeft = p.style.marginTop = "0px"; if (notiz) notiz.style.marginLeft = notiz.style.marginTop = "0px";
    const eigene = notiz ? textRects(notiz) : [];
    const andere = alle.filter(e => e.classList.contains("stk") && e !== notiz).flatMap(textRects);
    // punkte entlang des pfeils (svg: echter pfad, bild: diagonale der box)
    let pkt;
    const pf = p.querySelector && p.querySelector("path");
    if (pf && pf.getTotalLength) {
      // eigene rechnung (getScreenCTM ignoriert css-rotation): viewbox → px → um die mitte drehen
      const len = pf.getTotalLength(), vb = p.viewBox.baseVal, b = p.getBoundingClientRect();
      const w = parseFloat(p.style.width) * rem, h = w * vb.height / vb.width, cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2;
      const wm = /rotate\(([-\d.]+)deg\)/.exec(p.style.transform || ""), wk = (wm ? parseFloat(wm[1]) : 0) * Math.PI / 180, co = Math.cos(wk), si = Math.sin(wk);
      pkt = Array.from({ length: 24 }, (_, i) => { const q = pf.getPointAtLength(len * i / 23), x = (q.x - vb.x) / vb.width * w - w / 2, y = (q.y - vb.y) / vb.height * h - h / 2;
        return [cx + x * co - y * si, cy + x * si + y * co]; });
    } else {
      const b = p.getBoundingClientRect();
      pkt = Array.from({ length: 16 }, (_, i) => [b.left + b.width * (.1 + .8 * i / 15), b.top + b.height * (.1 + .8 * i / 15)]);
    }
    const nPkt = eigene.flatMap(q => [[q.left, q.top], [q.right, q.top], [q.left, q.bottom], [q.right, q.bottom], [(q.left + q.right) / 2, (q.top + q.bottom) / 2]]);
    const pfeilOk = (dx, dy, ex, ey) => pkt.every(([x, y]) => !voll(x + dx, y + dy) && !drin(x + dx, y + dy, fremd, 10 * rem) && !drin(x + dx, y + dy, andere, 7 * rem) &&
      !drin(x + dx - ex, y + dy - ey, eigene, 7 * rem));
    const notizOk = (ex, ey) => nPkt.every(([x, y]) => x + ex > 20 * rem && x + ex < innerWidth - 20 * rem && !voll(x + ex, y + ey) && !drin(x + ex, y + ey, fremd, 10 * rem) && !drin(x + ex, y + ey, andere, 12 * rem));
    if (pfeilOk(0, 0, 0, 0)) return;
    const ringe = (max, schritt, n) => { const r = [[0, 0]]; for (let d = schritt; d <= max; d += schritt) for (let a = 0; a < n; a++) r.push([Math.round(Math.cos(a / n * 2 * Math.PI) * d), Math.round(Math.sin(a / n * 2 * Math.PI) * d)]); return r; };
    const P = ringe(140, 4, 24), A = ringe(24, 4, 16);
    let best = null;
    for (const [px, py] of P) {               // notiz + pfeil gemeinsam verschieben ...
      if ((px || py) && !notizOk(px * rem, py * rem)) continue;
      for (const [qx, qy] of A)               // ... und den pfeil leicht gegenüber der notiz
        if (pfeilOk((px + qx) * rem, (py + qy) * rem, px * rem, py * rem)) { best = [px, py, qx, qy]; break; }
      if (best) break;
    }
    if (best) {
      p.style.marginLeft = (best[0] + best[2]) + "rem"; p.style.marginTop = (best[1] + best[3]) + "rem";
      if (notiz) { notiz.style.marginLeft = best[0] + "rem"; notiz.style.marginTop = best[1] + "rem"; }
    }
  });
  alle.forEach((e, i) => e.style.translate = alt[i]); img.style.transform = imgTr;
}
// nach einblend-animationen & schriften nochmals prüfen
function pfeileFreiBald(sel, img) {
  const los = () => pfeileFrei(sel, img);
  los(); setTimeout(los, 500); setTimeout(los, 1400);
  if (document.fonts) document.fonts.ready.then(los);
  if (!img.dataset.pfr) { img.dataset.pfr = 1; addEventListener("resize", los); }
}

/* kleine interaktionen: warenkorb-flug, einblenden beim scrollen, zahlen zählen hoch */
function interaktiv() {
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 1) beim hinzufügen fliegt ein punkt zum warenkorb, das icon hüpft
  let px = null, py = null;
  addEventListener("pointerdown", e => { px = e.clientX; py = e.clientY; }, true);
  const add0 = Korb.add;
  Korb.add = function (...a) {
    add0.apply(Korb, a);
    const ziel = [...document.querySelectorAll("[data-korb-anzahl]")].map(b => b.closest("a, button") || b).find(e => e.getBoundingClientRect().width);
    if (!ziel || ruhig) return;
    const z = ziel.getBoundingClientRect(), zx = z.left + z.width / 2, zy = z.top + z.height / 2;
    if (px !== null) {
      const d = document.createElement("span"); d.className = "flug-punkt"; document.body.appendChild(d);
      const mx = (px + zx) / 2, my = Math.min(py, zy) - 120;
      d.animate([{ transform: `translate(${px}px,${py}px) scale(1)` }, { transform: `translate(${mx}px,${my}px) scale(1.2)`, offset: .45 }, { transform: `translate(${zx}px,${zy}px) scale(.4)` }],
        { duration: 700, easing: "cubic-bezier(.5,0,.6,1)" }).onfinish = () => { d.remove(); hupf(); };
    } else hupf();
    function hupf() { ziel.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(.92)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" }); }
  };
  if (ruhig || !("IntersectionObserver" in window)) return;
  // 2) produkte & blöcke blenden beim scrollen sanft ein (nur was noch unter dem sichtfeld liegt)
  const io = new IntersectionObserver(ein => ein.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.animate([{ opacity: 0, transform: "translateY(28px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)", delay: (+e.target.dataset.ve || 0) });
    e.target.style.opacity = "";
  }), { rootMargin: "0px 0px -8% 0px" });
  if (/(einsteiger|ausruestung|fundstuecke)\.html$/.test(location.pathname)) return;
  const beob = () => document.querySelectorAll(".kachel > img, .liste__karte, .sx-block, .sx-faq, .karu, .fs-karte, .fd-weitere img").forEach((el, i) => {
    if (el.dataset.vb) return; el.dataset.vb = 1;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.ve = (i % 3) * 90; el.style.opacity = "0"; io.observe(el);
  });
  beob(); setTimeout(beob, 800);
  new MutationObserver(() => beob()).observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
  // 3) kennzahlen zählen hoch, sobald sie sichtbar werden
  const zio = new IntersectionObserver(ein => ein.forEach(e => {
    if (!e.isIntersecting) return; zio.unobserve(e.target);
    const el = e.target, ziel = el.dataset.zz, m = ziel.match(/[\d'’.]+/); if (!m) return;
    const roh = m[0], sep = (roh.match(/['’]/) || [""])[0], dez = (roh.split(".")[1] || "").length, wert = parseFloat(roh.replace(/['’]/g, ""));
    if (!isFinite(wert) || wert < 2) { el.textContent = ziel; return; }
    const fmt = v => { let t = v.toFixed(dez), [g, k] = t.split("."); if (sep) g = g.replace(/\B(?=(\d{3})+(?!\d))/g, sep); return ziel.replace(roh, g + (k ? "." + k : "")); };
    const jahr = /^(1[89]|20)\d\d$/.test(roh), von = jahr ? wert - 60 : 0, t0 = performance.now();
    (function schritt(t) { const p = Math.min(1, (t - t0) / 1300), q = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(jahr ? Math.round(von + (wert - von) * q) : dez ? (wert * q) : Math.round(wert * q));
      if (p < 1) requestAnimationFrame(schritt); else el.textContent = ziel; })(t0);
  }), { threshold: .6 });
  document.querySelectorAll(".sx-zahl, [data-zaehlen]").forEach(el => { if (el.children.length) return; el.dataset.zz = el.textContent; zio.observe(el); });
}



/* ---------- handy: erster tipp auf eine produktkarte zeigt herz + warenkorb, zweiter öffnet das produkt ---------- */
document.addEventListener("click", e => {
  if (innerWidth > 820) return;
  const k = e.target.closest("#liste .liste__karte"); if (!k) return;
  if (!k.classList.contains("zeigen")) { e.preventDefault(); e.stopPropagation(); document.querySelectorAll(".liste__karte.zeigen").forEach(x => x.classList.remove("zeigen")); k.classList.add("zeigen"); }
}, true);


/* ---------- handy: titelbild bis ganz nach oben, navigation liegt darüber ---------- */
function mobilHero() {
  if (innerWidth > 820) return;
  const nav = document.querySelector(".nav"); let bild = document.querySelector(".mh-hero");
  const main = document.querySelector("main.cv:not(.m-ersetzt)");
  if (!bild && main) {
    const sicht = [...main.querySelectorAll(".sec > *")].filter(e => { const r = e.getBoundingClientRect(); return r.height > 0 && getComputedStyle(e).display !== "none"; });
    const erstes = sicht.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
    if (erstes && (erstes.matches("img, .bx[data-hero]")) && erstes.getBoundingClientRect().width >= innerWidth - 2) bild = erstes;
  }
  // leere abschnitte (nur desktop-inhalte) auf dem handy ganz ausblenden
  document.querySelectorAll("main.cv > .sec").forEach(s => { if (![...s.children].some(e => e.getBoundingClientRect().height > 0 && getComputedStyle(e).display !== "none")) s.classList.add("m-leer"); });
  if (!bild || !nav) return;
  document.body.classList.add("m-hero"); bild.classList.add("m-hero-bild");
  const sec = bild.closest(".sec"); if (sec) { sec.classList.add("m-hero-sec");
    const rest = [...sec.children].filter(e => e !== bild && e.getBoundingClientRect().height > 0 && getComputedStyle(e).display !== "none");
    if (!rest.length) sec.classList.add("m-hero-allein"); }
  const pruefen = () => nav.classList.toggle("nav--ueber", scrollY < bild.getBoundingClientRect().height + scrollY - 70 && scrollY < (bild.offsetHeight || 400) - 70);
  pruefen(); addEventListener("scroll", pruefen, { passive: true });
}

/* ---------- handy: kürzere texte (data-m) und lange absätze einklappen ---------- */
function mobilTexte() {
  const m = innerWidth <= 820;
  document.querySelectorAll("[data-mtext]").forEach(e => {
    if (e.dataset.orig === undefined) e.dataset.orig = e.innerHTML;
    e.innerHTML = m ? e.dataset.mtext : e.dataset.orig;
  });
  if (!m) return;
  // wisch-reihen immer beim ersten eintrag beginnen
  const reihenStart = () => document.querySelectorAll(".m-reihe, .m-karten, .mh-scroller").forEach(r => r.scrollLeft = 0);
  reihenStart(); setTimeout(reihenStart, 600);
  // bewertungs-reihen: «mehr bewertungen» als letzter eintrag statt knopf oben
  document.querySelectorAll(".sec").forEach(sec => {
    const reihe = sec.querySelector(".m-reihe"); if (!reihe || !reihe.querySelector(".bew") || reihe.querySelector(".m-mehrkarte")) return;
    const knopf = [...sec.querySelectorAll(".btn")].find(b => /bewertungen/.test(b.textContent)); if (!knopf) return;
    knopf.classList.add("m-bew-alt");
    const a = document.createElement("a"); a.className = "bew m-mehrkarte nur-mobil"; a.href = knopf.getAttribute("href") || "#";
    a.innerHTML = "mehr bewertungen" + ICON.pfeil;
    a.onclick = e => { if (!knopf.getAttribute("href")) { e.preventDefault(); knopf.click(); } };
    reihe.appendChild(a);
  });
  document.querySelectorAll("main p.ft, main p.h3").forEach(p => {
    if (p.dataset.klapp || p.closest(".pop, .sx, .co, #liste, details, .faq, .m-karten, .karte-b, .footer") || p.classList.contains("ft12") || p.hasAttribute("data-mtext")) return;
    if (p.textContent.trim().length < 190 || /^[¹²³⁴]/.test(p.textContent.trim()) || getComputedStyle(p).display === "none") return;
    p.dataset.klapp = 1; p.classList.add("m-klapp");
    const b = document.createElement("button"); b.type = "button"; b.className = "ft m-mehr"; b.textContent = "mehr lesen";
    b.style.order = p.style.order || Math.round(parseFloat(getComputedStyle(p).order) || 0); if (p.classList.contains("a")) b.classList.add("m-mehr--a");
    b.onclick = () => { const offen = p.classList.toggle("offen"); b.textContent = offen ? "weniger" : "mehr lesen"; };
    p.after(b);
  });
}

/* ---------- handy: canvas-seiten in eine saubere lesereihenfolge bringen ---------- */
function mobilAufbau() {
  if (innerWidth > 820 || document.body.dataset.mobil) return;
  document.body.dataset.mobil = 1;
  const main = document.querySelector("main.cv"); if (!main) return;
  const y = e => parseFloat(e.style.getPropertyValue("--y")) || 0, x = e => parseFloat(e.style.getPropertyValue("--x")) || 0;
  // 1) produktreihen aus leeren kacheln → wischbare karten
  main.querySelectorAll(".m-reihe").forEach(r => {
    const k = [...r.querySelectorAll(".kachel[data-produkt]")].filter(a => a.classList.contains("bx"));
    if (!k.length || typeof PRODUKTE === "undefined") return;
    const sec = r.closest(".sec");
    const karten = document.createElement("div"); karten.className = "m-karten";
    karten.style.order = Math.round(y(k[0]) / 12) * 10000;
    k.sort((a, b) => x(a) - x(b)).forEach(a => { const id = a.dataset.produkt, p = PRODUKTE[id]; if (!p) return;
      const nr = a.querySelector("span"); 
      karten.insertAdjacentHTML("beforeend", `<a class="m-karte${p.fund ? " m-karte--fund" : ""}" href="${produktLink(id)}"><span class="m-karte__bild">${nr ? `<span class="m-karte__nr">${nr.textContent}</span>` : ""}<img src="${p.bild}" alt="${p.name}"></span><span class="mh-karte__fuss" data-produkt="${id}"><span><span class="m-karte__name" style="display:block">${p.name}</span><span class="m-karte__preis" style="display:block">${chf(p.preis)}</span></span></span></a>`); });
    // einzelteile der desktop-reihe ausblenden
    const top = Math.min(...k.map(y)), unten = Math.max(...k.map(a => y(a) + (parseFloat(a.style.getPropertyValue("--h")) || 0))) + 260;
    const box = r.parentElement;
    [...box.children].forEach(e => { if (e === r) return; if (!e.classList.contains("a")) return;
      if (y(e) >= top && y(e) <= unten && !e.matches("h1,h2,.btn,.riesig,.ue")) e.classList.add("m-weg"); });
    r.classList.add("m-weg"); box.appendChild(karten);
    if (box !== sec) { box.style.order = Math.round(top / 12) * 10000; box.style.display = "block"; }
  });
  // 1b) reihen aus kachel + bild + text (ohne produkt-id) zu karten bündeln
  main.querySelectorAll(".m-reihe:not(.m-weg)").forEach(r => {
    const boxen = [...r.children].filter(e => e.classList.contains("bx")); if (!boxen.length) return;
    const rest = [...r.children].filter(e => !e.classList.contains("bx") && e.classList.contains("a"));
    const w = e => parseFloat(e.style.getPropertyValue("--w")) || 0;
    boxen.forEach(b => { const x0 = x(b) - 10, x1 = x(b) + w(b) + 10;
      const karte = document.createElement("div"); karte.className = "m-gruppe a"; karte.style.setProperty("--y", y(b));
      b.parentNode.insertBefore(karte, b); karte.appendChild(b); b.classList.add("m-gruppe__bild");
      rest.filter(e => x(e) >= x0 && x(e) <= x1).forEach(e => { if (e.tagName === "IMG") b.appendChild(e); else karte.appendChild(e); });
    });
  });
  // 2) jede sektion von oben nach unten, dann links nach rechts
  main.querySelectorAll(".sec").forEach(sec => {
    const spalten = sec.dataset.m === "spalten";
    const kinder = [...sec.querySelectorAll(":scope > .a, :scope > .bx, :scope > form > .a, :scope > .m-reihe")];
    kinder.forEach(e => { if (e.style.order) return;
      let yy = y(e), xx = x(e);
      if (e.classList.contains("m-reihe")) { const k = [...e.querySelectorAll("[style*='--y']")]; yy = k.length ? Math.min(...k.map(y)) : 0; xx = 0; }
      e.style.order = Math.round((spalten && xx >= 700 ? 1e8 : 0) + Math.floor(yy / 12) * 10000 + Math.max(0, xx)); });
  });
  if (typeof zeichnen === "function") try { zeichnen(); } catch (e) {}
  if (typeof aktionenSetzen === "function") aktionenSetzen();
}
