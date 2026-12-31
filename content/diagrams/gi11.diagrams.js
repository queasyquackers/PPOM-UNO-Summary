window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi11-parietal-signals"] = {
  title: "Three signals, one pump, one brake",
  caption: "Histamine raises cyclic AMP; acetylcholine and gastrin raise calcium. All three drive the same apical proton pump. Prostaglandins E2 and I2 lower cyclic AMP, so losing them to an NSAID removes a brake on acid as well as mucosal protection. While H+ enters the lumen, bicarbonate enters the blood as the alkaline tide (Slides 3-4).",
  svg: `
<svg viewBox="0 0 640 310" role="img" aria-label="A parietal cell. Histamine through H2 raises cyclic AMP. Acetylcholine through M3 and gastrin through CCKB raise calcium. Prostaglandins lower cyclic AMP. Cyclic AMP and calcium activate the proton pump, which sends hydrogen ions to the lumen on the right while bicarbonate leaves to the blood on the left.">
  <style>
    .dggi11a-cell { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi11a-box { fill: var(--dg-surface); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi11a-t { font-size: 14px; font-weight: 700; }
    .dggi11a-s { font-size: 12px; }
    .dggi11a-go { stroke: var(--dg-cool); fill: none; stroke-width: 3; stroke-dasharray: 8 6; animation: dggi11a-flow 1.4s linear infinite; }
    .dggi11a-gof { fill: var(--dg-cool); }
    .dggi11a-stop { stroke: var(--dg-warm); fill: none; stroke-width: 3; stroke-dasharray: 8 6; animation: dggi11a-flow 1.4s linear infinite; }
    .dggi11a-bar { stroke: var(--dg-warm); stroke-width: 5; }
    .dggi11a-tide { stroke: var(--dg-good); fill: none; stroke-width: 3; stroke-dasharray: 8 6; animation: dggi11a-flow 1.4s linear infinite; }
    .dggi11a-tidef { fill: var(--dg-good); }
    .dggi11a-pump { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 3; animation: dggi11a-beat 1.4s ease-in-out infinite; }
    @keyframes dggi11a-flow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
    @keyframes dggi11a-beat { 0%,100% { stroke-width: 3 } 50% { stroke-width: 6 } }
  </style>
  <text x="14" y="20" class="dggi11a-t">Blood side</text>
  <text x="626" y="20" class="dggi11a-t" text-anchor="end">Lumen</text>
  <rect x="190" y="30" width="330" height="268" rx="16" class="dggi11a-cell"/>
  <text x="355" y="52" class="dggi11a-t" text-anchor="middle">Parietal cell</text>
  <text x="14" y="78" class="dggi11a-t">Prostaglandins</text>
  <text x="14" y="94" class="dggi11a-s">E2 and I2 (Gi)</text>
  <text x="14" y="130" class="dggi11a-t">Histamine</text>
  <text x="14" y="146" class="dggi11a-s">H2 (Gs)</text>
  <text x="14" y="182" class="dggi11a-t">Acetylcholine</text>
  <text x="14" y="198" class="dggi11a-s">M3 (Gq)</text>
  <text x="14" y="226" class="dggi11a-t">Gastrin</text>
  <text x="14" y="242" class="dggi11a-s">CCKB (Gq)</text>
  <rect x="270" y="92" width="110" height="46" rx="8" class="dggi11a-box"/>
  <text x="325" y="120" class="dggi11a-t" text-anchor="middle">Cyclic AMP</text>
  <rect x="270" y="184" width="110" height="46" rx="8" class="dggi11a-box"/>
  <text x="325" y="212" class="dggi11a-t" text-anchor="middle">Calcium</text>
  <path d="M128 84 L254 100" class="dggi11a-stop"/>
  <line x1="257" y1="90" x2="254" y2="112" class="dggi11a-bar"/>
  <path d="M100 130 L256 126" class="dggi11a-go"/><polygon points="255,119 269,126 255,133" class="dggi11a-gof"/>
  <path d="M120 184 L256 198" class="dggi11a-go"/><polygon points="256,191 269,200 254,205" class="dggi11a-gof"/>
  <path d="M84 228 L256 218" class="dggi11a-go"/><polygon points="254,211 269,217 255,225" class="dggi11a-gof"/>
  <path d="M380 116 L444 146" class="dggi11a-go"/><polygon points="441,137 456,151 438,151" class="dggi11a-gof"/>
  <path d="M380 206 L444 180" class="dggi11a-go"/><polygon points="438,175 456,174 443,188" class="dggi11a-gof"/>
  <circle cx="496" cy="163" r="38" class="dggi11a-pump"/>
  <text x="496" y="160" class="dggi11a-s" text-anchor="middle">H+/K+</text>
  <text x="496" y="175" class="dggi11a-s" text-anchor="middle">ATPase</text>
  <path d="M538 163 L586 163" class="dggi11a-go"/><polygon points="585,155 600,163 585,171" class="dggi11a-gof"/>
  <text x="612" y="168" class="dggi11a-t" text-anchor="middle">H+</text>
  <path d="M330 272 L128 272" class="dggi11a-tide"/><polygon points="130,264 114,272 130,280" class="dggi11a-tidef"/>
  <text x="340" y="277" class="dggi11a-t">HCO3-</text>
  <text x="14" y="270" class="dggi11a-s">Alkaline tide</text>
  <text x="14" y="286" class="dggi11a-s">into blood</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi11-pain-timing"] = {
  title: "When does it hurt after a meal?",
  caption: "Food relieves a duodenal ulcer, and its pain returns about 1.5 to 3 hours after the meal. Food worsens a gastric ulcer right away, which is why these patients eat less and lose weight. The 1.5 to 3 hour window is the lecture's and applies only to the duodenal ulcer (Slide 6). The curve heights and how long gastric pain lasts are schematic.",
  svg: `
<svg viewBox="0 0 640 300" role="img" aria-label="Two pain curves against hours after a meal. Duodenal ulcer pain falls when food is eaten and returns between 1.5 and 3 hours. Gastric ulcer pain rises as soon as food is eaten and then fades.">
  <style>
    .dggi11b-ax { stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi11b-win { fill: var(--dg-panel); }
    .dggi11b-t { font-size: 14px; font-weight: 700; }
    .dggi11b-s { font-size: 12px; }
    .dggi11b-du { stroke: var(--dg-cool); fill: none; stroke-width: 4; stroke-linecap: round; }
    .dggi11b-gu { stroke: var(--dg-warm); fill: none; stroke-width: 4; stroke-linecap: round; }
    .dggi11b-meal { stroke: var(--dg-good); stroke-width: 3; }
    .dggi11b-now { stroke: var(--dg-accent); stroke-width: 3; opacity: .7; animation: dggi11b-sweep 7s linear infinite; }
    @keyframes dggi11b-sweep { 0% { transform: translateX(0) } 90%,100% { transform: translateX(440px) } }
  </style>
  <rect x="350" y="34" width="150" height="106" class="dggi11b-win"/>
  <text x="425" y="28" class="dggi11b-s" text-anchor="middle">1.5 to 3 hours</text>
  <text x="14" y="70" class="dggi11b-t">Duodenal</text>
  <text x="14" y="88" class="dggi11b-s">food relieves</text>
  <text x="14" y="180" class="dggi11b-t">Gastric</text>
  <text x="14" y="198" class="dggi11b-s">food worsens</text>
  <line x1="120" y1="140" x2="620" y2="140" class="dggi11b-ax"/>
  <line x1="120" y1="260" x2="620" y2="260" class="dggi11b-ax"/>
  <path d="M130 66 L196 66 C 215 66 220 132 245 132 L320 132 C 355 132 370 58 420 56 L620 56" class="dggi11b-du"/>
  <path d="M130 248 L196 248 C 212 248 218 176 240 174 L290 176 C 340 184 370 246 430 248 L620 248" class="dggi11b-gu"/>
  <line x1="200" y1="34" x2="200" y2="260" class="dggi11b-meal"/>
  <text x="200" y="28" class="dggi11b-t" text-anchor="middle">Meal</text>
  <line x1="160" y1="38" x2="160" y2="260" class="dggi11b-now"/>
  <text x="200" y="280" class="dggi11b-s" text-anchor="middle">0</text>
  <text x="300" y="280" class="dggi11b-s" text-anchor="middle">1</text>
  <text x="400" y="280" class="dggi11b-s" text-anchor="middle">2</text>
  <text x="500" y="280" class="dggi11b-s" text-anchor="middle">3</text>
  <text x="600" y="280" class="dggi11b-s" text-anchor="middle">4</text>
  <text x="400" y="296" class="dggi11b-s" text-anchor="middle">Hours after the meal</text>
</svg>`
};
