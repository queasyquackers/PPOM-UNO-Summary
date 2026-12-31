window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi9-barrett-sequence"] = {
  title: "From reflux to adenocarcinoma",
  caption: "Repeated acid reflux replaces squamous epithelium with goblet-cell metaplasia, which can then pass through low-grade and high-grade dysplasia to invasive adenocarcinoma. The percentages are the progression figures shown on Slide 7; other sources differ, so learn the direction of risk rather than the numbers. Low-grade dysplasia may regress; invasion is what makes it carcinoma.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Five stages from left to right: squamous epithelium, Barrett metaplasia with goblet cells, low-grade dysplasia, high-grade dysplasia and adenocarcinoma. Progression to cancer rises from 0.5 percent to 10 percent to 40 percent, and low-grade dysplasia may regress.">
  <style>
    .dggi9a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi9a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi9a-s { font-size: 11px; text-anchor: middle; }
    .dggi9a-cell { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.2; }
    .dggi9a-nuc { fill: var(--dg-ink); }
    .dggi9a-gob { fill: var(--dg-cool); }
    .dggi9a-bad { fill: var(--dg-warm); }
    .dggi9a-base { stroke: var(--dg-ink); stroke-width: 2; }
    .dggi9a-arr { fill: var(--dg-accent); }
    .dggi9a-acid { fill: var(--dg-warm); animation: dggi9afall 2.6s ease-in infinite; }
    .dggi9a-hl { fill: none; stroke: var(--dg-accent); stroke-width: 3; opacity: .35; animation: dggi9aglow 10s linear infinite; }
    .dggi9a-h2 { animation-delay: 2s; }
    .dggi9a-h3 { animation-delay: 4s; }
    .dggi9a-h4 { animation-delay: 6s; }
    .dggi9a-h5 { animation-delay: 8s; }
    @keyframes dggi9aglow { 0% { opacity: .15 } 5% { opacity: 1 } 20% { opacity: 1 } 26% { opacity: .15 } 100% { opacity: .15 } }
    @keyframes dggi9afall { 0% { transform: translateY(-10px); opacity: 0 } 30% { opacity: 1 } 100% { transform: translateY(14px); opacity: .2 } }
  </style>
  <text x="62" y="20" class="dggi9a-s">Acid reflux</text>
  <g class="dggi9a-acid"><circle cx="42" cy="38" r="4"/><circle cx="62" cy="34" r="4"/><circle cx="82" cy="38" r="4"/></g>
  <g>
    <rect x="8" y="66" width="108" height="100" rx="10" class="dggi9a-box"/>
    <rect x="136" y="66" width="108" height="100" rx="10" class="dggi9a-box"/>
    <rect x="264" y="66" width="108" height="100" rx="10" class="dggi9a-box"/>
    <rect x="392" y="66" width="108" height="100" rx="10" class="dggi9a-box"/>
    <rect x="520" y="66" width="112" height="100" rx="10" class="dggi9a-box"/>
  </g>
  <rect x="8" y="66" width="108" height="100" rx="10" class="dggi9a-hl"/>
  <rect x="136" y="66" width="108" height="100" rx="10" class="dggi9a-hl dggi9a-h2"/>
  <rect x="264" y="66" width="108" height="100" rx="10" class="dggi9a-hl dggi9a-h3"/>
  <rect x="392" y="66" width="108" height="100" rx="10" class="dggi9a-hl dggi9a-h4"/>
  <rect x="520" y="66" width="112" height="100" rx="10" class="dggi9a-hl dggi9a-h5"/>
  <g class="dggi9a-cell">
    <ellipse cx="34" cy="90" rx="14" ry="5"/><ellipse cx="62" cy="90" rx="14" ry="5"/><ellipse cx="90" cy="90" rx="14" ry="5"/>
    <ellipse cx="34" cy="103" rx="14" ry="6"/><ellipse cx="62" cy="103" rx="14" ry="6"/><ellipse cx="90" cy="103" rx="14" ry="6"/>
    <ellipse cx="34" cy="118" rx="14" ry="7"/><ellipse cx="62" cy="118" rx="14" ry="7"/><ellipse cx="90" cy="118" rx="14" ry="7"/>
  </g>
  <g class="dggi9a-cell">
    <rect x="148" y="84" width="20" height="42"/><rect x="168" y="84" width="22" height="42"/><rect x="190" y="84" width="20" height="42"/><rect x="210" y="84" width="22" height="42"/>
    <rect x="276" y="84" width="20" height="42"/><rect x="296" y="84" width="22" height="42"/><rect x="318" y="84" width="20" height="42"/><rect x="338" y="84" width="22" height="42"/>
    <rect x="404" y="84" width="20" height="42"/><rect x="424" y="84" width="22" height="42"/><rect x="446" y="84" width="20" height="42"/><rect x="466" y="84" width="22" height="42"/>
  </g>
  <g class="dggi9a-gob"><ellipse cx="179" cy="97" rx="8" ry="10"/><ellipse cx="221" cy="97" rx="8" ry="10"/><ellipse cx="307" cy="95" rx="6" ry="7"/></g>
  <g class="dggi9a-nuc">
    <circle cx="158" cy="118" r="4"/><circle cx="179" cy="118" r="4"/><circle cx="200" cy="118" r="4"/><circle cx="221" cy="118" r="4"/>
  </g>
  <g class="dggi9a-bad">
    <ellipse cx="286" cy="114" rx="4" ry="8"/><ellipse cx="307" cy="114" rx="4" ry="8"/><ellipse cx="328" cy="112" rx="4" ry="8"/><ellipse cx="349" cy="114" rx="4" ry="8"/>
    <ellipse cx="413" cy="96" rx="6" ry="9"/><ellipse cx="418" cy="115" rx="5" ry="9"/><ellipse cx="435" cy="104" rx="7" ry="10"/><ellipse cx="455" cy="95" rx="6" ry="9"/><ellipse cx="458" cy="115" rx="6" ry="9"/><ellipse cx="477" cy="105" rx="7" ry="10"/>
    <circle cx="545" cy="94" r="7"/><circle cx="562" cy="100" r="8"/><circle cx="580" cy="92" r="7"/><circle cx="598" cy="99" r="8"/><circle cx="556" cy="116" r="7"/><circle cx="575" cy="122" r="7"/><circle cx="592" cy="118" r="6"/><circle cx="566" cy="146" r="6"/><circle cx="584" cy="150" r="6"/>
  </g>
  <g class="dggi9a-base">
    <line x1="18" y1="130" x2="106" y2="130"/><line x1="146" y1="130" x2="234" y2="130"/><line x1="274" y1="130" x2="362" y2="130"/><line x1="402" y1="130" x2="490" y2="130"/>
    <line x1="530" y1="130" x2="552" y2="130"/><line x1="600" y1="130" x2="622" y2="130"/>
  </g>
  <g class="dggi9a-arr">
    <polygon points="119,110 133,117 119,124"/><polygon points="247,110 261,117 247,124"/><polygon points="375,110 389,117 375,124"/><polygon points="503,110 517,117 503,124"/>
  </g>
  <text x="62" y="186" class="dggi9a-t">Squamous</text><text x="62" y="202" class="dggi9a-s">normal lining</text>
  <text x="190" y="186" class="dggi9a-t">Barrett</text><text x="190" y="202" class="dggi9a-s">goblet cells</text>
  <text x="318" y="186" class="dggi9a-t">Low grade</text><text x="318" y="202" class="dggi9a-s">may regress</text>
  <text x="446" y="186" class="dggi9a-t">High grade</text><text x="446" y="202" class="dggi9a-s">must be treated</text>
  <text x="576" y="186" class="dggi9a-t">Carcinoma</text><text x="576" y="202" class="dggi9a-s">invades lamina propria</text>
  <text x="62" y="240" class="dggi9a-s">Risk of cancer:</text>
  <text x="190" y="240" class="dggi9a-t">0.5%</text><text x="318" y="240" class="dggi9a-t">10%</text><text x="446" y="240" class="dggi9a-t">40%</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi9-carcinoid-bypass"] = {
  title: "Why liver metastases cause carcinoid syndrome",
  caption: "Top: products of a gut carcinoid travel in the portal vein to the liver, which inactivates them, so there are no systemic symptoms. Bottom: a metastasis inside the liver releases its products directly into the systemic circulation. They reach the skin, bronchi, bowel and right side of the heart while still active.",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Two rows. In the top row active products from a gut carcinoid enter the liver through the portal vein and leave as inactive products. In the bottom row a liver metastasis releases active products directly into the systemic circulation, causing flushing, bronchospasm, diarrhea and right-sided valve fibrosis.">
  <style>
    .dggi9b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi9b-t { font-size: 13px; font-weight: 700; }
    .dggi9b-s { font-size: 12px; }
    .dggi9b-m { text-anchor: middle; }
    .dggi9b-ves { stroke: var(--dg-line); stroke-width: 14; stroke-linecap: round; }
    .dggi9b-tum { fill: var(--dg-warm); }
    .dggi9b-act { fill: var(--dg-warm); }
    .dggi9b-off { fill: var(--dg-muted); }
    .dggi9b-p1 { animation: dggi9bone 4s linear infinite; }
    .dggi9b-p2 { animation: dggi9btwo 4s linear infinite; }
    .dggi9b-p3 { animation: dggi9btwo 4s linear infinite; }
    @keyframes dggi9bone { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 80% { opacity: 1 } 100% { transform: translateX(100px); opacity: 0 } }
    @keyframes dggi9btwo { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 85% { opacity: 1 } 100% { transform: translateX(85px); opacity: 0 } }
  </style>
  <text x="14" y="20" class="dggi9b-t">Tumor confined to the gut</text>
  <rect x="14" y="32" width="110" height="78" rx="10" class="dggi9b-box"/>
  <circle cx="68" cy="62" r="13" class="dggi9b-tum"/>
  <text x="69" y="98" class="dggi9b-s dggi9b-m">Gut carcinoid</text>
  <line x1="138" y1="66" x2="242" y2="66" class="dggi9b-ves"/>
  <text x="190" y="98" class="dggi9b-s dggi9b-m">Portal vein</text>
  <g class="dggi9b-act dggi9b-p1"><circle cx="142" cy="66" r="5"/><circle cx="126" cy="66" r="5"/></g>
  <rect x="256" y="32" width="124" height="78" rx="10" class="dggi9b-box"/>
  <text x="318" y="64" class="dggi9b-t dggi9b-m">Liver</text>
  <text x="318" y="84" class="dggi9b-s dggi9b-m">inactivates</text>
  <line x1="394" y1="66" x2="486" y2="66" class="dggi9b-ves"/>
  <g class="dggi9b-off dggi9b-p2"><circle cx="400" cy="66" r="4"/><circle cx="386" cy="66" r="4"/></g>
  <text x="500" y="62" class="dggi9b-t">No syndrome</text>
  <text x="500" y="80" class="dggi9b-s">inactive products</text>
  <line x1="14" y1="130" x2="626" y2="130" stroke="var(--dg-line)" stroke-width="1.5"/>
  <text x="14" y="156" class="dggi9b-t">Metastasis in the liver</text>
  <rect x="256" y="150" width="124" height="100" rx="10" class="dggi9b-box"/>
  <text x="318" y="172" class="dggi9b-t dggi9b-m">Liver</text>
  <circle cx="352" cy="200" r="14" class="dggi9b-tum"/><circle cx="296" cy="206" r="9" class="dggi9b-tum"/>
  <text x="318" y="240" class="dggi9b-s dggi9b-m">metastases</text>
  <text x="14" y="194" class="dggi9b-s">Products enter the systemic</text>
  <text x="14" y="211" class="dggi9b-s">circulation without being</text>
  <text x="14" y="228" class="dggi9b-s">inactivated first</text>
  <line x1="394" y1="200" x2="486" y2="200" class="dggi9b-ves"/>
  <g class="dggi9b-act dggi9b-p3"><circle cx="400" cy="200" r="6"/><circle cx="384" cy="200" r="6"/></g>
  <text x="500" y="162" class="dggi9b-t">Syndrome</text>
  <text x="500" y="182" class="dggi9b-s">flushing, sweating</text>
  <text x="500" y="200" class="dggi9b-s">bronchospasm</text>
  <text x="500" y="218" class="dggi9b-s">diarrhea, colic</text>
  <text x="500" y="236" class="dggi9b-s">right-sided valve</text>
  <text x="500" y="252" class="dggi9b-s">fibrosis</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi9-kit-imatinib"] = {
  title: "GIST: a kinase stuck on, and the drug that stops it",
  caption: "Left: a gain-of-function mutation in KIT (75-80% of GISTs) or PDGFRA (about 8%) keeps the receptor signaling all the time, and both feed the same downstream pathway. Middle: imatinib inhibits the tyrosine kinase and the signal stops. Right: a secondary KIT or PDGFRA mutation restores signaling despite the drug, which is how resistance develops.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Three panels of a cell membrane with a mutant receptor tyrosine kinase. In the first it signals constantly and drives growth. In the second imatinib blocks the kinase and the signal stops. In the third a secondary mutation restores the signal despite imatinib.">
  <style>
    .dggi9c-mem { stroke: var(--dg-line); stroke-width: 12; }
    .dggi9c-rec { fill: var(--dg-accent); }
    .dggi9c-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi9c-s { font-size: 12px; text-anchor: middle; }
    .dggi9c-drug { fill: var(--dg-cool); }
    .dggi9c-dl { font-size: 11px; }
    .dggi9c-mut { fill: var(--dg-warm); }
    .dggi9c-path { stroke: var(--dg-line); stroke-width: 2; stroke-dasharray: 4 4; }
    .dggi9c-sig { fill: var(--dg-warm); animation: dggi9csig 2s linear infinite; }
    .dggi9c-stop { stroke: var(--dg-cool); stroke-width: 4; stroke-linecap: round; }
    @keyframes dggi9csig { 0% { transform: translateY(0); opacity: 0 } 15% { opacity: 1 } 80% { opacity: 1 } 100% { transform: translateY(44px); opacity: 0 } }
  </style>
  <text x="106" y="20" class="dggi9c-t">Mutant KIT or PDGFRA</text>
  <text x="320" y="20" class="dggi9c-t">Add imatinib</text>
  <text x="534" y="20" class="dggi9c-t">Secondary mutation</text>
  <line x1="213" y1="34" x2="213" y2="256" stroke="var(--dg-line)" stroke-width="1.5"/>
  <line x1="427" y1="34" x2="427" y2="256" stroke="var(--dg-line)" stroke-width="1.5"/>
  <line x1="16" y1="78" x2="198" y2="78" class="dggi9c-mem"/>
  <line x1="230" y1="78" x2="412" y2="78" class="dggi9c-mem"/>
  <line x1="444" y1="78" x2="626" y2="78" class="dggi9c-mem"/>
  <g class="dggi9c-rec">
    <rect x="99" y="44" width="14" height="60"/><rect x="86" y="100" width="40" height="30" rx="8"/>
    <rect x="313" y="44" width="14" height="60"/><rect x="300" y="100" width="40" height="30" rx="8"/>
    <rect x="527" y="44" width="14" height="60"/><rect x="514" y="100" width="40" height="30" rx="8"/>
  </g>
  <g class="dggi9c-mut"><circle cx="124" cy="104" r="6"/><circle cx="338" cy="104" r="6"/><circle cx="552" cy="104" r="6"/><circle cx="552" cy="126" r="6"/></g>
  <g class="dggi9c-drug"><rect x="272" y="104" width="24" height="22" rx="5"/><rect x="474" y="104" width="24" height="22" rx="5"/></g>
  <text x="284" y="142" class="dggi9c-dl" text-anchor="middle">drug</text>
  <text x="486" y="142" class="dggi9c-dl" text-anchor="middle">drug</text>
  <line x1="106" y1="136" x2="106" y2="196" class="dggi9c-path"/>
  <line x1="320" y1="136" x2="320" y2="196" class="dggi9c-path"/>
  <line x1="534" y1="136" x2="534" y2="196" class="dggi9c-path"/>
  <g class="dggi9c-sig"><circle cx="106" cy="142" r="6"/></g>
  <g class="dggi9c-sig"><circle cx="534" cy="142" r="6"/></g>
  <line x1="302" y1="150" x2="338" y2="150" class="dggi9c-stop"/>
  <text x="106" y="218" class="dggi9c-t">Constant growth signal</text>
  <text x="106" y="238" class="dggi9c-s">shared downstream pathway</text>
  <text x="320" y="218" class="dggi9c-t">Signal blocked</text>
  <text x="320" y="238" class="dggi9c-s">tumor responds</text>
  <text x="534" y="218" class="dggi9c-t">Signal returns</text>
  <text x="534" y="238" class="dggi9c-s">resistance to imatinib</text>
</svg>`
};
