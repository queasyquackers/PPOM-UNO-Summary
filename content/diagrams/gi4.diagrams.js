window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi4-appendix-pain"] = {
  title: "Why appendicitis pain moves",
  caption: "Early appendicitis is felt as vague, dull visceral pain around the umbilicus because the appendix is a midgut structure. As the illness progresses, the pain localizes to the right lower quadrant at McBurney's point, one third of the way from the right ASIS to the umbilicus. The patient's right is on the left of the drawing.",
  svg: `
<svg viewBox="0 0 620 280" role="img" aria-label="Front view of the abdomen. Stage 1, vague pain around the umbilicus. Stage 2, steady pain at McBurney's point in the right lower quadrant, one third of the way from the right anterior superior iliac spine to the umbilicus.">
  <style>
    .dggi4a-body { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi4a-line { stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi4a-t { font-size: 14px; font-weight: 700; }
    .dggi4a-s { font-size: 13px; }
    .dggi4a-m { font-size: 12px; }
    .dggi4a-early { fill: var(--dg-cool); fill-opacity: .3; stroke: var(--dg-cool); stroke-width: 1.5; animation: dggi4aEarly 6s ease-in-out infinite; }
    .dggi4a-late { fill: var(--dg-warm); animation: dggi4aLate 6s ease-in-out infinite; }
    .dggi4a-dot { fill: var(--dg-accent); animation: dggi4aMove 6s ease-in-out infinite; }
    @keyframes dggi4aEarly { 0%,35% { opacity: 1 } 60%,90% { opacity: .35 } 100% { opacity: 1 } }
    @keyframes dggi4aLate { 0%,40% { opacity: .35 } 62%,90% { opacity: 1 } 100% { opacity: .35 } }
    @keyframes dggi4aMove { 0%,30% { transform: translate(0,0); opacity: 0 } 36% { opacity: 1 } 58% { transform: translate(-60px,50px); opacity: 1 } 64%,100% { transform: translate(-60px,50px); opacity: 0 } }
  </style>
  <path class="dggi4a-body" d="M70 20 Q90 110 62 180 Q56 230 90 262 L250 262 Q284 230 278 180 Q250 110 270 20 Z"/>
  <line class="dggi4a-line" x1="80" y1="195" x2="170" y2="120"/>
  <circle class="dggi4a-early" cx="170" cy="120" r="34"/>
  <circle cx="170" cy="120" r="4" fill="var(--dg-ink)"/>
  <circle cx="80" cy="195" r="5" fill="var(--dg-ink)"/>
  <circle class="dggi4a-late" cx="110" cy="170" r="11"/>
  <circle class="dggi4a-dot" cx="170" cy="120" r="6"/>
  <text x="90" y="216" class="dggi4a-m">Right ASIS</text>
  <text x="210" y="124" class="dggi4a-m">Umbilicus</text>
  <circle cx="322" cy="60" r="9" fill="var(--dg-cool)" fill-opacity=".45" stroke="var(--dg-cool)"/>
  <text x="342" y="56" class="dggi4a-t">1. Early: visceral pain</text>
  <text x="342" y="76" class="dggi4a-s">Vague, dull, around the umbilicus</text>
  <text x="342" y="95" class="dggi4a-s">Appendix is a midgut structure</text>
  <line x1="322" y1="82" x2="322" y2="136" stroke="var(--dg-accent)" stroke-width="3"/>
  <polygon points="315,134 329,134 322,146" fill="var(--dg-accent)"/>
  <circle cx="322" cy="166" r="9" fill="var(--dg-warm)"/>
  <text x="342" y="162" class="dggi4a-t">2. Later: localized pain</text>
  <text x="342" y="182" class="dggi4a-s">Steady, right lower quadrant</text>
  <text x="342" y="201" class="dggi4a-s">McBurney's point: 1/3 from the ASIS,</text>
  <text x="342" y="219" class="dggi4a-s">2/3 from the umbilicus</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi4-shifting-dullness"] = {
  title: "Shifting dullness",
  caption: "Cross-sections of an abdomen with ascites. Free fluid (dull) settles to the lowest point and gas-filled bowel (tympanic) floats above it. When the patient turns onto one side, the fluid runs to that side and the tympany-to-dullness border moves with it.",
  svg: `
<svg viewBox="0 0 620 270" role="img" aria-label="Two abdominal cross-sections. Supine: tympany at the front and dullness in both flanks. Lying on the side: fluid and dullness collect on the lower side, tympany moves to the upper side.">
  <style>
    .dggi4b-wall { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2.5; }
    .dggi4b-fluid { fill: var(--dg-cool); fill-opacity: .4; }
    .dggi4b-gas { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2; animation: dggi4bFloat 3.6s ease-in-out infinite; }
    .dggi4b-edge { stroke: var(--dg-accent); stroke-width: 3; stroke-dasharray: 6 4; animation: dggi4bEdge 3.6s ease-in-out infinite; }
    .dggi4b-t { font-size: 14px; font-weight: 700; }
    .dggi4b-s { font-size: 13px; }
    @keyframes dggi4bFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
    @keyframes dggi4bEdge { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <defs>
    <clipPath id="dggi4bClipA"><ellipse cx="150" cy="140" rx="110" ry="72"/></clipPath>
    <clipPath id="dggi4bClipB"><ellipse cx="450" cy="140" rx="72" ry="100"/></clipPath>
  </defs>
  <text x="150" y="22" text-anchor="middle" class="dggi4b-t">Supine</text>
  <ellipse class="dggi4b-wall" cx="150" cy="140" rx="110" ry="72"/>
  <rect class="dggi4b-fluid" x="30" y="140" width="240" height="90" clip-path="url(#dggi4bClipA)"/>
  <circle class="dggi4b-gas" cx="112" cy="113" r="18"/>
  <circle class="dggi4b-gas" cx="150" cy="105" r="19"/>
  <circle class="dggi4b-gas" cx="188" cy="113" r="18"/>
  <line class="dggi4b-edge" x1="40" y1="140" x2="260" y2="140"/>
  <text x="150" y="60" text-anchor="middle" class="dggi4b-s">Tympany in front</text>
  <text x="150" y="180" text-anchor="middle" class="dggi4b-s">Fluid: flanks dull</text>
  <line x1="280" y1="140" x2="342" y2="140" stroke="var(--dg-accent)" stroke-width="4"/>
  <polygon points="340,131 358,140 340,149" fill="var(--dg-accent)"/>
  <text x="316" y="122" text-anchor="middle" class="dggi4b-s">Turn</text>
  <text x="450" y="22" text-anchor="middle" class="dggi4b-t">Lying on the side</text>
  <ellipse class="dggi4b-wall" cx="450" cy="140" rx="72" ry="100"/>
  <rect class="dggi4b-fluid" x="370" y="150" width="160" height="95" clip-path="url(#dggi4bClipB)"/>
  <circle class="dggi4b-gas" cx="450" cy="72" r="18"/>
  <circle class="dggi4b-gas" cx="428" cy="112" r="18"/>
  <circle class="dggi4b-gas" cx="470" cy="112" r="18"/>
  <line class="dggi4b-edge" x1="379" y1="150" x2="521" y2="150"/>
  <text x="534" y="90" class="dggi4b-s">Tympany</text>
  <text x="534" y="107" class="dggi4b-s">on top</text>
  <text x="534" y="190" class="dggi4b-s">Dullness</text>
  <text x="534" y="207" class="dggi4b-s">below</text>
</svg>`
};
