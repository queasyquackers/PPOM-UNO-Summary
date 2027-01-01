window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi35-fiber-bile"] = {
  title: "Soluble fiber drains bile, and cholesterol refills it",
  caption: "Bile is made from cholesterol, released into the gut to digest fat, and normally recycled to the liver. Soluble fiber carries used bile out of the body, so less returns. The liver then draws on cholesterol stores to make new bile, and the stores fall.",
  svg: `<svg viewBox="0 0 640 260" role="img" aria-label="Cholesterol stores supply the liver, which makes bile. Bile enters the gut. Some bile returns to the liver, but soluble fiber carries used bile out in stool, so more cholesterol is drawn from stores.">
  <style>
    .dggi35a-box { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi35a-gut { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 1.5; }
    .dggi35a-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi35a-s { font-size: 12px; text-anchor: middle; }
    .dggi35a-path { fill: none; stroke: var(--dg-line); stroke-width: 3; }
    .dggi35a-up { fill: none; stroke: var(--dg-warm); stroke-width: 6; stroke-dasharray: 4 20; stroke-linecap: round; animation: dggi35aflow 1.2s linear infinite; }
    .dggi35a-bile { fill: none; stroke: var(--dg-good); stroke-width: 6; stroke-dasharray: 4 20; stroke-linecap: round; animation: dggi35aflow 1.2s linear infinite; }
    .dggi35a-weak { fill: none; stroke: var(--dg-muted); stroke-width: 3; stroke-dasharray: 3 21; stroke-linecap: round; animation: dggi35aflow 3s linear infinite; }
    .dggi35a-hw { fill: var(--dg-warm); }
    .dggi35a-hg { fill: var(--dg-good); }
    .dggi35a-hm { fill: var(--dg-muted); }
    @keyframes dggi35aflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="10" y="90" width="130" height="64" rx="10" class="dggi35a-box"/>
  <text x="75" y="118" class="dggi35a-t">Cholesterol</text>
  <text x="75" y="137" class="dggi35a-s">stores fall</text>
  <rect x="230" y="90" width="110" height="64" rx="10" class="dggi35a-box"/>
  <text x="285" y="118" class="dggi35a-t">Liver</text>
  <text x="285" y="137" class="dggi35a-s">makes bile</text>
  <rect x="440" y="90" width="120" height="64" rx="10" class="dggi35a-gut"/>
  <text x="500" y="118" class="dggi35a-t">Gut</text>
  <text x="500" y="137" class="dggi35a-s">bile digests fat</text>
  <path d="M142 122 H218" class="dggi35a-path"/>
  <path d="M142 122 H218" class="dggi35a-up"/>
  <path d="M229 122 l-12 -8 v16 z" class="dggi35a-hw"/>
  <text x="185" y="106" class="dggi35a-s">more used</text>
  <path d="M342 122 H428" class="dggi35a-path"/>
  <path d="M342 122 H428" class="dggi35a-bile"/>
  <path d="M439 122 l-12 -8 v16 z" class="dggi35a-hg"/>
  <text x="385" y="106" class="dggi35a-s">bile</text>
  <path d="M500 89 V42 H285 V78" class="dggi35a-weak"/>
  <path d="M285 89 l-7 -12 h14 z" class="dggi35a-hm"/>
  <text x="392" y="32" class="dggi35a-s">recycled bile: less returns</text>
  <path d="M500 156 V206" class="dggi35a-path"/>
  <path d="M500 156 V206" class="dggi35a-bile"/>
  <path d="M500 218 l-8 -12 h16 z" class="dggi35a-hg"/>
  <text x="500" y="240" class="dggi35a-t">Out in stool</text>
  <text x="385" y="186" class="dggi35a-t">Soluble fiber</text>
  <text x="385" y="204" class="dggi35a-s">carries used bile out</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi35-masked-weight"] = {
  title: "Same weight, less tissue",
  caption: "The bar is total body weight. As malnutrition progresses, muscle and fat shrink while edema or ascites adds fluid, so the scale reading does not move. Examine muscle and fat sites and check for fluid instead of trusting the weight. Proportions are illustrative, not measured values.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Two bars of equal height show equal body weight. The first is all muscle and fat with no excess fluid. The second has much less muscle and fat, with excess fluid making up the difference. A middle bar animates between the two.">
  <style>
    .dggi35b-tis { fill: var(--dg-warm); }
    .dggi35b-flu { fill: var(--dg-cool); }
    .dggi35b-out { fill: none; stroke: var(--dg-ink); stroke-width: 2; }
    .dggi35b-line { stroke: var(--dg-accent); stroke-width: 2; stroke-dasharray: 6 5; }
    .dggi35b-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi35b-s { font-size: 12px; text-anchor: middle; }
    .dggi35b-l { font-size: 12px; }
    .dggi35b-move { transform-box: fill-box; transform-origin: bottom; transform: scaleY(0.72); animation: dggi35bshrink 6s ease-in-out infinite alternate; }
    @keyframes dggi35bshrink { from { transform: scaleY(1) } to { transform: scaleY(0.45) } }
  </style>
  <line x1="30" y1="50" x2="480" y2="50" class="dggi35b-line"/>
  <text x="255" y="34" class="dggi35b-t">Scale weight: unchanged</text>
  <rect x="60" y="50" width="80" height="160" class="dggi35b-tis"/>
  <rect x="60" y="50" width="80" height="160" class="dggi35b-out"/>
  <text x="100" y="232" class="dggi35b-t">Before</text>
  <rect x="215" y="50" width="80" height="160" class="dggi35b-flu"/>
  <rect x="215" y="50" width="80" height="160" class="dggi35b-tis dggi35b-move"/>
  <rect x="215" y="50" width="80" height="160" class="dggi35b-out"/>
  <text x="255" y="232" class="dggi35b-t">Over time</text>
  <text x="255" y="250" class="dggi35b-s">tissue down, fluid up</text>
  <rect x="370" y="50" width="80" height="160" class="dggi35b-flu"/>
  <rect x="370" y="138" width="80" height="72" class="dggi35b-tis"/>
  <rect x="370" y="50" width="80" height="160" class="dggi35b-out"/>
  <text x="410" y="232" class="dggi35b-t">Malnourished</text>
  <text x="410" y="250" class="dggi35b-s">loss is masked</text>
  <rect x="496" y="90" width="16" height="16" class="dggi35b-flu"/>
  <text x="520" y="102" class="dggi35b-l">Edema, ascites</text>
  <rect x="496" y="150" width="16" height="16" class="dggi35b-tis"/>
  <text x="520" y="162" class="dggi35b-l">Muscle and fat</text>
</svg>`
};
