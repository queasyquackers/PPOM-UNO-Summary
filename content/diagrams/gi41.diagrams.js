window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi41-surfactant"] = {
  title: "Why surfactant keeps alveoli open",
  caption: "Both sacs breathe in and out together. With DPPC surfactant, surface tension is low, so the sac shrinks on expiration but stays open. Without it, the sac collapses and needs about ten times the normal pressure to re-inflate (Slide 16). Dashed outlines mark full inflation.",
  svg: `<svg viewBox="0 0 620 280" role="img" aria-label="Two alveoli side by side. The one with surfactant gets smaller on expiration but stays open and re-inflates with little pressure. The one without surfactant collapses almost completely on expiration and needs about ten times the normal pressure to re-inflate.">
  <style>
    .dggi41a-t { font-size: 15px; font-weight: 700; text-anchor: middle; }
    .dggi41a-s { font-size: 12.5px; text-anchor: middle; }
    .dggi41a-full { fill: none; stroke: var(--dg-line); stroke-width: 2; stroke-dasharray: 5 5; }
    .dggi41a-ok { fill: var(--dg-panel); stroke: var(--dg-good); stroke-width: 5; transform-origin: 155px 125px; transform: scale(.68); animation: dggi41aok 5s ease-in-out infinite; }
    .dggi41a-bad { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 5; transform-origin: 465px 125px; transform: scale(.2); animation: dggi41abad 5s ease-in-out infinite; }
    .dggi41a-div { stroke: var(--dg-line); stroke-width: 1.5; }
    @keyframes dggi41aok { 0%,100% { transform: scale(.68) } 50% { transform: scale(1) } }
    @keyframes dggi41abad { 0%,25%,100% { transform: scale(.2) } 60% { transform: scale(1) } 80% { transform: scale(.2) } }
  </style>
  <text x="155" y="24" class="dggi41a-t">With surfactant</text>
  <text x="465" y="24" class="dggi41a-t">Without surfactant</text>
  <line x1="310" y1="12" x2="310" y2="268" class="dggi41a-div"/>
  <circle cx="155" cy="125" r="76" class="dggi41a-full"/>
  <circle cx="465" cy="125" r="76" class="dggi41a-full"/>
  <circle cx="155" cy="125" r="73" class="dggi41a-ok"/>
  <circle cx="465" cy="125" r="73" class="dggi41a-bad"/>
  <text x="155" y="226" class="dggi41a-s">Surface tension low</text>
  <text x="155" y="245" class="dggi41a-s">Stays open on expiration</text>
  <text x="155" y="264" class="dggi41a-s">Little pressure to re-inflate</text>
  <text x="465" y="226" class="dggi41a-s">Surface tension high</text>
  <text x="465" y="245" class="dggi41a-s">Collapses on expiration</text>
  <text x="465" y="264" class="dggi41a-s">About 10 times the pressure</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi41-blocks"] = {
  title: "Where each sphingolipidosis blocks the chain",
  caption: "Breakdown flows toward ceramide and then sphingosine. Each bar is a missing enzyme, and the lipid just before the bar accumulates. Sandhoff disease blocks two places, which is why both GM2 and globoside rise. Based on Slides 38 and 39.",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Map of lysosomal sphingolipid breakdown. GM1 becomes GM2, GM3, lactosylceramide, glucocerebroside, ceramide and then sphingosine. Globoside joins at lactosylceramide through globotriaosylceramide. Galactocerebroside and sphingomyelin both feed into ceramide. Bars mark the blocked step in GM1 gangliosidosis, Tay-Sachs, Sandhoff, Fabry, Gaucher, Krabbe, Niemann-Pick and Farber diseases.">
  <style>
    .dggi41b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi41b-n { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .lecture-diagram svg .dggi41b-d { font-size: 12.5px; font-weight: 700; fill: var(--dg-warm); }
    .dggi41b-base { stroke: var(--dg-line); stroke-width: 3; }
    .dggi41b-flow { stroke: var(--dg-cool); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 2 10; animation: dggi41bflow 1.4s linear infinite; }
    .dggi41b-head { fill: var(--dg-cool); }
    .dggi41b-blk { fill: var(--dg-warm); animation: dggi41bpulse 2.6s ease-in-out infinite; }
    @keyframes dggi41bflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi41bpulse { 0%,100% { opacity: 1 } 50% { opacity: .55 } }
  </style>
  <line x1="300" y1="36" x2="300" y2="54" class="dggi41b-base"/><line x1="300" y1="36" x2="300" y2="54" class="dggi41b-flow"/>
  <polygon points="300,54 305.0,47.0 295.0,47.0" class="dggi41b-head"/>
  <line x1="300" y1="78" x2="300" y2="96" class="dggi41b-base"/><line x1="300" y1="78" x2="300" y2="96" class="dggi41b-flow"/>
  <polygon points="300,96 305.0,89.0 295.0,89.0" class="dggi41b-head"/>
  <line x1="300" y1="120" x2="300" y2="138" class="dggi41b-base"/><line x1="300" y1="120" x2="300" y2="138" class="dggi41b-flow"/>
  <polygon points="300,138 305.0,131.0 295.0,131.0" class="dggi41b-head"/>
  <line x1="300" y1="162" x2="300" y2="180" class="dggi41b-base"/><line x1="300" y1="162" x2="300" y2="180" class="dggi41b-flow"/>
  <polygon points="300,180 305.0,173.0 295.0,173.0" class="dggi41b-head"/>
  <line x1="300" y1="204" x2="300" y2="230" class="dggi41b-base"/><line x1="300" y1="204" x2="300" y2="230" class="dggi41b-flow"/>
  <polygon points="300,230 305.0,223.0 295.0,223.0" class="dggi41b-head"/>
  <line x1="300" y1="254" x2="300" y2="278" class="dggi41b-base"/><line x1="300" y1="254" x2="300" y2="278" class="dggi41b-flow"/>
  <polygon points="300,278 305.0,271.0 295.0,271.0" class="dggi41b-head"/>
  <line x1="497" y1="66" x2="497" y2="96" class="dggi41b-base"/><line x1="497" y1="66" x2="497" y2="96" class="dggi41b-flow"/>
  <polygon points="497,96 502.0,89.0 492.0,89.0" class="dggi41b-head"/>
  <line x1="497" y1="120" x2="362" y2="146" class="dggi41b-base"/><line x1="497" y1="120" x2="362" y2="146" class="dggi41b-flow"/>
  <polygon points="362,146 369.8,149.6 367.9,139.8" class="dggi41b-head"/>
  <line x1="150" y1="242" x2="258" y2="242" class="dggi41b-base"/><line x1="150" y1="242" x2="258" y2="242" class="dggi41b-flow"/>
  <polygon points="258,242 251.0,237.0 251.0,247.0" class="dggi41b-head"/>
  <line x1="462" y1="242" x2="342" y2="242" class="dggi41b-base"/><line x1="462" y1="242" x2="342" y2="242" class="dggi41b-flow"/>
  <polygon points="342,242 349.0,247.0 349.0,237.0" class="dggi41b-head"/>
  <rect x="258" y="12" width="84" height="24" rx="7" class="dggi41b-box"/><text x="300" y="28" class="dggi41b-n">GM1</text>
  <rect x="258" y="54" width="84" height="24" rx="7" class="dggi41b-box"/><text x="300" y="70" class="dggi41b-n">GM2</text>
  <rect x="258" y="96" width="84" height="24" rx="7" class="dggi41b-box"/><text x="300" y="112" class="dggi41b-n">GM3</text>
  <rect x="238" y="138" width="124" height="24" rx="7" class="dggi41b-box"/><text x="300" y="154" class="dggi41b-n">Lactosylceramide</text>
  <rect x="238" y="180" width="124" height="24" rx="7" class="dggi41b-box"/><text x="300" y="196" class="dggi41b-n">Glucocerebroside</text>
  <rect x="258" y="230" width="84" height="24" rx="7" class="dggi41b-box"/><text x="300" y="246" class="dggi41b-n">Ceramide</text>
  <rect x="238" y="278" width="124" height="24" rx="7" class="dggi41b-box"/><text x="300" y="294" class="dggi41b-n">Sphingosine</text>
  <rect x="452" y="42" width="90" height="24" rx="7" class="dggi41b-box"/><text x="497" y="58" class="dggi41b-n">Globoside</text>
  <rect x="432" y="96" width="130" height="24" rx="7" class="dggi41b-box"/><text x="497" y="112" class="dggi41b-n">Globotriaosyl-Cer</text>
  <rect x="25" y="230" width="126" height="24" rx="7" class="dggi41b-box"/><text x="88" y="246" class="dggi41b-n">Galactocerebroside</text>
  <rect x="462" y="230" width="116" height="24" rx="7" class="dggi41b-box"/><text x="520" y="246" class="dggi41b-n">Sphingomyelin</text>
  <rect x="285" y="37" width="30" height="8" rx="2" class="dggi41b-blk"/>
  <text x="278" y="46" class="dggi41b-d" text-anchor="end">GM1 gangliosidosis</text>
  <rect x="285" y="79" width="30" height="8" rx="2" class="dggi41b-blk"/>
  <text x="278" y="88" class="dggi41b-d" text-anchor="end">Tay-Sachs, Sandhoff</text>
  <rect x="482" y="77" width="30" height="8" rx="2" class="dggi41b-blk"/>
  <text x="518" y="85" class="dggi41b-d" text-anchor="start">Sandhoff</text>
  <rect x="426" y="119" width="8" height="26" rx="2" class="dggi41b-blk"/>
  <text x="446" y="146" class="dggi41b-d" text-anchor="start">Fabry</text>
  <rect x="285" y="213" width="30" height="8" rx="2" class="dggi41b-blk"/>
  <text x="278" y="221" class="dggi41b-d" text-anchor="end">Gaucher</text>
  <rect x="285" y="262" width="30" height="8" rx="2" class="dggi41b-blk"/>
  <text x="278" y="270" class="dggi41b-d" text-anchor="end">Farber</text>
  <rect x="199" y="229" width="8" height="26" rx="2" class="dggi41b-blk"/>
  <text x="186" y="225" class="dggi41b-d" text-anchor="middle">Krabbe</text>
  <rect x="398" y="229" width="8" height="26" rx="2" class="dggi41b-blk"/>
  <text x="402" y="225" class="dggi41b-d" text-anchor="middle">Niemann-Pick</text>
</svg>`
};
