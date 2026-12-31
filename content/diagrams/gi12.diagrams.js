window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi12-pump-signals"] = {
  title: "Three signals on, two signals off, one pump",
  caption: "Acetylcholine (M3) and gastrin (CCK-B) work through Gq and IP3/calcium; histamine (H2) works through Gs and cAMP. Somatostatin and prostaglandins work through Gi and lower cAMP. Every pathway converges on the H+/K+ ATPase (the Gi signals act by lowering cAMP, drawn as flat bars), which is why blocking the pump suppresses acid better than blocking any one receptor (Slide 4).",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Parietal cell. Acetylcholine at M3 and gastrin at CCK-B act through Gq to raise IP3 and calcium. Histamine at H2 acts through Gs to raise cyclic AMP. Somatostatin and prostaglandins act through Gi to lower cyclic AMP. IP3, calcium and cyclic AMP all stimulate the proton pump, which moves hydrogen into the lumen and potassium into the cell.">
  <style>
    .dggi12a-cell { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi12a-on { stroke: var(--dg-good); stroke-width: 2.5; fill: none; stroke-dasharray: 7 5; animation: dggi12aflow 1.4s linear infinite; }
    .dggi12a-off { stroke: var(--dg-warm); stroke-width: 2.5; fill: none; stroke-dasharray: 7 5; animation: dggi12aflow 1.4s linear infinite; }
    .dggi12a-box { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi12a-pump { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 3; }
    .dggi12a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi12a-s { font-size: 12px; text-anchor: middle; }
    .dggi12a-ion { animation: dggi12aout 2.8s ease-in-out infinite; }
    @keyframes dggi12aflow { to { stroke-dashoffset: -24; } }
    @keyframes dggi12aout { 0% { transform: translateY(-12px); opacity: .3; } 60% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(0); opacity: 1; } }
  </style>
  <rect x="10" y="62" width="620" height="188" rx="16" class="dggi12a-cell"/>
  <text x="70" y="18" class="dggi12a-t">Acetylcholine</text>
  <text x="190" y="18" class="dggi12a-t">Gastrin</text>
  <text x="315" y="18" class="dggi12a-t">Histamine</text>
  <text x="445" y="18" class="dggi12a-t">Somatostatin</text>
  <text x="568" y="18" class="dggi12a-t">Prostaglandins</text>
  <path d="M70 26 V48 M190 26 V48 M315 26 V48" class="dggi12a-on"/>
  <path d="M445 26 V48 M568 26 V48" class="dggi12a-off"/>
  <rect x="32" y="50" width="76" height="26" rx="6" class="dggi12a-box"/><text x="70" y="68" class="dggi12a-s">M3 (Gq)</text>
  <rect x="142" y="50" width="96" height="26" rx="6" class="dggi12a-box"/><text x="190" y="68" class="dggi12a-s">CCK-B (Gq)</text>
  <rect x="277" y="50" width="76" height="26" rx="6" class="dggi12a-box"/><text x="315" y="68" class="dggi12a-s">H2 (Gs)</text>
  <rect x="420" y="50" width="50" height="26" rx="6" class="dggi12a-box"/><text x="445" y="68" class="dggi12a-s">Gi</text>
  <rect x="543" y="50" width="50" height="26" rx="6" class="dggi12a-box"/><text x="568" y="68" class="dggi12a-s">Gi</text>
  <path d="M70 78 L110 119 M190 78 L159 118" class="dggi12a-on"/>
  <path d="M315 78 L360 120" class="dggi12a-on"/>
  <polygon points="118,127 105,124 115,114" fill="var(--dg-good)"/>
  <polygon points="152,127 153,114 164,123" fill="var(--dg-good)"/>
  <polygon points="368,127 355,125 365,114" fill="var(--dg-good)"/>
  <path d="M445 78 L413 122 M568 78 L443 136" class="dggi12a-off"/>
  <path d="M406 117 L420 127 M439 128 L447 144" stroke="var(--dg-warm)" stroke-width="4" fill="none"/>
  <rect x="78" y="128" width="116" height="28" rx="6" class="dggi12a-box"/><text x="136" y="147" class="dggi12a-t">IP3 / calcium</text>
  <rect x="352" y="128" width="84" height="28" rx="6" class="dggi12a-box"/><text x="394" y="147" class="dggi12a-t">cAMP</text>
  <text x="132" y="98" class="dggi12a-s">+ raises</text>
  <text x="312" y="112" class="dggi12a-s">+ raises</text>
  <text x="530" y="124" class="dggi12a-s">- lowers</text>
  <path d="M150 158 L236 216 M380 158 L330 208" class="dggi12a-on"/>
  <polygon points="244,222 228,217 236,206" fill="var(--dg-good)"/>
  <polygon points="324,217 324,202 337,209" fill="var(--dg-good)"/>
  <rect x="222" y="220" width="146" height="40" rx="8" class="dggi12a-pump"/>
  <text x="295" y="245" class="dggi12a-t">H+/K+ ATPase</text>
  <g class="dggi12a-ion"><path d="M260 264 V284" stroke="var(--dg-warm)" stroke-width="3"/><polygon points="253,282 267,282 260,293" fill="var(--dg-warm)"/></g>
  <text x="222" y="288" class="dggi12a-t">H+ out</text>
  <path d="M330 292 V272" stroke="var(--dg-cool)" stroke-width="3"/><polygon points="323,274 337,274 330,263" fill="var(--dg-cool)"/>
  <text x="362" y="288" class="dggi12a-t">K+ in</text>
  <text x="560" y="284" class="dggi12a-s">Stomach lumen</text>
  <text x="560" y="238" class="dggi12a-s">Parietal cell</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi12-pump-block"] = {
  title: "Two ways to stop the same pump",
  caption: "Left: the activated PPI bonds covalently, so that pump stays off for its lifetime and acid returns only when new pumps are made (about 24-48 hours). Right: vonoprazan sits in the potassium site and keeps K+ out; it is reversible but leaves slowly, which gives an earlier onset and a longer duration than a PPI (Slides 12 and 14).",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="Two proton pumps. On the left a proton pump inhibitor is covalently attached and the pump is off until a new pump is made in about 24 to 48 hours. On the right vonoprazan occupies the potassium site and potassium is turned away.">
  <style>
    .dggi12b-panel { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi12b-pump { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2.5; }
    .dggi12b-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi12b-s { font-size: 12px; text-anchor: middle; }
    .dggi12b-new { stroke: var(--dg-good); stroke-width: 2.5; stroke-dasharray: 6 4; fill: var(--dg-surface); animation: dggi12bnew 6s ease-in-out infinite; }
    .dggi12b-k { animation: dggi12bk 2.6s ease-in-out infinite; }
    @keyframes dggi12bnew { 0%, 40% { opacity: .25; } 80%, 100% { opacity: 1; } }
    @keyframes dggi12bk { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-34px); } }
  </style>
  <rect x="8" y="8" width="304" height="234" rx="14" class="dggi12b-panel"/>
  <rect x="328" y="8" width="304" height="234" rx="14" class="dggi12b-panel"/>
  <text x="160" y="32" class="dggi12b-t">PPI (active metabolite)</text>
  <text x="480" y="32" class="dggi12b-t">Vonoprazan</text>
  <rect x="40" y="72" width="96" height="84" rx="12" class="dggi12b-pump"/>
  <text x="88" y="112" class="dggi12b-t">Pump</text><text x="88" y="130" class="dggi12b-s">off for life</text>
  <circle cx="88" cy="66" r="13" fill="var(--dg-warm)"/>
  <path d="M88 79 V92" stroke="var(--dg-warm)" stroke-width="5"/>
  <text x="142" y="60" class="dggi12b-s">covalent</text>
  <path d="M146 114 H184" stroke="var(--dg-muted)" stroke-width="2.5"/><polygon points="184,107 184,121 196,114" fill="var(--dg-muted)"/>
  <rect x="202" y="72" width="92" height="84" rx="12" class="dggi12b-new"/>
  <text x="248" y="112" class="dggi12b-t">New pump</text><text x="248" y="130" class="dggi12b-s">24-48 h</text>
  <text x="160" y="190" class="dggi12b-s">Irreversible: acid returns only</text>
  <text x="160" y="208" class="dggi12b-s">as new pumps are made</text>
  <rect x="362" y="72" width="104" height="84" rx="12" class="dggi12b-pump"/>
  <text x="404" y="112" class="dggi12b-t">Pump</text><text x="404" y="130" class="dggi12b-s">off</text>
  <circle cx="462" cy="114" r="14" fill="var(--dg-accent)"/>
  <text x="462" y="64" class="dggi12b-s">in the K+ site</text>
  <g class="dggi12b-k"><circle cx="552" cy="114" r="15" fill="var(--dg-surface)" stroke="var(--dg-cool)" stroke-width="2.5"/><text x="552" y="119" class="dggi12b-t">K+</text></g>
  <text x="556" y="154" class="dggi12b-s">kept out</text>
  <text x="480" y="190" class="dggi12b-s">Competes with K+: slow to leave,</text>
  <text x="480" y="208" class="dggi12b-s">earlier onset, longer duration</text>
</svg>`
};
