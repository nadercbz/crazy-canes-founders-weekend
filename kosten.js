// Kostenmodell Crazy Founders Weekend, Deckel 14.000 € netto inklusive Puffer. Alle Beträge netto in Euro.
// q = Menge, p = Einzelpreis, quelle = Herkunft des Preises. "Annahme" heißt: keine belastbare Quelle, bitte per Angebot ersetzen.
// Preisrecherche vom 02.12.2026, bisherige Werte aus 02_Finanzen/crazy-canes-eroeffnungsbudget.xlsx.
window.DECKEL = 14000;
window.PUFFER = 0.05;
window.KOSTEN = [
 {gruppe: "Founders Card und Gratis Aktionen (Wareneinsatz)", posten: [
  {id:"founders", name:"Founders Boxen über 12 Monate", einheit:"Box", q:0, p:5, formel:true,
   quelle:"Wareneinsatz 5 € pro Box laut Eröffnungsbudget. Menge = Karten × Boxen pro Jahr × Einlösequote."},
  {name:"Gratis Boxen für Platz 26 bis 65 (je Tag)", einheit:"Box", q:80, p:5, quelle:"Wareneinsatz laut Eröffnungsbudget"},
  {name:"Preise Drehrad und Schlangen Lotto", einheit:"Pauschale", q:1, p:100, quelle:"Annahme (vor allem Dips und Getränke aus dem Laden)"},
 ]},
 {gruppe: "Camp Zone", posten: [
  {name:"Heizstrahler elektrisch 2 kW, Miete", einheit:"Stück × Tag", q:12, p:35, quelle:"veranstaltungstechnik-event.de, 35 € netto pro Tag (6 Geräte, 2 Tage)"},
  {name:"Stromverteiler und Kabelbrücken", einheit:"Pauschale", q:1, p:100, quelle:"Annahme"},
  {name:"Sitzsäcke, Miete", einheit:"Stück", q:8, p:22, quelle:"mietmöbel-messebau.berlin, 16 bis 28 €"},
  {name:"Lieferung Sitzsäcke", einheit:"Pauschale", q:1, p:70, quelle:"ab 70 € laut Anbieter"},
  {name:"Absperrgitter, Miete", einheit:"Element", q:30, p:4, quelle:"vermietplattform.de, 4 € pro Woche"},
  {name:"Security in den Spitzen (2 Kräfte, Fr 16 bis 2 Uhr, Sa 7 bis 12 Uhr)", einheit:"Stunde", q:30, p:40, quelle:"prowatch-security.de, 28 bis 45 € plus Wochenendzuschlag"},
  {name:"Heißgetränke inkl. Becher", einheit:"Portion", q:800, p:0.42, quelle:"Becher 0,17 € (werbeartikeldrucken.de) plus Kakao oder Tee 0,10 bis 0,32 €"},
 ]},
 {gruppe: "Belohnungen aus dem Schlangen Pass", posten: [
  {name:"Crazy Decke, Fleece bedruckt (nach 6 Stunden)", einheit:"Stück", q:30, p:8, quelle:"sandspromotion.de, 7,74 bis 7,93 €"},
  {name:"Founders Shirt, Rohling (nach 10 Stunden)", einheit:"Stück", q:30, p:4, quelle:"Annahme, keine Quelle für Rohlinge"},
  {name:"Founders Shirt, Siebdruck vorne und hinten", einheit:"Stück", q:30, p:4.2, quelle:"berlintextil.de, 1,05 bis 2,10 € je Druckseite"},
  {name:"Siebe für die Shirts (4 Farben)", einheit:"Sieb", q:4, p:25, quelle:"20 bis 29 € je Farbe"},
 ]},
 {gruppe: "Karten, Bänder, Founders Wall", posten: [
  {name:"Founders Cards PVC, nummeriert (Mindestmenge 100)", einheit:"Pauschale", q:1, p:166, quelle:"pleasecard.de, 100 Stück 166,47 €"},
  {name:"Einlassbänder Tyvek nummeriert", einheit:"1.000 Stück", q:1, p:48.6, quelle:"ikastetikett.de, 44,60 € plus 8 € Einrichtung"},
  {name:"Schlangen Pass A6 Druck", einheit:"Stück", q:500, p:0.05, quelle:"wie Treuekarten im Eröffnungsbudget"},
  {name:"Founders Wall als Wandfolie, Namen nachträglich", einheit:"m²", q:1.2, p:25, quelle:"Annahme nach Folienpreisen ab 24,62 €/m²"},
 ]},
 {gruppe: "Creator Clash und Sauce Taufe", posten: [
  {name:"Aufwandspauschale Creator und Tänzer (6 Teams)", einheit:"Person", q:12, p:75, quelle:"Deal über eure Kontakte: Pauschale plus Essen und Reichweite. Marktpreise liegen viel höher (business-punk.com: ab 2.000 € pro Auftritt)"},
  {name:"Host für den Creator Clash", einheit:"Abend", q:1, p:300, quelle:"Annahme, Host aus dem eigenen Netzwerk. Profi Moderatoren 800 bis 1.500 €"},
  {name:"DJ Set Samstagabend", einheit:"Set", q:1, p:300, quelle:"Annahme"},
  {name:"Monitor 75 Zoll im Schaufenster", einheit:"Stück × Tag", q:2, p:60, quelle:"logando.de ab 30 € (bei 10 Tagen), Kurzmiete höher angenommen"},
  {name:"Pokal und Champion Gürtel", einheit:"Pauschale", q:1, p:80, quelle:"Annahme"},
  {name:"Wahlkarten Sauce Taufe", einheit:"Stück", q:2000, p:0.03, quelle:"Annahme nach Flyerpreisen"},
  {name:"Wahlurne mit Aufkleber", einheit:"Stück", q:1, p:40, quelle:"Annahme"},
 ]},
 {gruppe: "Crazy Dance Day", posten: [
  {name:"Eigener Sound für die Choreo", einheit:"Paket", q:1, p:200, quelle:"Annahme, Choreo von den Tänzern im Deal"},
 ]},
 {gruppe: "Print und Beschilderung", posten: [
  {name:"Plakate A1", einheit:"Stück", q:6, p:17, quelle:"printfactory.de"},
  {name:"Schilder A2 auf Forex", einheit:"Stück", q:3, p:35, quelle:"Annahme"},
  {name:"Bodenaufkleber Ø 60 cm, R10", einheit:"Stück", q:2, p:15, quelle:"teraprint.de ab 24,62 €/m² plus Zuschnitt"},
  {name:"Flyer A6", einheit:"Stück", q:2000, p:0.02, quelle:"Eröffnungsbudget"},
 ]},
 {gruppe: "Genehmigungen und Versicherung", posten: [
  {name:"GEMA Event Musik", einheit:"Pauschale", q:1, p:120, quelle:"Eröffnungsbudget"},
  {name:"Veranstaltungshaftpflicht", einheit:"Pauschale", q:1, p:250, quelle:"Annahme"},
 ]},
 {gruppe: "Werbung und Agentur", posten: [
  {name:"Paid Ads Meta und TikTok (11. bis 19.12.)", einheit:"Budget", q:1, p:150, quelle:"Vorgabe, frei wählbar"},
  {name:"Kreativ Direktion, Produktion, Social Content inkl. Videos", einheit:"Pauschale", q:1, p:4900, quelle:"Wert aus dem bisherigen Angebot"},
 ]},
];
