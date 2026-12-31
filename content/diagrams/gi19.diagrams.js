window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi19-venous-route"] = {
  title: "Where the blood goes, and where the hands go",
  caption: "Schematic side view, face to the right, not to scale. The superior sagittal, straight and occipital sinuses meet at the confluence, which lies inside the inion. Blood then runs through the transverse and sigmoid sinuses to the jugular foramen. Open the exit first, then treat the contacts listed on the right (Slides 6, 10, 16-20).",
  svg: `<svg viewBox="0 0 660 310" role="img" aria-label="Side view of the dural venous sinuses. The superior sagittal sinus, straight sinus and occipital sinus drain to the confluence of sinuses, then blood flows through the transverse and sigmoid sinuses to the jugular foramen. A list on the right gives the treatment order.">
  <style>
    .dggi19a-skull { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 3; }
    .dggi19a-v { fill: none; stroke: var(--dg-cool); stroke-width: 9; stroke-linecap: round; opacity: .35; }
    .dggi19a-f { fill: none; stroke: var(--dg-cool); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 2 14; animation: dggi19aflow 1.6s linear infinite; }
    .dggi19a-h { fill: var(--dg-cool); }
    .dggi19a-c { fill: var(--dg-accent); }
    .dggi19a-x { fill: none; stroke: var(--dg-good); stroke-width: 4; }
    .dggi19a-b { font-size: 13px; font-weight: 700; }
    .dggi19a-t { font-size: 12.5px; }
    @keyframes dggi19aflow { from { stroke-dashoffset: 32 } to { stroke-dashoffset: 0 } }
  </style>
  <path d="M 62 170 C 40 60 140 26 222 26 C 320 26 384 80 380 150 L 384 188 L 350 214 L 236 224 L 120 252 C 84 240 68 206 62 170 Z" class="dggi19a-skull"/>
  <path d="M 366 128 C 344 58 280 42 222 42 C 150 42 72 76 78 168" class="dggi19a-v"/>
  <path d="M 366 128 C 344 58 280 42 222 42 C 150 42 72 76 78 168" class="dggi19a-f"/>
  <path d="M 312 132 C 290 92 220 86 176 124" class="dggi19a-v"/>
  <path d="M 312 132 C 290 92 220 86 176 124" class="dggi19a-f"/>
  <path d="M 176 124 L 82 168" class="dggi19a-v"/><path d="M 176 124 L 82 168" class="dggi19a-f"/>
  <path d="M 116 234 L 82 176" class="dggi19a-v"/><path d="M 116 234 L 82 176" class="dggi19a-f"/>
  <path d="M 84 172 L 200 180" class="dggi19a-v"/><path d="M 84 172 L 200 180" class="dggi19a-f"/>
  <path d="M 200 180 C 224 184 214 206 226 224 L 226 262" class="dggi19a-v"/><path d="M 200 180 C 224 184 214 206 226 224 L 226 262" class="dggi19a-f"/>
  <polygon points="226,280 217,262 235,262" class="dggi19a-h"/>
  <circle cx="80" cy="171" r="11" class="dggi19a-c"/>
  <ellipse cx="226" cy="230" rx="17" ry="7" class="dggi19a-x"/>
  <text x="168" y="64" class="dggi19a-t">Superior sagittal</text>
  <text x="204" y="130" class="dggi19a-t">Inferior sagittal</text>
  <text x="132" y="160" class="dggi19a-t">Straight</text>
  <text x="122" y="196" class="dggi19a-t">Transverse</text>
  <text x="232" y="204" class="dggi19a-t">Sigmoid</text>
  <text x="122" y="222" class="dggi19a-t">Occipital</text>
  <text x="250" y="246" class="dggi19a-b">Jugular foramen</text>
  <text x="244" y="272" class="dggi19a-t">to neck and thoracic inlet</text>
  <text x="4" y="276" class="dggi19a-b">Confluence (inion)</text>
  <path d="M 50 262 L 74 184" stroke="var(--dg-muted)" stroke-width="1.5" fill="none"/>
  <text x="424" y="34" class="dggi19a-b">First: open the exit</text>
  <text x="424" y="54" class="dggi19a-t">Thoracic inlet, neck, OA joint</text>
  <text x="424" y="72" class="dggi19a-t">V-spread the OM suture</text>
  <text x="424" y="104" class="dggi19a-b">Then: back of the head</text>
  <text x="424" y="124" class="dggi19a-t">Transverse: superior nuchal line</text>
  <text x="424" y="142" class="dggi19a-t">Confluence: inion</text>
  <text x="424" y="160" class="dggi19a-t">Occipital: midline below inion</text>
  <text x="424" y="192" class="dggi19a-b">Last: move forward</text>
  <text x="424" y="212" class="dggi19a-t">Lambda to bregma: crossed thumbs</text>
  <text x="424" y="230" class="dggi19a-t">Bregma to brow: paired fingers</text>
  <text x="424" y="262" class="dggi19a-b">At every contact</text>
  <text x="424" y="282" class="dggi19a-t">Wait for softening on both sides</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi19-core-link-motion"] = {
  title: "Craniosacral breathing: which way the sacral base goes",
  caption: "Side view, front of the body to the left. The dashed outline is neutral. In inhalation the midline cranial bones flex and the sacral base moves posteriorly. In exhalation both reverse. The spinal dura joins the two ends, so a sacrum that is stuck can affect the head. Movement is exaggerated so that you can see it (Slides 24, 34, 35).",
  svg: `<svg viewBox="0 0 640 316" role="img" aria-label="Two panels. During inhalation the midline cranial bones flex and the sacral base rotates posteriorly around an axis at S2. During exhalation the midline bones extend and the sacral base rotates anteriorly.">
  <style>
    .dggi19b-p { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi19b-head { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi19b-dura { fill: none; stroke: var(--dg-accent); stroke-width: 6; stroke-linecap: round; }
    .dggi19b-n { fill: none; stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi19b-s { stroke: var(--dg-ink); stroke-width: 2; fill: var(--dg-line); }
    .dggi19b-ax { fill: var(--dg-ink); }
    .dggi19b-in { fill: var(--dg-cool); stroke: var(--dg-cool); }
    .dggi19b-ex { fill: var(--dg-warm); stroke: var(--dg-warm); }
    .dggi19b-b { font-size: 14px; font-weight: 700; }
    .dggi19b-t { font-size: 12.5px; }
    .dggi19b-m1 { transform: rotate(14deg); transform-origin: 112px 226px; animation: dggi19bin 5s ease-in-out infinite; }
    .dggi19b-m2 { transform: rotate(-14deg); transform-origin: 432px 226px; animation: dggi19bex 5s ease-in-out infinite; }
    @keyframes dggi19bin { 0%,100% { transform: rotate(0deg) } 45%,65% { transform: rotate(14deg) } }
    @keyframes dggi19bex { 0%,100% { transform: rotate(0deg) } 45%,65% { transform: rotate(-14deg) } }
  </style>
  <rect x="6" y="6" width="304" height="304" rx="12" class="dggi19b-p"/>
  <rect x="330" y="6" width="304" height="304" rx="12" class="dggi19b-p"/>
  <text x="20" y="30" class="dggi19b-b">Inhalation</text>
  <text x="344" y="30" class="dggi19b-b">Exhalation</text>
  <ellipse cx="104" cy="76" rx="44" ry="32" class="dggi19b-head"/>
  <ellipse cx="424" cy="76" rx="44" ry="32" class="dggi19b-head"/>
  <text x="156" y="70" class="dggi19b-t">Midline cranial bones:</text><text x="156" y="88" class="dggi19b-b">flexion</text>
  <text x="476" y="70" class="dggi19b-t">Midline cranial bones:</text><text x="476" y="88" class="dggi19b-b">extension</text>
  <path d="M 112 108 C 104 140 120 170 112 222" class="dggi19b-dura"/>
  <path d="M 432 108 C 424 140 440 170 432 222" class="dggi19b-dura"/>
  <text x="128" y="142" class="dggi19b-t">Spinal dura (core-link)</text>
  <text x="448" y="142" class="dggi19b-t">Spinal dura (core-link)</text>
  <path d="M 84 192 L 134 184 C 142 220 138 256 116 290 C 112 256 100 220 84 192 Z" class="dggi19b-n"/>
  <path d="M 404 192 L 454 184 C 462 220 458 256 436 290 C 432 256 420 220 404 192 Z" class="dggi19b-n"/>
  <g class="dggi19b-m1"><path d="M 84 192 L 134 184 C 142 220 138 256 116 290 C 112 256 100 220 84 192 Z" class="dggi19b-s"/></g>
  <g class="dggi19b-m2"><path d="M 404 192 L 454 184 C 462 220 458 256 436 290 C 432 256 420 220 404 192 Z" class="dggi19b-s"/></g>
  <circle cx="112" cy="226" r="5" class="dggi19b-ax"/><circle cx="432" cy="226" r="5" class="dggi19b-ax"/>
  <line x1="104" y1="172" x2="146" y2="172" stroke-width="4" class="dggi19b-in"/><polygon points="160,172 144,164 144,180" class="dggi19b-in"/>
  <line x1="438" y1="172" x2="396" y2="172" stroke-width="4" class="dggi19b-ex"/><polygon points="382,172 398,164 398,180" class="dggi19b-ex"/>
  <text x="170" y="177" class="dggi19b-b">Base posterior</text>
  <text x="466" y="177" class="dggi19b-b">Base anterior</text>
  <text x="156" y="231" class="dggi19b-t">Axis near S2</text>
  <text x="476" y="231" class="dggi19b-t">Axis near S2</text>
  <text x="156" y="262" class="dggi19b-t">Innominates:</text><text x="156" y="279" class="dggi19b-t">external rotation</text>
  <text x="476" y="262" class="dggi19b-t">Innominates:</text><text x="476" y="279" class="dggi19b-t">internal rotation</text>
  <text x="20" y="302" class="dggi19b-t">Front</text><text x="344" y="302" class="dggi19b-t">Front</text>
</svg>`
};
