window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi44-reflex-loop"] = {
  title: "The viscerosomatic loop",
  caption:
    "An inflamed organ sends nociceptive input to the cord. The cord sends autonomic output back to the organ and alpha motor output to the back. " +
    "The resulting somatic dysfunction feeds more nociceptive input to the same segment, so the loop sustains itself. " +
    "The palpable change in the back is both a diagnostic clue and a place to treat.",
  svg: `
<svg viewBox="0 0 640 250" role="img" aria-label="An inflamed organ on the left sends nociceptive signals to the spinal cord in the center. The cord sends autonomic output back to the organ and alpha motor output to paraspinal tissue on the right, which returns more nociceptive signals to the cord.">
  <style>
    .dggi44a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi44a-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi44a-s { font-size: 12px; text-anchor: middle; }
    .dggi44a-in { stroke: var(--dg-warm); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi44a-run 1.6s linear infinite; }
    .dggi44a-out { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi44a-run 1.6s linear infinite; }
    .dggi44a-hw { fill: var(--dg-warm); }
    .dggi44a-hc { fill: var(--dg-cool); }
    @keyframes dggi44a-run { from { stroke-dashoffset: 30; } to { stroke-dashoffset: 0; } }
  </style>
  <rect x="10" y="80" width="130" height="90" rx="12" class="dggi44a-box"/>
  <text x="75" y="120" class="dggi44a-h">Inflamed organ</text>
  <text x="75" y="140" class="dggi44a-s">e.g. gastritis</text>
  <rect x="260" y="80" width="120" height="90" rx="12" class="dggi44a-box"/>
  <text x="320" y="120" class="dggi44a-h">Spinal cord</text>
  <text x="320" y="140" class="dggi44a-s">same segment</text>
  <rect x="500" y="80" width="130" height="90" rx="12" class="dggi44a-box"/>
  <text x="565" y="112" class="dggi44a-h">Back tissue</text>
  <text x="565" y="132" class="dggi44a-s">somatic dysfunction</text>
  <text x="565" y="150" class="dggi44a-s">you can feel</text>

  <line x1="142" y1="102" x2="246" y2="102" class="dggi44a-in"/>
  <polygon points="246,95 258,102 246,109" class="dggi44a-hw"/>
  <text x="200" y="66" class="dggi44a-s">1. Nociceptive</text>
  <text x="200" y="82" class="dggi44a-s">input</text>

  <line x1="258" y1="148" x2="154" y2="148" class="dggi44a-out"/>
  <polygon points="154,141 142,148 154,155" class="dggi44a-hc"/>
  <text x="200" y="178" class="dggi44a-s">2. Autonomic output</text>
  <text x="200" y="194" class="dggi44a-s">disturbs function</text>

  <line x1="382" y1="102" x2="486" y2="102" class="dggi44a-out"/>
  <polygon points="486,95 498,102 486,109" class="dggi44a-hc"/>
  <text x="440" y="66" class="dggi44a-s">2. Alpha motor</text>
  <text x="440" y="82" class="dggi44a-s">output</text>

  <line x1="498" y1="148" x2="394" y2="148" class="dggi44a-in"/>
  <polygon points="394,141 382,148 394,155" class="dggi44a-hw"/>
  <text x="440" y="178" class="dggi44a-s">3. More nociceptive</text>
  <text x="440" y="194" class="dggi44a-s">input</text>

  <text x="320" y="234" class="dggi44a-s">Orange: input to the cord. Blue: output from the cord.</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi44-crohn-cycle"] = {
  title: "Why each Crohn flare may be worse",
  caption:
    "In this theory, every flare leaves tissue behind that narrows the mesenteric lymphatics. With less drainage capacity, the next flare clears less well and leaves more fibrosis. " +
    "Follow the channel from left to right: inflammation grows as the drainage channel shrinks. Channel sizes are illustrative, not measured.",
  svg: `
<svg viewBox="0 0 640 250" role="img" aria-label="Three flares from left to right. The lymphatic channel becomes narrower with each flare while inflammation becomes larger.">
  <style>
    .dggi44b-wall { fill: var(--dg-line); }
    .dggi44b-lum { fill: var(--dg-panel); stroke: var(--dg-good); stroke-width: 2; }
    .dggi44b-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi44b-s { font-size: 12px; text-anchor: middle; }
    .dggi44b-fire { fill: var(--dg-warm); opacity: .8; animation: dggi44b-beat 2.4s ease-in-out infinite; }
    .dggi44b-drop { fill: var(--dg-good); animation: dggi44b-flow 2.4s linear infinite; }
    .dggi44b-d2 { animation-duration: 4s; }
    .dggi44b-d3 { animation-duration: 7s; }
    .dggi44b-arr { stroke: var(--dg-ink); stroke-width: 2; }
    .dggi44b-hd { fill: var(--dg-ink); }
    @keyframes dggi44b-beat { 0%, 100% { opacity: .5; } 50% { opacity: .9; } }
    @keyframes dggi44b-flow { from { transform: translateX(0); } to { transform: translateX(110px); } }
  </style>
  <text x="100" y="22" class="dggi44b-h">First flare</text>
  <text x="320" y="22" class="dggi44b-h">Next flare</text>
  <text x="540" y="22" class="dggi44b-h">Later flare</text>

  <circle cx="100" cy="72" r="16" class="dggi44b-fire"/>
  <circle cx="320" cy="72" r="25" class="dggi44b-fire"/>
  <circle cx="540" cy="72" r="35" class="dggi44b-fire"/>
  <text x="100" y="126" class="dggi44b-s">Inflammation</text>
  <text x="320" y="126" class="dggi44b-s">More inflammation</text>
  <text x="540" y="126" class="dggi44b-s">Severe inflammation</text>

  <rect x="30" y="140" width="140" height="54" rx="6" class="dggi44b-wall"/>
  <rect x="30" y="146" width="140" height="42" class="dggi44b-lum"/>
  <circle cx="44" cy="167" r="7" class="dggi44b-drop"/>
  <rect x="250" y="140" width="140" height="54" rx="6" class="dggi44b-wall"/>
  <rect x="250" y="155" width="140" height="24" class="dggi44b-lum"/>
  <circle cx="264" cy="167" r="5" class="dggi44b-drop dggi44b-d2"/>
  <rect x="470" y="140" width="140" height="54" rx="6" class="dggi44b-wall"/>
  <rect x="470" y="163" width="140" height="8" class="dggi44b-lum"/>
  <circle cx="484" cy="167" r="3" class="dggi44b-drop dggi44b-d3"/>

  <line x1="180" y1="167" x2="230" y2="167" class="dggi44b-arr"/>
  <polygon points="230,161 242,167 230,173" class="dggi44b-hd"/>
  <line x1="400" y1="167" x2="450" y2="167" class="dggi44b-arr"/>
  <polygon points="450,161 462,167 450,173" class="dggi44b-hd"/>

  <text x="100" y="214" class="dggi44b-s">Open lymphatic</text>
  <text x="320" y="214" class="dggi44b-s">Narrowed by tissue</text>
  <text x="540" y="214" class="dggi44b-s">Narrowed by fibrosis</text>
  <text x="320" y="242" class="dggi44b-s">Green: lymph drainage channel. Gray: surrounding tissue.</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi44-ge-sphincter"] = {
  title: "Two sphincters must line up",
  caption:
    "Left: the weak intrinsic sphincter sits inside the right crural sling, so the two close together and acid stays below. " +
    "Right: when the stomach is drawn up, the intrinsic sphincter lies above the crus. Neither part supports the other, and acid escapes upward. " +
    "This is why the lecturer treats reflux by drawing the stomach down.",
  svg: `
<svg viewBox="0 0 640 300" role="img" aria-label="On the left, the intrinsic sphincter lies within the right crus and acid stays in the stomach. On the right, the stomach has moved up, the intrinsic sphincter lies above the crus, and acid rises into the esophagus.">
  <style>
    .dggi44c-tube { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi44c-crus { fill: var(--dg-accent); }
    .dggi44c-int { fill: var(--dg-cool); }
    .dggi44c-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi44c-s { font-size: 12px; }
    .dggi44c-m { font-size: 12px; text-anchor: middle; }
    .dggi44c-acid { fill: var(--dg-warm); }
    .dggi44c-stay { animation: dggi44c-bob 2.4s ease-in-out infinite; }
    .dggi44c-rise { animation: dggi44c-up 3s ease-in infinite; }
    @keyframes dggi44c-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes dggi44c-up { 0% { transform: translateY(0); opacity: 1; } 85% { transform: translateY(-120px); opacity: 1; } 100% { transform: translateY(-120px); opacity: 0; } }
  </style>
  <text x="130" y="20" class="dggi44c-h">Aligned</text>
  <text x="450" y="20" class="dggi44c-h">Stomach drawn up</text>

  <path d="M118 36 V150 Q60 165 62 215 Q66 265 130 265 Q194 265 198 215 Q200 165 142 150 V36" class="dggi44c-tube"/>
  <rect x="104" y="134" width="14" height="16" class="dggi44c-int"/>
  <rect x="142" y="134" width="14" height="16" class="dggi44c-int"/>
  <rect x="30" y="136" width="72" height="12" rx="4" class="dggi44c-crus"/>
  <rect x="158" y="136" width="72" height="12" rx="4" class="dggi44c-crus"/>
  <g class="dggi44c-stay">
    <circle cx="112" cy="218" r="6" class="dggi44c-acid"/>
    <circle cx="134" cy="206" r="6" class="dggi44c-acid"/>
    <circle cx="152" cy="222" r="6" class="dggi44c-acid"/>
  </g>
  <text x="166" y="124" class="dggi44c-s">Both close together</text>
  <text x="130" y="286" class="dggi44c-m">Acid stays in the stomach</text>

  <path d="M438 36 V84 Q416 98 418 120 Q420 138 434 146 Q380 165 382 215 Q386 265 450 265 Q514 265 518 215 Q520 165 466 146 Q480 138 482 120 Q484 98 462 84 V36" class="dggi44c-tube"/>
  <rect x="424" y="68" width="14" height="16" class="dggi44c-int"/>
  <rect x="462" y="68" width="14" height="16" class="dggi44c-int"/>
  <rect x="350" y="136" width="72" height="12" rx="4" class="dggi44c-crus"/>
  <rect x="478" y="136" width="72" height="12" rx="4" class="dggi44c-crus"/>
  <circle cx="430" cy="222" r="6" class="dggi44c-acid"/>
  <circle cx="472" cy="222" r="6" class="dggi44c-acid"/>
  <circle cx="450" cy="60" r="5" class="dggi44c-acid"/>
  <circle cx="450" cy="180" r="5" class="dggi44c-acid dggi44c-rise"/>
  <text x="486" y="72" class="dggi44c-s">Intrinsic sphincter</text>
  <text x="486" y="88" class="dggi44c-s">(weak muscle)</text>
  <text x="556" y="140" class="dggi44c-s">Right crus</text>
  <text x="556" y="156" class="dggi44c-s">(sling)</text>
  <text x="450" y="286" class="dggi44c-m">Acid escapes into the esophagus</text>
</svg>`
};
