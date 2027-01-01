window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi24-autodigestion"] = {
  title: "Trypsin switched on in the wrong place",
  caption: "The green path is normal: zymogens leave the acinar cell and enteropeptidase makes trypsin in the duodenum. The orange path is acute pancreatitis: the granule fuses with a lysosome and cathepsin B makes trypsin inside the cell. Trypsin then activates phospholipase A2 and elastase, and lipase releases fatty acids from the dead fat, which bind calcium.",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Two paths from a zymogen granule. Normal path: through the duct to the duodenum, where enteropeptidase converts trypsinogen to trypsin. Abnormal path: the granule fuses with a lysosome, cathepsin B converts trypsinogen to trypsin inside the acinar cell, and trypsin activates phospholipase A2, causing fat necrosis, after which lipase frees fatty acids that bind calcium and lower it, and elastase, causing hemorrhage.">
  <style>
    .dggi24a-cell { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi24a-box { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi24a-ok { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 2.5; }
    .dggi24a-bad { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi24a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi24a-s { font-size: 11px; text-anchor: middle; }
    .dggi24a-lg { fill: none; stroke: var(--dg-good); stroke-width: 3; stroke-dasharray: 9 5; animation: dggi24aflow 1.6s linear infinite; }
    .dggi24a-lw { fill: none; stroke: var(--dg-warm); stroke-width: 3; stroke-dasharray: 9 5; animation: dggi24aflow 1.6s linear infinite; }
    .dggi24a-hg { fill: var(--dg-good); }
    .dggi24a-hw { fill: var(--dg-warm); }
    .dggi24a-tryp { animation: dggi24apulse 2.4s ease-in-out infinite; }
    @keyframes dggi24aflow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
    @keyframes dggi24apulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
  </style>
  <rect x="10" y="26" width="370" height="274" rx="16" class="dggi24a-cell"/>
  <text x="195" y="18" class="dggi24a-t">Inside the acinar cell</text>
  <rect x="28" y="50" width="140" height="50" rx="9" class="dggi24a-box"/>
  <text x="98" y="71" class="dggi24a-t">Zymogen granule</text>
  <text x="98" y="88" class="dggi24a-s">inactive trypsinogen</text>
  <path d="M168 75 H424" class="dggi24a-lg"/>
  <path d="M438 75 l-15 -7 v14 z" class="dggi24a-hg"/>
  <text x="285" y="64" class="dggi24a-s">NORMAL: out through the duct</text>
  <rect x="440" y="44" width="186" height="62" rx="9" class="dggi24a-ok"/>
  <text x="533" y="64" class="dggi24a-t">Duodenum</text>
  <text x="533" y="81" class="dggi24a-s">enteropeptidase</text>
  <text x="533" y="97" class="dggi24a-s">trypsinogen to trypsin</text>
  <path d="M98 100 V136" class="dggi24a-lw"/>
  <path d="M98 150 l-7 -15 h14 z" class="dggi24a-hw"/>
  <text x="196" y="130" class="dggi24a-s">ACUTE PANCREATITIS</text>
  <rect x="28" y="152" width="140" height="50" rx="9" class="dggi24a-bad"/>
  <text x="98" y="173" class="dggi24a-t">Fused with lysosome</text>
  <text x="98" y="190" class="dggi24a-s">cathepsin B</text>
  <path d="M168 177 H232" class="dggi24a-lw"/>
  <path d="M246 177 l-15 -7 v14 z" class="dggi24a-hw"/>
  <g class="dggi24a-tryp">
    <rect x="248" y="152" width="116" height="50" rx="9" class="dggi24a-bad"/>
    <text x="306" y="173" class="dggi24a-t">Active trypsin</text>
    <text x="306" y="190" class="dggi24a-s">too early</text>
  </g>
  <path d="M364 168 L427 154" class="dggi24a-lw"/>
  <path d="M439 151 l-16 -4 l3 14 z" class="dggi24a-hw"/>
  <path d="M364 188 L428 250" class="dggi24a-lw"/>
  <path d="M439 260 l-6 -15 l-10 10 z" class="dggi24a-hw"/>
  <rect x="440" y="124" width="186" height="84" rx="9" class="dggi24a-bad"/>
  <text x="533" y="144" class="dggi24a-t">Phospholipase A2</text>
  <text x="533" y="162" class="dggi24a-s">fat necrosis</text>
  <text x="533" y="179" class="dggi24a-s">lipase frees fatty acids</text>
  <text x="533" y="196" class="dggi24a-s">they bind calcium: Ca falls</text>
  <rect x="440" y="236" width="186" height="50" rx="9" class="dggi24a-bad"/>
  <text x="533" y="257" class="dggi24a-t">Elastase</text>
  <text x="533" y="274" class="dggi24a-s">vessel walls fail: hemorrhage</text>
  </svg>`
};

window.LECTURE_DIAGRAMS["gi24-plugscar"] = {
  title: "Chronic pancreatitis: from alcohol to scar",
  caption: "Read along the top, then along the bottom. Alcohol makes the juice protein-rich and bicarbonate-poor, so protein settles as plugs that calcify and block the duct. Ongoing injury then activates stellate cells, which become myofibroblasts and lay down collagen. No arrow leads back, because this disease is irreversible.",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="Sequence in chronic pancreatitis: alcohol raises enzyme secretion and lowers bicarbonate, protein plugs form, plugs calcify into stones that obstruct the duct, persistent injury activates stellate cells, these become myofibroblasts, and collagen scar replaces the gland. There is no return arrow.">
  <style>
    .dggi24b-box { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi24b-end { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 3; }
    .dggi24b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi24b-s { font-size: 11px; text-anchor: middle; }
    .dggi24b-l { fill: none; stroke: var(--dg-warm); stroke-width: 3; stroke-dasharray: 9 5; animation: dggi24bflow 1.6s linear infinite; }
    .dggi24b-h { fill: var(--dg-warm); }
    @keyframes dggi24bflow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
  </style>
  <text x="320" y="18" class="dggi24b-t">In the duct</text>
  <rect x="12" y="30" width="176" height="66" rx="9" class="dggi24b-box"/>
  <text x="100" y="51" class="dggi24b-t">Long-term alcohol</text>
  <text x="100" y="69" class="dggi24b-s">enzyme protein UP</text>
  <text x="100" y="85" class="dggi24b-s">bicarbonate DOWN</text>
  <path d="M188 63 H220" class="dggi24b-l"/>
  <path d="M233 63 l-14 -7 v14 z" class="dggi24b-h"/>
  <rect x="234" y="30" width="172" height="66" rx="9" class="dggi24b-box"/>
  <text x="320" y="57" class="dggi24b-t">Protein plugs</text>
  <text x="320" y="76" class="dggi24b-s">thick juice precipitates</text>
  <path d="M406 63 H438" class="dggi24b-l"/>
  <path d="M451 63 l-14 -7 v14 z" class="dggi24b-h"/>
  <rect x="452" y="30" width="176" height="66" rx="9" class="dggi24b-box"/>
  <text x="540" y="57" class="dggi24b-t">Calcified stones</text>
  <text x="540" y="76" class="dggi24b-s">chronic duct obstruction</text>
  <path d="M540 96 V126 H100 V142" class="dggi24b-l"/>
  <path d="M100 156 l-7 -14 h14 z" class="dggi24b-h"/>
  <text x="320" y="118" class="dggi24b-s">persistent tissue injury</text>
  <text x="320" y="148" class="dggi24b-t">In the tissue</text>
  <rect x="12" y="158" width="176" height="66" rx="9" class="dggi24b-box"/>
  <text x="100" y="185" class="dggi24b-t">Stellate cells</text>
  <text x="100" y="204" class="dggi24b-s">activated</text>
  <path d="M188 191 H220" class="dggi24b-l"/>
  <path d="M233 191 l-14 -7 v14 z" class="dggi24b-h"/>
  <rect x="234" y="158" width="172" height="66" rx="9" class="dggi24b-box"/>
  <text x="320" y="185" class="dggi24b-t">Myofibroblasts</text>
  <text x="320" y="204" class="dggi24b-s">secrete collagen</text>
  <path d="M406 191 H438" class="dggi24b-l"/>
  <path d="M451 191 l-14 -7 v14 z" class="dggi24b-h"/>
  <rect x="452" y="158" width="176" height="66" rx="9" class="dggi24b-end"/>
  <text x="540" y="185" class="dggi24b-t">Fibrosis</text>
  <text x="540" y="204" class="dggi24b-s">acini lost, irreversible</text>
  </svg>`
};
