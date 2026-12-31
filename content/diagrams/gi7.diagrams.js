window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi7-acid-cycle"] = {
  title: "Acid out, bicarbonate back",
  caption: "The parietal cell makes H+ and HCO3- from CO2 and water. H+ is pumped into the lumen by the H+/K+ ATPase, while HCO3- leaves for the blood in exchange for Cl-, which then joins H+ in the lumen. The mucous cell runs the exchange in the opposite direction, moving HCO3- from blood to lumen to neutralize acid and Cl- from lumen to blood (Slides 8-9).",
  svg: `
<svg viewBox="0 0 640 300" role="img" aria-label="A parietal cell sends hydrogen and chloride up to the stomach lumen and bicarbonate down to the blood in exchange for chloride. A neighbouring mucous cell moves bicarbonate from the blood to the lumen and chloride from the lumen to the blood.">
  <style>
    .dggi7a-band { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1; }
    .dggi7a-cell { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi7a-t { font-size: 14px; font-weight: 700; }
    .dggi7a-s { font-size: 12px; }
    .dggi7a-h { stroke: var(--dg-warm); fill: var(--dg-warm); }
    .dggi7a-b { stroke: var(--dg-cool); fill: var(--dg-cool); }
    .dggi7a-c { stroke: var(--dg-good); fill: var(--dg-good); }
    .dggi7a-w { stroke-width: 4; }
    .dggi7a-up { animation: dggi7a-rise 2.8s ease-in-out infinite; }
    .dggi7a-dn { animation: dggi7a-sink 2.8s ease-in-out infinite; }
    @keyframes dggi7a-rise { 0%,100% { transform: translateY(5px); opacity: .5 } 50% { transform: translateY(-3px); opacity: 1 } }
    @keyframes dggi7a-sink { 0%,100% { transform: translateY(-5px); opacity: .5 } 50% { transform: translateY(3px); opacity: 1 } }
  </style>
  <rect x="10" y="8" width="620" height="50" rx="8" class="dggi7a-band"/>
  <text x="22" y="28" class="dggi7a-t">Lumen</text>
  <rect x="10" y="244" width="620" height="48" rx="8" class="dggi7a-band"/>
  <text x="22" y="284" class="dggi7a-t">Blood</text>
  <rect x="40" y="92" width="330" height="118" rx="12" class="dggi7a-cell"/>
  <text x="54" y="200" class="dggi7a-t">Parietal cell</text>
  <text x="205" y="136" class="dggi7a-s" text-anchor="middle">CO2 + H2O</text>
  <text x="205" y="153" class="dggi7a-s" text-anchor="middle">carbonic anhydrase</text>
  <text x="205" y="170" class="dggi7a-s" text-anchor="middle">makes H+ and HCO3-</text>
  <rect x="420" y="92" width="180" height="118" rx="12" class="dggi7a-cell"/>
  <text x="510" y="156" class="dggi7a-t" text-anchor="middle">Mucous cell</text>
  <g class="dggi7a-up">
    <line x1="110" y1="116" x2="110" y2="66" class="dggi7a-h dggi7a-w"/><polygon points="102,68 110,54 118,68" class="dggi7a-h"/>
    <line x1="320" y1="116" x2="320" y2="66" class="dggi7a-c dggi7a-w"/><polygon points="312,68 320,54 328,68" class="dggi7a-c"/>
    <line x1="460" y1="116" x2="460" y2="66" class="dggi7a-b dggi7a-w"/><polygon points="452,68 460,54 468,68" class="dggi7a-b"/>
    <line x1="340" y1="244" x2="340" y2="196" class="dggi7a-c dggi7a-w"/><polygon points="332,198 340,184 348,198" class="dggi7a-c"/>
    <line x1="460" y1="244" x2="460" y2="196" class="dggi7a-b dggi7a-w"/><polygon points="452,198 460,184 468,198" class="dggi7a-b"/>
  </g>
  <g class="dggi7a-dn">
    <line x1="240" y1="188" x2="240" y2="236" class="dggi7a-b dggi7a-w"/><polygon points="232,234 240,248 248,234" class="dggi7a-b"/>
    <line x1="560" y1="188" x2="560" y2="236" class="dggi7a-c dggi7a-w"/><polygon points="552,234 560,248 568,234" class="dggi7a-c"/>
    <line x1="560" y1="54" x2="560" y2="102" class="dggi7a-c dggi7a-w"/><polygon points="552,100 560,114 568,100" class="dggi7a-c"/>
  </g>
  <text x="110" y="44" class="dggi7a-t" text-anchor="middle">H+</text>
  <text x="124" y="80" class="dggi7a-s">H+/K+ ATPase</text>
  <text x="320" y="44" class="dggi7a-t" text-anchor="middle">Cl-</text>
  <text x="460" y="44" class="dggi7a-t" text-anchor="middle">HCO3-</text>
  <text x="240" y="268" class="dggi7a-t" text-anchor="middle">HCO3-</text>
  <text x="340" y="268" class="dggi7a-t" text-anchor="middle">Cl-</text>
  <text x="560" y="44" class="dggi7a-t" text-anchor="middle">Cl-</text>
  <text x="460" y="268" class="dggi7a-t" text-anchor="middle">HCO3-</text>
  <text x="560" y="268" class="dggi7a-t" text-anchor="middle">Cl-</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi7-slow-waves"] = {
  title: "Slow waves become contractions",
  caption: "Interstitial cells of Cajal generate slow waves. A wave that stays below threshold fires no action potentials. Acetylcholine lifts later waves over threshold, and the more action potentials that fire, the stronger the contraction below; sympathetic input does the reverse (Slides 24-25).",
  svg: `
<svg viewBox="0 0 640 290" role="img" aria-label="Upper trace: four slow waves rising progressively, the first below threshold and the next three carrying one, three and five action potentials. Lower trace: muscle tension is flat under the first wave and grows larger under each later wave.">
  <style>
    .dggi7b-t { font-size: 13px; font-weight: 700; }
    .dggi7b-s { font-size: 12px; }
    .dggi7b-wave { fill: none; stroke: var(--dg-accent); stroke-width: 3; }
    .dggi7b-ap { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi7b-ten { fill: none; stroke: var(--dg-cool); stroke-width: 3; }
    .dggi7b-thr { stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 6 5; }
    .dggi7b-sweep { stroke: var(--dg-good); stroke-width: 2; animation: dggi7b-go 7s linear infinite; }
    @keyframes dggi7b-go { from { transform: translateX(0) } to { transform: translateX(480px) } }
  </style>
  <text x="10" y="20" class="dggi7b-t">Membrane potential</text>
  <line x1="130" y1="100" x2="622" y2="100" class="dggi7b-thr"/>
  <text x="10" y="104" class="dggi7b-s">Threshold</text>
  <path d="M130,150 C160,150 165,115 190,115 C215,115 220,150 250,150 C280,150 285,95 310,95 C335,95 340,145 370,145 C400,145 405,88 430,88 C455,88 460,140 490,140 C520,140 525,80 550,80 C575,80 580,136 610,136" class="dggi7b-wave"/>
  <g class="dggi7b-ap">
    <line x1="310" y1="95" x2="310" y2="40"/>
    <line x1="420" y1="90" x2="420" y2="40"/><line x1="430" y1="88" x2="430" y2="40"/><line x1="440" y1="90" x2="440" y2="40"/>
    <line x1="530" y1="87" x2="530" y2="40"/><line x1="540" y1="82" x2="540" y2="40"/><line x1="550" y1="80" x2="550" y2="40"/><line x1="560" y1="82" x2="560" y2="40"/><line x1="570" y1="87" x2="570" y2="40"/>
  </g>
  <text x="190" y="172" class="dggi7b-s" text-anchor="middle">Slow wave only</text>
  <text x="430" y="172" class="dggi7b-s" text-anchor="middle">Acetylcholine: more action potentials</text>
  <text x="10" y="204" class="dggi7b-t">Muscle tension</text>
  <path d="M130,265 L275,265 C295,265 300,248 318,248 C336,248 342,265 385,265 C410,265 415,230 440,230 C465,230 470,265 500,265 C525,265 535,208 562,208 C588,208 595,265 615,265" class="dggi7b-ten"/>
  <text x="190" y="284" class="dggi7b-s" text-anchor="middle">No contraction</text>
  <text x="562" y="284" class="dggi7b-s" text-anchor="middle">Strongest</text>
  <line x1="130" y1="30" x2="130" y2="268" class="dggi7b-sweep"/>
</svg>`
};

window.LECTURE_DIAGRAMS["gi7-duodenal-brake"] = {
  title: "The duodenal brake on emptying",
  caption: "What arrives in the duodenum decides which signal fires: fat releases CCK, acid releases secretin, hyperosmolar glucose releases GIP, and stretch triggers the enterogastric reflex. All four converge on the same result: a tighter pylorus, a slower pyloric pump, and slower emptying (Slides 27-32).",
  svg: `
<svg viewBox="0 0 640 260" role="img" aria-label="Four duodenal stimuli, fat, acid, hyperosmolar glucose and stretch, lead through CCK, secretin, GIP and the enterogastric reflex to one result: pyloric tone up, pump rate down, emptying slower.">
  <style>
    .dggi7c-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi7c-res { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi7c-t { font-size: 13px; font-weight: 700; }
    .dggi7c-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi7c-l { fill: none; stroke: var(--dg-accent); stroke-width: 3; stroke-dasharray: 8 6; animation: dggi7c-flow 1.6s linear infinite; }
    .dggi7c-a { fill: var(--dg-accent); }
    @keyframes dggi7c-flow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
  </style>
  <text x="80" y="18" class="dggi7c-s" text-anchor="middle">In the duodenum</text>
  <text x="280" y="18" class="dggi7c-s" text-anchor="middle">Signal</text>
  <text x="535" y="50" class="dggi7c-s" text-anchor="middle">At the pylorus</text>
  <rect x="10" y="28" width="140" height="42" rx="8" class="dggi7c-box"/><text x="80" y="54" class="dggi7c-t" text-anchor="middle">Fat</text>
  <rect x="10" y="84" width="140" height="42" rx="8" class="dggi7c-box"/><text x="80" y="110" class="dggi7c-t" text-anchor="middle">Acid</text>
  <rect x="10" y="140" width="140" height="42" rx="8" class="dggi7c-box"/><text x="80" y="166" class="dggi7c-t" text-anchor="middle">High glucose</text>
  <rect x="10" y="196" width="140" height="42" rx="8" class="dggi7c-box"/><text x="80" y="222" class="dggi7c-t" text-anchor="middle">Stretch</text>
  <rect x="200" y="28" width="160" height="42" rx="8" class="dggi7c-box"/><text x="280" y="54" class="dggi7c-t" text-anchor="middle">I cell: CCK</text>
  <rect x="200" y="84" width="160" height="42" rx="8" class="dggi7c-box"/><text x="280" y="110" class="dggi7c-t" text-anchor="middle">S cell: secretin</text>
  <rect x="200" y="140" width="160" height="42" rx="8" class="dggi7c-box"/><text x="280" y="166" class="dggi7c-t" text-anchor="middle">K cell: GIP</text>
  <rect x="200" y="196" width="160" height="42" rx="8" class="dggi7c-box"/><text x="280" y="222" class="dggi7c-t" text-anchor="middle">Enterogastric reflex</text>
  <path d="M150,49 H190" class="dggi7c-l"/><polygon points="188,42 200,49 188,56" class="dggi7c-a"/>
  <path d="M150,105 H190" class="dggi7c-l"/><polygon points="188,98 200,105 188,112" class="dggi7c-a"/>
  <path d="M150,161 H190" class="dggi7c-l"/><polygon points="188,154 200,161 188,168" class="dggi7c-a"/>
  <path d="M150,217 H190" class="dggi7c-l"/><polygon points="188,210 200,217 188,224" class="dggi7c-a"/>
  <path d="M360,49 C400,49 395,133 438,133" class="dggi7c-l"/>
  <path d="M360,105 C400,105 395,133 438,133" class="dggi7c-l"/>
  <path d="M360,161 C400,161 395,133 438,133" class="dggi7c-l"/>
  <path d="M360,217 C400,217 395,133 438,133" class="dggi7c-l"/>
  <polygon points="436,125 450,133 436,141" class="dggi7c-a"/>
  <rect x="450" y="62" width="170" height="142" rx="12" class="dggi7c-res"/>
  <text x="535" y="98" class="dggi7c-t" text-anchor="middle">Sphincter tone UP</text>
  <text x="535" y="134" class="dggi7c-t" text-anchor="middle">Pump rate DOWN</text>
  <text x="535" y="170" class="dggi7c-t" text-anchor="middle">Emptying SLOWER</text>
</svg>`
};
