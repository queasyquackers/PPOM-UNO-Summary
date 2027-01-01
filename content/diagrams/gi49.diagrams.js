window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi49-nitrogen"] = {
  title: "Two steps that free the amino group",
  caption: "Step 1: an aminotransferase (with PLP) passes the amino group from an amino acid to alpha-ketoglutarate, making glutamate. Nothing is released yet. Step 2: glutamate dehydrogenase (GDH) frees the nitrogen as ammonium and returns alpha-ketoglutarate to step 1. The carbon skeleton left behind (the alpha-keto acid) goes on to make energy, glucose or ketone bodies (Slide 26).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="An amino acid gives its amino group to alpha-ketoglutarate through an aminotransferase that needs PLP, leaving an alpha-keto acid and forming glutamate. Glutamate dehydrogenase then releases ammonium from glutamate, which goes to the urea cycle, and alpha-ketoglutarate returns to the first step.">
  <style>
    .dggi49a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi49a-h { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi49a-s { font-size: 11.5px; text-anchor: middle; }
    .dggi49a-p { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi49a-hd { fill: var(--dg-muted); }
    .dggi49a-n { fill: none; stroke: var(--dg-warm); stroke-width: 5; stroke-dasharray: 2 20; stroke-linecap: round; animation: dggi49aflow 1.7s linear infinite; }
    .dggi49a-c { fill: none; stroke: var(--dg-cool); stroke-width: 5; stroke-dasharray: 2 20; stroke-linecap: round; animation: dggi49aflow 1.7s linear infinite; }
    .dggi49a-e { fill: var(--dg-accent); }
    @keyframes dggi49aflow { from { stroke-dashoffset: 22 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="10" y="40" width="130" height="44" rx="10" class="dggi49a-box"/>
  <text x="75" y="67" class="dggi49a-h">Amino acid</text>
  <rect x="10" y="176" width="130" height="44" rx="10" class="dggi49a-box"/>
  <text x="75" y="196" class="dggi49a-h">Alpha-keto acid</text>
  <text x="75" y="212" class="dggi49a-s">carbon skeleton</text>
  <rect x="270" y="40" width="130" height="44" rx="10" class="dggi49a-box"/>
  <text x="335" y="67" class="dggi49a-h">Glutamate</text>
  <rect x="262" y="176" width="146" height="44" rx="10" class="dggi49a-box"/>
  <text x="335" y="203" class="dggi49a-h">Alpha-ketoglutarate</text>
  <rect x="510" y="40" width="120" height="44" rx="10" class="dggi49a-box"/>
  <text x="570" y="60" class="dggi49a-h">Free NH4+</text>
  <text x="570" y="76" class="dggi49a-s">to urea cycle</text>
  <path d="M75 84 V168" class="dggi49a-p"/>
  <path d="M75 84 V168" class="dggi49a-c"/>
  <path d="M75 176 l-6 -11 h12 z" class="dggi49a-hd"/>
  <path d="M140 62 H262" class="dggi49a-p"/>
  <path d="M140 62 H262" class="dggi49a-n"/>
  <path d="M270 62 l-11 -6 v12 z" class="dggi49a-hd"/>
  <path d="M300 176 V92" class="dggi49a-p"/>
  <path d="M300 176 V92" class="dggi49a-c"/>
  <path d="M300 84 l-6 11 h12 z" class="dggi49a-hd"/>
  <path d="M400 62 H502" class="dggi49a-p"/>
  <path d="M400 62 H502" class="dggi49a-n"/>
  <path d="M510 62 l-11 -6 v12 z" class="dggi49a-hd"/>
  <path d="M370 84 V168" class="dggi49a-p"/>
  <path d="M370 84 V168" class="dggi49a-c"/>
  <path d="M370 176 l-6 -11 h12 z" class="dggi49a-hd"/>
  <text x="201" y="112" class="dggi49a-h dggi49a-e">1. Aminotransferase</text>
  <text x="201" y="129" class="dggi49a-s">PLP (vitamin B6)</text>
  <text x="201" y="145" class="dggi49a-s">amino group is moved</text>
  <text x="456" y="112" class="dggi49a-h dggi49a-e">2. GDH</text>
  <text x="456" y="129" class="dggi49a-s">amino group is freed</text>
  <circle cx="186" cy="248" r="5" fill="var(--dg-warm)"/>
  <text x="250" y="252" class="dggi49a-s">amino nitrogen</text>
  <circle cx="356" cy="248" r="5" fill="var(--dg-cool)"/>
  <text x="424" y="252" class="dggi49a-s">carbon skeleton</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi49-phe-blocks"] = {
  title: "One pathway, two blocks: PKU and alcaptonuria",
  caption: "Phenylalanine flows down to fumarate (TCA cycle) and acetoacetate (ketone body). Block 1, phenylalanine hydroxylase, causes classical PKU: phenylalanine backs up into the phenylketones and tyrosine runs short. Failure to recycle its cofactor BH4 (dihydropteridine reductase) causes atypical PKU. Block 2, homogentisate oxidase, causes alcaptonuria: homogentisate builds up, darkens urine and deposits in joints (Slides 38-41).",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Phenylalanine is converted to tyrosine by phenylalanine hydroxylase with the cofactor BH4, tyrosine to homogentisate, and homogentisate by homogentisate oxidase to fumarate and acetoacetate. A block at the hydroxylase diverts phenylalanine to phenylpyruvate, phenylacetate and phenyllactate. A block at the oxidase makes homogentisate accumulate.">
  <style>
    .dggi49b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi49b-h { font-size: 12.5px; font-weight: 700; text-anchor: middle; }
    .dggi49b-s { font-size: 11px; text-anchor: middle; }
    .dggi49b-p { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi49b-hd { fill: var(--dg-muted); }
    .dggi49b-f { fill: none; stroke: var(--dg-cool); stroke-width: 5; stroke-dasharray: 2 18; stroke-linecap: round; animation: dggi49bflow 1.8s linear infinite; }
    .dggi49b-d { fill: none; stroke: var(--dg-warm); stroke-width: 5; stroke-dasharray: 2 18; stroke-linecap: round; animation: dggi49bflow 1.8s linear infinite; }
    .dggi49b-x { stroke: var(--dg-warm); stroke-width: 4; animation: dggi49bpulse 2.4s ease-in-out infinite; }
    .dggi49b-w { fill: var(--dg-warm); }
    @keyframes dggi49bflow { from { stroke-dashoffset: 20 } to { stroke-dashoffset: 0 } }
    @keyframes dggi49bpulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <rect x="8" y="110" width="116" height="40" rx="10" class="dggi49b-box"/>
  <text x="66" y="135" class="dggi49b-h">Phenylalanine</text>
  <rect x="210" y="110" width="96" height="40" rx="10" class="dggi49b-box"/>
  <text x="258" y="135" class="dggi49b-h">Tyrosine</text>
  <rect x="354" y="110" width="112" height="40" rx="10" class="dggi49b-box"/>
  <text x="410" y="135" class="dggi49b-h">Homogentisate</text>
  <rect x="546" y="76" width="88" height="40" rx="10" class="dggi49b-box"/>
  <text x="590" y="93" class="dggi49b-h">Fumarate</text>
  <text x="590" y="108" class="dggi49b-s">TCA cycle</text>
  <rect x="546" y="146" width="88" height="40" rx="10" class="dggi49b-box"/>
  <text x="590" y="163" class="dggi49b-h">Acetoacetate</text>
  <text x="590" y="178" class="dggi49b-s">ketone body</text>
  <path d="M124 130 H202" class="dggi49b-p"/>
  <path d="M124 130 H202" class="dggi49b-f"/>
  <path d="M210 130 l-11 -6 v12 z" class="dggi49b-hd"/>
  <path d="M306 130 H346" class="dggi49b-p"/>
  <path d="M306 130 H346" class="dggi49b-f"/>
  <path d="M354 130 l-11 -6 v12 z" class="dggi49b-hd"/>
  <path d="M466 130 H516 L540 104" class="dggi49b-p"/>
  <path d="M516 130 L540 158" class="dggi49b-p"/>
  <path d="M466 130 H516" class="dggi49b-f"/>
  <path d="M546 98 l-12 3 l8 8 z" class="dggi49b-hd"/>
  <path d="M546 164 l-12 -4 l8 -8 z" class="dggi49b-hd"/>
  <path d="M158 116 l16 28 M174 116 l-16 28" class="dggi49b-x"/>
  <path d="M484 116 l16 28 M500 116 l-16 28" class="dggi49b-x"/>
  <text x="166" y="42" class="dggi49b-h dggi49b-w">1. Classical PKU</text>
  <text x="166" y="59" class="dggi49b-s">phenylalanine hydroxylase</text>
  <text x="166" y="76" class="dggi49b-s">cofactor BH4; recycling</text>
  <text x="166" y="92" class="dggi49b-s">failure = atypical PKU</text>
  <text x="470" y="42" class="dggi49b-h dggi49b-w">2. Alcaptonuria</text>
  <text x="470" y="59" class="dggi49b-s">homogentisate oxidase</text>
  <path d="M66 150 V208" class="dggi49b-p"/>
  <path d="M66 150 V208" class="dggi49b-d"/>
  <path d="M66 216 l-6 -11 h12 z" class="dggi49b-w"/>
  <rect x="8" y="218" width="220" height="62" rx="10" class="dggi49b-box"/>
  <text x="118" y="237" class="dggi49b-s">phenylpyruvate, phenylacetate,</text>
  <text x="118" y="252" class="dggi49b-s">phenyllactate</text>
  <text x="118" y="270" class="dggi49b-h dggi49b-w">musty urine</text>
  <path d="M410 150 V208" class="dggi49b-p"/>
  <path d="M410 150 V208" class="dggi49b-d"/>
  <path d="M410 216 l-6 -11 h12 z" class="dggi49b-w"/>
  <rect x="300" y="218" width="220" height="62" rx="10" class="dggi49b-box"/>
  <text x="410" y="240" class="dggi49b-s">oxidizes to dark pigment</text>
  <text x="410" y="262" class="dggi49b-h dggi49b-w">dark urine, joint deposits</text>
</svg>`
};
