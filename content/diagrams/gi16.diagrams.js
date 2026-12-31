window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi16-zymogen-cascade"] = {
  title: "One switch turns on every protease",
  caption: "Zymogens leave the pancreas inactive and are switched on in the duodenal lumen. Enterokinase, bound to the brush border, makes the first trypsin; trypsin then activates the other zymogens and more trypsinogen. Amylase and lipase are not shown because they are secreted already active (Slide 13).",
  svg: `
<svg viewBox="0 0 640 270" role="img" aria-label="Trypsinogen is converted to trypsin by enterokinase on the duodenal brush border. Trypsin then converts chymotrypsinogen, proelastase and procarboxypeptidase to chymotrypsin, elastase and carboxypeptidase.">
  <style>
    .dggi16a-lum { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi16a-off { fill: var(--dg-surface); stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi16a-on { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 2.5; }
    .dggi16a-t { font-size: 14px; font-weight: 700; fill: var(--dg-ink); }
    .dggi16a-s { font-size: 12.5px; fill: var(--dg-ink); }
    .dggi16a-e { stroke: var(--dg-warm); stroke-width: 3; fill: none; }
    .dggi16a-eh { fill: var(--dg-warm); }
    .dggi16a-g { stroke: var(--dg-good); stroke-width: 3; fill: none; }
    .dggi16a-gh { fill: var(--dg-good); }
    .dggi16a-p1 { animation: dggi16a-pulse 4s ease-in-out infinite; }
    .dggi16a-p2 { animation: dggi16a-pulse 4s ease-in-out infinite 1s; }
    .dggi16a-p3 { animation: dggi16a-pulse 4s ease-in-out infinite 2s; }
    @keyframes dggi16a-pulse { 0%,60%,100% { opacity: .5 } 25% { opacity: 1 } }
  </style>
  <rect x="8" y="8" width="624" height="254" rx="12" class="dggi16a-lum"/>
  <text x="22" y="30" class="dggi16a-t">Duodenal lumen</text>
  <rect x="24" y="52" width="140" height="42" rx="8" class="dggi16a-off"/>
  <text x="94" y="78" text-anchor="middle" class="dggi16a-s">Trypsinogen</text>
  <g class="dggi16a-p1">
    <line x1="170" y1="73" x2="326" y2="73" class="dggi16a-e"/>
    <polygon points="338,73 324,66 324,80" class="dggi16a-eh"/>
  </g>
  <text x="252" y="58" text-anchor="middle" class="dggi16a-t">Enterokinase</text>
  <text x="252" y="93" text-anchor="middle" class="dggi16a-s">(brush border)</text>
  <g class="dggi16a-p2">
    <rect x="342" y="50" width="120" height="46" rx="8" class="dggi16a-on"/>
    <text x="402" y="78" text-anchor="middle" class="dggi16a-t">Trypsin</text>
  </g>
  <rect x="24" y="142" width="160" height="30" rx="8" class="dggi16a-off"/>
  <text x="104" y="162" text-anchor="middle" class="dggi16a-s">Chymotrypsinogen</text>
  <rect x="24" y="180" width="160" height="30" rx="8" class="dggi16a-off"/>
  <text x="104" y="200" text-anchor="middle" class="dggi16a-s">Proelastase</text>
  <rect x="24" y="218" width="160" height="30" rx="8" class="dggi16a-off"/>
  <text x="104" y="238" text-anchor="middle" class="dggi16a-s">Procarboxypeptidase</text>
  <g class="dggi16a-p2">
    <line x1="402" y1="98" x2="402" y2="142" class="dggi16a-g"/>
    <polygon points="402,154 395,140 409,140" class="dggi16a-gh"/>
    <text x="416" y="128" class="dggi16a-s">cleaves the others</text>
  </g>
  <g class="dggi16a-p3">
    <line x1="192" y1="157" x2="428" y2="157" class="dggi16a-g"/>
    <polygon points="440,157 426,150 426,164" class="dggi16a-gh"/>
    <line x1="192" y1="195" x2="428" y2="195" class="dggi16a-g"/>
    <polygon points="440,195 426,188 426,202" class="dggi16a-gh"/>
    <line x1="192" y1="233" x2="428" y2="233" class="dggi16a-g"/>
    <polygon points="440,233 426,226 426,240" class="dggi16a-gh"/>
    <rect x="448" y="142" width="164" height="30" rx="8" class="dggi16a-on"/>
    <text x="530" y="162" text-anchor="middle" class="dggi16a-s">Chymotrypsin</text>
    <rect x="448" y="180" width="164" height="30" rx="8" class="dggi16a-on"/>
    <text x="530" y="200" text-anchor="middle" class="dggi16a-s">Elastase</text>
    <rect x="448" y="218" width="164" height="30" rx="8" class="dggi16a-on"/>
    <text x="530" y="238" text-anchor="middle" class="dggi16a-s">Carboxypeptidase</text>
  </g>
</svg>`
};

window.LECTURE_DIAGRAMS["gi16-duct-cell"] = {
  title: "Chloride loops, bicarbonate leaves",
  caption: "Bicarbonate enters the duct cell from plasma or is made by carbonic anhydrase, then leaves in exchange for luminal chloride, which CFTR sends back out so the exchanger can keep running. Secretin binds its basolateral receptor and raises cyclic AMP and CFTR activity; sodium and water follow into the lumen (not drawn). Without CFTR, as in cystic fibrosis, the loop stops, the watery secretion is lost and mucus plugs the duct (Slides 18-19).",
  svg: `
<svg viewBox="0 0 640 310" role="img" aria-label="Pancreatic duct cell. Sodium and bicarbonate enter from blood by cotransport and carbon dioxide enters by diffusion. Bicarbonate leaves to the lumen in exchange for chloride, and CFTR returns chloride to the lumen. Secretin from the blood binds a receptor on the basolateral membrane, which raises cyclic AMP inside the cell and opens CFTR.">
  <style>
    .dggi16b-band { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1; }
    .dggi16b-cell { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi16b-t { font-size: 14px; font-weight: 700; fill: var(--dg-ink); }
    .dggi16b-s { font-size: 12.5px; fill: var(--dg-ink); }
    .dggi16b-b { stroke: var(--dg-cool); fill: var(--dg-cool); stroke-width: 3; }
    .dggi16b-c { stroke: var(--dg-good); fill: var(--dg-good); stroke-width: 3; }
    .dggi16b-m { stroke: var(--dg-warm); fill: var(--dg-warm); stroke-width: 3; }
    .dggi16b-r { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2; }
    .dggi16b-up { animation: dggi16b-rise 3s ease-in-out infinite; }
    .dggi16b-dn { animation: dggi16b-sink 3s ease-in-out infinite; }
    @keyframes dggi16b-rise { 0%,100% { transform: translateY(4px); opacity: .55 } 50% { transform: translateY(-4px); opacity: 1 } }
    @keyframes dggi16b-sink { 0%,100% { transform: translateY(-4px); opacity: .55 } 50% { transform: translateY(4px); opacity: 1 } }
  </style>
  <rect x="8" y="8" width="624" height="58" rx="8" class="dggi16b-band"/>
  <text x="20" y="28" class="dggi16b-t">Duct lumen</text>
  <rect x="8" y="250" width="624" height="52" rx="8" class="dggi16b-band"/>
  <text x="20" y="294" class="dggi16b-t">Blood</text>
  <rect x="24" y="92" width="592" height="132" rx="12" class="dggi16b-cell"/>
  <text x="36" y="114" class="dggi16b-t">Duct cell</text>

  <g class="dggi16b-up">
    <line x1="80" y1="250" x2="80" y2="206" class="dggi16b-b"/>
    <polygon points="80,196 74,208 86,208" class="dggi16b-b"/>
  </g>
  <text x="92" y="244" class="dggi16b-s">cotransporter</text>
  <text x="80" y="272" text-anchor="middle" class="dggi16b-s">Na+ and HCO3-</text>
  <text x="80" y="186" text-anchor="middle" class="dggi16b-s">HCO3-</text>

  <g class="dggi16b-up">
    <line x1="230" y1="250" x2="230" y2="206" class="dggi16b-b"/>
    <polygon points="230,196 224,208 236,208" class="dggi16b-b"/>
  </g>
  <text x="230" y="272" text-anchor="middle" class="dggi16b-s">CO2</text>
  <text x="230" y="184" text-anchor="middle" class="dggi16b-s">CO2 + H2O to HCO3-</text>
  <text x="230" y="167" text-anchor="middle" class="dggi16b-s">carbonic anhydrase</text>

  <g class="dggi16b-up">
    <line x1="300" y1="126" x2="300" y2="68" class="dggi16b-b"/>
    <polygon points="300,56 294,69 306,69" class="dggi16b-b"/>
  </g>
  <text x="300" y="44" text-anchor="middle" class="dggi16b-s">HCO3- out</text>
  <g class="dggi16b-dn">
    <line x1="376" y1="56" x2="376" y2="114" class="dggi16b-c"/>
    <polygon points="376,126 370,113 382,113" class="dggi16b-c"/>
  </g>
  <text x="376" y="44" text-anchor="middle" class="dggi16b-s">Cl- in</text>
  <text x="338" y="84" text-anchor="middle" class="dggi16b-s">exchange</text>

  <line x1="392" y1="138" x2="458" y2="138" class="dggi16b-c" stroke-dasharray="5 5"/>
  <text x="425" y="156" text-anchor="middle" class="dggi16b-s">Cl- recycled</text>
  <g class="dggi16b-up">
    <line x1="480" y1="126" x2="480" y2="68" class="dggi16b-c"/>
    <polygon points="480,56 474,69 486,69" class="dggi16b-c"/>
  </g>
  <text x="480" y="44" text-anchor="middle" class="dggi16b-s">Cl- out</text>
  <text x="494" y="84" class="dggi16b-t">CFTR</text>

  <g class="dggi16b-up">
    <line x1="550" y1="274" x2="550" y2="256" class="dggi16b-m"/>
    <polygon points="550,246 544,258 556,258" class="dggi16b-m"/>
    <line x1="550" y1="204" x2="550" y2="190" class="dggi16b-m"/>
    <polygon points="550,180 544,192 556,192" class="dggi16b-m"/>
    <line x1="550" y1="150" x2="550" y2="134" class="dggi16b-m"/>
    <polygon points="550,124 544,136 556,136" class="dggi16b-m"/>
  </g>
  <rect x="488" y="212" width="124" height="26" rx="6" class="dggi16b-r"/>
  <text x="550" y="230" text-anchor="middle" class="dggi16b-s">secretin receptor</text>
  <text x="550" y="294" text-anchor="middle" class="dggi16b-s">Secretin</text>
  <text x="550" y="170" text-anchor="middle" class="dggi16b-s">cyclic AMP up</text>
  <text x="550" y="114" text-anchor="middle" class="dggi16b-s">CFTR activity up</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi16-cck-routes"] = {
  title: "CCK reaches the acinus by nerve and by blood",
  caption: "Fatty acids, amino acids and peptides make I cells release CCK. Along the neural route, CCK activates vagal afferents, and the reflex returns through the pancreatic ganglia as acetylcholine, GRP and VIP. Along the hormonal route, CCK travels in the blood to the same acinar cells (Slides 10 and 24).",
  svg: `
<svg viewBox="0 0 640 280" role="img" aria-label="An I cell releases CCK. The upper route runs through vagal afferents to the dorsal vagal complex, then vagal efferents to the pancreatic ganglia, then to the acinar cell. The lower route runs through the circulation directly to the acinar cell, which secretes enzymes.">
  <style>
    .dggi16c-box { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi16c-t { font-size: 14px; font-weight: 700; fill: var(--dg-ink); }
    .dggi16c-s { font-size: 12.5px; fill: var(--dg-ink); }
    .dggi16c-n { stroke: var(--dg-warm); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi16c-run 1.6s linear infinite; }
    .dggi16c-nh { fill: var(--dg-warm); }
    .dggi16c-h { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-dasharray: 9 6; animation: dggi16c-run 2.6s linear infinite; }
    .dggi16c-hh { fill: var(--dg-cool); }
    @keyframes dggi16c-run { from { stroke-dashoffset: 30 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="12" y="128" width="132" height="60" rx="10" class="dggi16c-box"/>
  <text x="78" y="153" text-anchor="middle" class="dggi16c-t">I cell</text>
  <text x="78" y="172" text-anchor="middle" class="dggi16c-s">releases CCK</text>
  <text x="12" y="212" class="dggi16c-s">Fatty acids, amino</text>
  <text x="12" y="228" class="dggi16c-s">acids, peptides</text>

  <rect x="196" y="16" width="160" height="48" rx="10" class="dggi16c-box"/>
  <text x="276" y="45" text-anchor="middle" class="dggi16c-t">Dorsal vagal complex</text>
  <rect x="460" y="16" width="160" height="48" rx="10" class="dggi16c-box"/>
  <text x="540" y="45" text-anchor="middle" class="dggi16c-t">Pancreatic ganglia</text>
  <rect x="474" y="142" width="132" height="60" rx="10" class="dggi16c-box"/>
  <text x="540" y="167" text-anchor="middle" class="dggi16c-t">Acinar cell</text>
  <text x="540" y="186" text-anchor="middle" class="dggi16c-s">secretes enzymes</text>

  <path d="M78 126 L78 40 L182 40" class="dggi16c-n"/>
  <polygon points="194,40 181,34 181,46" class="dggi16c-nh"/>
  <text x="88" y="84" class="dggi16c-s">vagal afferent</text>
  <path d="M358 40 L446 40" class="dggi16c-n"/>
  <polygon points="458,40 445,34 445,46" class="dggi16c-nh"/>
  <text x="408" y="28" text-anchor="middle" class="dggi16c-s">vagal efferent</text>
  <path d="M540 66 L540 128" class="dggi16c-n"/>
  <polygon points="540,140 534,127 546,127" class="dggi16c-nh"/>
  <text x="530" y="102" text-anchor="end" class="dggi16c-s">ACh, GRP, VIP</text>

  <path d="M146 172 L200 172 L200 248 L540 248 L540 216" class="dggi16c-h"/>
  <polygon points="540,204 534,217 546,217" class="dggi16c-hh"/>
  <text x="370" y="238" text-anchor="middle" class="dggi16c-s">CCK in the circulation</text>
  <text x="310" y="130" text-anchor="middle" class="dggi16c-t">Neural route above</text>
  <text x="310" y="152" text-anchor="middle" class="dggi16c-t">Hormonal route below</text>
</svg>`
};
