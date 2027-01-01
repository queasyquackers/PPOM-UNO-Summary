window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi46-d2brake"] = {
  title: "Releasing the dopamine brake",
  caption: "Dopamine acts on presynaptic D2 receptors (Gi-coupled) and holds back acetylcholine release, so the muscle contracts weakly. Metoclopramide blocks those receptors, the inhibition is removed, more acetylcholine reaches the muscle, and the stomach empties faster (Slide 10).",
  svg: `
<svg viewBox="0 0 620 290" role="img" aria-label="Two nerve endings on gut muscle. On the left dopamine acts on the D2 receptor and little acetylcholine is released. On the right metoclopramide blocks the D2 receptor and much more acetylcholine is released, strengthening peristalsis.">
  <style>
    .dggi46a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi46a-nerve { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi46a-h { font-size: 14px; font-weight: 700; }
    .dggi46a-t { font-size: 12px; }
    .dggi46a-s { font-size: 11.5px; fill: var(--dg-muted); }
    .dggi46a-rec { fill: var(--dg-warm); }
    .dggi46a-rec2 { fill: var(--dg-line); stroke: var(--dg-muted); stroke-width: 1; }
    .dggi46a-drug { fill: var(--dg-cool); }
    .dggi46a-ach { fill: var(--dg-good); }
    .dggi46a-mus { fill: var(--dg-accent); opacity: .8; }
    .dggi46a-fall { animation: dggi46afall 2.8s linear infinite; }
    .dggi46a-d1 { animation-delay: .7s; }
    .dggi46a-d2 { animation-delay: 1.4s; }
    .dggi46a-sq { transform-box: fill-box; transform-origin: center; animation: dggi46asq 2.8s ease-in-out infinite; }
    @keyframes dggi46afall { 0% { transform: translateY(-12px); opacity: .2 } 30% { opacity: 1 } 100% { transform: translateY(20px); opacity: .2 } }
    @keyframes dggi46asq { 0%,100% { transform: scaleX(1) } 50% { transform: scaleX(.84) } }
  </style>
  <rect x="10" y="10" width="292" height="270" rx="12" class="dggi46a-box"/>
  <rect x="318" y="10" width="292" height="270" rx="12" class="dggi46a-box"/>
  <text x="26" y="34" class="dggi46a-h">Brake on: dopamine at D2</text>
  <text x="334" y="34" class="dggi46a-h">Brake off: metoclopramide</text>

  <path d="M140 48 L172 48 L172 96 Q216 106 210 142 L102 142 Q96 106 140 96 Z" class="dggi46a-nerve"/>
  <rect x="88" y="112" width="18" height="18" rx="3" class="dggi46a-rec"/>
  <text x="24" y="98" class="dggi46a-t">Dopamine</text>
  <line x1="58" y1="103" x2="80" y2="116" stroke="var(--dg-warm)" stroke-width="3"/>
  <polygon points="76,120 87,120 82,110" class="dggi46a-rec"/>
  <text x="24" y="136" class="dggi46a-s">D2 (Gi)</text>
  <text x="128" y="128" class="dggi46a-t">inhibited</text>
  <circle cx="156" cy="168" r="5" class="dggi46a-ach dggi46a-fall"/>
  <text x="214" y="172" class="dggi46a-s">little ACh</text>
  <rect x="66" y="200" width="180" height="24" rx="12" class="dggi46a-mus"/>
  <text x="156" y="250" text-anchor="middle" class="dggi46a-t">Weak peristalsis</text>
  <text x="156" y="268" text-anchor="middle" class="dggi46a-s">slow gastric emptying</text>

  <path d="M448 48 L480 48 L480 96 Q524 106 518 142 L410 142 Q404 106 448 96 Z" class="dggi46a-nerve"/>
  <rect x="396" y="112" width="18" height="18" rx="3" class="dggi46a-rec2"/>
  <circle cx="390" cy="121" r="9" class="dggi46a-drug"/>
  <text x="330" y="98" class="dggi46a-t">D2 blocked</text>
  <text x="436" y="128" class="dggi46a-t">released</text>
  <g class="dggi46a-fall"><circle cx="424" cy="168" r="5" class="dggi46a-ach"/><circle cx="472" cy="168" r="5" class="dggi46a-ach"/></g>
  <g class="dggi46a-fall dggi46a-d1"><circle cx="440" cy="168" r="5" class="dggi46a-ach"/><circle cx="488" cy="168" r="5" class="dggi46a-ach"/></g>
  <g class="dggi46a-fall dggi46a-d2"><circle cx="456" cy="168" r="5" class="dggi46a-ach"/><circle cx="504" cy="168" r="5" class="dggi46a-ach"/></g>
  <text x="524" y="172" class="dggi46a-s">more ACh</text>
  <rect x="374" y="200" width="180" height="24" rx="12" class="dggi46a-mus dggi46a-sq"/>
  <text x="464" y="250" text-anchor="middle" class="dggi46a-t">Strong, coordinated peristalsis</text>
  <text x="464" y="268" text-anchor="middle" class="dggi46a-s">faster gastric emptying</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi46-iontrap"] = {
  title: "Lactulose traps ammonia in the colon",
  caption: "Colonic bacteria ferment lactulose to lactic and acetic acid. The added acid turns ammonia (NH3), which can diffuse into blood, into ammonium (NH4+), which cannot. The trapped ion leaves in the stool, so blood ammonia falls and encephalopathy lessens (Slide 30).",
  svg: `
<svg viewBox="0 0 620 280" role="img" aria-label="Colon lumen on the left and blood on the right. Lactulose becomes lactic and acetic acid, which supply hydrogen ions. Ammonia joins hydrogen ions to form ammonium, which cannot cross the wall and is excreted in stool.">
  <style>
    .dggi46b-lum { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi46b-wall { stroke: var(--dg-ink); stroke-width: 6; opacity: .6; }
    .dggi46b-h { font-size: 14px; font-weight: 700; }
    .dggi46b-t { font-size: 12.5px; }
    .dggi46b-s { font-size: 11.5px; fill: var(--dg-muted); }
    .dggi46b-l { stroke: var(--dg-ink); stroke-width: 2; }
    .dggi46b-a { fill: var(--dg-ink); }
    .dggi46b-nh3 { fill: var(--dg-warm); }
    .dggi46b-nh4 { fill: var(--dg-good); }
    .dggi46b-w { font-size: 12px; font-weight: 700; fill: var(--dg-surface) !important; }
    .dggi46b-bounce { animation: dggi46bb 3.2s ease-in-out infinite; }
    .dggi46b-acid { animation: dggi46bp 3.2s ease-in-out infinite; }
    .dggi46b-out { animation: dggi46bo 3.2s linear infinite; }
    @keyframes dggi46bb { 0%,100% { transform: translateX(0) } 50% { transform: translateX(22px) } }
    @keyframes dggi46bp { 0%,100% { opacity: .55 } 50% { opacity: 1 } }
    @keyframes dggi46bo { 0% { transform: translateY(-6px); opacity: .4 } 50% { opacity: 1 } 100% { transform: translateY(6px); opacity: .4 } }
  </style>
  <rect x="10" y="10" width="420" height="260" rx="12" class="dggi46b-lum"/>
  <text x="26" y="34" class="dggi46b-h">Colon lumen</text>
  <line x1="446" y1="14" x2="446" y2="266" class="dggi46b-wall"/>
  <text x="464" y="34" class="dggi46b-h">Blood</text>

  <text x="26" y="72" class="dggi46b-t">Lactulose</text>
  <line x1="90" y1="68" x2="186" y2="68" class="dggi46b-l"/>
  <polygon points="186,62 198,68 186,74" class="dggi46b-a"/>
  <text x="138" y="58" text-anchor="middle" class="dggi46b-s">bacteria</text>
  <g class="dggi46b-acid">
    <text x="206" y="72" class="dggi46b-t" font-weight="700">Lactic + acetic acid</text>
    <text x="206" y="90" class="dggi46b-s">more H+, lower pH</text>
  </g>
  <line x1="240" y1="98" x2="240" y2="134" class="dggi46b-l"/>
  <polygon points="234,132 240,144 246,132" class="dggi46b-a"/>

  <circle cx="110" cy="158" r="24" class="dggi46b-nh3"/>
  <text x="110" y="162" text-anchor="middle" class="dggi46b-w">NH3</text>
  <text x="110" y="200" text-anchor="middle" class="dggi46b-s">can diffuse</text>
  <text x="188" y="148" text-anchor="middle" class="dggi46b-s">joins H+</text>
  <line x1="142" y1="158" x2="278" y2="158" class="dggi46b-l"/>
  <polygon points="278,152 290,158 278,164" class="dggi46b-a"/>

  <g class="dggi46b-bounce">
    <circle cx="326" cy="158" r="27" class="dggi46b-nh4"/>
    <text x="326" y="162" text-anchor="middle" class="dggi46b-w">NH4+</text>
  </g>
  <text x="424" y="120" text-anchor="end" class="dggi46b-s">cannot cross</text>
  <line x1="392" y1="134" x2="412" y2="154" stroke="var(--dg-warm)" stroke-width="4"/>
  <line x1="412" y1="134" x2="392" y2="154" stroke="var(--dg-warm)" stroke-width="4"/>
  <g class="dggi46b-out">
    <line x1="326" y1="196" x2="326" y2="224" stroke="var(--dg-good)" stroke-width="4"/>
    <polygon points="317,222 326,236 335,222" class="dggi46b-nh4"/>
  </g>
  <text x="326" y="258" text-anchor="middle" class="dggi46b-t">excreted in stool</text>

  <text x="464" y="140" class="dggi46b-t" font-weight="700">Ammonia falls</text>
  <text x="464" y="160" class="dggi46b-s">less reaches</text>
  <text x="464" y="176" class="dggi46b-s">the brain</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi46-epithelium"] = {
  title: "Two ways to keep water in the lumen",
  caption: "Linaclotide and plecanatide (GC-C, cGMP) and lubiprostone (EP4, cAMP) both open CFTR, so chloride and bicarbonate leave the cell and water follows. Tenapanor blocks NHE3, so dietary sodium and its water are never absorbed. The cGMP pathway also inhibits NHE3, shown by the dashed line (Slides 43-48).",
  svg: `
<svg viewBox="0 0 640 320" role="img" aria-label="An intestinal epithelial cell under the gut lumen. Linaclotide acts through GC-C and cyclic GMP, and lubiprostone acts through EP4 and cyclic AMP, to open CFTR and release chloride. Tenapanor blocks the NHE3 exchanger so sodium stays in the lumen. Water stays with both.">
  <style>
    .dggi46c-lum { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi46c-cell { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi46c-h { font-size: 13px; font-weight: 700; }
    .dggi46c-t { font-size: 12px; }
    .dggi46c-s { font-size: 11.5px; fill: var(--dg-muted); }
    .dggi46c-w { font-size: 11.5px; font-weight: 700; fill: var(--dg-surface) !important; }
    .dggi46c-r { fill: var(--dg-accent); }
    .dggi46c-cf { fill: var(--dg-cool); }
    .dggi46c-nh { fill: var(--dg-warm); }
    .dggi46c-l { stroke: var(--dg-ink); stroke-width: 2; fill: none; }
    .dggi46c-a { fill: var(--dg-ink); }
    .dggi46c-up { animation: dggi46cu 2.8s linear infinite; }
    .dggi46c-stay { animation: dggi46cst 2.8s ease-in-out infinite; }
    .dggi46c-sig { animation: dggi46csg 2.8s ease-in-out infinite; }
    @keyframes dggi46cu { 0% { transform: translateY(14px); opacity: .3 } 40% { opacity: 1 } 100% { transform: translateY(-14px); opacity: .3 } }
    @keyframes dggi46cst { 0%,100% { transform: translateY(0) } 50% { transform: translateY(8px) } }
    @keyframes dggi46csg { 0%,100% { opacity: .55 } 50% { opacity: 1 } }
  </style>
  <rect x="10" y="10" width="620" height="132" rx="10" class="dggi46c-lum"/>
  <text x="24" y="32" class="dggi46c-h">Gut lumen</text>
  <rect x="10" y="158" width="620" height="150" rx="10" class="dggi46c-cell"/>
  <text x="24" y="298" class="dggi46c-h">Epithelial cell</text>

  <text x="82" y="96" text-anchor="middle" class="dggi46c-h">Linaclotide</text>
  <text x="82" y="112" text-anchor="middle" class="dggi46c-h">Plecanatide</text>
  <line x1="82" y1="118" x2="82" y2="134" class="dggi46c-l"/>
  <rect x="50" y="138" width="64" height="26" rx="6" class="dggi46c-r"/>
  <text x="82" y="155" text-anchor="middle" class="dggi46c-w">GC-C</text>
  <text x="222" y="112" text-anchor="middle" class="dggi46c-h">Lubiprostone</text>
  <line x1="222" y1="118" x2="222" y2="134" class="dggi46c-l"/>
  <rect x="190" y="138" width="64" height="26" rx="6" class="dggi46c-r"/>
  <text x="222" y="155" text-anchor="middle" class="dggi46c-w">EP4</text>

  <rect x="338" y="138" width="70" height="26" rx="6" class="dggi46c-cf"/>
  <text x="373" y="155" text-anchor="middle" class="dggi46c-w">CFTR</text>
  <rect x="510" y="138" width="70" height="26" rx="6" class="dggi46c-nh"/>
  <text x="545" y="155" text-anchor="middle" class="dggi46c-w">NHE3</text>

  <g class="dggi46c-sig">
    <text x="222" y="190" text-anchor="middle" class="dggi46c-t">cAMP up, PKA</text>
    <path d="M268 186 L373 186 L373 176" class="dggi46c-l"/>
    <polygon points="367,178 373,167 379,178" class="dggi46c-a"/>
    <text x="82" y="222" text-anchor="middle" class="dggi46c-t">cGMP up, PKG II</text>
    <line x1="82" y1="168" x2="82" y2="206" class="dggi46c-l"/>
    <path d="M136 218 L392 218 L392 176" class="dggi46c-l"/>
    <polygon points="386,178 392,167 398,178" class="dggi46c-a"/>
  </g>
  <path d="M392 218 L545 218 L545 172" class="dggi46c-l" stroke-dasharray="5 4"/>
  <line x1="534" y1="171" x2="556" y2="171" class="dggi46c-l" stroke-width="3"/>
  <text x="470" y="236" text-anchor="middle" class="dggi46c-s">also inhibits</text>

  <g class="dggi46c-up">
    <text x="373" y="84" text-anchor="middle" class="dggi46c-h">Cl-, HCO3-</text>
    <line x1="373" y1="128" x2="373" y2="102" stroke="var(--dg-cool)" stroke-width="4"/>
    <polygon points="364,104 373,91 382,104" class="dggi46c-cf"/>
  </g>
  <text x="373" y="50" text-anchor="middle" class="dggi46c-s">secreted; water follows</text>

  <text x="545" y="50" text-anchor="middle" class="dggi46c-s">Na+ and water retained</text>
  <text x="545" y="82" text-anchor="middle" class="dggi46c-h dggi46c-stay">Na+</text>
  <text x="545" y="120" text-anchor="middle" class="dggi46c-h">Tenapanor blocks</text>
  <line x1="530" y1="134" x2="560" y2="134" stroke="var(--dg-warm)" stroke-width="5"/>

  <text x="320" y="272" text-anchor="middle" class="dggi46c-t" font-weight="700">Same result: bulkier, softer stool and faster transit</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi46-serotonin"] = {
  title: "One transmitter, two drug targets",
  caption: "Distension makes enterochromaffin cells release serotonin. Prucalopride activates presynaptic 5-HT4 receptors, more acetylcholine is released, and the bowel moves faster. Alosetron blocks 5-HT3 receptors, which reduces pain signals to the spinal cord and slows transit (Slides 50, 56).",
  svg: `
<svg viewBox="0 0 640 290" role="img" aria-label="An enterochromaffin cell releases serotonin onto two receptors. The upper path through 5-HT4, activated by prucalopride, releases acetylcholine and drives peristalsis and secretion. The lower path through 5-HT3, blocked by alosetron, carries pain signals to the spinal cord.">
  <style>
    .dggi46d-cell { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi46d-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi46d-h { font-size: 13px; font-weight: 700; }
    .dggi46d-t { font-size: 12px; }
    .dggi46d-s { font-size: 11.5px; fill: var(--dg-muted); }
    .dggi46d-w { font-size: 12px; font-weight: 700; fill: var(--dg-surface) !important; }
    .dggi46d-go { fill: var(--dg-good); }
    .dggi46d-no { fill: var(--dg-warm); }
    .dggi46d-ser { fill: var(--dg-accent); }
    .dggi46d-m1 { animation: dggi46dm 3s linear infinite; }
    .dggi46d-m2 { animation: dggi46dn 3s linear infinite; }
    .dggi46d-p { animation: dggi46dp 3s linear infinite; }
    @keyframes dggi46dm { 0% { transform: translate(0,0); opacity: .3 } 30% { opacity: 1 } 100% { transform: translate(50px,-28px); opacity: .3 } }
    @keyframes dggi46dn { 0% { transform: translate(0,0); opacity: .3 } 30% { opacity: 1 } 100% { transform: translate(50px,28px); opacity: .3 } }
    @keyframes dggi46dp { 0% { transform: translateX(-12px); opacity: .4 } 50% { opacity: 1 } 100% { transform: translateX(12px); opacity: .4 } }
  </style>
  <ellipse cx="72" cy="146" rx="58" ry="42" class="dggi46d-cell"/>
  <text x="72" y="142" text-anchor="middle" class="dggi46d-t">Enterochromaffin</text>
  <text x="72" y="158" text-anchor="middle" class="dggi46d-t">cell</text>
  <text x="72" y="92" text-anchor="middle" class="dggi46d-s">gut distension</text>
  <text x="72" y="210" text-anchor="middle" class="dggi46d-h">releases 5-HT</text>
  <circle cx="142" cy="128" r="6" class="dggi46d-ser dggi46d-m1"/>
  <circle cx="142" cy="164" r="6" class="dggi46d-ser dggi46d-m2"/>

  <text x="244" y="34" text-anchor="middle" class="dggi46d-h">Prucalopride activates</text>
  <line x1="244" y1="42" x2="244" y2="60" stroke="var(--dg-good)" stroke-width="4"/>
  <polygon points="236,58 244,70 252,58" class="dggi46d-go"/>
  <rect x="208" y="74" width="72" height="32" rx="7" class="dggi46d-go"/>
  <text x="244" y="95" text-anchor="middle" class="dggi46d-w">5-HT4</text>
  <text x="244" y="124" text-anchor="middle" class="dggi46d-s">Gs, presynaptic</text>
  <g class="dggi46d-p">
    <line x1="302" y1="90" x2="328" y2="90" stroke="var(--dg-good)" stroke-width="4"/>
    <polygon points="326,82 340,90 326,98" class="dggi46d-go"/>
  </g>
  <rect x="362" y="70" width="86" height="40" rx="8" class="dggi46d-box"/>
  <text x="405" y="95" text-anchor="middle" class="dggi46d-h">ACh up</text>
  <g class="dggi46d-p">
    <line x1="466" y1="90" x2="480" y2="90" stroke="var(--dg-good)" stroke-width="4"/>
    <polygon points="478,82 492,90 478,98" class="dggi46d-go"/>
  </g>
  <text x="510" y="80" class="dggi46d-h">More peristalsis</text>
  <text x="510" y="97" class="dggi46d-h">and secretion</text>
  <text x="510" y="115" class="dggi46d-s">for constipation</text>

  <rect x="208" y="186" width="72" height="32" rx="7" class="dggi46d-no"/>
  <text x="244" y="207" text-anchor="middle" class="dggi46d-w">5-HT3</text>
  <text x="244" y="178" text-anchor="middle" class="dggi46d-s">ion channel</text>
  <line x1="228" y1="224" x2="260" y2="224" stroke="var(--dg-warm)" stroke-width="5"/>
  <line x1="244" y1="224" x2="244" y2="248" stroke="var(--dg-warm)" stroke-width="4"/>
  <text x="244" y="268" text-anchor="middle" class="dggi46d-h">Alosetron blocks</text>
  <line x1="292" y1="202" x2="338" y2="202" stroke="var(--dg-muted)" stroke-width="2.5" stroke-dasharray="5 5"/>
  <polygon points="336,196 348,202 336,208" fill="var(--dg-muted)"/>
  <rect x="356" y="178" width="100" height="48" rx="8" class="dggi46d-box"/>
  <text x="406" y="198" text-anchor="middle" class="dggi46d-t">Less signal</text>
  <text x="406" y="214" text-anchor="middle" class="dggi46d-t">to spinal cord</text>
  <line x1="464" y1="202" x2="490" y2="202" stroke="var(--dg-muted)" stroke-width="2.5" stroke-dasharray="5 5"/>
  <polygon points="488,196 500,202 488,208" fill="var(--dg-muted)"/>
  <text x="510" y="192" class="dggi46d-h">Less pain,</text>
  <text x="510" y="209" class="dggi46d-h">slower transit</text>
  <text x="510" y="227" class="dggi46d-s">for diarrhea</text>
</svg>`
};
