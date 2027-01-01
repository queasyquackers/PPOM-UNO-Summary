window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi31-citrate-shuttle"] = {
  title: "The citrate shuttle",
  caption: "Acetyl CoA leaves the mitochondrion as citrate. Citrate lyase frees it in the cytosol for fatty acid synthesis. The leftover oxaloacetate (OAA) returns as pyruvate, and malic enzyme makes some NADPH on the way (Slides 7-8).",
  svg: `
<svg viewBox="0 0 640 290" role="img" aria-label="Inside the mitochondrion, pyruvate forms acetyl CoA and oxaloacetate, which join as citrate. Citrate moves to the cytosol and is split by citrate lyase into acetyl CoA, used for fatty acids, and oxaloacetate, which becomes malate and then pyruvate with release of carbon dioxide and NADPH. Pyruvate returns to the mitochondrion.">
  <style>
    .dggi31a-mito { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi31a-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi31a-e { font-size: 12px; text-anchor: middle; }
    .dggi31a-h { font-size: 12px; font-weight: 700; }
    .dggi31a-out { stroke: var(--dg-accent); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi31aflow 1.4s linear infinite; }
    .dggi31a-back { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi31aflow 1.4s linear infinite; }
    .dggi31a-ha { fill: var(--dg-accent); }
    .dggi31a-hb { fill: var(--dg-cool); }
    .dggi31a-glow { animation: dggi31apulse 2.8s ease-in-out infinite; }
    @keyframes dggi31aflow { from { stroke-dashoffset: 30 } to { stroke-dashoffset: 0 } }
    @keyframes dggi31apulse { 0%,100% { opacity: .6 } 50% { opacity: 1 } }
  </style>
  <rect x="12" y="30" width="250" height="248" rx="40" class="dggi31a-mito"/>
  <text x="40" y="20" class="dggi31a-h">Mitochondrion</text>
  <text x="330" y="20" class="dggi31a-h">Cytosol</text>
  <text x="75" y="102" class="dggi31a-t">Acetyl CoA</text>
  <text x="75" y="186" class="dggi31a-t">OAA</text>
  <text x="137" y="254" class="dggi31a-t">Pyruvate</text>
  <text x="212" y="86" class="dggi31a-t">Citrate</text>
  <path d="M116 98 L172 86" class="dggi31a-out"/>
  <polygon points="171,80 182,84 173,92" class="dggi31a-ha"/>
  <path d="M94 176 L190 100" class="dggi31a-out"/>
  <polygon points="186,96 198,94 193,106" class="dggi31a-ha"/>
  <path d="M110 240 L82 200" class="dggi31a-back"/>
  <polygon points="77,204 78,192 88,198" class="dggi31a-hb"/>
  <path d="M104 250 C 20 240 22 150 48 116" class="dggi31a-back"/>
  <polygon points="42,114 54,108 53,121" class="dggi31a-hb"/>
  <path d="M242 82 L326 82" class="dggi31a-out"/>
  <polygon points="326,75 338,82 326,89" class="dggi31a-ha"/>
  <text x="368" y="87" class="dggi31a-t">Citrate</text>
  <path d="M398 82 L486 82" class="dggi31a-out"/>
  <polygon points="486,75 498,82 486,89" class="dggi31a-ha"/>
  <text x="442" y="68" class="dggi31a-e">citrate lyase</text>
  <text x="544" y="87" class="dggi31a-t">Acetyl CoA</text>
  <path d="M544 74 L544 52" class="dggi31a-out"/>
  <polygon points="537,53 544,42 551,53" class="dggi31a-ha"/>
  <text x="544" y="34" class="dggi31a-t dggi31a-glow">Fatty acids</text>
  <path d="M440 84 L512 138" class="dggi31a-out"/>
  <polygon points="507,142 521,145 516,132" class="dggi31a-ha"/>
  <text x="544" y="158" class="dggi31a-t">OAA</text>
  <path d="M544 166 L544 190" class="dggi31a-back"/>
  <polygon points="537,189 544,200 551,189" class="dggi31a-hb"/>
  <text x="544" y="217" class="dggi31a-t">Malate</text>
  <path d="M514 222 L372 248" class="dggi31a-back"/>
  <polygon points="373,241 361,250 375,255" class="dggi31a-hb"/>
  <text x="420" y="222" class="dggi31a-e">malic enzyme</text>
  <text x="470" y="262" class="dggi31a-t dggi31a-glow">NADPH + CO2 out</text>
  <text x="325" y="255" class="dggi31a-t">Pyruvate</text>
  <path d="M288 250 L184 250" class="dggi31a-back"/>
  <polygon points="185,243 173,250 185,257" class="dggi31a-hb"/>
</svg>`
};
window.LECTURE_DIAGRAMS["gi31-acc-switch"] = {
  title: "Malonyl CoA: make fat or burn fat",
  caption: "Top: fed state. Insulin keeps acetyl CoA carboxylase (ACC) active, malonyl CoA rises, and fatty acids stop at CPT-I. Bottom: fasted state. Glucagon turns ACC off, malonyl CoA falls, and fatty acids pass into the mitochondrion (Slides 9-11, 22).",
  svg: `
<svg viewBox="0 0 640 270" role="img" aria-label="Two rows. Fed: insulin activates acetyl CoA carboxylase, malonyl CoA is high and fatty acids are stopped at a closed CPT-I gate. Fasted: glucagon inactivates acetyl CoA carboxylase, malonyl CoA is low and fatty acids pass through the open CPT-I gate to beta-oxidation.">
  <style>
    .dggi31b-row { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi31b-t { font-size: 14px; font-weight: 700; }
    .dggi31b-s { font-size: 12px; }
    .dggi31b-on { fill: var(--dg-good); }
    .dggi31b-off { fill: var(--dg-warm); }
    .dggi31b-ar { stroke: var(--dg-ink); stroke-width: 2; }
    .dggi31b-hd { fill: var(--dg-ink); }
    .dggi31b-wall { stroke: var(--dg-ink); stroke-width: 4; }
    .dggi31b-gate { stroke: var(--dg-warm); stroke-width: 6; }
    .dggi31b-fa { fill: var(--dg-accent); }
    .dggi31b-stop { animation: dggi31bstop 3s ease-in-out infinite; }
    .dggi31b-go { animation: dggi31bgo 3s linear infinite; }
    @keyframes dggi31bstop { 0%,100% { transform: translateX(-26px) } 50% { transform: translateX(0) } }
    @keyframes dggi31bgo { 0% { transform: translateX(-30px); opacity: .3 } 20% { opacity: 1 } 85% { opacity: 1 } 100% { transform: translateX(70px); opacity: .3 } }
  </style>
  <rect x="8" y="8" width="624" height="120" rx="12" class="dggi31b-row"/>
  <text x="22" y="32" class="dggi31b-t">FED</text>
  <text x="22" y="76" class="dggi31b-t">Insulin</text>
  <line x1="78" y1="71" x2="110" y2="71" class="dggi31b-ar"/><polygon points="110,65 120,71 110,77" class="dggi31b-hd"/>
  <text x="128" y="76" class="dggi31b-t dggi31b-on">ACC on</text>
  <text x="128" y="94" class="dggi31b-s">phosphate off</text>
  <line x1="188" y1="71" x2="220" y2="71" class="dggi31b-ar"/><polygon points="220,65 230,71 220,77" class="dggi31b-hd"/>
  <text x="238" y="76" class="dggi31b-t dggi31b-on">Malonyl CoA HIGH</text>
  <text x="238" y="94" class="dggi31b-s">fat synthesis runs</text>
  <line x1="470" y1="24" x2="470" y2="52" class="dggi31b-wall"/>
  <line x1="470" y1="54" x2="470" y2="92" class="dggi31b-gate"/>
  <line x1="470" y1="94" x2="470" y2="118" class="dggi31b-wall"/>
  <text x="480" y="44" class="dggi31b-t dggi31b-off">CPT-I blocked</text>
  <circle cx="454" cy="73" r="9" class="dggi31b-fa dggi31b-stop"/>
  <text x="480" y="78" class="dggi31b-s">no beta-oxidation</text>
  <text x="480" y="112" class="dggi31b-s">mitochondrion</text>
  <rect x="8" y="142" width="624" height="120" rx="12" class="dggi31b-row"/>
  <text x="22" y="166" class="dggi31b-t">FASTED</text>
  <text x="22" y="210" class="dggi31b-t">Glucagon</text>
  <line x1="94" y1="205" x2="112" y2="205" class="dggi31b-ar"/><polygon points="112,199 122,205 112,211" class="dggi31b-hd"/>
  <text x="128" y="210" class="dggi31b-t dggi31b-off">ACC off</text>
  <text x="128" y="228" class="dggi31b-s">phosphate on</text>
  <line x1="188" y1="205" x2="220" y2="205" class="dggi31b-ar"/><polygon points="220,199 230,205 220,211" class="dggi31b-hd"/>
  <text x="238" y="210" class="dggi31b-t dggi31b-off">Malonyl CoA LOW</text>
  <text x="238" y="228" class="dggi31b-s">fat synthesis stops</text>
  <line x1="470" y1="158" x2="470" y2="188" class="dggi31b-wall"/>
  <line x1="470" y1="226" x2="470" y2="252" class="dggi31b-wall"/>
  <text x="480" y="178" class="dggi31b-t dggi31b-on">CPT-I open</text>
  <circle cx="448" cy="207" r="9" class="dggi31b-fa dggi31b-go"/>
  <text x="530" y="212" class="dggi31b-s">beta-oxidation</text>
  <text x="480" y="246" class="dggi31b-s">mitochondrion</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi31-fas-cycle"] = {
  title: "One round of fatty acid synthase",
  caption: "The highlight moves through the four chemical steps that follow loading. CO2 leaves at condensation, NADPH is used twice, and water leaves once. Each round adds two carbons, and the cycle repeats until the chain reaches 16 carbons (Slides 12-13).",
  svg: `
<svg viewBox="0 0 640 250" role="img" aria-label="Cycle of fatty acid synthase: condensation releases carbon dioxide and leaves a keto group, reduction with NADPH gives a hydroxyl group, dehydration releases water and leaves a double bond, and a second reduction with NADPH gives a saturated chain two carbons longer, which returns for another malonyl CoA.">
  <style>
    .dggi31c-b { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi31c-hi { fill: none; stroke: var(--dg-accent); stroke-width: 4; opacity: .25; animation: dggi31cstep 6s linear infinite; }
    .dggi31c-d2 { animation-delay: 1.5s; }
    .dggi31c-d3 { animation-delay: 3s; }
    .dggi31c-d4 { animation-delay: 4.5s; }
    .dggi31c-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi31c-s { font-size: 12px; text-anchor: middle; }
    .dggi31c-w { font-size: 12px; font-weight: 700; text-anchor: middle; fill: var(--dg-warm); }
    .dggi31c-c { font-size: 12px; font-weight: 700; text-anchor: middle; fill: var(--dg-cool); }
    .dggi31c-l { stroke: var(--dg-ink); stroke-width: 2; fill: none; }
    .dggi31c-h { fill: var(--dg-ink); }
    @keyframes dggi31cstep { 0% { opacity: 1 } 22% { opacity: 1 } 27% { opacity: .2 } 96% { opacity: .2 } 100% { opacity: 1 } }
  </style>
  <rect x="10" y="70" width="134" height="62" rx="10" class="dggi31c-b"/><rect x="10" y="70" width="134" height="62" rx="10" class="dggi31c-hi"/>
  <text x="77" y="96" class="dggi31c-t">1 Condensation</text><text x="77" y="118" class="dggi31c-s">keto group</text>
  <rect x="172" y="70" width="134" height="62" rx="10" class="dggi31c-b"/><rect x="172" y="70" width="134" height="62" rx="10" class="dggi31c-hi dggi31c-d2"/>
  <text x="239" y="96" class="dggi31c-t">2 Reduction</text><text x="239" y="118" class="dggi31c-s">hydroxyl group</text>
  <rect x="334" y="70" width="134" height="62" rx="10" class="dggi31c-b"/><rect x="334" y="70" width="134" height="62" rx="10" class="dggi31c-hi dggi31c-d3"/>
  <text x="401" y="96" class="dggi31c-t">3 Dehydration</text><text x="401" y="118" class="dggi31c-s">double bond</text>
  <rect x="496" y="70" width="134" height="62" rx="10" class="dggi31c-b"/><rect x="496" y="70" width="134" height="62" rx="10" class="dggi31c-hi dggi31c-d4"/>
  <text x="563" y="96" class="dggi31c-t">4 Reduction</text><text x="563" y="118" class="dggi31c-s">saturated, +2 C</text>
  <line x1="144" y1="101" x2="162" y2="101" class="dggi31c-l"/><polygon points="162,95 171,101 162,107" class="dggi31c-h"/>
  <line x1="306" y1="101" x2="324" y2="101" class="dggi31c-l"/><polygon points="324,95 333,101 324,107" class="dggi31c-h"/>
  <line x1="468" y1="101" x2="486" y2="101" class="dggi31c-l"/><polygon points="486,95 495,101 486,107" class="dggi31c-h"/>
  <text x="77" y="32" class="dggi31c-w">CO2 out</text>
  <line x1="77" y1="66" x2="77" y2="48" class="dggi31c-l"/><polygon points="71,49 77,39 83,49" class="dggi31c-h"/>
  <text x="401" y="32" class="dggi31c-w">Water out</text>
  <line x1="401" y1="66" x2="401" y2="48" class="dggi31c-l"/><polygon points="395,49 401,39 407,49" class="dggi31c-h"/>
  <text x="239" y="32" class="dggi31c-c">NADPH in</text>
  <line x1="239" y1="40" x2="239" y2="58" class="dggi31c-l"/><polygon points="233,57 239,67 245,57" class="dggi31c-h"/>
  <text x="563" y="32" class="dggi31c-c">NADPH in</text>
  <line x1="563" y1="40" x2="563" y2="58" class="dggi31c-l"/><polygon points="557,57 563,67 569,57" class="dggi31c-h"/>
  <path d="M563 134 C 563 205 77 205 77 146" class="dggi31c-l"/><polygon points="71,147 77,136 83,147" class="dggi31c-h"/>
  <text x="320" y="162" class="dggi31c-t">Chain moves back; a new malonyl CoA loads</text>
  <text x="320" y="226" class="dggi31c-s">Repeat to 16 carbons (palmitate)</text>
</svg>`
};
