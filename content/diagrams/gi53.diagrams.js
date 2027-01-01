window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi53-alanine"] = {
  title: "Glucose-alanine cycle",
  caption: "Muscle puts waste nitrogen on pyruvate to make alanine, which crosses the blood safely. The liver splits the two parts: nitrogen becomes urea, and carbon becomes glucose that returns to muscle. One carrier solves both problems.",
  svg: `<svg viewBox="0 0 620 250" role="img" aria-label="Alanine travels from muscle to liver carrying nitrogen and carbon. In the liver the nitrogen becomes urea and the carbon becomes glucose, which returns to muscle.">
  <style>
    .dggi53a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi53a-h { font-size: 15px; font-weight: 700; }
    .dggi53a-t { font-size: 13px; }
    .dggi53a-s { font-size: 11px; }
    .dggi53a-p { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi53a-n { fill: var(--dg-warm); }
    .dggi53a-c { fill: var(--dg-accent); }
    .dggi53a-m1 { animation: dggi53aR 6s linear infinite; }
    .dggi53a-m2 { animation: dggi53aL 6s linear infinite; }
    @keyframes dggi53aR { 0% { transform: translateX(-60px); opacity: 0 } 8% { opacity: 1 } 40% { transform: translateX(70px); opacity: 1 } 48%,100% { transform: translateX(70px); opacity: 0 } }
    @keyframes dggi53aL { 0%,52% { transform: translateX(60px); opacity: 0 } 60% { opacity: 1 } 92% { transform: translateX(-70px); opacity: 1 } 100% { transform: translateX(-70px); opacity: 0 } }
  </style>
  <rect x="10" y="30" width="205" height="175" rx="16" class="dggi53a-box"/>
  <rect x="405" y="30" width="205" height="175" rx="16" class="dggi53a-box"/>
  <text x="24" y="54" class="dggi53a-h">Muscle</text>
  <text x="419" y="54" class="dggi53a-h">Liver</text>
  <text x="24" y="84" class="dggi53a-t">Amino group + pyruvate</text>
  <text x="24" y="104" class="dggi53a-t">makes alanine</text>
  <text x="24" y="172" class="dggi53a-t">Glucose -&gt; pyruvate</text>
  <text x="24" y="190" class="dggi53a-s">glycolysis</text>
  <line x1="215" y1="92" x2="392" y2="92" class="dggi53a-p"/>
  <polygon points="392,86 404,92 392,98" fill="var(--dg-muted)"/>
  <text x="310" y="68" text-anchor="middle" class="dggi53a-t" font-weight="700">Alanine</text>
  <g class="dggi53a-m1"><circle cx="302" cy="92" r="9" class="dggi53a-c"/><circle cx="318" cy="92" r="7" class="dggi53a-n"/></g>
  <line x1="404" y1="172" x2="228" y2="172" class="dggi53a-p"/>
  <polygon points="228,166 216,172 228,178" fill="var(--dg-muted)"/>
  <text x="310" y="200" text-anchor="middle" class="dggi53a-t" font-weight="700">Glucose</text>
  <circle cx="310" cy="172" r="9" class="dggi53a-c dggi53a-m2"/>
  <circle cx="427" cy="103" r="7" class="dggi53a-n"/>
  <text x="442" y="108" class="dggi53a-t">Nitrogen -&gt; urea -&gt; urine</text>
  <circle cx="427" cy="162" r="9" class="dggi53a-c"/>
  <text x="442" y="160" class="dggi53a-t">Carbon -&gt; pyruvate</text>
  <text x="442" y="178" class="dggi53a-t">-&gt; glucose</text>
  <circle cx="176" cy="232" r="7" class="dggi53a-n"/><text x="190" y="236" class="dggi53a-s">nitrogen</text>
  <circle cx="306" cy="232" r="8" class="dggi53a-c"/><text x="322" y="236" class="dggi53a-s">carbon skeleton</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi53-cycle"] = {
  title: "Urea cycle in two compartments",
  caption: "Follow the highlight through steps 1 to 5. Nitrogen 1 enters from ammonium in the mitochondrion, and nitrogen 2 enters from aspartate in the cytosol. Citrulline leaves the mitochondrion, and ornithine returns. CPS I (step 1) is rate-limiting.",
  svg: `<svg viewBox="0 0 640 320" role="img" aria-label="Urea cycle. In the mitochondrion ammonium becomes carbamoyl phosphate, which joins ornithine to form citrulline. In the cytosol citrulline joins aspartate to form argininosuccinate, which splits into fumarate and arginine. Arginine releases urea and ornithine, which returns to the mitochondrion.">
  <style>
    .dggi53b-mito { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2; stroke-dasharray: 6 4; }
    .dggi53b-t { font-size: 13px; font-weight: 600; }
    .dggi53b-s { font-size: 11px; }
    .dggi53b-h { font-size: 12px; font-weight: 700; }
    .dggi53b-p { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi53b-n1 { stroke: var(--dg-warm); stroke-width: 2.5; fill: none; }
    .dggi53b-n2 { stroke: var(--dg-cool); stroke-width: 2.5; fill: none; }
    .dggi53b-k { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi53b-g { fill: var(--dg-accent); opacity: 0; animation: dggi53bG 10s linear infinite; }
    .dggi53b-d2 { animation-delay: 2s; }
    .dggi53b-d3 { animation-delay: 4s; }
    .dggi53b-d4 { animation-delay: 6s; }
    .dggi53b-d5 { animation-delay: 8s; }
    @keyframes dggi53bG { 0% { opacity: 0 } 3%,17% { opacity: .5 } 21%,100% { opacity: 0 } }
  </style>
  <rect x="8" y="30" width="252" height="270" rx="26" class="dggi53b-mito"/>
  <text x="26" y="22" class="dggi53b-h">MITOCHONDRION</text>
  <text x="290" y="22" class="dggi53b-h">CYTOSOL</text>
  <text x="26" y="62" class="dggi53b-t">NH4+ + CO2</text>
  <text x="26" y="78" class="dggi53b-s">nitrogen 1</text>
  <path d="M60 86 V136" class="dggi53b-n1"/><polygon points="54,136 66,136 60,147" fill="var(--dg-warm)"/>
  <text x="90" y="110" class="dggi53b-s">CPS I: 2 ATP</text>
  <text x="90" y="124" class="dggi53b-s">rate-limiting</text>
  <text x="26" y="166" class="dggi53b-t">Carbamoyl phosphate</text>
  <path d="M60 174 V232" class="dggi53b-n1"/><polygon points="54,232 66,232 60,243" fill="var(--dg-warm)"/>
  <text x="90" y="200" class="dggi53b-s">OTC</text>
  <text x="26" y="262" class="dggi53b-t">Citrulline</text>
  <text x="186" y="166" class="dggi53b-t">Ornithine</text>
  <path d="M212 174 C206 205 150 214 72 216" class="dggi53b-p"/>
  <path d="M94 258 H316" class="dggi53b-p"/><polygon points="316,252 328,258 316,264" fill="var(--dg-muted)"/>
  <text x="332" y="262" class="dggi53b-t">Citrulline</text>
  <path d="M396 258 H468" class="dggi53b-p"/><polygon points="468,252 480,258 468,264" fill="var(--dg-muted)"/>
  <text x="484" y="262" class="dggi53b-t">Argininosuccinate</text>
  <text x="386" y="308" class="dggi53b-t">Aspartate (nitrogen 2)</text>
  <path d="M432 294 V268" class="dggi53b-n2"/><polygon points="426,272 438,272 432,262" fill="var(--dg-cool)"/>
  <path d="M530 246 V178" class="dggi53b-p"/><polygon points="524,178 536,178 530,167" fill="var(--dg-muted)"/>
  <text x="504" y="160" class="dggi53b-t">Arginine</text>
  <path d="M530 222 H568" class="dggi53b-p"/><polygon points="568,216 580,222 568,228" fill="var(--dg-muted)"/>
  <text x="566" y="206" class="dggi53b-t">Fumarate</text>
  <path d="M498 156 H402" class="dggi53b-p"/><polygon points="402,150 390,156 402,162" fill="var(--dg-muted)"/>
  <text x="326" y="160" class="dggi53b-t">Ornithine</text>
  <path d="M320 156 H264" class="dggi53b-p"/><polygon points="264,150 252,156 264,162" fill="var(--dg-muted)"/>
  <path d="M446 156 V84" class="dggi53b-p"/><polygon points="440,84 452,84 446,73" fill="var(--dg-good)"/>
  <text x="426" y="62" class="dggi53b-t" font-size="16">UREA</text>
  <text x="470" y="62" class="dggi53b-s">to kidney and urine</text>
  <text x="462" y="128" class="dggi53b-s">arginase</text>
  <text x="462" y="222" class="dggi53b-s">lyase</text>
  <text x="392" y="234" class="dggi53b-s">synthetase</text>
  <circle cx="76" cy="113" r="17" class="dggi53b-g"/><circle cx="76" cy="113" r="10" class="dggi53b-k"/><text x="76" y="117" text-anchor="middle" class="dggi53b-h">1</text>
  <circle cx="76" cy="196" r="17" class="dggi53b-g dggi53b-d2"/><circle cx="76" cy="196" r="10" class="dggi53b-k"/><text x="76" y="200" text-anchor="middle" class="dggi53b-h">2</text>
  <circle cx="432" cy="250" r="17" class="dggi53b-g dggi53b-d3"/><circle cx="432" cy="250" r="10" class="dggi53b-k"/><text x="432" y="254" text-anchor="middle" class="dggi53b-h">3</text>
  <circle cx="514" cy="218" r="17" class="dggi53b-g dggi53b-d4"/><circle cx="514" cy="218" r="10" class="dggi53b-k"/><text x="514" y="222" text-anchor="middle" class="dggi53b-h">4</text>
  <circle cx="446" cy="140" r="17" class="dggi53b-g dggi53b-d5"/><circle cx="446" cy="140" r="10" class="dggi53b-k"/><text x="446" y="144" text-anchor="middle" class="dggi53b-h">5</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi53-block"] = {
  title: "Why orotic acid separates the two early blocks",
  caption: "Top: with CPS I missing, no carbamoyl phosphate forms, so only ammonium builds up. Bottom: with OTC missing, carbamoyl phosphate forms but cannot go forward, so it spills into pyrimidine synthesis and orotic acid appears in the urine. Citrulline is low in both.",
  svg: `<svg viewBox="0 0 620 300" role="img" aria-label="Two rows. In CPS I deficiency the block is before carbamoyl phosphate and orotic acid does not rise. In OTC deficiency the block is after carbamoyl phosphate, which is diverted to orotic acid.">
  <style>
    .dggi53c-row { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi53c-h { font-size: 13px; font-weight: 700; }
    .dggi53c-t { font-size: 13px; }
    .dggi53c-s { font-size: 11px; }
    .dggi53c-p { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi53c-o { fill: none; stroke: var(--dg-warm); stroke-width: 3; }
    .dggi53c-x { stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; }
    .dggi53c-d { fill: var(--dg-warm); }
    .dggi53c-a { animation: dggi53cA 3.6s ease-out infinite; }
    .dggi53c-b { animation: dggi53cB 3.6s linear infinite; }
    .dggi53c-e { animation: dggi53cB 3.6s linear infinite 1.8s; }
    @keyframes dggi53cA { 0% { transform: translateX(-34px); opacity: 0 } 30%,85% { transform: translateX(0); opacity: 1 } 100% { transform: translateX(0); opacity: 0 } }
    @keyframes dggi53cB { 0% { transform: translateY(-26px); opacity: 0 } 15%,80% { opacity: 1 } 100% { transform: translateY(18px); opacity: 0 } }
  </style>
  <rect x="8" y="8" width="604" height="112" rx="14" class="dggi53c-row"/>
  <text x="24" y="32" class="dggi53c-h">CPS I deficiency</text>
  <text x="24" y="76" class="dggi53c-t">Ammonium</text>
  <text x="24" y="94" class="dggi53c-s">builds up</text>
  <path d="M96 72 H196" class="dggi53c-p"/><polygon points="196,66 208,72 196,78" fill="var(--dg-muted)"/>
  <g class="dggi53c-a"><circle cx="110" cy="72" r="5" class="dggi53c-d"/><circle cx="123" cy="72" r="5" class="dggi53c-d"/></g>
  <line x1="140" y1="60" x2="164" y2="84" class="dggi53c-x"/><line x1="164" y1="60" x2="140" y2="84" class="dggi53c-x"/>
  <text x="216" y="76" class="dggi53c-t">Carbamoyl phosphate</text>
  <text x="216" y="94" class="dggi53c-s">not made</text>
  <path d="M350 72 H446" class="dggi53c-p"/><polygon points="446,66 458,72 446,78" fill="var(--dg-muted)"/>
  <text x="384" y="62" class="dggi53c-s">OTC</text>
  <text x="466" y="76" class="dggi53c-t">Citrulline low</text>
  <text x="420" y="110" class="dggi53c-h">Orotic acid not increased</text>
  <rect x="8" y="132" width="604" height="160" rx="14" class="dggi53c-row"/>
  <text x="24" y="156" class="dggi53c-h">OTC deficiency</text>
  <text x="24" y="196" class="dggi53c-t">Ammonium</text>
  <text x="24" y="214" class="dggi53c-s">builds up</text>
  <path d="M96 192 H196" class="dggi53c-p"/><polygon points="196,186 208,192 196,198" fill="var(--dg-muted)"/>
  <text x="128" y="182" class="dggi53c-s">CPS I</text>
  <text x="216" y="196" class="dggi53c-t">Carbamoyl phosphate</text>
  <path d="M350 192 H446" class="dggi53c-p"/><polygon points="446,186 458,192 446,198" fill="var(--dg-muted)"/>
  <line x1="386" y1="180" x2="410" y2="204" class="dggi53c-x"/><line x1="410" y1="180" x2="386" y2="204" class="dggi53c-x"/>
  <text x="466" y="196" class="dggi53c-t">Citrulline low</text>
  <path d="M276 206 V250" class="dggi53c-o"/><polygon points="269,250 283,250 276,262" fill="var(--dg-warm)"/>
  <circle cx="276" cy="226" r="6" class="dggi53c-d dggi53c-b"/><circle cx="276" cy="226" r="6" class="dggi53c-d dggi53c-e"/>
  <text x="292" y="238" class="dggi53c-s">spills into pyrimidine synthesis</text>
  <text x="216" y="280" class="dggi53c-h">Orotic acid increased in urine</text>
</svg>`
};
