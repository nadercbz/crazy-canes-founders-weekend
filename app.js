(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const euro = n => n.toLocaleString("de-DE", { maximumFractionDigits: 0 }) + " €";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const speicher = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // Countdown bis Freitag 10 Uhr (Berlin, MEZ)
  const ziel = new Date("2026-12-18T10:00:00+01:00");
  function tick() {
    const d = ziel - new Date();
    const el = $("#countdown");
    if (d <= 0) { el.textContent = "Die Camp Zone ist offen"; el.nextElementSibling.textContent = "Karl-Liebknecht-Str. 13"; return; }
    const t = Math.floor(d / 864e5), h = Math.floor(d / 36e5) % 24, m = Math.floor(d / 6e4) % 60;
    el.textContent = `${t} Tage ${h} Std ${String(m).padStart(2, "0")} Min`;
  }
  tick(); setInterval(tick, 30000);

  // Navigation markieren
  const links = [...document.querySelectorAll(".nav a[href^='#']")].filter(a => a.getAttribute("href").length > 1 && a.getAttribute("href") !== "#top");
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle("aktiv", a.getAttribute("href") === "#" + e.target.id));
      const akt = links.find(a => a.classList.contains("aktiv"));
      // nur die Menüleiste seitlich verschieben, nie die Seite (scrollIntoView würde das Seitenscrollen abbrechen)
      if (akt) {
        const ul = akt.closest("ul"), li = akt.parentElement;
        const links_ = li.offsetLeft, rechts = links_ + li.offsetWidth;
        if (links_ < ul.scrollLeft || rechts > ul.scrollLeft + ul.clientWidth) ul.scrollLeft = links_ - 12;
      }
    }
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) obs.observe(s); });

  // Karte drehen
  const karte = $(".karte");
  karte.addEventListener("click", () => karte.classList.toggle("dreht"));

  // Countdown Plan
  const plan = [
    ["Mi 2.12.", "Konzept freigeben. Vermieter fragen: Vorplatz, Strom, Mitternacht. Bezirksamt: Flashmob und Aktion anmelden", "Teaser 1: Bauzaun, Sauce in Nahaufnahme", "Nader"],
    ["Do 3.12.", "Founders Cards, Bänder, Pass bestellen. Security, Sanitäter, Heizstrahler, Lounge anfragen", "Teaser 2: Cane schaut durchs Schaufenster", "Nader, Betrieb"],
    ["Fr 4.12.", "Creator und Tänzer fest zusagen lassen, Verträge mit Werbekennzeichnung", "Teaser 3: 100 leere Plätze an der Wand", "Nader"],
    ["Sa 5.12.", "Choreo und Sound produzieren", "Teaser 4: Tänzer proben, Gesichter verdeckt", "Tanz Lead"],
    ["So 6.12.", "Teilnahmebedingungen schreiben und prüfen lassen", "Teaser 5: Zähler läuft auf 50", "Nader"],
    ["Mo 7.12.", "Plakat Founders ins Schaufenster", "Ankündigung: Die ersten 50 essen ein Jahr umsonst. Regeln als Post und Story", "Social"],
    ["Di 8.12.", "Merch bestellen: Decken und Shirts", "Team Reveal 1", "Social"],
    ["Mi 9.12.", "Druckdaten Plakate, Schilder, Wahlkarten raus", "Team Reveal 2. Crazy Dance Tutorial mit Sound online", "Tänzer, Social"],
    ["Do 10.12.", "Flyer im Berlin Carré, falls freigegeben. Pressemitteilung an Lokalmedien", "Team Reveal 3", "Nader"],
    ["Fr 11.12.", "Paid Ads starten im Umkreis um den Alex", "Team Reveal 4. Spark Ads auf die besten Clips", "Social"],
    ["Sa 12.12.", "Probe Creator Clash Ablauf im Laden", "Team Reveal 5. Duette der Tänzer", "Host, Tanz Lead"],
    ["So 13.12.", "Rollenliste mit Namen fertig", "Team Reveal 6. Die sechs Sauce Namen der Teams bleiben geheim", "Nader"],
    ["Mo 14.12.", "Lieferung Druck und Merch prüfen", "Countdown Story: noch 4 Tage", "Betrieb"],
    ["Di 15.12.", "Technik Test Livestream und Schaufenster Screen", "Rätsel: Unsere Sauce hat noch keinen Namen", "Technik"],
    ["Mi 16.12.", "Briefing Security, Getränke Team, Camp Zone", "Noch 2 Tage. Camp Zone Regeln als Story", "Nader"],
    ["Do 17.12.", "Abends Aufbau Camp Zone, Generalprobe", "Morgen 10 Uhr. Live vom Aufbau", "alle"],
    ["Fr 18.12.", "Tag 1", "Live jede Stunde, Creator Clash live, Midnight Drop", "alle"],
    ["Sa 19.12.", "Tag 2", "Die Schlange tanzt als Hauptpost, Dance Takeover, Ring Battle", "alle"],
    ["So 20.12.", "Founders Liste und Namen an die Wall", "Aftermovie innerhalb von 48 Stunden", "Video, Social"],
    ["bis 1.1.", "Sauce Taufe: Wahlurne jeden Abend auszählen, Zwischenstand posten", "Creator rufen zur Wahl auf, Dance Challenge Gewinner jede Woche", "Social"],
  ];
  $("#countdown-tabelle").innerHTML = plan.map(r => `<tr><td class="datum">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");

  // Ablaufplan
  const ablauf = [
    ["Fr 07:00", "Aufbau Camp Zone: Gitter, Heizstrahler, Lounge, Getränkestation, Bodenaufkleber", "Camp Zone Leitung"],
    ["Fr 09:00", "Küche fährt hoch, Testlauf Boxen. Security Briefing", "Betrieb, Projektleitung"],
    ["Fr 10:00", "Camp Zone öffnet. Erste Runde Heißgetränke, danach jede volle Stunde", "Getränke Team"],
    ["Fr 12:00", "Nummerierte Bänder und Schlangen Pass für alle in der Schlange", "Camp Zone Leitung"],
    ["Fr 13:00", "Erstes Schlangen Lotto, danach jede volle Stunde", "Host"],
    ["Fr 14:00", "Appell 1, danach alle 2 Stunden", "Host, Security"],
    ["Fr 15:00", "Creator kommen an: Briefing, Goodie Bags, Teamfotos. Livestream Test", "Creator Betreuung, Technik"],
    ["Fr 16:30", "Tänzer proben mit der Schlange den Crazy Dance", "Tanz Lead"],
    ["Fr 17:00", "Creator Clash beginnt, live im Schaufenster und auf TikTok", "Host, Technik"],
    ["Fr 21:00", "Finale: Dance Off im Boxring", "Host"],
    ["Fr 21:45", "Siegerehrung mit Gürtel. Die sechs Teams stellen ihren Namen für die Sauce vor", "Host"],
    ["Fr 22:00", "Creator schenken der Schlange aus, Appell", "Creator Betreuung"],
    ["Fr 23:30", "Founders Ausgabe vorbereiten, Countdown im Livestream", "Founders Ausgabe"],
    ["Fr 23:59", "Midnight Drop: Türen auf, Founders Cards 001 bis 025, Boxen für Platz 26 bis 65", "alle"],
    ["Sa 00:00", "Late Night bis 2 Uhr mit Playlist", "Betrieb"],
    ["Sa 02:00", "Laden und Camp Zone zu. Nachtruhe bis 7 Uhr, vorher werden keine Plätze vergeben", "Camp Zone Leitung, Security"],
    ["Sa 07:00", "Camp Zone öffnet wieder, neue Bänder für die zweite Schlange, Heißgetränke", "Camp Zone Leitung"],
    ["Sa 09:00", "Tänzer proben mit der Schlange, Kamera oben einrichten", "Tanz Lead, Video"],
    ["Sa 11:00", "Türöffnung: die Schlange tanzt. Founders Cards 026 bis 050", "alle"],
    ["Sa 12:00", "Sauce Taufe startet: jede Bestellung bekommt eine Wahlkarte", "Betrieb"],
    ["Sa 15:00", "Dance Takeover am Alexanderplatz, Zug zum Laden", "Tanz Lead"],
    ["Sa 17:00", "Ring Battle (Tanz), Gewinn: Founders Card Nr. 051", "Host, Tänzer"],
    ["Sa 19:00", "DJ Slaykitty", "DJ"],
    ["Sa 20:00", "Karaoke Battle, 20:30 Floor is Lava Finale", "Host"],
    ["Sa 22:00", "Ende, Abbau, Founders Liste sichern", "Camp Zone Leitung"],
  ];
  $("#ablauf-tabelle").innerHTML = ablauf.map(r => `<tr><td class="zeit">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");

  // Kosten
  const ORIGINAL = JSON.parse(JSON.stringify(window.KOSTEN));
  let K = speicher.get("cf-kosten2") || JSON.parse(JSON.stringify(ORIGINAL));
  const takt = () => +document.querySelector("input[name=takt]:checked").value;
  const quote = $("#quote"), karten = $("#karten");
  const zust = speicher.get("cf-szenario2");
  if (zust) { quote.value = zust.q; karten.value = zust.k; document.querySelector(`input[name=takt][value="${zust.t}"]`).checked = true; }

  function zeichne() {
    const fq = Math.round(+karten.value * takt() * (+quote.value / 100));
    $("#quote-wert").textContent = quote.value + " %";
    let event = 0, founders = 0, html = "";
    K.forEach((g, gi) => {
      let gs = 0, zeilen = "";
      g.posten.forEach((p, pi) => {
        const q = p.formel ? fq : p.q;
        const s = q * p.p;
        gs += s;
        if (p.formel) founders += s; else event += s;
        zeilen += `<tr><td>${esc(p.name)}<div class="quelle">${esc(p.quelle)}</div></td>
          <td class="zahl">${p.formel ? q.toLocaleString("de-DE") : `<input type="number" min="0" step="any" value="${p.q}" data-g="${gi}" data-p="${pi}" data-f="q" aria-label="Menge ${esc(p.name)}">`}</td>
          <td>${esc(p.einheit)}</td>
          <td class="zahl"><input type="number" min="0" step="any" value="${p.p}" data-g="${gi}" data-p="${pi}" data-f="p" aria-label="Preis ${esc(p.name)}"></td>
          <td class="zahl">${euro(s)}</td></tr>`;
      });
      html += `<tr class="gruppe"><td colspan="4">${esc(g.gruppe)}</td><td class="zahl">${euro(gs)}</td></tr>` + zeilen;
    });
    $("#kosten-tabelle").innerHTML = html;
    $("#s-event").textContent = euro(event);
    $("#s-founders").textContent = euro(founders);
    const ges = (event + founders) * (1 + window.PUFFER);
    $("#s-gesamt").textContent = euro(ges);
    const d = $("#s-deckel");
    d.textContent = ges <= window.DECKEL ? `${euro(window.DECKEL - ges)} unter dem Deckel von ${euro(window.DECKEL)}` : `${euro(ges - window.DECKEL)} über dem Deckel von ${euro(window.DECKEL)}`;
    d.className = ges <= window.DECKEL ? "deckel ok" : "deckel drueber";
    speicher.set("cf-szenario2", { q: quote.value, k: karten.value, t: takt() });
  }
  $("#kosten-tabelle").addEventListener("change", e => {
    const i = e.target;
    if (!i.dataset.f) return;
    K[i.dataset.g].posten[i.dataset.p][i.dataset.f] = Math.max(0, parseFloat(i.value) || 0);
    speicher.set("cf-kosten2", K);
    zeichne();
  });
  [quote, karten].forEach(el => el.addEventListener("input", zeichne));
  document.querySelectorAll("input[name=takt]").forEach(el => el.addEventListener("change", zeichne));
  $("#zuruck").addEventListener("click", () => {
    K = JSON.parse(JSON.stringify(ORIGINAL)); speicher.set("cf-kosten2", null);
    quote.value = 60; karten.value = 51; document.querySelector("input[name=takt][value='12']").checked = true;
    zeichne();
  });
  $("#csv").addEventListener("click", () => {
    const fq = Math.round(+karten.value * takt() * (+quote.value / 100));
    const z = [["Gruppe", "Posten", "Menge", "Einheit", "Preis netto", "Summe netto", "Quelle"]];
    K.forEach(g => g.posten.forEach(p => { const q = p.formel ? fq : p.q; z.push([g.gruppe, p.name, q, p.einheit, p.p, (q * p.p).toFixed(2), p.quelle]); }));
    const csv = "﻿" + z.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "crazy-founders-kosten.csv"; a.click();
  });
  zeichne();

  // Galerie
  const lb = $("#lightbox"), lbBild = $("#lb-bild");
  const zu = () => lb.classList.remove("offen");
  $("#lb-zu").addEventListener("click", zu);
  lb.addEventListener("click", e => { if (e.target === lb) zu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") zu(); });
  fetch("assets/assets.json").then(r => r.json()).then(A => {
    const namen = Object.keys(A);
    const gruppen = ["Alle", ...new Set(namen.map(n => A[n].gruppe))];
    const filter = $("#filter"), gal = $("#galerie");
    function zeige(gr) {
      filter.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.g === gr));
      gal.innerHTML = namen.filter(n => gr === "Alle" || A[n].gruppe === gr).map(n => {
        const a = A[n], mm = a.einheit === "mm";
        const format = mm ? `${a.w} x ${a.h} mm` : `${a.w} x ${a.h} px`;
        const dl = mm ? `<a href="assets/druck/${n}.pdf" download>PDF Druck</a>` : `<a href="assets/vorschau/${n}.png" download>PNG</a>`;
        return `<article class="asset"><button class="bild" type="button" data-src="assets/vorschau/${n}.webp" aria-label="${esc(a.titel)} groß anzeigen"><img src="assets/vorschau/${n}.webp" alt="${esc(a.titel)}" loading="lazy"></button>
          <div class="text"><h3>${esc(a.titel)}</h3><p>${format}. ${esc(a.info)}</p><div class="dl">${dl}<a href="assets/vorschau/${n}.webp" download>Vorschau</a></div></div></article>`;
      }).join("");
    }
    filter.innerHTML = gruppen.map(g => `<button type="button" data-g="${esc(g)}">${esc(g)}</button>`).join("");
    filter.addEventListener("click", e => { if (e.target.dataset.g) zeige(e.target.dataset.g); });
    gal.addEventListener("click", e => {
      const b = e.target.closest(".bild"); if (!b) return;
      lbBild.src = b.dataset.src; lbBild.alt = b.getAttribute("aria-label"); lb.classList.add("offen"); $("#lb-zu").focus();
    });
    zeige("Alle");
  });

  // Checkliste
  const punkte = [
    ["Vermieter: Vorplatz für die Camp Zone, Strom, Öffnung um Mitternacht", "sofort"],
    ["Heizstrahler elektrisch und nur auf privatem Grund. Gas Heizpilze erlaubt der Bezirk Mitte auf Straßenland nicht", "sofort"],
    ["Bezirksamt Mitte: Flashmob am Alex und eventuelle Sondernutzung anmelden. Bearbeitung 2 bis 6 Wochen, deshalb heute", "sofort"],
    ["Security buchen, Camp Zone nachts von 2 bis 7 Uhr geschlossen, Jugendschutz beachten", "bis 4.12."],
    ["Feuerwehr Merkblatt prüfen: Ist ein Sanitätsdienst Pflicht?", "bis 4.12."],
    ["Teilnahmebedingungen: Founders Card (nicht übertragbar, 12 Boxen in 12 Monaten), Schlangen Lotto, Ring Battle, Sauce Taufe, Dance Challenge", "bis 6.12."],
    ["Verträge mit Creatorn und Tänzern, Posts als Werbung kennzeichnen, auch bei Bezahlung in Essen", "bis 6.12."],
    ["Musik: GEMA anmelden, Lautstärke draußen mit Vermieter klären", "bis 10.12."],
    ["Filmen: Hinweisschilder in der Camp Zone, Livestream datenschutzrechtlich prüfen, Kinder nur mit Einverständnis", "bis 14.12."],
    ["Drohne: nur mit Genehmigung (Flugbeschränkung Regierungsviertel), sonst Kamera aus dem Berlin Carré", "bis 9.12."],
    ["Veranstaltungshaftpflicht abschließen", "bis 14.12."],
    ["Logo als Vektordatei für den Großdruck besorgen", "bis 8.12."],
    ["Name: kein Bezug zu Raising Cane's in Texten und Posts", "laufend"],
  ];
  const cs = speicher.get("cf-check") || {};
  $("#checkliste").innerHTML = punkte.map((p, i) => `<label><input type="checkbox" data-i="${i}" ${cs[i] ? "checked" : ""}><span>${esc(p[0])}</span><em>${p[1]}</em></label>`).join("");
  $("#checkliste").addEventListener("change", e => { cs[e.target.dataset.i] = e.target.checked; speicher.set("cf-check", cs); });
})();
