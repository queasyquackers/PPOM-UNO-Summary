window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi15-synthesis"] = {
  title: "Heme synthesis: two compartments, one brake",
  caption: "The pathway starts in the mitochondrion, passes through the cytosol for steps 2 to 5, and returns to finish. Heme (as hemin) feeds back to slow ALAS1; when any later step fails, that brake is lost and intermediates pile up. The dashed line marks the end of the linear intermediates: a block at step 2 or 3 gives neuropsychiatric symptoms, a block at step 4 or later gives photosensitivity. Pb marks the two steps that lead inhibits. PBG is porphobilinogen; HMB is hydroxymethylbilane.",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Glycine and succinyl CoA form ALA in the mitochondrion. In the cytosol ALA becomes porphobilinogen, then hydroxymethylbilane, then uroporphyrinogen III. The pathway returns to the mitochondrion to form protoporphyrin IX and heme. Heme inhibits step 1. Lead inhibits steps 2 and 8. Acute intermittent porphyria is a block at step 3, porphyria cutanea tarda at step 5, and erythropoietic protoporphyria at step 8.">
  <style>
    .dggi15a-mito { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 1.5; }
    .dggi15a-cyto { fill: var(--dg-surface); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi15a-box { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.2; }
    .dggi15a-t { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .dggi15a-s { font-size: 11px; text-anchor: middle; }
    .dggi15a-c { font-size: 11px; font-weight: 700; }
    .dggi15a-path { fill: none; stroke: var(--dg-muted); stroke-width: 2; }
    .dggi15a-head { fill: var(--dg-muted); }
    .dggi15a-flow { fill: none; stroke: var(--dg-cool); stroke-width: 4; stroke-dasharray: 3 21; stroke-linecap: round; animation: dggi15aflow 1.6s linear infinite; }
    .dggi15a-fb { fill: none; stroke: var(--dg-warm); stroke-width: 2.5; stroke-dasharray: 7 5; animation: dggi15afb 1.8s linear infinite; }
    .dggi15a-stop { stroke: var(--dg-warm); stroke-width: 4; }
    .dggi15a-pb { fill: var(--dg-warm); }
    .dggi15a-pbt { font-size: 10px; font-weight: 700; text-anchor: middle; }
    .dggi15a-ring { stroke: var(--dg-accent); stroke-width: 2; stroke-dasharray: 4 4; }
    @keyframes dggi15aflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi15afb { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="6" y="8" width="628" height="122" rx="14" class="dggi15a-mito"/>
  <rect x="6" y="142" width="628" height="162" rx="14" class="dggi15a-cyto"/>
  <text x="420" y="122" class="dggi15a-c">MITOCHONDRION</text>
  <text x="18" y="296" class="dggi15a-c">CYTOSOL</text>
  <path d="M75 86 V172" class="dggi15a-path"/>
  <path d="M75 86 V172" class="dggi15a-flow"/>
  <path d="M112 190 H590 V72" class="dggi15a-path"/>
  <path d="M112 190 H590 V72 H290" class="dggi15a-flow"/>
  <path d="M590 72 H290" class="dggi15a-path"/>
  <path d="M75 172 l-5 -9 h10 z M164 190 l-9 -5 v10 z M284 190 l-9 -5 v10 z M436 190 l-9 -5 v10 z M556 72 l9 -5 v10 z M290 72 l9 -5 v10 z" class="dggi15a-head"/>
  <path d="M212 72 H184 V103 H170" class="dggi15a-fb"/>
  <line x1="168" y1="93" x2="168" y2="113" class="dggi15a-stop"/>
  <text x="240" y="120" class="dggi15a-s">hemin slows ALAS1</text>
  <rect x="16" y="50" width="130" height="38" rx="7" class="dggi15a-box"/>
  <text x="81" y="66" class="dggi15a-t">Glycine +</text>
  <text x="81" y="81" class="dggi15a-t">succinyl CoA</text>
  <text x="84" y="107" class="dggi15a-c">1 ALAS (PLP)</text>
  <rect x="36" y="172" width="78" height="36" rx="7" class="dggi15a-box"/>
  <text x="75" y="195" class="dggi15a-t">ALA</text>
  <rect x="164" y="172" width="70" height="36" rx="7" class="dggi15a-box"/>
  <text x="199" y="195" class="dggi15a-t">PBG</text>
  <rect x="284" y="172" width="92" height="36" rx="7" class="dggi15a-box"/>
  <text x="330" y="187" class="dggi15a-t">HMB</text>
  <text x="330" y="202" class="dggi15a-s">linear chain</text>
  <rect x="436" y="172" width="104" height="36" rx="7" class="dggi15a-box"/>
  <text x="488" y="187" class="dggi15a-t">Uro III</text>
  <text x="488" y="202" class="dggi15a-s">closed ring</text>
  <text x="139" y="182" class="dggi15a-t">2</text>
  <text x="259" y="182" class="dggi15a-t">3</text>
  <text x="406" y="182" class="dggi15a-t">4</text>
  <text x="566" y="182" class="dggi15a-t">5</text>
  <text x="604" y="118" class="dggi15a-t">6, 7</text>
  <rect x="444" y="54" width="112" height="36" rx="7" class="dggi15a-box"/>
  <text x="500" y="77" class="dggi15a-t">Proto IX</text>
  <rect x="212" y="54" width="78" height="36" rx="7" class="dggi15a-box"/>
  <text x="251" y="77" class="dggi15a-t">HEME</text>
  <text x="366" y="62" class="dggi15a-t">8 (adds Fe2+)</text>
  <circle cx="139" cy="222" r="13" class="dggi15a-pb"/>
  <text x="139" y="248" class="dggi15a-pbt">Pb (lead)</text>
  <circle cx="330" cy="92" r="11" class="dggi15a-pb"/>
  <text x="330" y="118" class="dggi15a-pbt">Pb (lead)</text>
  <text x="259" y="226" class="dggi15a-t">AIP</text>
  <text x="566" y="226" class="dggi15a-t">PCT</text>
  <text x="404" y="96" class="dggi15a-t">EPP</text>
  <line x1="384" y1="150" x2="384" y2="296" class="dggi15a-ring"/>
  <text x="290" y="276" class="dggi15a-s">block here: neuropsychiatric</text>
  <text x="522" y="276" class="dggi15a-s">block here or later: photosensitive</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi15-bilirubin"] = {
  title: "Following bilirubin, and where jaundice begins",
  caption: "Bilirubin moves from macrophage to blood to liver to intestine; conjugation in the liver separates the unconjugated form (UCB) from the conjugated form (CB). Hemolysis overloads the start, liver damage weakens conjugation, and a blocked duct stops CB before the gut. With no CB in the gut there is no urobilinogen, so stool turns pale and CB spills into urine. Normally some urobilinogen is reabsorbed into blood and becomes urobilin in the kidney.",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="Four stations from left to right: macrophage converting heme to bilirubin, blood carrying unconjugated bilirubin on albumin, liver conjugating it with bilirubin UGT, and intestine forming urobilinogen. Urobilinogen becomes brown stercobilin in the colon or, after reabsorption into blood, yellow urobilin in the kidney. Below, hemolytic jaundice acts at the macrophage, hepatocellular jaundice at the liver, and obstructive jaundice between liver and intestine.">
  <style>
    .dggi15b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi15b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi15b-s { font-size: 11px; text-anchor: middle; }
    .dggi15b-line { stroke: var(--dg-muted); stroke-width: 2; fill: none; }
    .dggi15b-head { fill: var(--dg-muted); }
    .dggi15b-u { fill: var(--dg-warm); animation: dggi15bu 6s linear infinite; }
    .dggi15b-c { fill: var(--dg-good); animation: dggi15bc 6s linear infinite; }
    .dggi15b-d2 { animation-delay: -2s; }
    .dggi15b-d3 { animation-delay: -4s; }
    .dggi15b-mark { stroke: var(--dg-warm); stroke-width: 2; stroke-dasharray: 4 4; }
    .dggi15b-ku { fill: var(--dg-warm); }
    .dggi15b-kc { fill: var(--dg-good); }
    @keyframes dggi15bu { from { transform: translateX(0) } to { transform: translateX(300px) } }
    @keyframes dggi15bc { from { transform: translateX(0) } to { transform: translateX(170px) } }
  </style>
  <rect x="8" y="24" width="130" height="112" rx="12" class="dggi15b-box"/>
  <rect x="172" y="24" width="130" height="112" rx="12" class="dggi15b-box"/>
  <rect x="336" y="24" width="130" height="112" rx="12" class="dggi15b-box"/>
  <rect x="502" y="24" width="130" height="112" rx="12" class="dggi15b-box"/>
  <text x="73" y="44" class="dggi15b-t">Macrophage</text>
  <text x="73" y="62" class="dggi15b-s">heme oxygenase</text>
  <text x="73" y="120" class="dggi15b-s">biliverdin, then UCB</text>
  <text x="237" y="44" class="dggi15b-t">Blood</text>
  <text x="237" y="62" class="dggi15b-s">poorly soluble</text>
  <text x="237" y="120" class="dggi15b-s">UCB on albumin</text>
  <text x="401" y="44" class="dggi15b-t">Liver</text>
  <text x="401" y="62" class="dggi15b-s">bilirubin UGT</text>
  <text x="401" y="120" class="dggi15b-s">UCB becomes CB</text>
  <text x="567" y="44" class="dggi15b-t">Intestine</text>
  <text x="567" y="62" class="dggi15b-s">gut bacteria</text>
  <text x="567" y="120" class="dggi15b-s">urobilinogen</text>
  <line x1="60" y1="90" x2="590" y2="90" class="dggi15b-line"/>
  <path d="M172 90 l-9 -5 v10 z M336 90 l-9 -5 v10 z M502 90 l-9 -5 v10 z" class="dggi15b-head"/>
  <circle cx="75" cy="90" r="7" class="dggi15b-u"/>
  <circle cx="75" cy="90" r="7" class="dggi15b-u dggi15b-d2"/>
  <circle cx="75" cy="90" r="7" class="dggi15b-u dggi15b-d3"/>
  <circle cx="405" cy="90" r="7" class="dggi15b-c"/>
  <circle cx="405" cy="90" r="7" class="dggi15b-c dggi15b-d2"/>
  <circle cx="405" cy="90" r="7" class="dggi15b-c dggi15b-d3"/>
  <circle cx="190" cy="12" r="5" class="dggi15b-ku"/>
  <text x="252" y="16" class="dggi15b-s">UCB, unconjugated</text>
  <circle cx="350" cy="12" r="5" class="dggi15b-kc"/>
  <text x="406" y="16" class="dggi15b-s">CB, conjugated</text>
  <line x1="73" y1="138" x2="73" y2="198" class="dggi15b-mark"/>
  <line x1="360" y1="138" x2="300" y2="198" class="dggi15b-mark"/>
  <line x1="484" y1="76" x2="484" y2="198" class="dggi15b-mark"/>
  <text x="73" y="216" class="dggi15b-t">Hemolytic</text>
  <text x="73" y="234" class="dggi15b-s">too much made</text>
  <text x="73" y="250" class="dggi15b-s">blood UCB up</text>
  <text x="73" y="266" class="dggi15b-s">urine urobilinogen up</text>
  <text x="280" y="216" class="dggi15b-t">Hepatocellular</text>
  <text x="280" y="234" class="dggi15b-s">less conjugation</text>
  <text x="280" y="250" class="dggi15b-s">blood UCB up</text>
  <text x="280" y="266" class="dggi15b-s">urine urobilinogen up</text>
  <text x="470" y="216" class="dggi15b-t">Obstructive</text>
  <text x="470" y="234" class="dggi15b-s">CB cannot reach gut</text>
  <text x="470" y="250" class="dggi15b-s">blood and urine CB up</text>
  <text x="470" y="266" class="dggi15b-s">no urobilinogen, pale stool</text>
  <text x="590" y="158" class="dggi15b-s">colon: stercobilin</text>
  <text x="590" y="174" class="dggi15b-s">(brown stool)</text>
  <text x="590" y="192" class="dggi15b-s">kidney: urobilin</text>
  <text x="590" y="208" class="dggi15b-s">(yellow urine)</text>
</svg>`
};
