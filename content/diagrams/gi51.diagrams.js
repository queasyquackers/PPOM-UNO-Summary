window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi51-window"] = {
  title: "The closing window for gut decontamination",
  caption: "Toxin moves from the stomach into the blood, and decontamination can act only on what is still in the gut. A rapidly absorbed substance such as alcohol or acetaminophen leaves almost at once; a drug that slows the gut stays longer. The times are this lecture's: lavage within 60 minutes, and little recovery after about 2-4 hours, a figure the slide calls arbitrary. The curves show the idea and are not measured data.",
  svg: `<svg viewBox="0 0 620 290" role="img" aria-label="Graph of toxin left in the gut against time. The curve for rapidly absorbed drugs falls steeply and is near zero by 2 to 4 hours. The curve for gut-slowing drugs falls slowly. A shaded band marks the first 60 minutes, when lavage may be considered.">
  <style>
    .dggi51a-t { font-size: 13px; }
    .dggi51a-b { font-size: 13px; font-weight: 700; }
    .dggi51a-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi51a-ax { stroke: var(--dg-ink); stroke-width: 2; fill: none; }
    .dggi51a-lav { fill: var(--dg-good); opacity: .2; }
    .dggi51a-late { fill: var(--dg-panel); }
    .dggi51a-fast { stroke: var(--dg-warm); stroke-width: 4; fill: none; }
    .dggi51a-slow { stroke: var(--dg-cool); stroke-width: 4; fill: none; }
    .dggi51a-now { stroke: var(--dg-accent); stroke-width: 2.5; stroke-dasharray: 5 4; animation: dggi51asweep 8s linear infinite; }
    @keyframes dggi51asweep { 0% { transform: translateX(0) } 88% { transform: translateX(500px) } 100% { transform: translateX(500px) } }
  </style>
  <rect x="70" y="46" width="80" height="184" class="dggi51a-lav"/>
  <rect x="230" y="46" width="160" height="184" class="dggi51a-late"/>
  <text x="76" y="24" class="dggi51a-b">Lavage window</text>
  <text x="76" y="40" class="dggi51a-s">within 60 min</text>
  <text x="240" y="24" class="dggi51a-b">2-4 hours</text>
  <text x="240" y="40" class="dggi51a-s">usual limit of recovery</text>
  <path d="M70 46 L70 230 L590 230" class="dggi51a-ax"/>
  <path d="M70 62 C95 150 125 205 230 222 C300 227 420 228 580 228" class="dggi51a-fast"/>
  <path d="M70 62 C200 76 330 118 580 180" class="dggi51a-slow"/>
  <text x="398" y="92" class="dggi51a-b">Gut-slowing drug</text>
  <text x="398" y="108" class="dggi51a-s">anticholinergic, opioid</text>
  <text x="398" y="200" class="dggi51a-b">Rapidly absorbed</text>
  <text x="398" y="216" class="dggi51a-s">alcohol, acetaminophen</text>
  <line x1="74" y1="50" x2="74" y2="230" class="dggi51a-now"/>
  <text x="70" y="248" class="dggi51a-t" text-anchor="middle">0</text>
  <text x="150" y="248" class="dggi51a-t" text-anchor="middle">1 h</text>
  <text x="230" y="248" class="dggi51a-t" text-anchor="middle">2 h</text>
  <text x="390" y="248" class="dggi51a-t" text-anchor="middle">4 h</text>
  <text x="550" y="248" class="dggi51a-t" text-anchor="middle">6 h</text>
  <text x="330" y="276" class="dggi51a-t" text-anchor="middle">Time since ingestion</text>
  <text x="40" y="140" class="dggi51a-t" text-anchor="middle" transform="rotate(-90 40 140)">Toxin left in gut</text>
  </svg>`
};
window.LECTURE_DIAGRAMS["gi51-gutdialysis"] = {
  title: "Multiple-dose charcoal as gut dialysis",
  caption: "Absorbed drug in the blood passes back into the gut through bile (enterohepatic) or across the gut wall (enteroenteric). Without charcoal it is reabsorbed and the cycle repeats. Charcoal waiting in the gut traps it, so each pass carries drug out in the stool. This works best when the drug is still in the blood: low volume of distribution and low protein binding.",
  svg: `<svg viewBox="0 0 620 280" role="img" aria-label="Drug particles move from the blood at the top down into the gut lumen through bile and the gut wall, stick to charcoal, and leave to the right in the stool. The return arrow from gut to blood is blocked.">
  <style>
    .dggi51b-blood { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2; }
    .dggi51b-gut { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi51b-b { font-size: 14px; font-weight: 700; }
    .dggi51b-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi51b-dn { stroke: var(--dg-cool); stroke-width: 3; fill: none; }
    .dggi51b-dnh { fill: var(--dg-cool); }
    .dggi51b-up { stroke: var(--dg-muted); stroke-width: 3; stroke-dasharray: 6 5; fill: none; }
    .dggi51b-uph { fill: var(--dg-muted); }
    .dggi51b-x { stroke: var(--dg-warm); stroke-width: 4; }
    .dggi51b-out { stroke: var(--dg-good); stroke-width: 3; fill: none; }
    .dggi51b-outh { fill: var(--dg-good); }
    .dggi51b-c { fill: var(--dg-ink); }
    .dggi51b-d { fill: var(--dg-accent); }
    .dggi51b-m1 { animation: dggi51bdrop 5s ease-in infinite; }
    .dggi51b-m2 { animation: dggi51bdrop 5s ease-in infinite 1.6s; }
    @keyframes dggi51bdrop { 0% { transform: translateY(0) } 60% { transform: translateY(132px) } 90% { transform: translateY(132px); opacity: 1 } 100% { transform: translateY(132px); opacity: 0 } }
    .dggi51b-go { animation: dggi51bgo 5s linear infinite; }
    @keyframes dggi51bgo { 0% { transform: translateX(0) } 90% { transform: translateX(90px); opacity: 1 } 100% { transform: translateX(90px); opacity: 0 } }
  </style>
  <rect x="20" y="20" width="580" height="58" rx="14" class="dggi51b-blood"/>
  <text x="36" y="44" class="dggi51b-b">Blood</text>
  <text x="36" y="63" class="dggi51b-s">drug already absorbed</text>
  <rect x="20" y="170" width="480" height="76" rx="14" class="dggi51b-gut"/>
  <text x="36" y="194" class="dggi51b-b">Gut lumen</text>
  <text x="36" y="212" class="dggi51b-s">repeated charcoal</text>
  <path d="M210 82 L210 156" class="dggi51b-dn"/><path d="M203 154 L217 154 L210 166 Z" class="dggi51b-dnh"/>
  <text x="200" y="118" class="dggi51b-s" text-anchor="end">through bile</text>
  <path d="M310 82 L310 156" class="dggi51b-dn"/><path d="M303 154 L317 154 L310 166 Z" class="dggi51b-dnh"/>
  <text x="300" y="118" class="dggi51b-s" text-anchor="end">gut wall</text>
  <path d="M430 166 L430 94" class="dggi51b-up"/><path d="M423 94 L437 94 L430 82 Z" class="dggi51b-uph"/>
  <path d="M418 112 L442 136 M442 112 L418 136" class="dggi51b-x"/>
  <text x="452" y="120" class="dggi51b-b">Reabsorption</text>
  <text x="452" y="137" class="dggi51b-s">blocked by charcoal</text>
  <circle cx="226" cy="212" r="16" class="dggi51b-c"/>
  <circle cx="326" cy="212" r="16" class="dggi51b-c"/>
  <circle cx="226" cy="62" r="6" class="dggi51b-d dggi51b-m1"/>
  <circle cx="326" cy="62" r="6" class="dggi51b-d dggi51b-m2"/>
  <g class="dggi51b-go"><circle cx="400" cy="208" r="16" class="dggi51b-c"/><circle cx="410" cy="196" r="6" class="dggi51b-d"/><circle cx="390" cy="198" r="6" class="dggi51b-d"/></g>
  <path d="M504 208 L570 208" class="dggi51b-out"/><path d="M568 201 L568 215 L582 208 Z" class="dggi51b-outh"/>
  <text x="543" y="194" class="dggi51b-b" text-anchor="middle">Stool</text>
  <circle cx="40" cy="266" r="6" class="dggi51b-d"/><text x="52" y="270" class="dggi51b-s">drug</text>
  <circle cx="110" cy="266" r="8" class="dggi51b-c"/><text x="124" y="270" class="dggi51b-s">charcoal</text>
  <text x="210" y="270" class="dggi51b-s">Best-proven example: theophylline</text>
  </svg>`
};
