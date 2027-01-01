window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi43-mouth-breathing-cycle"] = {
  title: "The mouth breathing cycle",
  caption: "Follow the highlight around the loop. Breathing through the mouth skips the nasal filter, inflammation rises and the tonsils enlarge, which makes mouth breathing more likely again. At night the same obstruction can fragment sleep and affect attention. Restoring nasal breathing interrupts the loop (Slides 7-13).",
  svg: `
<svg viewBox="0 0 640 270" role="img" aria-label="A loop of four steps: mouth breathing, nasal filter skipped, more inflammation, and larger tonsils, which leads back to mouth breathing. Larger tonsils also lead to broken sleep and poor attention.">
  <style>
    .dggi43a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi43a-out { fill: var(--dg-panel); stroke: var(--dg-cool); stroke-width: 1.5; }
    .dggi43a-t { font-size: 14px; font-weight: 700; }
    .dggi43a-s { font-size: 12px; }
    .dggi43a-l { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi43a-p { fill: var(--dg-warm); }
    .dggi43a-lc { stroke: var(--dg-cool); stroke-width: 3; }
    .dggi43a-pc { fill: var(--dg-cool); }
    .dggi43a-hl { fill: none; stroke: var(--dg-warm); stroke-width: 3; animation: dggi43astep 6s linear infinite; }
    .dggi43a-h2 { animation-delay: -4.5s; }
    .dggi43a-h3 { animation-delay: -3s; }
    .dggi43a-h4 { animation-delay: -1.5s; }
    @keyframes dggi43astep { 0% { opacity: 1 } 22% { opacity: 1 } 28% { opacity: .1 } 95% { opacity: .1 } 100% { opacity: 1 } }
  </style>
  <rect x="14" y="24" width="170" height="64" rx="12" class="dggi43a-box"/>
  <rect x="244" y="24" width="170" height="64" rx="12" class="dggi43a-box"/>
  <rect x="244" y="164" width="170" height="64" rx="12" class="dggi43a-box"/>
  <rect x="14" y="164" width="170" height="64" rx="12" class="dggi43a-box"/>
  <rect x="14" y="24" width="170" height="64" rx="12" class="dggi43a-hl"/>
  <rect x="244" y="24" width="170" height="64" rx="12" class="dggi43a-hl dggi43a-h2"/>
  <rect x="244" y="164" width="170" height="64" rx="12" class="dggi43a-hl dggi43a-h3"/>
  <rect x="14" y="164" width="170" height="64" rx="12" class="dggi43a-hl dggi43a-h4"/>
  <text x="99" y="52" text-anchor="middle" class="dggi43a-t">Mouth breathing</text>
  <text x="99" y="71" text-anchor="middle" class="dggi43a-s">lips open at rest</text>
  <text x="329" y="52" text-anchor="middle" class="dggi43a-t">Nasal filter skipped</text>
  <text x="329" y="71" text-anchor="middle" class="dggi43a-s">allergens, organisms enter</text>
  <text x="329" y="192" text-anchor="middle" class="dggi43a-t">More inflammation</text>
  <text x="329" y="211" text-anchor="middle" class="dggi43a-s">in the airway</text>
  <text x="99" y="192" text-anchor="middle" class="dggi43a-t">Larger tonsils</text>
  <text x="99" y="211" text-anchor="middle" class="dggi43a-s">airflow is harder</text>
  <line x1="188" y1="56" x2="230" y2="56" class="dggi43a-l"/>
  <polygon points="229,48 242,56 229,64" class="dggi43a-p"/>
  <line x1="329" y1="92" x2="329" y2="150" class="dggi43a-l"/>
  <polygon points="321,149 329,162 337,149" class="dggi43a-p"/>
  <line x1="240" y1="196" x2="198" y2="196" class="dggi43a-l"/>
  <polygon points="199,188 186,196 199,204" class="dggi43a-p"/>
  <line x1="99" y1="160" x2="99" y2="102" class="dggi43a-l"/>
  <polygon points="91,103 99,90 107,103" class="dggi43a-p"/>
  <text x="214" y="131" text-anchor="middle" class="dggi43a-s">Nasal breathing</text>
  <text x="214" y="147" text-anchor="middle" class="dggi43a-s">breaks the loop</text>
  <rect x="470" y="94" width="160" height="64" rx="12" class="dggi43a-out"/>
  <text x="550" y="122" text-anchor="middle" class="dggi43a-t">Broken sleep</text>
  <text x="550" y="141" text-anchor="middle" class="dggi43a-s">attention can suffer</text>
  <line x1="99" y1="230" x2="99" y2="252" class="dggi43a-lc"/>
  <line x1="98" y1="252" x2="551" y2="252" class="dggi43a-lc"/>
  <line x1="550" y1="252" x2="550" y2="174" class="dggi43a-lc"/>
  <polygon points="542,175 550,161 558,175" class="dggi43a-pc"/>
  <text x="440" y="244" class="dggi43a-s">During sleep</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi43-eustachian-angle"] = {
  title: "Why ear infections often improve with growth",
  caption: "Compare the two tubes. Before about age 6 the Eustachian tube is fairly straight, so fluid leaves the middle ear slowly. As the face grows the tube angles downward and fluid drains more easily. Angles are schematic and not measured values (Slide 16).",
  svg: `
<svg viewBox="0 0 640 240" role="img" aria-label="Two Eustachian tubes side by side. The young child's tube is nearly level and drains slowly from the middle ear to the throat. The older child's tube slopes downward and drains faster.">
  <style>
    .dggi43b-ear { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi43b-tube { stroke: var(--dg-line); stroke-width: 24; stroke-linecap: round; }
    .dggi43b-t { font-size: 14px; font-weight: 700; }
    .dggi43b-s { font-size: 12px; }
    .dggi43b-w { fill: var(--dg-warm); }
    .dggi43b-g { fill: var(--dg-good); }
    .dggi43b-div { stroke: var(--dg-line); stroke-width: 1.5; stroke-dasharray: 4 5; }
    .dggi43b-slow { animation: dggi43bslow 9s linear infinite; }
    .dggi43b-slow2 { animation-delay: -4.5s; }
    .dggi43b-fast { animation: dggi43bfast 3s linear infinite; }
    .dggi43b-fast2 { animation-delay: -1s; }
    .dggi43b-fast3 { animation-delay: -2s; }
    @keyframes dggi43bslow { 0% { transform: translate(0,0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translate(140px,10px); opacity: 0 } }
    @keyframes dggi43bfast { 0% { transform: translate(0,0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translate(130px,86px); opacity: 0 } }
  </style>
  <text x="20" y="24" class="dggi43b-t">Before about age 6</text>
  <text x="345" y="24" class="dggi43b-t">As the face grows</text>
  <line x1="320" y1="10" x2="320" y2="230" class="dggi43b-div"/>
  <line x1="80" y1="92" x2="230" y2="102" class="dggi43b-tube"/>
  <circle cx="62" cy="91" r="28" class="dggi43b-ear"/>
  <circle cx="80" cy="92" r="6" class="dggi43b-w"/>
  <circle cx="80" cy="92" r="6" class="dggi43b-w dggi43b-slow"/>
  <circle cx="80" cy="92" r="6" class="dggi43b-w dggi43b-slow dggi43b-slow2"/>
  <text x="62" y="54" text-anchor="middle" class="dggi43b-s">Middle ear</text>
  <text x="250" y="106" class="dggi43b-s">Throat</text>
  <text x="20" y="196" class="dggi43b-t">Fairly straight tube</text>
  <text x="20" y="215" class="dggi43b-s">Drains slowly, more ear infections</text>
  <line x1="405" y1="92" x2="540" y2="181" class="dggi43b-tube"/>
  <circle cx="387" cy="82" r="28" class="dggi43b-ear"/>
  <circle cx="405" cy="92" r="6" class="dggi43b-g dggi43b-fast"/>
  <circle cx="405" cy="92" r="6" class="dggi43b-g dggi43b-fast dggi43b-fast2"/>
  <circle cx="405" cy="92" r="6" class="dggi43b-g dggi43b-fast dggi43b-fast3"/>
  <text x="387" y="46" text-anchor="middle" class="dggi43b-s">Middle ear</text>
  <text x="562" y="186" class="dggi43b-s">Throat</text>
  <text x="345" y="196" class="dggi43b-t">Downward angle</text>
  <text x="345" y="215" class="dggi43b-s">Drains more easily</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi43-diaphragm-pump"] = {
  title: "One breath moves air and lymph",
  caption: "Watch the dome of the diaphragm flatten while its edges stay anchored. Air enters as it moves down, and repeated motion helps drive lymph back toward the veins. Quadratus lumborum steadies the 12th rib, and psoas links the diaphragm with the lesser trochanter, so tightness in either can affect breathing. Schematic (Slides 20-22).",
  svg: `
<svg viewBox="0 0 640 310" role="img" aria-label="The diaphragm moves down during inspiration while air enters the chest and lymph moves upward. Quadratus lumborum anchors the twelfth rib and psoas runs to the lesser trochanter of the femur.">
  <style>
    .dggi43c-body { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi43c-t { font-size: 14px; font-weight: 700; }
    .dggi43c-s { font-size: 12px; }
    .dggi43c-d { fill: none; stroke: var(--dg-accent); stroke-width: 6; stroke-linecap: round; vector-effect: non-scaling-stroke; transform-origin: 315px 150px; animation: dggi43cdown 5s ease-in-out infinite; }
    .dggi43c-air { animation: dggi43cair 5s ease-in-out infinite; }
    .dggi43c-al { stroke: var(--dg-cool); stroke-width: 4; }
    .dggi43c-ap { fill: var(--dg-cool); }
    .dggi43c-lv { stroke: var(--dg-good); stroke-width: 2; stroke-dasharray: 3 5; }
    .dggi43c-lp { fill: var(--dg-good); animation: dggi43clymph 5s linear infinite; }
    .dggi43c-lp2 { animation-delay: -2.5s; }
    .dggi43c-m { stroke: var(--dg-warm); stroke-width: 8; stroke-linecap: round; }
    .dggi43c-r { stroke: var(--dg-ink); stroke-width: 4; stroke-linecap: round; }
    .dggi43c-lead { stroke: var(--dg-muted); stroke-width: 1; }
    @keyframes dggi43cdown { 0%, 100% { transform: scaleY(1) } 50% { transform: scaleY(.5) } }
    @keyframes dggi43cair { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(18px) } }
    @keyframes dggi43clymph { 0% { transform: translateY(0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translateY(-190px); opacity: 0 } }
  </style>
  <rect x="200" y="14" width="230" height="282" rx="34" class="dggi43c-body"/>
  <g class="dggi43c-air">
    <line x1="300" y1="30" x2="300" y2="66" class="dggi43c-al"/>
    <polygon points="291,65 300,80 309,65" class="dggi43c-ap"/>
  </g>
  <path d="M 216 150 Q 315 70 414 150" class="dggi43c-d"/>
  <line x1="352" y1="256" x2="352" y2="52" class="dggi43c-lv"/>
  <circle cx="352" cy="250" r="6" class="dggi43c-lp"/>
  <circle cx="352" cy="250" r="6" class="dggi43c-lp dggi43c-lp2"/>
  <line x1="222" y1="188" x2="268" y2="176" class="dggi43c-r"/>
  <line x1="240" y1="192" x2="246" y2="238" class="dggi43c-m"/>
  <line x1="296" y1="176" x2="272" y2="284" class="dggi43c-m"/>
  <line x1="436" y1="60" x2="362" y2="60" class="dggi43c-lead"/>
  <text x="444" y="58" class="dggi43c-t">Lymph moves</text>
  <text x="444" y="76" class="dggi43c-s">Respiration is the main force</text>
  <line x1="436" y1="142" x2="418" y2="148" class="dggi43c-lead"/>
  <text x="444" y="140" class="dggi43c-t">Diaphragm descends</text>
  <text x="444" y="158" class="dggi43c-s">Primary mover of air</text>
  <text x="444" y="176" class="dggi43c-s">Ribs are secondary movers</text>
  <line x1="186" y1="52" x2="284" y2="52" class="dggi43c-lead"/>
  <text x="180" y="57" text-anchor="end" class="dggi43c-t">Air enters</text>
  <line x1="186" y1="178" x2="220" y2="186" class="dggi43c-lead"/>
  <text x="180" y="180" text-anchor="end" class="dggi43c-t">12th rib</text>
  <line x1="186" y1="216" x2="236" y2="216" class="dggi43c-lead"/>
  <text x="180" y="214" text-anchor="end" class="dggi43c-t">Quadratus lumborum</text>
  <text x="180" y="231" text-anchor="end" class="dggi43c-s">Steadies the 12th rib</text>
  <line x1="186" y1="270" x2="268" y2="270" class="dggi43c-lead"/>
  <text x="180" y="268" text-anchor="end" class="dggi43c-t">Psoas</text>
  <text x="180" y="285" text-anchor="end" class="dggi43c-s">To the lesser trochanter</text>
</svg>`
};
