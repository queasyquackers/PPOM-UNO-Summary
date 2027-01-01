window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi50-four-causes"] = {
  title: "Four ways to starve the small bowel",
  caption: "Each column shows an artery bringing blood down to the bowel and a vein carrying it away. An embolus lodges suddenly in a healthy artery; a thrombosis closes an artery already narrowed by plaque at its origin; a venous clot stops drainage while the artery stays open; nonocclusive ischemia has no clot, only severe constriction. Percentages are the shares of acute mesenteric ischemia given in the lecture. The drawing is schematic, not anatomic.",
  svg: `<svg viewBox="0 0 640 312" role="img" aria-label="Four columns, each with an artery going down to the bowel and a vein coming back up. Embolism: a clot from the heart lodges in the artery. Thrombosis: a clot forms on plaque at the artery origin. Venous thrombosis: the artery is open but a clot blocks the vein. Nonocclusive: both vessels are open but the artery is tightly constricted.">
  <style>
    .dggi50a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi50a-s { font-size: 11px; text-anchor: middle; }
    .dggi50a-art { stroke: var(--dg-warm); stroke-width: 15; opacity: .28; fill: none; }
    .dggi50a-thin { stroke-width: 6; }
    .dggi50a-vein { stroke: var(--dg-cool); stroke-width: 15; opacity: .22; fill: none; }
    .dggi50a-flow { stroke: var(--dg-ink); stroke-width: 4; stroke-dasharray: 3 15; stroke-linecap: round; fill: none; animation: dggi50aflow 1.1s linear infinite; }
    .dggi50a-slow { animation-duration: 3.6s; }
    .dggi50a-trickle { stroke: var(--dg-ink); stroke-width: 2.5; stroke-dasharray: 2 34; stroke-linecap: round; fill: none; animation: dggi50atrickle 3.6s linear infinite; }
    .dggi50a-clot { fill: var(--dg-ink); }
    .dggi50a-plaque { fill: var(--dg-muted); }
    .dggi50a-drop { animation: dggi50adrop 4s ease-in infinite; }
    .dggi50a-grow { transform-box: fill-box; transform-origin: center; animation: dggi50agrow 4s ease-out infinite; }
    .dggi50a-sq { stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi50a-sqh { fill: var(--dg-accent); }
    .dggi50a-gut { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi50a-div { stroke: var(--dg-line); stroke-width: 1; }
    @keyframes dggi50aflow { from { stroke-dashoffset: 18 } to { stroke-dashoffset: 0 } }
    @keyframes dggi50atrickle { from { stroke-dashoffset: 36 } to { stroke-dashoffset: 0 } }
    @keyframes dggi50adrop { 0% { transform: translateY(-74px) } 35% { transform: translateY(0) } 100% { transform: translateY(0) } }
    @keyframes dggi50agrow { 0% { transform: scale(.3) } 50% { transform: scale(1) } 100% { transform: scale(1) } }
  </style>
  <path d="M160 12 V290 M320 12 V290 M480 12 V290" class="dggi50a-div"/>
  <text x="80" y="22" class="dggi50a-t">SMA embolism</text>
  <text x="80" y="38" class="dggi50a-s">50%</text>
  <path d="M56 52 V206" class="dggi50a-art"/>
  <path d="M104 206 V52" class="dggi50a-vein"/>
  <path d="M56 52 V120" class="dggi50a-flow"/>
  <circle cx="56" cy="130" r="8" class="dggi50a-clot dggi50a-drop"/>
  <rect x="26" y="206" width="108" height="36" rx="16" class="dggi50a-gut"/>
  <text x="80" y="229" class="dggi50a-s">bowel</text>
  <text x="80" y="264" class="dggi50a-s">abrupt onset</text>
  <text x="80" y="280" class="dggi50a-s">clot from left heart</text>
  <text x="240" y="22" class="dggi50a-t">SMA thrombosis</text>
  <text x="240" y="38" class="dggi50a-s">15-20%</text>
  <path d="M216 52 V206" class="dggi50a-art"/>
  <path d="M264 206 V52" class="dggi50a-vein"/>
  <path d="M208 54 q9 14 0 30 z M224 54 q-9 14 0 30 z" class="dggi50a-plaque"/>
  <circle cx="216" cy="69" r="5" class="dggi50a-clot dggi50a-grow"/>
  <rect x="186" y="206" width="108" height="36" rx="16" class="dggi50a-gut"/>
  <text x="240" y="229" class="dggi50a-s">bowel</text>
  <text x="240" y="264" class="dggi50a-s">more gradual</text>
  <text x="240" y="280" class="dggi50a-s">plaque at the origin</text>
  <text x="400" y="22" class="dggi50a-t">Venous thrombosis</text>
  <text x="400" y="38" class="dggi50a-s">5-10%</text>
  <path d="M376 52 V206" class="dggi50a-art"/>
  <path d="M424 206 V52" class="dggi50a-vein"/>
  <path d="M376 52 V206" class="dggi50a-flow dggi50a-slow"/>
  <circle cx="424" cy="118" r="8" class="dggi50a-clot dggi50a-grow"/>
  <path d="M424 206 V132" class="dggi50a-flow dggi50a-slow"/>
  <rect x="346" y="206" width="108" height="36" rx="16" class="dggi50a-gut"/>
  <text x="400" y="229" class="dggi50a-s">bowel</text>
  <text x="400" y="264" class="dggi50a-s">hypercoagulable</text>
  <text x="400" y="280" class="dggi50a-s">drainage is blocked</text>
  <text x="560" y="22" class="dggi50a-t">Nonocclusive</text>
  <text x="560" y="38" class="dggi50a-s">20-25%</text>
  <path d="M536 52 V206" class="dggi50a-art dggi50a-thin"/>
  <path d="M584 206 V52" class="dggi50a-vein"/>
  <path d="M536 52 V206" class="dggi50a-trickle"/>
  <path d="M514 110 h12 M514 150 h12 M558 110 h-12 M558 150 h-12" class="dggi50a-sq"/>
  <path d="M530 110 l-7 -4 v8 z M530 150 l-7 -4 v8 z M542 110 l7 -4 v8 z M542 150 l7 -4 v8 z" class="dggi50a-sqh"/>
  <rect x="506" y="206" width="108" height="36" rx="16" class="dggi50a-gut"/>
  <text x="560" y="229" class="dggi50a-s">bowel</text>
  <text x="560" y="264" class="dggi50a-s">critically ill</text>
  <text x="560" y="280" class="dggi50a-s">open but constricted</text>
  <text x="320" y="304" class="dggi50a-s">In each column: artery (flow down) on the left, vein (flow up) on the right</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi50-meal-demand"] = {
  title: "Intestinal angina: why eating hurts",
  caption: "Narrowed arteries put a ceiling on supply. At rest demand stays under that ceiling, so the bowel survives. A meal pushes demand above it about 30 minutes later, and pain lasts until demand falls again, 1 to 3 hours. The times come from the lecture; the curve heights are schematic.",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Graph of intestinal blood flow over time. Maximum supply through narrowed arteries is a flat line. Demand sits below it at rest, rises after a meal, crosses above the supply line 30 minutes later and falls back below it. Pain occurs while demand is above supply and lasts 1 to 3 hours.">
  <style>
    .dggi50b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi50b-s { font-size: 11px; text-anchor: middle; }
    .dggi50b-l { font-size: 12px; font-weight: 700; }
    .dggi50b-ax { stroke: var(--dg-muted); stroke-width: 1.5; fill: none; }
    .dggi50b-tick { stroke: var(--dg-line); stroke-width: 1.5; stroke-dasharray: 4 4; }
    .dggi50b-sup { stroke: var(--dg-cool); stroke-width: 3; }
    .dggi50b-dem { stroke: var(--dg-accent); stroke-width: 3.5; fill: none; }
    .dggi50b-pain { fill: var(--dg-warm); opacity: .3; animation: dggi50bpulse 2.4s ease-in-out infinite; }
    .dggi50b-br { stroke: var(--dg-warm); stroke-width: 2; fill: none; }
    .dggi50b-head { stroke: var(--dg-ink); stroke-width: 2; animation: dggi50bhead 9s linear infinite; }
    @keyframes dggi50bpulse { 0% { opacity: .2 } 50% { opacity: .5 } 100% { opacity: .2 } }
    @keyframes dggi50bhead { from { transform: translateX(0) } to { transform: translateX(550px) } }
  </style>
  <path d="M50 40 V224 H610" class="dggi50b-ax"/>
  <path d="M150 50 V224 M205 50 V224" class="dggi50b-tick"/>
  <path d="M205 130 C225 95 260 70 310 70 C370 70 400 110 425 130 Z" class="dggi50b-pain"/>
  <path d="M50 130 H610" class="dggi50b-sup"/>
  <path d="M50 200 H150 C180 200 190 150 205 130 C225 95 260 70 310 70 C370 70 400 110 425 130 C460 160 500 200 600 200" class="dggi50b-dem"/>
  <path d="M50 44 V224" class="dggi50b-head"/>
  <text x="314" y="107" class="dggi50b-t">PAIN</text>
  <text x="314" y="122" class="dggi50b-s">demand above supply</text>
  <text x="606" y="105" text-anchor="end" class="dggi50b-l">supply limit of</text>
  <text x="606" y="120" text-anchor="end" class="dggi50b-l">narrowed arteries</text>
  <text x="606" y="190" text-anchor="end" class="dggi50b-l">demand</text>
  <text x="100" y="166" class="dggi50b-s">at rest:</text>
  <text x="100" y="181" class="dggi50b-s">supply is enough</text>
  <text x="150" y="242" class="dggi50b-s">meal</text>
  <text x="213" y="242" class="dggi50b-s">30 min</text>
  <path d="M205 254 V262 H425 V254" class="dggi50b-br"/>
  <text x="315" y="280" class="dggi50b-s">pain lasts 1-3 hours</text>
  <text x="590" y="242" class="dggi50b-s">time</text>
  <text x="54" y="32" class="dggi50b-l">Intestinal blood flow</text>
</svg>`
};

