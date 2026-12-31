window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi1-v2-tension"] = {
  title: "V2 and the palatine tension regulator",
  caption: "V2 seen from above: it leaves the foramen rotundum, turns laterally, then turns forward again in the orbital floor. When the maxilla moves outward (external rotation) the nerve is pulled taut and the palatine at the first turn gives slack; when it moves back inward (internal rotation) the nerve goes slack and the palatine takes it up. If the palatine is stuck, friction and inflammation follow. Schematic, not to scale (Slide 22).",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="Two panels showing the double bend of the maxillary nerve with the palatine at the first turn. Left: the maxilla widens in external rotation, the maxillary nerve is taut and the palatine gives slack. Right: the maxilla narrows in internal rotation, the nerve is slack and the palatine takes up slack.">
  <style>
    .dggi1a-panel { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi1a-h { font-size: 15px; font-weight: 700; }
    .dggi1a-t { font-size: 12.5px; }
    .dggi1a-m { font-size: 12px; fill: var(--dg-muted); }
    .dggi1a-taut { fill: none; stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; animation: dggi1aglow 4s ease-in-out infinite; }
    .dggi1a-slack { fill: none; stroke: var(--dg-cool); stroke-width: 4; stroke-linecap: round; animation: dggi1aglow 4s ease-in-out infinite 2s; }
    .dggi1a-pal { fill: var(--dg-accent); }
    .dggi1a-give { animation: dggi1agive 4s ease-in-out infinite; }
    .dggi1a-take { animation: dggi1atake 4s ease-in-out infinite 2s; }
    .dggi1a-ar { stroke: var(--dg-ink); stroke-width: 2.5; fill: none; }
    .dggi1a-ah { fill: var(--dg-ink); }
    @keyframes dggi1aglow { 0%,100% { opacity: .6 } 50% { opacity: 1 } }
    @keyframes dggi1agive { 0%,100% { transform: translate(0, 0) } 50% { transform: translate(-6px, 6px) } }
    @keyframes dggi1atake { 0%,100% { transform: translate(0, 0) } 50% { transform: translate(6px, -6px) } }
  </style>
  <rect x="10" y="10" width="292" height="250" rx="12" class="dggi1a-panel"/>
  <rect x="318" y="10" width="292" height="250" rx="12" class="dggi1a-panel"/>
  <text x="26" y="36" class="dggi1a-h">External rotation</text>
  <text x="26" y="56" class="dggi1a-t">Maxilla widens</text>
  <text x="26" y="88" class="dggi1a-m">foramen rotundum</text>
  <path d="M 40 104 L 98 104 Q 112 104 112 118 L 112 146 Q 112 160 126 160 L 280 160" class="dggi1a-taut"/>
  <circle cx="98" cy="118" r="10" class="dggi1a-pal dggi1a-give"/>
  <text x="30" y="146" class="dggi1a-t">palatine</text>
  <text x="186" y="144" class="dggi1a-m">infraorbital exit</text>
  <line x1="200" y1="170" x2="200" y2="186" class="dggi1a-ar"/><polygon points="194,186 200,198 206,186" class="dggi1a-ah"/>
  <text x="216" y="190" class="dggi1a-t">outward</text>
  <text x="26" y="216" class="dggi1a-h">V2 pulled taut</text>
  <text x="26" y="238" class="dggi1a-t">Palatine gives a little slack</text>
  <text x="334" y="36" class="dggi1a-h">Internal rotation</text>
  <text x="334" y="56" class="dggi1a-t">Maxilla narrows</text>
  <text x="334" y="88" class="dggi1a-m">foramen rotundum</text>
  <path d="M 348 104 C 366 94 384 112 404 100 C 426 88 438 110 424 128 C 410 146 428 166 446 157 S 482 148 502 160 S 552 168 588 160" class="dggi1a-slack"/>
  <circle cx="402" cy="124" r="10" class="dggi1a-pal dggi1a-take"/>
  <text x="338" y="146" class="dggi1a-t">palatine</text>
  <text x="494" y="144" class="dggi1a-m">infraorbital exit</text>
  <line x1="508" y1="198" x2="508" y2="184" class="dggi1a-ar"/><polygon points="502,184 508,172 514,184" class="dggi1a-ah"/>
  <text x="524" y="190" class="dggi1a-t">inward</text>
  <text x="334" y="216" class="dggi1a-h">V2 goes slack</text>
  <text x="334" y="238" class="dggi1a-t">Palatine takes up the slack</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi1-vestibular-mismatch"] = {
  title: "One stuck temporal bone, two mismatched signals",
  caption: "The vestibular nucleus compares right and left. When both temporal bones move together the inputs match. When one stops moving, its signal stays static while the other keeps changing, so the comparison keeps shifting and the patient feels off balance (Slides 28-30). Movements are exaggerated for visibility.",
  svg: `<svg viewBox="0 0 620 250" role="img" aria-label="Left panel: both temporal bones move and send matched input to the vestibular nucleus. Right panel: one temporal bone moves and the other is restricted, sending mismatched input that produces dizziness.">
  <style>
    .dggi1b-panel { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi1b-h { font-size: 15px; font-weight: 700; }
    .dggi1b-t { font-size: 12.5px; text-anchor: middle; }
    .dggi1b-mv { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 3; }
    .dggi1b-st { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 3; stroke-dasharray: 5 4; }
    .dggi1b-nuc { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi1b-ln { stroke: var(--dg-muted); stroke-width: 2; }
    .dggi1b-l { animation: dggi1bl 3s ease-in-out infinite; }
    .dggi1b-r { animation: dggi1br 3s ease-in-out infinite; }
    @keyframes dggi1bl { 0%,100% { transform: translateX(0) } 50% { transform: translateX(-8px) } }
    @keyframes dggi1br { 0%,100% { transform: translateX(0) } 50% { transform: translateX(8px) } }
  </style>
  <rect x="10" y="10" width="292" height="230" rx="12" class="dggi1b-panel"/>
  <rect x="318" y="10" width="292" height="230" rx="12" class="dggi1b-panel"/>
  <text x="26" y="36" class="dggi1b-h">Symmetric motion</text>
  <line x1="80" y1="110" x2="140" y2="166" class="dggi1b-ln"/><line x1="232" y1="110" x2="172" y2="166" class="dggi1b-ln"/>
  <g class="dggi1b-l"><ellipse cx="80" cy="86" rx="44" ry="26" class="dggi1b-mv"/><text x="80" y="90" class="dggi1b-t">moving</text></g>
  <g class="dggi1b-r"><ellipse cx="232" cy="86" rx="44" ry="26" class="dggi1b-mv"/><text x="232" y="90" class="dggi1b-t">moving</text></g>
  <rect x="86" y="162" width="140" height="28" rx="8" class="dggi1b-nuc"/><text x="156" y="181" class="dggi1b-t">Vestibular nucleus</text>
  <text x="156" y="218" class="dggi1b-t">Inputs match: balanced</text>
  <text x="334" y="36" class="dggi1b-h">One side restricted</text>
  <line x1="388" y1="110" x2="448" y2="166" class="dggi1b-ln"/><line x1="540" y1="110" x2="480" y2="166" class="dggi1b-ln"/>
  <g class="dggi1b-l"><ellipse cx="388" cy="86" rx="44" ry="26" class="dggi1b-mv"/><text x="388" y="90" class="dggi1b-t">moving</text></g>
  <ellipse cx="540" cy="86" rx="44" ry="26" class="dggi1b-st"/><text x="540" y="90" class="dggi1b-t">static</text>
  <rect x="394" y="162" width="140" height="28" rx="8" class="dggi1b-nuc"/><text x="464" y="181" class="dggi1b-t">Vestibular nucleus</text>
  <text x="464" y="218" class="dggi1b-t">Inputs keep shifting: dizziness</text>
</svg>`
};
