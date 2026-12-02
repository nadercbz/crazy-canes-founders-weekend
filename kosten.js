// Kostenmodell Crazy Founders Weekend. Alle Beträge netto in Euro.
// q = Menge, p = Einzelpreis, quelle = Herkunft des Preises. "Annahme" heißt: keine belastbare Quelle, bitte per Angebot ersetzen.
// Preisrecherche vom 02.12.2026, bisherige Werte aus 02_Finanzen/crazy-canes-eroeffnungsbudget.xlsx.
window.KOSTEN = [
 {gruppe: "Founders Card und Gratis Aktionen (Wareneinsatz)", posten: [
  {id:"founders", name:"Founders Boxen über 12 Monate", einheit:"Box", q:0, p:5, formel:true,
   quelle:"Wareneinsatz 5 € pro Box laut Eröffnungsbudget. Menge = Karten × Boxen pro Jahr × Einlösequote."},
  {name:"Gratis Boxen für Platz 51 bis 200 (2 Tage)", einheit:"Box", q:300, p:5, quelle:"Wareneinsatz laut Eröffnungsbudget"},
  {name:"Gratis Sauce für Platz 201 bis 500 (2 Tage)", einheit:"Sauce", q:600, p:0.6, quelle:"Annahme"},
  {name:"Preise Drehrad und Schlangen Lotto", einheit:"Pauschale", q:1, p:400, quelle:"Annahme"},
 ]},
 {gruppe: "Camp Zone", posten: [
  {name:"Heizstrahler elektrisch 2 kW, Miete", einheit:"Stück × Tag", q:24, p:35, quelle:"veranstaltungstechnik-event.de, 35 € netto pro Tag (12 Geräte, 2 Tage)"},
  {name:"Stromverteiler, Kabel, Kabelbrücken", einheit:"Pauschale", q:1, p:250, quelle:"Annahme"},
  {name:"Palettensitze, Miete", einheit:"Stück", q:6, p:55, quelle:"eventagentur.eu, 50 bis 60 € (1 bis 3 Tage)"},
  {name:"Sitzsäcke, Miete", einheit:"Stück", q:20, p:22, quelle:"mietmöbel-messebau.berlin, 16 bis 28 €"},
  {name:"Lieferung Lounge", einheit:"Pauschale", q:1, p:180, quelle:"ab 70 € plus 15 % vom Mietpreis"},
  {name:"Absperrgitter, Miete", einheit:"Element", q:40, p:4, quelle:"vermietplattform.de, 4 € pro Woche"},
  {name:"Toilettenkabinen (Ergänzung zu den Toiletten im Laden)", einheit:"Kabine", q:2, p:150, quelle:"curanto.de / miet24.de, 89 bis 180 € pro Wochenende"},
  {name:"Security Tag (4 Kräfte, Fr 10 bis 2 Uhr und Sa 8 bis 24 Uhr)", einheit:"Stunde", q:128, p:40, quelle:"prowatch-security.de, 28 bis 45 € plus Wochenendzuschlag"},
  {name:"Security Nacht (2 Kräfte, 2 bis 8 Uhr)", einheit:"Stunde", q:12, p:48, quelle:"wie oben plus Nachtzuschlag 15 bis 25 %"},
  {name:"Sanitäter in den Spitzen (2 Kräfte, 12 Stunden)", einheit:"Stunde", q:24, p:33, quelle:"skala-paramedics.de, 33 € je Kraft. Ob Pflicht, entscheidet die Feuerwehr"},
  {name:"Heißgetränke inkl. Becher", einheit:"Portion", q:2000, p:0.42, quelle:"Becher 0,17 € (werbeartikeldrucken.de) plus Kakao oder Tee 0,10 bis 0,32 €"},
  {name:"Getränkespender und Thermokannen, Miete", einheit:"Pauschale", q:1, p:100, quelle:"Annahme"},
 ]},
 {gruppe: "Belohnungen aus dem Schlangen Pass", posten: [
  {name:"Crazy Decke, Fleece bedruckt (nach 6 Stunden)", einheit:"Stück", q:200, p:8, quelle:"sandspromotion.de, 7,74 bis 7,93 € bei 100 bis 250"},
  {name:"Thermobecher mit Druck (nach 12 Stunden)", einheit:"Stück", q:100, p:7, quelle:"4,42 bis 13,50 € je nach Modell, Mitte angenommen"},
  {name:"Founders Shirt, Rohling", einheit:"Stück", q:100, p:4, quelle:"Annahme, keine Quelle für Rohlinge"},
  {name:"Founders Shirt, Siebdruck vorne und hinten", einheit:"Stück", q:100, p:4.2, quelle:"berlintextil.de, 1,05 bis 2,10 € je Druckseite"},
  {name:"Siebe für die Shirts (4 Farben)", einheit:"Sieb", q:4, p:25, quelle:"20 bis 29 € je Farbe"},
 ]},
 {gruppe: "Karten, Bänder, Founders Wall", posten: [
  {name:"Founders Cards PVC, nummeriert (inkl. Reserve)", einheit:"Stück", q:120, p:1.66, quelle:"pleasecard.de, 100 Stück 166,47 €"},
  {name:"Einlassbänder Tyvek nummeriert", einheit:"1.000 Stück", q:2, p:48.6, quelle:"ikastetikett.de, 44,60 € plus 8 € Einrichtung"},
  {name:"Schlangen Pass A6 Druck", einheit:"Stück", q:1000, p:0.05, quelle:"wie Treuekarten im Eröffnungsbudget"},
  {name:"Founders Wall Plaketten graviert", einheit:"Stück", q:100, p:6, quelle:"Annahme"},
  {name:"Founders Wall Wandfolie 2 × 1,2 m", einheit:"m²", q:2.4, p:25, quelle:"Annahme nach Folienpreisen ab 24,62 €/m²"},
 ]},
 {gruppe: "Creator Clash und Box Battle", posten: [
  {name:"Influencer Auftritt (8 Teams)", einheit:"Person", q:8, p:2000, quelle:"business-punk.com: 2.000 bis 15.000 € ab 100.000 Followern. Mit euren Kontakten eigenen Deal eintragen"},
  {name:"TikTok Tänzer in den Teams", einheit:"Person", q:8, p:800, quelle:"Annahme, keine Quelle für Tänzer Gagen"},
  {name:"Moderator / Host, beide Tage", einheit:"Tag", q:2, p:1200, quelle:"livekuenstler24.de, 800 bis 1.500 € pro Abend"},
  {name:"DJ Sets (Fr Late Night, Sa Abend)", einheit:"Set", q:2, p:500, quelle:"Annahme"},
  {name:"Livestream Technik mit Operator (Fr)", einheit:"Tag", q:1, p:900, quelle:"Annahme nach Videograf Tagessatz 900 bis 1.350 €"},
  {name:"Monitor 75 Zoll im Schaufenster", einheit:"Stück × Tag", q:4, p:60, quelle:"logando.de ab 30 € (bei 10 Tagen), Kurzmiete höher angenommen"},
  {name:"Champion Gürtel und Pokal", einheit:"Pauschale", q:1, p:150, quelle:"Annahme"},
  {name:"Creator Goodie Bags", einheit:"Stück", q:16, p:20, quelle:"Eröffnungsbudget, 20 € pro Bag"},
  {name:"Creator Box Banderolen (8 Teams)", einheit:"Stück", q:2400, p:0.15, quelle:"Annahme"},
  {name:"Creator Box Siegel Sticker", einheit:"Stück", q:2400, p:0.1, quelle:"Sticker laut Eröffnungsbudget"},
 ]},
 {gruppe: "Crazy Dance Day", posten: [
  {name:"Choreo und eigener Sound", einheit:"Paket", q:1, p:1200, quelle:"Eröffnungsbudget Posten D"},
  {name:"Zusätzliche Tänzer für den Dance Takeover", einheit:"Person", q:6, p:250, quelle:"Annahme"},
  {name:"Luftaufnahme Drohne 4 h inkl. Genehmigung (optional)", einheit:"Einsatz", q:0, p:800, quelle:"reinhardtundsommer.de 600 € plus Genehmigung 40 bis 800 €. Alternative: Kamera aus dem Berlin Carré von oben"},
 ]},
 {gruppe: "Print und Beschilderung", posten: [
  {name:"Plakate A1", einheit:"Stück", q:10, p:17, quelle:"printfactory.de"},
  {name:"Plakate A0", einheit:"Stück", q:2, p:36.1, quelle:"printpiloten.de"},
  {name:"Schilder A2 auf Forex", einheit:"Stück", q:6, p:35, quelle:"Annahme"},
  {name:"Bodenaufkleber Ø 60 cm, R10", einheit:"Stück", q:4, p:15, quelle:"teraprint.de ab 24,62 €/m² plus Zuschnitt"},
  {name:"Flyer A6", einheit:"Stück", q:5000, p:0.02, quelle:"Eröffnungsbudget"},
 ]},
 {gruppe: "Content und Doku", posten: [
  {name:"Videograf", einheit:"Tag", q:2, p:1100, quelle:"farbraum.io, 900 bis 1.350 €"},
  {name:"Fotograf", einheit:"Tag", q:1, p:900, quelle:"Annahme, gleiche Spanne wie Videograf"},
 ]},
 {gruppe: "Genehmigungen und Versicherung", posten: [
  {name:"Sondernutzung Werbeaktion (falls öffentlicher Grund)", einheit:"Tag", q:2, p:81, quelle:"SNGebV Berlin, Tarifstelle 1.2.6, plus Verwaltungsgebühr"},
  {name:"GEMA Event Musik", einheit:"Pauschale", q:1, p:120, quelle:"Eröffnungsbudget"},
  {name:"Veranstaltungshaftpflicht", einheit:"Pauschale", q:1, p:250, quelle:"Annahme"},
 ]},
 {gruppe: "Werbung und Agentur", posten: [
  {name:"Paid Ads Meta und TikTok (11. bis 19.12.)", einheit:"Budget", q:1, p:1500, quelle:"Vorgabe, frei wählbar"},
  {name:"Kreativ Direktion, Produktion, Social Content", einheit:"Pauschale", q:1, p:4900, quelle:"Wert aus dem bisherigen Angebot, für das größere Event anpassen"},
 ]},
];
