/* Moeilijke woorden met een simpele uitleg.
   Elk woord in de tekst krijgt een stippellijn: tik erop voor de uitleg.
   In vragen staat onder de vraag een lijstje met de moeilijke woorden. */
const WOORDEN = {
  "stapvoets": "Zo langzaam als iemand loopt. Ongeveer wandeltempo.",
  "bestuurder": "Iedereen die een voertuig bestuurt of een dier leidt: automobilist, fietser, brommer, ruiter. Voetgangers zijn géén bestuurder.",
  "bestuurders": "Iedereen die een voertuig bestuurt of een dier leidt: automobilisten, fietsers, brommers, ruiters. Voetgangers niet.",
  "weggebruiker": "Iedereen op de weg, ook voetgangers.",
  "weggebruikers": "Iedereen op de weg, ook voetgangers.",
  "voorrang verlenen": "De ander eerst laten gaan. Jij wacht.",
  "verleen voorrang": "Laat de ander eerst gaan. Jij wacht.",
  "voor laten gaan": "De ander eerst laten gaan. Jij wacht.",
  "voorrang": "Het recht om als eerste te gaan.",
  "gelijkwaardig kruispunt": "Kruispunt zonder borden, haaientanden of verkeerslichten. Dan geldt: verkeer van rechts gaat voor.",
  "voorrangskruispunt": "Kruispunt waar jij voorrang hebt. Het verkeer uit de zijwegen moet wachten.",
  "voorrangsweg": "Weg waarop jij voorrang hebt op het verkeer uit de zijwegen.",
  "haaientanden": "Witte driehoekjes op de weg. Wijzen de punten naar jou? Dan moet jij voorrang verlenen.",
  "kruispunt": "Plek waar twee of meer wegen elkaar kruisen.",
  "rotonde": "Rond kruispunt waar je rechtsom omheen rijdt.",
  "rijbaan": "Het deel van de weg waar auto's rijden. Fietspad en stoep horen er niet bij.",
  "rijstrook": "Eén baan van de rijbaan, aangegeven met strepen.",
  "rijstroken": "Banen van de rijbaan, aangegeven met strepen.",
  "voorsorteren": "Op tijd in de goede rijstrook gaan staan voor de richting die je op wilt.",
  "tegenligger": "Iemand die je tegemoet komt, van de andere kant.",
  "tegenliggers": "Verkeer dat je tegemoet komt, van de andere kant.",
  "tegemoetkomend": "Van de andere kant naar je toe komend.",
  "trottoir": "Stoep: het deel naast de weg voor voetgangers.",
  "voetpad": "Pad alleen voor voetgangers.",
  "fietspad": "Pad alleen voor fietsers (en soms brommers).",
  "fietsstrook": "Strook op de rijbaan voor fietsers, met een streep ernaast.",
  "ruiterpad": "Pad voor mensen te paard.",
  "busbaan": "Rijstrook of weg alleen voor bussen.",
  "trambaan": "Het deel van de weg waar de tram rijdt.",
  "woonerf": "Straat waar mensen wonen en kinderen spelen. Je rijdt er stapvoets.",
  "erf": "Woonerf: straat waar mensen wonen en spelen. Je rijdt er stapvoets.",
  "uitrit": "Plek waar je van een terrein de weg op rijdt, bijvoorbeeld uit een garage of van een parkeerterrein.",
  "inrit": "Plek waar je van de weg een terrein op rijdt.",
  "bebouwde kom": "Het gebied van een dorp of stad, tussen de plaatsnaamborden.",
  "motorvoertuig": "Voertuig met een motor, zoals een auto of motor. Een gewone fiets niet.",
  "motorvoertuigen": "Voertuigen met een motor, zoals auto's en motoren.",
  "snorfiets": "Brommer die maximaal 25 km/u mag. Blauw kenteken.",
  "brommobielen": "Kleine auto'tjes die maximaal 45 km/u mogen.",
  "gehandicaptenvoertuig": "Voertuig voor iemand met een beperking, zoals een scootmobiel.",
  "gehandicaptenvoertuigen": "Voertuigen voor mensen met een beperking, zoals scootmobielen.",
  "voetgangersoversteekplaats": "Zebrapad: witte strepen waar voetgangers oversteken.",
  "zebrapad": "Witte strepen op de weg waar voetgangers oversteken. Wil iemand oversteken? Dan stop je.",
  "overweg": "Plek waar de weg het spoor kruist.",
  "verkeersregelaar": "Persoon in een geel hesje met 'verkeersregelaar' erop, die het verkeer mag regelen. Je moet doen wat hij aangeeft.",
  "verkeersbrigadier": "Klaar-over: iemand die kinderen helpt oversteken bij een school. Steekt hij het stopbord op, dan stop je.",
  "voorrangsvoertuig": "Politie, brandweer of ambulance met blauw zwaailicht én sirene aan. Altijd voor laten gaan.",
  "militaire colonne": "Rij legervoertuigen achter elkaar. Je mag er niet tussendoor rijden.",
  "uitvaartstoet": "Rij auto's die een begrafenis volgen. Je mag er niet tussendoor rijden.",
  "verharde weg": "Weg met asfalt, klinkers of beton.",
  "onverharde weg": "Zandweg of grindweg, zonder asfalt of klinkers.",
  "autosnelweg": "Snelweg (bord G1). Alleen voor motorvoertuigen die minstens 60 km/u kunnen en mogen.",
  "autoweg": "Weg voor snel verkeer (bord G3), maar geen snelweg. Vaak 100 km/u.",
  "vluchtstrook": "Strook naast de snelweg voor pech en noodgevallen. Niet om op te rijden.",
  "spitsstrook": "Extra strook die alleen open is als het druk is. Kijk naar de borden boven de weg.",
  "invoegen": "Vanaf een oprit tussen het verkeer op de doorgaande weg gaan rijden.",
  "inhalen": "Een voertuig voor je voorbij rijden.",
  "inhaalverbod": "Verbod om andere motorvoertuigen in te halen.",
  "stilstaan": "Kort stoppen om iemand te laten in- of uitstappen of iets te laden.",
  "parkeren": "Je auto neerzetten, langer dan nodig is om in- of uit te stappen of te laden.",
  "parkeerschijf": "Blauwe kartonnen schijf achter je voorruit waarop je laat zien hoe laat je kwam.",
  "maximumsnelheid": "De hoogste snelheid die je daar mag rijden.",
  "adviessnelheid": "Snelheid die wordt aangeraden, bijvoorbeeld in een bocht. Geen verplichting.",
  "richtingaanwijzer": "Het knipperlicht van je auto.",
  "eenrichtingsweg": "Weg waar je maar in één richting mag rijden.",
  "doodlopende": "Weg die nergens heen gaat: aan het eind kun je niet verder.",
  "rijbaanversmalling": "De weg wordt smaller.",
  "verkeersdrempel": "Verhoging in de weg om je langzamer te laten rijden.",
  "vluchtheuvel": "Verhoogd eilandje midden op de weg, zodat voetgangers in twee keer kunnen oversteken.",
  "andreaskruis": "Wit-rood kruis bij een spoorwegovergang zonder slagbomen.",
  "slagbomen": "Spoorbomen die dichtgaan als er een trein komt.",
  "totaalmassa": "Het gewicht van het voertuig mét lading.",
  "aslasten": "Het gewicht dat op één as (één paar wielen) drukt.",
  "aanhangwagen": "Kar of caravan achter je auto.",
  "matrixbord": "Elektronisch bord boven de snelweg met een kruis, pijl of snelheid.",
  "matrixborden": "Elektronische borden boven de snelweg met een kruis, pijl of snelheid.",
  "onderbord": "Klein bordje onder een bord, met extra uitleg of een uitzondering.",
  "uitgezonderd": "Behalve: voor hen geldt het niet.",
  "uitsluitend": "Alleen.",
  "verplicht": "Het moet.",
  "verboden": "Het mag niet.",
  "toegestaan": "Het mag.",
  "bijzondere manoeuvre": "Iets anders dan gewoon rijden: wegrijden, achteruitrijden, keren, uit een uitrit komen, invoegen of van rijstrook wisselen. Dan laat jij al het andere verkeer voor gaan.",
  "verkeerslicht": "Stoplicht.",
  "verkeerslichten": "Stoplichten.",
  "stopstreep": "Witte streep op de weg waar je moet stoppen.",
  "lijnbus": "Bus van het openbaar vervoer die een vaste route rijdt.",
  "aanwijzing": "Teken of opdracht van de politie of een verkeersregelaar. Gaat boven alles.",
  "aanwijzingen": "Tekens of opdrachten van de politie of een verkeersregelaar. Gaan boven alles.",
  "rangorde": "Welke regel voorgaat als ze elkaar tegenspreken."
};

(function () {
  const sleutels = Object.keys(WOORDEN).sort((a, b) => b.length - a.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patroon = new RegExp("(^|[^a-zà-ÿ])(" + sleutels.map(esc).join("|") + ")(?=[^a-zà-ÿ]|$)", "gi");
  const zoek = w => WOORDEN[w.toLowerCase()];
  const OVERSLAAN = "BUTTON,A,SCRIPT,STYLE,INPUT,TEXTAREA,H1,NAV,SVG,.wd,.wlijst,.wpop";

  function markeer(root) {
    if (!root) return;
    const loper = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.nodeValue.trim() || n.parentElement.closest(OVERSLAAN)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const knopen = [];
    while (loper.nextNode()) knopen.push(loper.currentNode);
    knopen.forEach(n => {
      const t = n.nodeValue;
      patroon.lastIndex = 0;
      if (!patroon.test(t)) return;
      patroon.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let laatst = 0, m;
      while ((m = patroon.exec(t))) {
        const start = m.index + m[1].length;
        frag.append(t.slice(laatst, start));
        const s = document.createElement("span");
        s.className = "wd"; s.tabIndex = 0; s.setAttribute("role", "button");
        s.textContent = m[2]; s.dataset.u = zoek(m[2]);
        frag.append(s);
        laatst = start + m[2].length;
      }
      frag.append(t.slice(laatst));
      n.replaceWith(frag);
    });
  }

  /* Lijstje met moeilijke woorden onder een vraag (ook woorden in de antwoordknoppen). */
  function lijst(kaart) {
    if (!kaart) return;
    kaart.querySelector(".wlijst")?.remove();
    const tekst = kaart.innerText || "";
    const gevonden = new Map();
    let m; patroon.lastIndex = 0;
    while ((m = patroon.exec(tekst))) {
      const k = m[2].toLowerCase();
      const u = WOORDEN[k];
      if (u && ![...gevonden.values()].includes(u)) gevonden.set(k, u);
    }
    if (!gevonden.size) return;
    const d = document.createElement("details");
    d.className = "wlijst";
    d.innerHTML = `<summary>Moeilijke woorden in deze vraag (${gevonden.size})</summary><dl>${[...gevonden].map(([w, u]) => `<dt>${w}</dt><dd>${u}</dd>`).join("")}</dl>`;
    kaart.append(d);
  }

  const pop = document.createElement("div");
  pop.className = "wpop"; pop.hidden = true; pop.setAttribute("role", "status");
  document.addEventListener("DOMContentLoaded", () => document.body.append(pop));
  function toon(el) {
    pop.innerHTML = `<b>${el.textContent}</b> ${el.dataset.u}`;
    pop.hidden = false;
    const r = el.getBoundingClientRect();
    const b = Math.min(320, innerWidth - 24);
    pop.style.width = b + "px";
    pop.style.left = Math.max(12, Math.min(r.left + scrollX, scrollX + innerWidth - b - 12)) + "px";
    pop.style.top = (r.bottom + scrollY + 8) + "px";
  }
  document.addEventListener("click", e => {
    const w = e.target.closest(".wd");
    if (w) { e.preventDefault(); e.stopPropagation(); toon(w); } else if (!e.target.closest(".wpop")) pop.hidden = true;
  }, true);
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("wd")) { e.preventDefault(); toon(e.target); }
    if (e.key === "Escape") pop.hidden = true;
  });

  /* Opnieuw markeren als de pagina iets nieuws tekent. */
  window.woordenAan = function (gebieden, vraagkaarten) {
    const run = () => {
      gebieden.forEach(s => document.querySelectorAll(s).forEach(markeer));
      vraagkaarten.forEach(s => document.querySelectorAll(s).forEach(k => { if (!k.querySelector(".wlijst")) lijst(k); }));
    };
    let wacht = 0;
    new MutationObserver(() => { clearTimeout(wacht); wacht = setTimeout(run, 30); }).observe(document.body, { childList: true, subtree: true });
    run();
  };
})();
