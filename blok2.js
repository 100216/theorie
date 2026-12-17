/* Blok 2: voorrang en kruispunten. Tekeningen worden hier als SVG gemaakt.
   Jij bent altijd de rode auto en komt van onder. */
const C = 150, ANG = { z: 0, w: 90, n: 180, o: 270 };
const KLEUR = { jij: "#d4142a", A: "#1d5fd6", B: "#e0a800", C: "#15803d", zwart: "#262626" };
const rot = ([x, y], a) => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [C + (x - C) * c - (y - C) * s, C + (x - C) * s + (y - C) * c]; };
const g = (a, inhoud) => `<g transform="rotate(${a} ${C} ${C})">${inhoud}</g>`;
const tekst = ([x, y], t, kl = "#111") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="800" fill="${kl}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
const PIJL = { d: c => `M165,${c - 22} L165,40`, r: c => `M165,${c - 22} L165,196 Q165,165 196,165 L270,165`, l: c => `M165,${c - 22} L165,190 Q165,135 110,135 L30,135`, uit: c => `M165,${c - 22} L165,190 Q165,165 196,165 L270,165` };

function voertuig(v) {
  const a = ANG[v.van] ?? 0, k = KLEUR[v.k] || v.k || KLEUR.A, c = 238 + (v.ver || 0) * 42;
  const x = v.soort === "fiets" ? (v.pad ? 191 : 174) : 165;
  let lijf = "";
  if (v.soort === "tram") lijf = `<rect x="${x - 12}" y="${c - 34}" width="24" height="78" rx="6" fill="#f2c200" stroke="#5c4a00" stroke-width="2"/><rect x="${x - 8}" y="${c - 30}" width="16" height="8" fill="#fff8" />`;
  else if (v.soort === "bus") lijf = `<rect x="${x - 12}" y="${c - 28}" width="24" height="64" rx="5" fill="#0e7490"/><rect x="${x - 8}" y="${c - 24}" width="16" height="8" fill="#fff9"/>`;
  else if (v.soort === "fiets") lijf = `<line x1="${x}" y1="${c - 12}" x2="${x}" y2="${c + 12}" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${c}" r="6" fill="${k}" stroke="#222" stroke-width="1.5"/>`;
  else if (v.soort === "ambu") lijf = `<rect x="${x - 11}" y="${c - 19}" width="22" height="38" rx="5" fill="#fff" stroke="#555" stroke-width="1.5"/><rect x="${x - 11}" y="${c - 2}" width="22" height="5" fill="#d4142a"/><circle cx="${x - 5}" cy="${c - 12}" r="3.5" fill="#1d4ed8"/><circle cx="${x + 5}" cy="${c - 12}" r="3.5" fill="#1d4ed8"/>`;
  else lijf = `<rect x="${x - 10}" y="${c - 18}" width="20" height="36" rx="5" fill="${k}"/><rect x="${x - 7}" y="${c - 12}" width="14" height="7" rx="2" fill="#ffffffb0"/>`;
  const pijl = v.gaat && PIJL[v.gaat] ? `<path d="${v.soort === "fiets" ? PIJL[v.gaat](c).replace(/165/g, x) : PIJL[v.gaat](c)}" fill="none" stroke="${v.soort === "fiets" || v.soort === "tram" || v.soort === "bus" || v.soort === "ambu" ? "#222" : k}" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#pk)" opacity=".85"/>` : "";
  const lp = rot([x + (v.soort === "fiets" ? 18 : 28), c + 6], a);
  return { onder: g(a, pijl), boven: g(a, lijf), label: v.l ? tekst(lp, v.l, v.k === "jij" ? KLEUR.jij : "#111") : "" };
}

function teken(s) {
  const vorm = s.vorm || "plus";
  const armen = s.armen || (vorm === "T" ? ["z", "o", "w"] : vorm === "recht" ? ["z", "n"] : ["z", "n", "o", "w"]);
  let bg = "", lijnen = "", deco = "", top = "";
  const ARM = a => g(ANG[a], `<rect x="120" y="150" width="60" height="152" fill="${s.onverhard === a ? "#c8a165" : s.erf === a ? "#a89482" : "#7d838c"}"/>${s.onverhard === a ? `<g fill="#a5824a">${[...Array(18)].map((_, i) => `<circle cx="${128 + (i * 23) % 46}" cy="${190 + i * 6}" r="2"/>`).join("")}</g>` : ""}${s.erf === a ? `<g stroke="#8d7a69" stroke-width="1">${[...Array(10)].map((_, i) => `<line x1="120" y1="${190 + i * 11}" x2="180" y2="${190 + i * 11}"/>`).join("")}</g>` : ""}`);
  if (vorm === "rotonde") {
    bg += armen.map(ARM).join("") + `<circle cx="150" cy="150" r="82" fill="#7d838c"/><circle cx="150" cy="150" r="36" fill="#9cc58a" stroke="#fff" stroke-width="3"/><circle cx="150" cy="150" r="59" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" opacity=".6"/>`;
  } else {
    bg += armen.map(ARM).join("") + (vorm === "recht" ? "" : `<rect x="120" y="120" width="60" height="60" fill="#7d838c"/>`);
    lijnen += armen.map(a => g(ANG[a], `<line x1="150" y1="${vorm === "recht" ? 0 : 192}" x2="150" y2="300" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>`)).join("");
  }
  if (s.uitrit) {
    bg = `<rect x="0" y="120" width="300" height="60" fill="#7d838c"/><rect x="0" y="180" width="300" height="16" fill="#d7d2c8"/><rect x="146" y="180" width="38" height="80" fill="#9a9da3"/><rect x="118" y="252" width="96" height="48" fill="#b9b2a6" stroke="#8a8478"/>`;
    lijnen = `<line x1="0" y1="150" x2="300" y2="150" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/>`;
    deco += tekst([166, 282], s.uitrit, "#333");
  }
  if (s.tram) lijnen += (s.tram === "ow" ? `<g stroke="#3b3f45" stroke-width="2.5"><line x1="0" y1="${s.tramy || 160}" x2="300" y2="${s.tramy || 160}"/><line x1="0" y1="${(s.tramy || 160) + 10}" x2="300" y2="${(s.tramy || 160) + 10}"/></g>` : `<g stroke="#3b3f45" stroke-width="2.5"><line x1="145" y1="0" x2="145" y2="300"/><line x1="155" y1="0" x2="155" y2="300"/></g>`);
  if (s.spoor) lijnen += `<g stroke="#3b3f45" stroke-width="4"><line x1="0" y1="120" x2="300" y2="120"/><line x1="0" y1="134" x2="300" y2="134"/></g><g stroke="#6b5a45" stroke-width="5">${[...Array(16)].map((_, i) => `<line x1="${i * 20}" y1="114" x2="${i * 20}" y2="140"/>`).join("")}</g>`;
  (s.fietspad || []).forEach(a => { bg += g(ANG[a], `<rect x="184" y="${vorm === "recht" ? 0 : 184}" width="15" height="300" fill="#b65a45"/>`); });
  (s.zebra || []).forEach(a => { deco += g(ANG[a], [...Array(7)].map((_, i) => `<rect x="${122 + i * 8.3}" y="200" width="5" height="22" fill="#fff"/>`).join("")); });
  (s.haai || []).forEach(a => { deco += g(ANG[a], [...Array(4)].map((_, i) => `<path d="M${152 + i * 7},${vorm === "rotonde" ? 236 : 194} l6,0 l-3,9z" fill="#fff"/>`).join("")); });
  (s.stopstreep || []).forEach(a => { deco += g(ANG[a], `<rect x="150" y="${vorm === "recht" ? 168 : 192}" width="30" height="4" fill="#fff"/>`); });
  (s.borden || []).forEach(([code, a]) => { const [x, y] = rot([220, vorm === "rotonde" ? 262 : 212], ANG[a]); top += `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" rx="5" fill="#fff" stroke="#bbb"/><image href="borden/${code}.webp" x="${x - 13}" y="${y - 13}" width="26" height="26"/>`; });
  if (s.licht) {
    const [x, y] = rot([200, vorm === "recht" ? 176 : 204], ANG[s.licht.arm || "z"]), k = s.licht.kleur;
    const aan = { rood: k === "rood", geel: k === "geel" || k === "knipper", groen: k === "groen" };
    top += `<rect x="${x - 8}" y="${y - 21}" width="16" height="42" rx="4" fill="#1f2328"/>` +
      [["rood", "#ef3b3b", -12], ["geel", "#f5b301", 0], ["groen", "#22c55e", 12]].map(([n, kl, dy]) => `<circle cx="${x}" cy="${y + dy}" r="5" fill="${aan[n] ? kl : "#3a3f46"}"/>`).join("") +
      (k === "knipper" ? `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#f5b301" stroke-width="2" stroke-dasharray="3 3"/>` : "") + (k === "uit" ? tekst([x + 22, y - 6], "uit", "#333") : "");
  }
  if (s.overweg) { const [x, y] = [200, 160]; top += `<rect x="${x - 16}" y="${y - 9}" width="32" height="18" rx="9" fill="#1f2328"/><circle cx="${x - 7}" cy="${y}" r="5" fill="${s.overweg === "rood" ? "#ef3b3b" : "#3a3f46"}"/><circle cx="${x + 7}" cy="${y}" r="5" fill="${s.overweg === "rood" ? "#ef3b3b" : "#3a3f46"}"/><circle cx="${x}" cy="${y + 18}" r="5" fill="${s.overweg === "wit" ? "#fff" : "#3a3f46"}" stroke="#1f2328" stroke-width="2"/>`; }
  if (s.agent) {
    const zij = s.agent === "zij";
    top += `<g transform="translate(150 150)"><ellipse rx="11" ry="6" fill="#1e3a8a"/>${zij ? `<line x1="-30" y1="0" x2="30" y2="0" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/><circle cx="-31" cy="0" r="3.5" fill="#f1c7a3"/><circle cx="31" cy="0" r="3.5" fill="#f1c7a3"/>` : ""}<circle r="6" fill="#f1c7a3" stroke="#1e3a8a" stroke-width="2"/><circle cy="5" r="2" fill="#d4142a"/></g>` + (zij ? tekst([150, 112], "agent", "#1e3a8a") : `<g transform="translate(52 62)"><rect x="-38" y="-48" width="76" height="96" rx="10" fill="#fff" stroke="#bbb"/><circle cy="-14" r="8" fill="#f1c7a3"/><rect x="-9" y="-5" width="18" height="30" rx="4" fill="#1e3a8a"/><line x1="7" y1="0" x2="12" y2="-38" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/><line x1="-7" y1="0" x2="-14" y2="20" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/><text y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">agent</text></g>`);
  }
  (s.mensen || []).forEach(([x, y, stok]) => { top += `<circle cx="${x}" cy="${y}" r="6" fill="#f59e0b" stroke="#7c4a03" stroke-width="2"/>${stok ? `<line x1="${x + 5}" y1="${y + 2}" x2="${x + 16}" y2="${y - 10}" stroke="#fff" stroke-width="3"/><line x1="${x + 12}" y1="${y - 6}" x2="${x + 14}" y2="${y - 8}" stroke="#d4142a" stroke-width="3"/>` : ""}`; });
  const vs = (s.vt || []).map(voertuig);
  const extra = (s.extra || "") + (s.ring || []).map(([x, y, a, k, l, pad]) => `${pad ? `<path d="${pad}" fill="none" stroke="${KLEUR[k] || k}" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#pk)" opacity=".85"/>` : ""}<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-10" y="-18" width="20" height="36" rx="5" fill="${KLEUR[k] || k}"/><rect x="-7" y="-12" width="14" height="7" rx="2" fill="#ffffffb0"/></g>${l ? tekst([x + 24, y], l, k === "jij" ? KLEUR.jij : "#111") : ""}`).join("");
  return `<svg viewBox="0 0 300 300" role="img" aria-label="${s.alt || "Verkeerssituatie"}" class="situatie"><defs><marker id="pk" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10z" fill="#222"/></marker></defs><rect width="300" height="300" fill="#cfe3c4"/>${bg}${lijnen}${deco}${vs.map(v => v.onder).join("")}${vs.map(v => v.boven).join("")}${extra}${top}${vs.map(v => v.label).join("")}${s.tekst ? s.tekst.map(([x, y, t]) => tekst([x, y], t, "#333")).join("") : ""}</svg>`;
}

/* ------------------------- Leerstof ------------------------- */
const jij = (gaat = "d", extra = {}) => ({ k: "jij", van: "z", gaat, l: "Jij", ...extra });
const LES = [
  { t: "Eerst twee woorden", r: "Voorrang hebben = jij mag eerst. Voorrang verlenen = jij wacht en laat de ander eerst gaan.",
    p: ["Bestuurders zijn iedereen met een voertuig: auto, fiets, brommer, scootmobiel, ook iemand op een paard.", "Voetgangers zijn géén bestuurders. Voor hen gelden aparte regels (zie de zebra hieronder).", "Op het examen staat vaak: 'Moet je voorrang verlenen?' Dat betekent: moet jij wachten?"] },
  { t: "Geen borden? Rechts gaat voor", r: "Op een gelijkwaardig kruispunt (geen borden, geen haaientanden, geen verkeerslichten) mag verkeer van rechts eerst.",
    s: { vt: [jij(), { k: "A", van: "o", gaat: "d", l: "A" }], alt: "Gelijkwaardig kruispunt, auto A komt van rechts" },
    p: ["Hier mag A eerst: A komt van jouw rechterkant.", "Dit geldt ook voor fietsers en brommers die van rechts komen.", "Uitzondering 1: een tram gaat altijd voor, ook als hij van links komt.", "Uitzondering 2: kom je van een zandweg (onverharde weg) en ga je een verharde weg op? Dan laat jij iedereen voor."],
    v: "Een bus is geen tram. Een bus van links moet jou dus gewoon voor laten gaan." },
  { t: "Haaientanden en voorrangsborden", r: "Wijzen de punten van de witte driehoekjes naar jou? Dan moet jij iedereen op de andere weg voor laten gaan.",
    s: { haai: ["z"], borden: [["B6", "z"]], vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }], alt: "Haaientanden bij jou, auto A van links" },
    b: [["B6", "Voorrang verlenen. Hoort bij haaientanden."], ["B7", "Stop helemaal bij de streep, en verleen dan voorrang."], ["B1", "Je rijdt op een voorrangsweg."], ["B2", "Einde voorrangsweg."], ["B3", "Kruispunt met een voorrangsweg: jij hebt voorrang."], ["B4", "Zijweg van rechts: jij hebt voorrang."], ["B5", "Zijweg van links: jij hebt voorrang."]],
    p: ["Hier moet jij wachten, ook al komt A van links.", "Bij een stopbord (B7) moet je echt stilstaan, ook als er niemand komt."] },
  { t: "Afslaan", r: "Ga je afslaan? Dan laat je het verkeer op dezelfde weg dat rechtdoor gaat eerst gaan.",
    s: { vt: [jij("l"), { k: "B", van: "n", gaat: "d", l: "B" }], alt: "Jij slaat linksaf, tegenligger B gaat rechtdoor" },
    p: ["Linksaf: je tegenligger die rechtdoor gaat mag eerst (B in de tekening).", "Linksaf: je tegenligger die rechtsaf gaat mag ook eerst.", "Rechtsaf: fietsers en brommers naast of achter je die rechtdoor gaan, mogen eerst. Kijk over je schouder."],
    v: "Dit geldt ook bij groen licht. Groen betekent niet dat je zomaar kunt afslaan." },
  { t: "Jij doet iets bijzonders? Iedereen gaat voor", r: "Doe je iets anders dan gewoon rijden, dan laat je al het andere verkeer eerst gaan.",
    s: { uitrit: "uitrit", vt: [{ k: "jij", van: "z", gaat: "uit", l: "Jij" }, { k: "A", van: "w", gaat: "d", l: "A" }], alt: "Jij komt uit een uitrit, A rijdt op de weg" },
    p: ["Uit een uitrit komen, bijvoorbeeld van een parkeerterrein of uit je garage.", "Een woonerf verlaten (bord G6 einde erf).", "Wegrijden vanaf een parkeerplek, achteruitrijden en keren.", "Invoegen en van rijstrook wisselen."] },
  { t: "Voetgangers en mensen die moeilijk lopen", r: "Wil iemand op het zebrapad oversteken, of staat hij op het punt dat te doen? Dan stop je.",
    s: { zebra: ["z"], vt: [jij()], mensen: [[196, 211]], alt: "Voetganger wil oversteken bij een zebrapad" },
    p: ["Ook als hij nog op de stoep staat en duidelijk wil oversteken.", "Blinden met een witte stok (met rode ringen) of een blindengeleidehond laat je altijd voor gaan, ook zonder zebra.", "Dat geldt ook voor andere mensen die moeilijk lopen."] },
  { t: "Altijd voor laten gaan", r: "Sommige weggebruikers laat je altijd eerst gaan, wat de borden ook zeggen.",
    s: { haai: ["o", "w"], vt: [jij(), { soort: "ambu", van: "w", gaat: "d", l: "ambulance" }], alt: "Ambulance met zwaailicht van links" },
    p: ["Voorrangsvoertuigen: politie, brandweer of ambulance met blauw zwaailicht én sirene. Maak ruim baan.", "Een militaire colonne of een uitvaartstoet mag je niet doorsnijden: je rijdt er niet tussendoor.", "Staat een tram of bus stil en stappen er mensen in of uit aan jouw kant? Dan geef je ze de tijd."] },
  { t: "Rotondes", r: "Bijna altijd liggen er haaientanden bij de oprit. Dan gaat het verkeer óp de rotonde voor.",
    s: { vorm: "rotonde", haai: ["z"], borden: [["B6", "z"]], vt: [jij(null, { ver: .6 })], ring: [[107, 193, 135, "A", "A", "M100,186 A58,58 0 0,0 182,200"]], alt: "Rotonde met haaientanden bij de oprit" },
    p: ["Je rijdt tegen de klok in om het middeneiland.", "Bij het verlaten van de rotonde geef je richting aan naar rechts. Bij het oprijden hoeft dat niet.", "Fietspad om de rotonde: kijk naar de haaientanden. Liggen ze bij jou, dan gaan de fietsers voor."],
    v: "Zijn er géén haaientanden of borden? Dan geldt rechts gaat voor, en mag het verkeer dat de rotonde óp rijdt eerst." },
  { t: "Verkeerslichten", r: "Groen: doorrijden als het kan. Geel: stoppen, behalve als je zo dichtbij bent dat dat niet meer veilig kan. Rood: stoppen.",
    s: { stopstreep: ["z"], licht: { arm: "z", kleur: "geel" }, vt: [jij()], alt: "Verkeerslicht op geel" },
    p: ["Een pijl in het licht geldt alleen voor die richting.", "Knippert het licht geel, of is het uit? Dan doet het verkeerslicht niet mee. Kijk naar de borden en haaientanden. Zijn die er niet: rechts gaat voor.", "Overweg: rood knipperlicht = stop. Wit knipperlicht = er komt geen trein.", "Een bordje 'rechtsaf voor fietsers vrij' betekent: fietsers mogen bij rood rechtsaf, maar moeten anderen voor laten gaan."] },
  { t: "Politie en verkeersregelaars", r: "Wat een agent of verkeersregelaar aangeeft gaat boven alles, ook boven het verkeerslicht.",
    s: { agent: "zij", vt: [jij()], alt: "Agent met armen opzij midden op het kruispunt" },
    p: ["Eén arm recht omhoog: stop, voor iedereen.", "Armen opzij: stop als je op zijn voorkant of achterkant afrijdt (zoals jij hier). Rijd je op zijn zijkant af, dan mag je door.", "Een verkeersbrigadier (klaar-over bij een school) met een stopbord: stop.", "Rangorde, van hoog naar laag: 1. agent of verkeersregelaar, 2. verkeerslichten, 3. borden en haaientanden, 4. gewone regels zoals rechts gaat voor."] }
];

/* ------------------------- Oefenvragen ------------------------- */
const W = "Wie mag als eerste?";
const VRAGEN = [
  { s: { vt: [jij(), { k: "A", van: "o", gaat: "d", l: "A" }] }, v: W, o: ["Jij", "A"], a: 1, u: "Geen borden, geen haaientanden: rechts gaat voor. A komt van rechts." },
  { s: { vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }] }, v: W, o: ["Jij", "A"], a: 0, u: "A komt van links. Op een gelijkwaardig kruispunt moet A jou voor laten gaan." },
  { s: { vt: [jij(), { soort: "fiets", k: "#f97316", van: "o", gaat: "d", l: "fietser" }] }, v: W, o: ["Jij", "De fietser"], a: 1, u: "Een fietser is ook een bestuurder. Hij komt van rechts, dus hij mag eerst." },
  { s: { vt: [jij(), { k: "A", van: "o", gaat: "d", l: "A" }, { k: "B", van: "n", gaat: "d", l: "B" }] }, v: "In welke volgorde mogen jullie rijden?", o: ["B, A, Jij", "A, B, Jij", "Jij, A, B", "A, Jij, B"], a: 0, u: "Kijk voor iedereen wie er rechts zit. B heeft niemand rechts, dus B eerst. Dan A, dan jij." },
  { s: { tram: "ow", vt: [jij(), { soort: "tram", van: "w", gaat: "d", l: "tram" }] }, v: W, o: ["Jij, de tram komt van links", "De tram"], a: 1, u: "Op een gelijkwaardig kruispunt gaat een tram altijd voor, ook van links." },
  { s: { vt: [jij(), { soort: "bus", van: "w", gaat: "d", l: "lijnbus" }] }, v: W, o: ["Jij", "De bus"], a: 0, u: "Een bus is geen tram. De bus komt van links, dus jij mag eerst." },
  { s: { onverhard: "z", vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }] }, v: "Jij komt van een zandweg. " + W, o: ["Jij, A komt van links", "A"], a: 1, u: "Van een onverharde weg naar een verharde weg: jij laat iedereen voor, ook van links." },
  { s: { haai: ["z"], borden: [["B6", "z"]], vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }] }, v: W, o: ["Jij, A komt van links", "A"], a: 1, u: "De haaientanden wijzen naar jou. Jij laat iedereen op de andere weg voor, van links én van rechts." },
  { s: { haai: ["o", "w"], vt: [jij(), { k: "A", van: "o", gaat: "d", l: "A" }] }, v: W, o: ["Jij", "A, die komt van rechts"], a: 0, u: "De haaientanden liggen bij A. A moet jou voor laten gaan, ook al komt hij van rechts." },
  { s: { borden: [["B7", "z"]], stopstreep: ["z"], haai: [], vt: [jij()] }, v: "Er komt niemand. Wat doe je bij dit bord?", o: ["Doorrijden, er komt toch niemand", "Helemaal stoppen bij de streep en dan pas verder", "Langzaam doorrijden"], a: 1, u: "Bij een stopbord (B7) moet je altijd helemaal stilstaan, ook als er niemand is." },
  { s: { vt: [jij("l"), { k: "B", van: "n", gaat: "d", l: "B" }] }, v: W, o: ["Jij", "B"], a: 1, u: "Jij slaat linksaf. Je tegenligger die rechtdoor gaat, mag eerst." },
  { s: { vt: [jij("l"), { k: "B", van: "n", gaat: "r", l: "B" }] }, v: W, o: ["Jij", "B"], a: 1, u: "Linksaf moet je je tegenligger die rechtsaf gaat ook voor laten gaan." },
  { s: { vt: [jij(), { k: "B", van: "n", gaat: "l", l: "B" }] }, v: W, o: ["Jij", "B"], a: 0, u: "B slaat af. Jij gaat rechtdoor op dezelfde weg, dus B moet jou voor laten gaan." },
  { s: { fietspad: ["z", "n"], vt: [jij("r"), { soort: "fiets", k: "#f97316", van: "z", pad: true, ver: 0, gaat: "d", l: "fietser" }] }, v: "Je slaat rechtsaf. " + W, o: ["Jij", "De fietser"], a: 1, u: "Ga je afslaan, dan laat je fietsers die naast of achter je rechtdoor gaan eerst. Kijk over je schouder." },
  { s: { uitrit: "parkeerterrein", vt: [{ k: "jij", van: "z", gaat: "uit", l: "Jij" }, { k: "A", van: "o", gaat: "d", l: "A" }] }, v: "Jij rijdt van een parkeerterrein de weg op. " + W, o: ["Jij, A komt van links", "A"], a: 1, u: "Uit een uitrit komen is een bijzondere manoeuvre. Dan laat je al het verkeer voor gaan." },
  { s: { erf: "z", borden: [["G6", "z"]], vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }] }, v: "Jij verlaat een woonerf. " + W, o: ["Jij", "A"], a: 1, u: "Een woonerf verlaten werkt als een uitrit: je laat al het verkeer voor gaan." },
  { s: { vorm: "recht", vt: [{ k: "A", van: "z", ver: .8, gaat: "d", l: "A" }], extra: `<rect x="180" y="0" width="24" height="300" fill="#9aa0a8"/><path d="M192,150 Q190,118 166,96 L165,40" stroke="${KLEUR.jij}" stroke-width="3" fill="none" stroke-dasharray="7 5" marker-end="url(#pk)"/><rect x="182" y="152" width="20" height="36" rx="5" fill="${KLEUR.jij}"/><rect x="185" y="158" width="14" height="7" rx="2" fill="#ffffffb0"/>`, tekst: [[226, 172, "Jij"]] }, v: "Je wilt wegrijden. A komt van achteren. " + W, o: ["Jij, jij staat al voor A", "A"], a: 1, u: "Wegrijden is een bijzondere manoeuvre. Je laat A eerst voorbij gaan." },
  { s: { zebra: ["z"], vt: [jij()], mensen: [[196, 211]] }, v: "De voetganger staat op de stoep en wil oversteken. Wat doe je?", o: ["Doorrijden, hij staat nog niet op het zebrapad", "Stoppen en hem laten oversteken", "Toeteren zodat hij wacht"], a: 1, u: "Staat iemand op het punt om op het zebrapad over te steken, dan laat je hem gaan." },
  { s: { vt: [jij()], mensen: [[196, 196, true]] }, v: "Iemand met een witte stok wil oversteken. Er is geen zebrapad. Wat doe je?", o: ["Doorrijden, er is geen zebrapad", "Stoppen en hem laten oversteken"], a: 1, u: "Blinden met een witte stok laat je altijd voor gaan, ook zonder zebrapad." },
  { s: { haai: ["o", "w"], vt: [jij(), { soort: "ambu", van: "w", gaat: "d", l: "ambulance" }] }, v: "De ambulance heeft zwaailicht en sirene aan. " + W, o: ["Jij, de haaientanden liggen bij de ambulance", "De ambulance"], a: 1, u: "Een voorrangsvoertuig met blauw zwaailicht en sirene laat je altijd voor gaan." },
  { s: { vt: [jij(), { k: "zwart", van: "w", gaat: "d" }, { k: "zwart", van: "w", ver: 1 }, { k: "zwart", van: "w", ver: 2 }], tekst: [[60, 108, "uitvaartstoet"]] }, v: "Er rijdt een uitvaartstoet langs. Mag je ertussendoor?", o: ["Ja, als er een gat is", "Nee"], a: 1, u: "Een uitvaartstoet of militaire colonne mag je niet doorsnijden." },
  { s: { vorm: "recht", tram: "ns", vt: [jij()], extra: `<rect x="138" y="70" width="24" height="88" rx="6" fill="#f2c200" stroke="#5c4a00" stroke-width="2"/>`, mensen: [[176, 112], [192, 126]], tekst: [[110, 112, "tram"]] }, v: "De tram staat stil en mensen stappen uit naar de stoep. Wat doe je?", o: ["Langzaam langs de mensen rijden", "Wachten tot ze veilig zijn overgestoken"], a: 1, u: "Stappen mensen in of uit aan jouw kant, dan geef je ze de gelegenheid." },
  { s: { haai: ["z"], licht: { arm: "z", kleur: "groen" }, stopstreep: ["z"], vt: [jij(), { k: "A", van: "w", l: "A" }] }, v: "Je hebt groen licht en er liggen haaientanden. Wat doe je?", o: ["Doorrijden, het licht gaat voor", "Wachten op A vanwege de haaientanden"], a: 0, u: "Verkeerslichten gaan boven borden en haaientanden." },
  { s: { haai: ["z"], borden: [["B6", "z"]], licht: { arm: "z", kleur: "knipper" }, vt: [jij(), { k: "A", van: "w", gaat: "d", l: "A" }] }, v: "Het licht knippert geel. " + W, o: ["Jij", "A"], a: 1, u: "Knippert het licht geel, dan doet het niet mee. De haaientanden gelden: jij wacht." },
  { s: { licht: { arm: "z", kleur: "uit" }, vt: [jij(), { k: "A", van: "o", gaat: "d", l: "A" }] }, v: "Het verkeerslicht is uit en er zijn geen borden. " + W, o: ["Jij", "A"], a: 1, u: "Geen werkend licht en geen borden: rechts gaat voor." },
  { s: { stopstreep: ["z"], licht: { arm: "z", kleur: "geel" }, vt: [jij()] }, v: "Het licht springt op geel. Je bent er zo dichtbij dat je niet meer veilig kunt stoppen. Wat doe je?", o: ["Hard remmen", "Doorrijden", "Gas geven om het te halen"], a: 1, u: "Kun je niet meer veilig stoppen bij geel, dan mag je doorrijden. Gas geven is niet nodig." },
  { s: { agent: "op", licht: { arm: "z", kleur: "groen" }, vt: [jij()] }, v: "Je hebt groen. De agent steekt één arm recht omhoog. Wat doe je?", o: ["Doorrijden, ik heb groen", "Stoppen"], a: 1, u: "Een agent gaat boven het verkeerslicht. Arm omhoog betekent: stop voor iedereen." },
  { s: { agent: "zij", vt: [jij()] }, v: "De agent houdt zijn armen opzij. Jij komt op zijn voorkant af. Wat doe je?", o: ["Stoppen", "Doorrijden"], a: 0, u: "Armen opzij: wie op de voorkant of achterkant afrijdt, moet stoppen." },
  { s: { agent: "zij", vt: [{ k: "jij", van: "w", gaat: "d", l: "Jij" }] }, v: "De agent houdt zijn armen opzij. Jij komt op zijn zijkant af. Wat doe je?", o: ["Stoppen", "Doorrijden"], a: 1, u: "Rijd je op de zijkant (de arm) af, dan mag je door." },
  { s: { vorm: "rotonde", haai: ["z"], borden: [["B6", "z"]], vt: [jij(null, { ver: .6 })], ring: [[107, 193, 135, "A", "A", "M100,186 A58,58 0 0,0 182,200"]] }, v: W, o: ["Jij", "A, die rijdt op de rotonde"], a: 1, u: "Er liggen haaientanden bij de oprit. Het verkeer op de rotonde gaat voor." },
  { s: { vorm: "rotonde", vt: [{ k: "A", van: "z", l: "A", gaat: null, ver: .6 }], ring: [[107, 193, 135, "jij", "Jij", "M100,186 A58,58 0 0,0 182,200"]] }, v: "Deze rotonde heeft geen borden en geen haaientanden. Jij rijdt erop. " + W, o: ["Jij, ik rijd al op de rotonde", "A"], a: 1, u: "Zonder borden geldt rechts gaat voor. A komt van jouw rechterkant, dus A mag eerst. Dit is een bekende strikvraag." },
  { s: { vorm: "rotonde", vt: [], ring: [[192, 192, 45, "jij", "Jij", "M206,178 Q222,166 270,165"]] }, v: "Je verlaat de rotonde bij de volgende afslag. Moet je richting aangeven?", o: ["Nee", "Ja, naar rechts", "Ja, naar links"], a: 1, u: "Bij het verlaten van de rotonde geef je richting aan naar rechts." },
  { s: { vorm: "recht", spoor: true, overweg: "rood", vt: [jij()] }, v: "Het licht bij de overweg knippert rood. Wat doe je?", o: ["Stoppen", "Snel oversteken voor de bomen dicht zijn"], a: 0, u: "Rood knipperlicht bij een overweg: stop. Er komt een trein." },
  { s: { vorm: "recht", spoor: true, overweg: "wit", vt: [jij()] }, v: "Het witte licht bij de overweg knippert. Wat betekent dat?", o: ["Er komt een trein", "Er komt geen trein, je mag oversteken"], a: 1, u: "Wit knipperlicht: er nadert geen trein. Blijf wel opletten." },
  { v: "Wat gaat het hoogst?", o: ["Verkeerslichten", "Verkeersborden", "Een agent of verkeersregelaar", "Rechts gaat voor"], a: 2, u: "Volgorde: 1. agent of verkeersregelaar, 2. verkeerslichten, 3. borden en haaientanden, 4. regels." },
  { v: "Wat gaat voor: een verkeerslicht of haaientanden?", o: ["Het verkeerslicht", "De haaientanden"], a: 0, u: "Verkeerslichten gaan boven borden en haaientanden. Is het licht uit of knippert het geel, dan gelden de haaientanden." },
  { b: "B3", v: "Wat betekent dit bord?", o: ["Kruispunt waar jij voorrang hebt", "Je moet voorrang verlenen", "Einde voorrangsweg"], a: 0, u: "B3: kruispunt met een voorrangsweg. Jij hebt voorrang." },
  { b: "B6", v: "Wat betekent dit bord?", o: ["Stop", "Voorrang verlenen", "Je hebt voorrang"], a: 1, u: "B6: verleen voorrang. Meestal liggen er ook haaientanden." }
];
