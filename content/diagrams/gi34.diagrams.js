window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi34-motility"] = {
  title: "Haustration versus mass movement",
  caption: "Top: in haustration, one segment contracts while its neighbors relax, then they switch, so contents shuttle both ways and mix with slow net progress. Bottom: a mass movement travels one way toward the rectum, 1 to 3 times per day after meals. Distances and timing are schematic (Slides 11-13).",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="Two colon tubes. In the upper tube, neighboring segments alternate contraction and relaxation and the contents move back and forth. In the lower tube, a single contraction pushes the contents in one direction toward the rectum.">
  <style>
    .dggi34a-tube { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi34a-h { font-size: 14px; font-weight: 700; }
    .dggi34a-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi34a-sq { fill: var(--dg-accent); }
    .dggi34a-stool { fill: var(--dg-warm); }
    .dggi34a-ar { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-linecap: round; stroke-linejoin: round; }
    .dggi34a-p { animation: dggi34aalt 4s ease-in-out infinite; }
    .dggi34a-q { opacity: .25; animation: dggi34aalt 4s ease-in-out infinite -2s; }
    .dggi34a-mix { animation: dggi34amix 4s ease-in-out infinite; }
    .dggi34a-mixb { animation: dggi34amix 4s ease-in-out infinite -2s; }
    .dggi34a-go { animation: dggi34ago 5s ease-in infinite; }
    @keyframes dggi34aalt { 0%,100% { opacity: 1 } 50% { opacity: .2 } }
    @keyframes dggi34amix { 0%,100% { transform: translateX(-28px) } 50% { transform: translateX(32px) } }
    @keyframes dggi34ago { 0%,15% { transform: translateX(0) } 80%,100% { transform: translateX(300px) } }
  </style>
  <text x="20" y="22" class="dggi34a-h">Haustration: mixing, both directions</text>
  <rect x="20" y="36" width="580" height="62" rx="16" class="dggi34a-tube"/>
  <g class="dggi34a-p"><path d="M130 37 L170 37 L150 56 Z M130 97 L170 97 L150 78 Z M370 37 L410 37 L390 56 Z M370 97 L410 97 L390 78 Z" class="dggi34a-sq"/></g>
  <g class="dggi34a-q"><path d="M250 37 L290 37 L270 56 Z M250 97 L290 97 L270 78 Z M490 37 L530 37 L510 56 Z M490 97 L530 97 L510 78 Z" class="dggi34a-sq"/></g>
  <g class="dggi34a-mixb"><circle cx="210" cy="67" r="9" class="dggi34a-stool"/><circle cx="450" cy="67" r="9" class="dggi34a-stool"/></g>
  <g class="dggi34a-mix"><circle cx="330" cy="67" r="9" class="dggi34a-stool"/></g>
  <path d="M272 116 L348 116 M280 109 L272 116 L280 123 M340 109 L348 116 L340 123" class="dggi34a-ar"/>
  <text x="362" y="120" class="dggi34a-s">neighbors alternate</text>
  <text x="20" y="162" class="dggi34a-h">Mass movement: propulsion, one direction</text>
  <rect x="20" y="176" width="580" height="62" rx="16" class="dggi34a-tube"/>
  <g class="dggi34a-go"><path d="M90 177 L140 177 L115 200 Z M90 237 L140 237 L115 214 Z" class="dggi34a-sq"/><ellipse cx="180" cy="207" rx="38" ry="18" class="dggi34a-stool"/></g>
  <path d="M272 256 L348 256 M340 249 L348 256 L340 263" class="dggi34a-ar"/>
  <text x="362" y="260" class="dggi34a-s">toward the rectum, after meals</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi34-defecation"] = {
  title: "Short and long defecation reflexes",
  caption: "Rectal stretch starts both reflexes. The short loop stays in the bowel wall and raises local peristalsis. The long loop runs through the sacral cord: parasympathetic output relaxes the internal sphincter and strengthens peristalsis, while the pudendal nerve keeps the external sphincter contracted. Stool passes when the external sphincter is voluntarily relaxed (Slide 15).",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Rectal stretch signals to the myenteric plexus in a short loop and to the sacral spinal cord in a long loop. The cord relaxes the internal anal sphincter through parasympathetic fibers and contracts the external anal sphincter through the pudendal nerve. Voluntary control can relax the external sphincter.">
  <style>
    .dggi34b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi34b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi34b-s { font-size: 12px; text-anchor: middle; }
    .dggi34b-l { stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi34bflow 1.4s linear infinite; }
    .dggi34b-c { stroke: var(--dg-cool); }
    .dggi34b-a { stroke: var(--dg-accent); }
    .dggi34b-w { stroke: var(--dg-warm); }
    .dggi34b-fc { fill: var(--dg-cool); }
    .dggi34b-fa { fill: var(--dg-accent); }
    .dggi34b-fw { fill: var(--dg-warm); }
    @keyframes dggi34bflow { to { stroke-dashoffset: -28 } }
  </style>
  <rect x="235" y="120" width="160" height="52" rx="10" class="dggi34b-box"/>
  <text x="315" y="142" class="dggi34b-t">Rectum stretches</text><text x="315" y="160" class="dggi34b-s">stretch receptors fire</text>
  <rect x="10" y="120" width="150" height="52" rx="10" class="dggi34b-box"/>
  <text x="85" y="142" class="dggi34b-t">Myenteric plexus</text><text x="85" y="160" class="dggi34b-s">sigmoid and rectum</text>
  <rect x="475" y="120" width="155" height="52" rx="10" class="dggi34b-box"/>
  <text x="552" y="142" class="dggi34b-t">Sacral spinal cord</text><text x="552" y="160" class="dggi34b-s">motor neurons</text>
  <rect x="150" y="14" width="240" height="46" rx="10" class="dggi34b-box"/>
  <text x="270" y="42" class="dggi34b-t">Peristalsis increases</text>
  <rect x="150" y="222" width="190" height="60" rx="10" class="dggi34b-box"/>
  <text x="245" y="247" class="dggi34b-t">Internal sphincter</text><text x="245" y="266" class="dggi34b-s">smooth muscle: relaxes</text>
  <rect x="410" y="222" width="220" height="60" rx="10" class="dggi34b-box"/>
  <text x="520" y="243" class="dggi34b-t">External sphincter</text><text x="520" y="259" class="dggi34b-s">reflex: contracts</text><text x="520" y="275" class="dggi34b-s">voluntary relaxation overrides</text>
  <path d="M233 146 L172 146" class="dggi34b-l dggi34b-c"/><path d="M162 146 L174 140 L174 152 Z" class="dggi34b-fc"/>
  <text x="198" y="136" class="dggi34b-s">short</text>
  <path d="M85 118 L85 37 L138 37" class="dggi34b-l dggi34b-c"/><path d="M148 37 L136 31 L136 43 Z" class="dggi34b-fc"/>
  <path d="M397 146 L463 146" class="dggi34b-l dggi34b-a"/><path d="M473 146 L461 140 L461 152 Z" class="dggi34b-fa"/>
  <text x="432" y="136" class="dggi34b-s">long</text>
  <path d="M552 118 L552 37 L402 37" class="dggi34b-l dggi34b-a"/><path d="M392 37 L404 31 L404 43 Z" class="dggi34b-fa"/>
  <text x="472" y="28" class="dggi34b-s">parasympathetic</text>
  <path d="M500 174 L500 197 L245 197 L245 210" class="dggi34b-l dggi34b-a"/><path d="M245 220 L239 208 L251 208 Z" class="dggi34b-fa"/>
  <text x="330" y="190" class="dggi34b-s">parasympathetic</text>
  <path d="M570 174 L570 210" class="dggi34b-l dggi34b-w"/><path d="M570 220 L564 208 L576 208 Z" class="dggi34b-fw"/>
  <text x="606" y="200" class="dggi34b-s">pudendal</text>
</svg>`
};
