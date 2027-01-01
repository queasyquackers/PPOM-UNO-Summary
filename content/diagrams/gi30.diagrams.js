window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi30-route"] = {
  title: "From fat cell to ketone body: two gates",
  caption: "In fasting, fatty acids leave the fat cell, ride on albumin to the liver, and enter the mitochondrion to become acetyl CoA and then ketone bodies. Gate 1 is hormone-sensitive lipase (HSL): glucagon and epinephrine open it, insulin closes it. Gate 2 is CPT-I: malonyl CoA, made during fatty acid synthesis, closes it. Both gates are open when the insulin-to-glucagon ratio is low.",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="Triacylglycerol in an adipocyte is split by hormone-sensitive lipase, gate 1. Fatty acids travel in blood on albumin to the liver cell, are activated to fatty acyl CoA, pass gate 2, CPT-I, into the mitochondrion, and become acetyl CoA and ketone bodies. Glucagon and epinephrine stimulate gate 1, insulin inhibits it, and malonyl CoA inhibits gate 2.">
  <style>
    .dggi30a-cell { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi30a-mito { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi30a-h { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .dggi30a-s { font-size: 11px; text-anchor: middle; }
    .dggi30a-path { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi30a-head { fill: var(--dg-muted); }
    .dggi30a-flow { fill: none; stroke: var(--dg-cool); stroke-width: 5; stroke-dasharray: 3 21; stroke-linecap: round; animation: dggi30aflow 1.6s linear infinite; }
    .dggi30a-gate { fill: var(--dg-accent); }
    .dggi30a-stop { stroke: var(--dg-warm); stroke-width: 3; fill: none; }
    .dggi30a-go { stroke: var(--dg-good); stroke-width: 3; fill: none; animation: dggi30apulse 2.4s ease-in-out infinite; }
    .dggi30a-goh { fill: var(--dg-good); }
    @keyframes dggi30aflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi30apulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <rect x="8" y="72" width="172" height="130" rx="18" class="dggi30a-cell"/>
  <rect x="284" y="72" width="348" height="130" rx="18" class="dggi30a-cell"/>
  <rect x="426" y="90" width="196" height="100" rx="26" class="dggi30a-mito"/>
  <text x="54" y="92" class="dggi30a-h">FAT CELL</text>
  <text x="232" y="92" class="dggi30a-h">BLOOD</text>
  <text x="350" y="92" class="dggi30a-h">LIVER CELL</text>
  <text x="524" y="110" class="dggi30a-h">MITOCHONDRION</text>
  <path d="M52 146 H580" class="dggi30a-path"/>
  <path d="M52 146 H580" class="dggi30a-flow"/>
  <path d="M588 146 l-10 -5 v10 z" class="dggi30a-head"/>
  <rect x="98" y="126" width="12" height="40" rx="3" class="dggi30a-gate"/>
  <rect x="420" y="126" width="12" height="40" rx="3" class="dggi30a-gate"/>
  <text x="48" y="132" class="dggi30a-s">stored TAG</text>
  <text x="145" y="132" class="dggi30a-s">fatty acid</text>
  <text x="104" y="182" class="dggi30a-h">1: HSL</text>
  <text x="232" y="132" class="dggi30a-s">fatty acid</text>
  <text x="232" y="166" class="dggi30a-s">on albumin</text>
  <text x="350" y="132" class="dggi30a-s">fatty acyl CoA</text>
  <text x="390" y="182" class="dggi30a-h">2: CPT-I</text>
  <text x="494" y="132" class="dggi30a-s">acetyl CoA</text>
  <text x="570" y="132" class="dggi30a-s">ketones</text>
  <path d="M104 48 V112" class="dggi30a-go"/>
  <path d="M104 120 l-5 -10 h10 z" class="dggi30a-goh"/>
  <text x="104" y="24" class="dggi30a-h">Glucagon, epinephrine</text>
  <text x="104" y="40" class="dggi30a-s">cAMP, protein kinase A: open</text>
  <path d="M104 234 V190 M92 190 H116" class="dggi30a-stop"/>
  <text x="104" y="252" class="dggi30a-h">Insulin</text>
  <text x="104" y="268" class="dggi30a-s">protein phosphatase 1: closed</text>
  <path d="M426 48 V118 M414 118 H438" class="dggi30a-stop"/>
  <text x="426" y="24" class="dggi30a-h">Malonyl CoA</text>
  <text x="426" y="40" class="dggi30a-s">present when fat is being made: closed</text>
  <text x="458" y="234" class="dggi30a-s">Short and medium chains diffuse in and skip gate 2</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi30-spiral"] = {
  title: "Beta-oxidation: one loop, two carbons",
  caption: "The same four reactions repeat. Each turn produces one FADH2 and one NADH, releases one acetyl CoA, and returns a chain that is two carbons shorter. MCAD deficiency stops reaction 1 once the chain is down to medium length (6 to 10 carbons). An 18-carbon chain needs 8 turns and gives 9 acetyl CoA, because the last turn leaves two.",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="A loop of four reactions. Fatty acyl CoA is oxidized, giving FADH2, then hydrated, then oxidized, giving NADH, then cleaved to release acetyl CoA. The remaining chain, two carbons shorter, goes around again.">
  <style>
    .dggi30b-ring { fill: none; stroke: var(--dg-line); stroke-width: 12; }
    .dggi30b-run { fill: none; stroke: var(--dg-accent); stroke-width: 5; stroke-dasharray: 4 20; stroke-linecap: round; animation: dggi30brun 2s linear infinite; }
    .dggi30b-n { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi30b-h { font-size: 13px; font-weight: 700; }
    .dggi30b-s { font-size: 12px; }
    .dggi30b-m { text-anchor: middle; }
    .dggi30b-e { text-anchor: end; }
    .dggi30b-out { fill: none; stroke: var(--dg-good); stroke-width: 3; animation: dggi30bp 2.4s ease-in-out infinite; }
    .dggi30b-outh { fill: var(--dg-good); }
    @keyframes dggi30brun { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi30bp { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <path d="M320 45 A100 100 0 0 1 320 245 A100 100 0 0 1 320 45" class="dggi30b-ring"/>
  <path d="M320 45 A100 100 0 0 1 320 245 A100 100 0 0 1 320 45" class="dggi30b-run"/>
  <text x="320" y="132" class="dggi30b-h dggi30b-m">Fatty acyl CoA</text>
  <text x="320" y="150" class="dggi30b-s dggi30b-m">2 carbons shorter</text>
  <text x="320" y="168" class="dggi30b-s dggi30b-m">each turn</text>
  <circle cx="391" cy="74" r="15" class="dggi30b-n"/><text x="391" y="79" class="dggi30b-h dggi30b-m">1</text>
  <circle cx="391" cy="216" r="15" class="dggi30b-n"/><text x="391" y="221" class="dggi30b-h dggi30b-m">2</text>
  <circle cx="249" cy="216" r="15" class="dggi30b-n"/><text x="249" y="221" class="dggi30b-h dggi30b-m">3</text>
  <circle cx="249" cy="74" r="15" class="dggi30b-n"/><text x="249" y="79" class="dggi30b-h dggi30b-m">4</text>
  <path d="M410 66 H436" class="dggi30b-out"/><path d="M446 66 l-10 -6 v12 z" class="dggi30b-outh"/>
  <text x="452" y="62" class="dggi30b-h">FADH2 out</text>
  <text x="452" y="79" class="dggi30b-s">acyl CoA dehydrogenase</text>
  <text x="452" y="96" class="dggi30b-s">(MCAD acts here)</text>
  <text x="416" y="214" class="dggi30b-h">Water added</text>
  <text x="416" y="231" class="dggi30b-s">enoyl CoA hydratase</text>
  <path d="M230 224 H204" class="dggi30b-out"/><path d="M194 224 l10 -6 v12 z" class="dggi30b-outh"/>
  <text x="188" y="220" class="dggi30b-h dggi30b-e">NADH out</text>
  <text x="188" y="237" class="dggi30b-s dggi30b-e">hydroxyacyl CoA</text>
  <text x="188" y="253" class="dggi30b-s dggi30b-e">dehydrogenase</text>
  <path d="M230 66 H204" class="dggi30b-out"/><path d="M194 66 l10 -6 v12 z" class="dggi30b-outh"/>
  <text x="188" y="62" class="dggi30b-h dggi30b-e">Acetyl CoA out</text>
  <text x="188" y="79" class="dggi30b-s dggi30b-e">ketoacyl CoA thiolase</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi30-ketones"] = {
  title: "Liver makes ketone bodies; other tissues burn them",
  caption: "Acetyl CoA is combined into HMG CoA and then released as acetoacetate, which is interconverted with beta-hydroxybutyrate (BHB). Both dissolve in blood without albumin. Acetone forms spontaneously and is breathed out. In other tissues BHB is first turned back into acetoacetate, which thiophorase then helps convert to acetyl CoA. The liver lacks thiophorase, so the traffic runs one way.",
  svg: `<svg viewBox="0 0 640 260" role="img" aria-label="In the liver, three acetyl CoA form HMG CoA by HMG CoA synthase, then acetoacetate by HMG CoA lyase, which interconverts with beta-hydroxybutyrate. These travel in the blood to brain, heart, muscle and kidney. There beta-hydroxybutyrate is turned back into acetoacetate, and thiophorase helps convert acetoacetate to acetyl CoA for ATP. Acetone leaves through the breath. The liver lacks thiophorase.">
  <style>
    .dggi30c-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi30c-h { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .dggi30c-s { font-size: 11px; text-anchor: middle; }
    .dggi30c-path { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi30c-head { fill: var(--dg-muted); }
    .dggi30c-flow { fill: none; stroke: var(--dg-cool); stroke-width: 5; stroke-dasharray: 3 21; stroke-linecap: round; animation: dggi30cflow 1.6s linear infinite; }
    .dggi30c-gas { fill: none; stroke: var(--dg-warm); stroke-width: 2.5; stroke-dasharray: 5 5; animation: dggi30cgas 1.4s linear infinite; }
    .dggi30c-gash { fill: var(--dg-warm); }
    @keyframes dggi30cflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi30cgas { from { stroke-dashoffset: 20 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="8" y="50" width="330" height="200" rx="18" class="dggi30c-box"/>
  <rect x="450" y="50" width="182" height="200" rx="18" class="dggi30c-box"/>
  <text x="120" y="72" class="dggi30c-h">LIVER MITOCHONDRION</text>
  <text x="394" y="72" class="dggi30c-h">BLOOD</text>
  <text x="541" y="72" class="dggi30c-h">BRAIN, HEART,</text>
  <text x="541" y="87" class="dggi30c-h">MUSCLE, KIDNEY</text>
  <text x="58" y="134" class="dggi30c-h">3 acetyl CoA</text>
  <path d="M100 130 H136" class="dggi30c-path"/><path d="M144 130 l-9 -5 v10 z" class="dggi30c-head"/>
  <text x="122" y="108" class="dggi30c-s">HMG CoA synthase</text>
  <text x="122" y="121" class="dggi30c-s">(rate-limiting)</text>
  <text x="178" y="134" class="dggi30c-h">HMG CoA</text>
  <path d="M210 130 H240" class="dggi30c-path"/><path d="M248 130 l-9 -5 v10 z" class="dggi30c-head"/>
  <text x="222" y="150" class="dggi30c-s">HMG CoA lyase</text>
  <text x="290" y="134" class="dggi30c-h">Acetoacetate</text>
  <path d="M290 150 V184" class="dggi30c-path"/>
  <path d="M290 142 l-5 9 h10 z M290 192 l-5 -9 h10 z" class="dggi30c-head"/>
  <text x="290" y="208" class="dggi30c-h">BHB</text>
  <path d="M332 130 H530" class="dggi30c-path"/><path d="M332 130 H530" class="dggi30c-flow"/>
  <path d="M308 204 H468" class="dggi30c-path"/><path d="M308 204 H468" class="dggi30c-flow"/>
  <path d="M540 130 l-10 -5 v10 z M478 204 l-10 -5 v10 z" class="dggi30c-head"/>
  <text x="394" y="172" class="dggi30c-s">no albumin needed</text>
  <path d="M290 118 V34" class="dggi30c-gas"/><path d="M290 24 l-6 11 h12 z" class="dggi30c-gash"/>
  <text x="300" y="18" class="dggi30c-h">Acetone: gas, fruity breath</text>
  <text x="498" y="118" class="dggi30c-s">acetoacetate</text>
  <text x="498" y="208" class="dggi30c-h">BHB</text>
  <path d="M498 194 V146" class="dggi30c-path"/><path d="M498 138 l-5 9 h10 z" class="dggi30c-head"/>
  <text x="584" y="134" class="dggi30c-h">thiophorase</text>
  <path d="M584 142 V160" class="dggi30c-path"/><path d="M584 168 l-5 -9 h10 z" class="dggi30c-head"/>
  <text x="584" y="184" class="dggi30c-h">2 acetyl CoA</text>
  <text x="584" y="208" class="dggi30c-s">TCA cycle, ATP</text>
  <text x="120" y="236" class="dggi30c-s">No thiophorase: cannot burn them</text>
</svg>`
};
