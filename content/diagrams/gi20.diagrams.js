window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi20-divisum"] = {
  title: "Pancreas divisum: where the juice goes",
  caption: "Normally the ducts fuse and most juice leaves through the large major papilla. In pancreas divisum they do not fuse, so most of the gland drains through the small minor papilla and pressure builds behind it. The minor papilla lies proximal to (above) the major one. Schematic, based on Slides 5 and 12.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Two panels. Normal: the dorsal duct joins the ventral duct and most juice flows out through the major papilla. Pancreas divisum: the ducts are separate, most juice flows through the small minor papilla and only the short ventral duct uses the major papilla.">
  <style>
    .dggi20a-t { font-size: 14px; font-weight: 700; }
    .dggi20a-s { font-size: 11.5px; }
    .dggi20a-gut { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi20a-duct { fill: none; stroke: var(--dg-line); stroke-width: 12; stroke-linecap: round; stroke-linejoin: round; }
    .dggi20a-flow { fill: none; stroke: var(--dg-accent); stroke-width: 4; stroke-dasharray: 10 8; animation: dggi20amove 1.6s linear infinite; }
    .dggi20a-slow { stroke: var(--dg-warm); animation-duration: 4.5s; }
    .dggi20a-press { fill: var(--dg-warm); opacity: .3; animation: dggi20apulse 2.6s ease-in-out infinite; }
    @keyframes dggi20amove { from { stroke-dashoffset: 36; } to { stroke-dashoffset: 0; } }
    @keyframes dggi20apulse { 0%,100% { opacity: .15; } 50% { opacity: .45; } }
  </style>
  <text x="14" y="22" class="dggi20a-t">Normal: ducts fused</text>
  <rect x="14" y="38" width="46" height="190" rx="14" class="dggi20a-gut"/>
  <text x="14" y="246" class="dggi20a-s">Duodenum</text>
  <path d="M290 100 L170 100 L120 175 L64 175" class="dggi20a-duct"/>
  <path d="M290 100 L170 100 L120 175 L64 175" class="dggi20a-flow"/>
  <path d="M168 98 L64 90" fill="none" stroke="var(--dg-line)" stroke-width="5"/>
  <text x="70" y="80" class="dggi20a-s">Minor papilla</text>
  <text x="70" y="202" class="dggi20a-s">Major papilla: most juice</text>
  <text x="222" y="84" class="dggi20a-s">Dorsal duct</text>
  <line x1="318" y1="20" x2="318" y2="250" stroke="var(--dg-line)" stroke-width="1.5"/>
  <text x="336" y="22" class="dggi20a-t">Divisum: ducts not fused</text>
  <rect x="336" y="38" width="46" height="190" rx="14" class="dggi20a-gut"/>
  <text x="336" y="246" class="dggi20a-s">Duodenum</text>
  <ellipse cx="530" cy="102" rx="92" ry="24" class="dggi20a-press"/>
  <path d="M614 102 L470 102 L440 98" class="dggi20a-duct"/>
  <path d="M440 98 L386 92" fill="none" stroke="var(--dg-line)" stroke-width="6" stroke-linecap="round"/>
  <path d="M614 102 L470 102 L386 92" class="dggi20a-flow dggi20a-slow"/>
  <path d="M456 175 L386 175" class="dggi20a-duct"/>
  <path d="M456 175 L386 175" class="dggi20a-flow"/>
  <text x="392" y="72" class="dggi20a-s">Small minor papilla: most juice</text>
  <text x="466" y="144" class="dggi20a-s">Back pressure rises</text>
  <text x="392" y="202" class="dggi20a-s">Major papilla: part of head only</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi20-autodigestion"] = {
  title: "Acute pancreatitis: from trigger to low calcium",
  caption: "Obstruction injures acinar cells through edema and ischemia. Direct injury releases enzymes, and faulty transport activates them inside the cell. All three routes end in acinar injury with active enzymes, which then injure gland, fat and vessels. Dead fat releases fatty acids that bind calcium, so serum calcium falls. Based on Slides 17, 18 and 21.",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Flow diagram. Duct obstruction, acinar injury and faulty transport lead to enzyme activation inside the acinar cell, then to edema, hemorrhage and fat necrosis. Fat necrosis binds calcium as soaps, and serum calcium falls.">
  <style>
    .dggi20b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi20b-hot { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi20b-cool { fill: var(--dg-panel); stroke: var(--dg-cool); stroke-width: 2.5; }
    .dggi20b-t { font-size: 13px; font-weight: 700; }
    .dggi20b-s { font-size: 11.5px; }
    .dggi20b-l { fill: none; stroke: var(--dg-ink); stroke-width: 2; stroke-dasharray: 7 5; animation: dggi20bgo 1.8s linear infinite; }
    .dggi20b-h { fill: var(--dg-ink); }
    .dggi20b-pulse { fill: var(--dg-warm); animation: dggi20bp 2.4s ease-in-out infinite; }
    .dggi20b-ca { fill: var(--dg-cool); animation: dggi20bca 4s ease-in infinite; }
    @keyframes dggi20bgo { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
    @keyframes dggi20bp { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
    @keyframes dggi20bca { 0%,15% { transform: translateX(0); opacity: 1; } 70%,100% { transform: translateX(-80px); opacity: 0; } }
  </style>
  <rect x="10" y="24" width="150" height="44" rx="8" class="dggi20b-box"/>
  <text x="22" y="43" class="dggi20b-t">Duct obstruction</text><text x="22" y="59" class="dggi20b-s">edema, then ischemia</text>
  <rect x="10" y="88" width="150" height="44" rx="8" class="dggi20b-box"/>
  <text x="22" y="107" class="dggi20b-t">Acinar cell injury</text><text x="22" y="123" class="dggi20b-s">alcohol, drugs, trauma</text>
  <rect x="10" y="152" width="150" height="44" rx="8" class="dggi20b-box"/>
  <text x="22" y="171" class="dggi20b-t">Faulty transport</text><text x="22" y="187" class="dggi20b-s">granule meets lysosome</text>
  <path d="M160 46 L206 92" class="dggi20b-l"/><path d="M160 110 L204 110" class="dggi20b-l"/><path d="M160 174 L206 128" class="dggi20b-l"/>
  <polygon points="204,104 215,110 204,116" class="dggi20b-h"/>
  <rect x="218" y="76" width="172" height="68" rx="10" class="dggi20b-hot"/>
  <text x="230" y="98" class="dggi20b-t">Enzymes active inside</text><text x="230" y="115" class="dggi20b-t">the acinar cell</text>
  <circle cx="240" cy="130" r="5" class="dggi20b-pulse"/><circle cx="258" cy="130" r="5" class="dggi20b-pulse"/><circle cx="276" cy="130" r="5" class="dggi20b-pulse"/>
  <path d="M390 100 L436 48" class="dggi20b-l"/><path d="M390 110 L434 110" class="dggi20b-l"/><path d="M390 122 L436 172" class="dggi20b-l"/>
  <polygon points="434,104 445,110 434,116" class="dggi20b-h"/>
  <rect x="448" y="24" width="180" height="44" rx="8" class="dggi20b-box"/>
  <text x="460" y="43" class="dggi20b-t">Leaky capillaries</text><text x="460" y="59" class="dggi20b-s">edema, neutrophils</text>
  <rect x="448" y="88" width="180" height="44" rx="8" class="dggi20b-box"/>
  <text x="460" y="107" class="dggi20b-t">Gland and vessel damage</text><text x="460" y="123" class="dggi20b-s">necrosis, hemorrhage</text>
  <rect x="448" y="152" width="180" height="44" rx="8" class="dggi20b-hot"/>
  <text x="460" y="171" class="dggi20b-t">Fat necrosis</text><text x="460" y="187" class="dggi20b-s">fatty acids released</text>
  <path d="M448 178 L396 218" class="dggi20b-l"/><polygon points="402,207 390,223 408,218" class="dggi20b-h"/>
  <rect x="150" y="224" width="260" height="44" rx="8" class="dggi20b-cool"/>
  <text x="162" y="243" class="dggi20b-t">Calcium soaps form</text><text x="162" y="259" class="dggi20b-s">serum calcium falls</text>
  <circle cx="440" cy="244" r="6" class="dggi20b-ca"/><circle cx="462" cy="250" r="6" class="dggi20b-ca"/><circle cx="484" cy="244" r="6" class="dggi20b-ca"/>
  <text x="500" y="249" class="dggi20b-s">Ca binds fatty acids</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi20-panin"] = {
  title: "From normal duct to invasive cancer",
  caption: "Mutations build up as the duct lining moves through low-grade and high-grade PanIN to invasive carcinoma. KRAS mutation and telomere shortening come earliest; TP53, SMAD4 and BRCA2 losses come late. This is the usual order, but the total accumulation matters more than the exact sequence (Slide 56).",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="Four stages from left to right: normal duct, low-grade PanIN with telomere shortening and KRAS mutation followed by CDKN2A loss, high-grade PanIN with TP53, SMAD4 and BRCA2 loss, and invasive carcinoma that has crossed the basement membrane.">
  <style>
    .dggi20c-t { font-size: 13px; font-weight: 700; }
    .dggi20c-s { font-size: 11.5px; }
    .dggi20c-n { fill: var(--dg-good); opacity: .75; }
    .dggi20c-a { fill: var(--dg-accent); opacity: .8; }
    .dggi20c-m { fill: var(--dg-warm); opacity: .85; }
    .dggi20c-bm { stroke: var(--dg-ink); stroke-width: 3; }
    .dggi20c-inv { fill: var(--dg-warm); animation: dggi20cin 4s ease-in-out infinite; }
    .dggi20c-bar { fill: var(--dg-warm); opacity: .3; }
    .dggi20c-run { fill: var(--dg-warm); animation: dggi20crun 7s linear infinite; }
    @keyframes dggi20cin { 0%,20% { transform: translateY(-20px); opacity: .5; } 70%,100% { transform: translateY(0); opacity: 1; } }
    @keyframes dggi20crun { from { transform: translateX(-590px); } to { transform: translateX(0); } }
  </style>
  <text x="16" y="22" class="dggi20c-t">Normal duct</text><text x="172" y="22" class="dggi20c-t">Low-grade PanIN</text><text x="328" y="22" class="dggi20c-t">High-grade PanIN</text><text x="486" y="22" class="dggi20c-t">Invasive cancer</text>
  <rect x="16" y="70" width="20" height="24" rx="3" class="dggi20c-n"/><rect x="40" y="70" width="20" height="24" rx="3" class="dggi20c-n"/><rect x="64" y="70" width="20" height="24" rx="3" class="dggi20c-n"/><rect x="88" y="70" width="20" height="24" rx="3" class="dggi20c-n"/><rect x="112" y="70" width="20" height="24" rx="3" class="dggi20c-n"/>
  <rect x="172" y="54" width="20" height="40" rx="3" class="dggi20c-a"/><rect x="196" y="54" width="20" height="40" rx="3" class="dggi20c-a"/><rect x="220" y="54" width="20" height="40" rx="3" class="dggi20c-a"/><rect x="244" y="54" width="20" height="40" rx="3" class="dggi20c-a"/><rect x="268" y="54" width="20" height="40" rx="3" class="dggi20c-a"/>
  <circle cx="338" cy="84" r="10" class="dggi20c-m"/><circle cx="360" cy="84" r="10" class="dggi20c-m"/><circle cx="382" cy="84" r="10" class="dggi20c-m"/><circle cx="404" cy="84" r="10" class="dggi20c-m"/><circle cx="426" cy="84" r="10" class="dggi20c-m"/><circle cx="349" cy="64" r="9" class="dggi20c-m"/><circle cx="374" cy="63" r="11" class="dggi20c-m"/><circle cx="399" cy="64" r="8" class="dggi20c-m"/><circle cx="386" cy="45" r="8" class="dggi20c-m"/>
  <circle cx="496" cy="84" r="10" class="dggi20c-m"/><circle cx="518" cy="82" r="11" class="dggi20c-m"/><circle cx="586" cy="82" r="10" class="dggi20c-m"/><circle cx="608" cy="84" r="9" class="dggi20c-m"/><circle cx="508" cy="62" r="9" class="dggi20c-m"/><circle cx="592" cy="61" r="9" class="dggi20c-m"/>
  <g class="dggi20c-inv"><circle cx="546" cy="112" r="9"/><circle cx="562" cy="124" r="8"/><circle cx="540" cy="130" r="7"/></g>
  <line x1="14" y1="98" x2="134" y2="98" class="dggi20c-bm"/><line x1="170" y1="98" x2="290" y2="98" class="dggi20c-bm"/><line x1="326" y1="98" x2="446" y2="98" class="dggi20c-bm"/><line x1="484" y1="98" x2="530" y2="98" class="dggi20c-bm"/><line x1="576" y1="98" x2="622" y2="98" class="dggi20c-bm"/>
  <text x="16" y="116" class="dggi20c-s">Basement membrane</text><text x="328" y="116" class="dggi20c-s">Membrane intact</text>
  <text x="172" y="156" class="dggi20c-t">1. Telomeres, KRAS</text><text x="172" y="173" class="dggi20c-s">earliest changes</text><text x="172" y="193" class="dggi20c-t">2. CDKN2A lost</text>
  <text x="328" y="156" class="dggi20c-t">3. TP53, SMAD4,</text><text x="328" y="173" class="dggi20c-t">BRCA2 lost</text>
  <text x="486" y="156" class="dggi20c-t">Glands invade</text><text x="486" y="173" class="dggi20c-s">nerves, lymphatics</text>
  <clipPath id="dggi20c-clip"><rect x="16" y="210" width="606" height="10" rx="5"/></clipPath>
  <rect x="16" y="210" width="606" height="10" rx="5" class="dggi20c-bar"/>
  <g clip-path="url(#dggi20c-clip)"><rect x="16" y="210" width="606" height="10" class="dggi20c-run"/></g>
  <text x="16" y="240" class="dggi20c-s">Mutations accumulate from left to right</text>
</svg>`
};
