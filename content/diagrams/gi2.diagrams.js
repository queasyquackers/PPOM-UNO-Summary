window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi2-balance-loop"] = {
  title: "The balance loop and a faulty neck signal",
  caption: "Three senses feed the vestibular nuclear complex and cerebellum, which drive the eyes and postural muscles. In cervicogenic vertigo the neck part of the somatosensory signal is disturbed (dashed line). The brain compensates by relying more on the intact inputs, which is why sedating them slows recovery (Slides 3, 27, 36).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Vestibular, visual and somatosensory inputs flow to the vestibular nuclear complex and cerebellum, then to the eyes and postural muscles. The somatosensory signal from the neck is shown as disturbed.">
  <style>
    .dggi2a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi2a-ctr { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi2a-bad { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi2a-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi2a-t { font-size: 12.5px; text-anchor: middle; }
    .dggi2a-ok { fill: none; stroke: var(--dg-good); stroke-width: 3; stroke-dasharray: 10 6; animation: dggi2aflow 1.2s linear infinite; }
    .dggi2a-err { fill: none; stroke: var(--dg-warm); stroke-width: 3; stroke-dasharray: 3 9; animation: dggi2aflow 2.4s linear infinite; }
    .dggi2a-okh { fill: var(--dg-good); }
    .dggi2a-errh { fill: var(--dg-warm); }
    @keyframes dggi2aflow { from { stroke-dashoffset: 48 } to { stroke-dashoffset: 0 } }
  </style>
  <text x="90" y="22" class="dggi2a-h">1. Sense</text>
  <text x="335" y="22" class="dggi2a-h">2. Process</text>
  <text x="555" y="22" class="dggi2a-h">3. Respond</text>
  <rect x="10" y="36" width="160" height="56" rx="10" class="dggi2a-box"/>
  <text x="90" y="60" class="dggi2a-h">Vestibular</text><text x="90" y="79" class="dggi2a-t">inner ear</text>
  <rect x="10" y="108" width="160" height="56" rx="10" class="dggi2a-box"/>
  <text x="90" y="132" class="dggi2a-h">Visual</text><text x="90" y="151" class="dggi2a-t">eyes</text>
  <rect x="10" y="180" width="160" height="56" rx="10" class="dggi2a-bad"/>
  <text x="90" y="204" class="dggi2a-h">Somatosensory</text><text x="90" y="223" class="dggi2a-t">neck signal disturbed</text>
  <rect x="250" y="94" width="170" height="84" rx="12" class="dggi2a-ctr"/>
  <text x="335" y="124" class="dggi2a-h">Vestibular nuclear</text><text x="335" y="142" class="dggi2a-h">complex</text><text x="335" y="163" class="dggi2a-t">and cerebellum</text>
  <rect x="490" y="94" width="130" height="84" rx="10" class="dggi2a-box"/>
  <text x="555" y="131" class="dggi2a-h">Eyes and</text><text x="555" y="150" class="dggi2a-h">postural muscles</text>
  <path d="M 172 64 L 236 108" class="dggi2a-ok"/><polygon points="248,116 232,113 240,101" class="dggi2a-okh"/>
  <path d="M 172 136 L 234 136" class="dggi2a-ok"/><polygon points="248,136 234,129 234,143" class="dggi2a-okh"/>
  <path d="M 172 208 L 236 164" class="dggi2a-err"/><polygon points="248,156 240,171 232,159" class="dggi2a-errh"/>
  <path d="M 422 136 L 474 136" class="dggi2a-ok"/><polygon points="488,136 474,129 474,143" class="dggi2a-okh"/>
  <text x="405" y="214" class="dggi2a-t">One poor input: the brain relies more on the other two</text>
  <text x="405" y="236" class="dggi2a-t">Vestibular sedatives decrease input: slower compensation</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi2-otoconia-return"] = {
  title: "Repositioning returns otoconia to the vestibule",
  caption: "In BPPV, otoconia are displaced out of the vestibule and into a semicircular canal. Moving the head through a set sequence of positions lets the particles travel along the canal and back to the vestibule. A vestibular sedative leaves the particles where they are. Schematic of one canal, not to scale (Slides 22-23).",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="A looped semicircular canal opens at both ends into the vestibule. Displaced otoconia travel around the canal and back into the vestibule during particle repositioning.">
  <style>
    .dggi2b-wall { fill: none; stroke: var(--dg-line); stroke-width: 34; }
    .dggi2b-lumen { fill: none; stroke: var(--dg-panel); stroke-width: 28; }
    .dggi2b-vest { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 3; }
    .dggi2b-path { fill: none; stroke: var(--dg-good); stroke-width: 2.5; stroke-dasharray: 7 6; }
    .dggi2b-head { fill: var(--dg-good); }
    .dggi2b-start { fill: var(--dg-warm); }
    .dggi2b-end { fill: var(--dg-good); }
    .dggi2b-h { font-size: 15px; font-weight: 700; }
    .dggi2b-t { font-size: 13px; }
    .dggi2b-c { text-anchor: middle; }
    .dggi2b-mv { transform-origin: 170px 120px; animation: dggi2bturn 6s ease-in-out infinite; }
    @keyframes dggi2bturn { 0%,12% { transform: rotate(0deg); opacity: 1 } 75% { transform: rotate(-245deg); opacity: 1 } 90%,100% { transform: rotate(-245deg); opacity: 0 } }
  </style>
  <circle cx="170" cy="120" r="80" class="dggi2b-wall"/>
  <circle cx="170" cy="120" r="80" class="dggi2b-lumen"/>
  <ellipse cx="170" cy="210" rx="104" ry="42" class="dggi2b-vest"/>
  <path d="M 248 102 A 80 80 0 1 0 105 167" class="dggi2b-path"/>
  <polygon points="115,181 98,172 110,162" class="dggi2b-head"/>
  <g class="dggi2b-mv"><circle cx="244" cy="126" r="5" class="dggi2b-start"/><circle cx="253" cy="133" r="5" class="dggi2b-start"/><circle cx="243" cy="139" r="5" class="dggi2b-start"/></g>
  <circle cx="142" cy="204" r="5" class="dggi2b-end"/><circle cx="153" cy="198" r="5" class="dggi2b-end"/><circle cx="154" cy="210" r="5" class="dggi2b-end"/>
  <text x="170" y="236" class="dggi2b-h dggi2b-c">Vestibule</text>
  <text x="170" y="116" class="dggi2b-t dggi2b-c">semicircular</text><text x="170" y="133" class="dggi2b-t dggi2b-c">canal</text>
  <circle cx="330" cy="58" r="6" class="dggi2b-start"/><text x="346" y="63" class="dggi2b-h">Problem</text>
  <text x="346" y="83" class="dggi2b-t">Otoconia displaced into a canal</text>
  <line x1="318" y1="122" x2="338" y2="122" class="dggi2b-path"/><text x="346" y="127" class="dggi2b-h">Treatment</text>
  <text x="346" y="147" class="dggi2b-t">Head positions move particles along</text>
  <circle cx="330" cy="186" r="6" class="dggi2b-end"/><text x="346" y="191" class="dggi2b-h">Goal</text>
  <text x="346" y="211" class="dggi2b-t">Otoconia back in the vestibule</text>
</svg>`
};
