window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi39-thiopurine-shunt"] = {
  title: "Two exits for mercaptopurine, and what happens when they close",
  caption: "Top: with normal enzymes, TPMT and xanthine oxidase inactivate much of the 6-MP and only part is turned by HGPRT into toxic nucleotides. Bottom: a TPMT variant or allopurinol (a xanthine oxidase inhibitor) closes an exit, so more 6-MP flows to the toxic nucleotides and the marrow is suppressed. Either block alone is enough to raise the risk. Line thickness shows direction of change only, not measured amounts (Slides 35-39).",
  svg: `<svg viewBox="0 0 640 312" role="img" aria-label="Two panels. In the normal panel mercaptopurine is inactivated by TPMT and xanthine oxidase, and a small part is converted by HGPRT to toxic nucleotides. In the blocked panel, TPMT variants and allopurinol close the inactivation routes, and a large flow goes through HGPRT to toxic nucleotides, causing bone marrow suppression.">
  <style>
    .dggi39a-panel { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi39a-box { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi39a-tox { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi39a-safe { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 2; }
    .dggi39a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi39a-s { font-size: 12px; text-anchor: middle; }
    .dggi39a-h { font-size: 13px; font-weight: 700; }
    .dggi39a-good { stroke: var(--dg-good); fill: none; stroke-width: 5; stroke-dasharray: 9 6; animation: dggi39aflow 1.2s linear infinite; }
    .dggi39a-thin { stroke: var(--dg-warm); fill: none; stroke-width: 3; stroke-dasharray: 9 6; animation: dggi39aflow 1.8s linear infinite; }
    .dggi39a-thick { stroke: var(--dg-warm); fill: none; stroke-width: 9; stroke-dasharray: 9 6; animation: dggi39aflow .8s linear infinite; }
    .dggi39a-shut { stroke: var(--dg-line); fill: none; stroke-width: 3; }
    .dggi39a-x { stroke: var(--dg-warm); stroke-width: 4; fill: none; stroke-linecap: round; }
    @keyframes dggi39aflow { to { stroke-dashoffset: -30; } }
  </style>
  <rect x="8" y="6" width="624" height="142" rx="12" class="dggi39a-panel"/>
  <text x="22" y="27" class="dggi39a-h">Normal enzymes</text>
  <rect x="272" y="56" width="96" height="42" rx="8" class="dggi39a-box"/><text x="320" y="82" class="dggi39a-t">6-MP</text>
  <path d="M270 68 L176 56" class="dggi39a-good"/><polygon points="164,54 179,47 177,65" fill="var(--dg-good)"/>
  <path d="M270 88 L176 108" class="dggi39a-good"/><polygon points="164,111 176,99 180,117" fill="var(--dg-good)"/>
  <text x="220" y="50" class="dggi39a-s">TPMT</text>
  <text x="232" y="130" class="dggi39a-s">Xanthine oxidase</text>
  <rect x="28" y="40" width="130" height="30" rx="7" class="dggi39a-safe"/><text x="93" y="60" class="dggi39a-s">Methyl-6-MP</text>
  <rect x="28" y="96" width="130" height="30" rx="7" class="dggi39a-safe"/><text x="93" y="116" class="dggi39a-s">Thiouric acid</text>
  <path d="M370 77 H456" class="dggi39a-thin"/><polygon points="468,77 455,69 455,85" fill="var(--dg-warm)"/>
  <text x="416" y="65" class="dggi39a-s">HGPRT</text>
  <rect x="472" y="54" width="146" height="46" rx="8" class="dggi39a-tox"/><text x="545" y="74" class="dggi39a-t">Toxic nucleotides</text><text x="545" y="91" class="dggi39a-s">lymphocytes slowed</text>
  <rect x="8" y="160" width="624" height="146" rx="12" class="dggi39a-panel"/>
  <text x="22" y="181" class="dggi39a-h">An exit is closed</text>
  <rect x="272" y="212" width="96" height="42" rx="8" class="dggi39a-box"/><text x="320" y="238" class="dggi39a-t">6-MP</text>
  <path d="M270 224 L164 212" class="dggi39a-shut"/><path d="M270 244 L164 266" class="dggi39a-shut"/>
  <path d="M209 209 L225 227 M225 209 L209 227" class="dggi39a-x"/>
  <path d="M209 247 L225 265 M225 247 L209 265" class="dggi39a-x"/>
  <text x="217" y="201" class="dggi39a-s">TPMT variant</text>
  <text x="222" y="286" class="dggi39a-s">Allopurinol</text>
  <rect x="28" y="196" width="130" height="30" rx="7" class="dggi39a-box"/><text x="93" y="216" class="dggi39a-s">Less inactivated</text>
  <rect x="28" y="252" width="130" height="30" rx="7" class="dggi39a-box"/><text x="93" y="272" class="dggi39a-s">Less inactivated</text>
  <path d="M370 233 H452" class="dggi39a-thick"/><polygon points="469,233 451,221 451,245" fill="var(--dg-warm)"/>
  <text x="414" y="217" class="dggi39a-s">HGPRT</text>
  <rect x="472" y="208" width="146" height="50" rx="8" class="dggi39a-tox"/><text x="545" y="229" class="dggi39a-t">Toxic nucleotides</text><text x="545" y="247" class="dggi39a-s">marrow suppressed</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi39-tcell-traffic"] = {
  title: "Where each targeted drug stops the T cell",
  caption: "Follow the lymphocyte left to right. S1P modulators trap it in the lymph node, so fewer cells reach the blood. Vedolizumab lets it circulate but stops alpha-4 beta-7 integrin from gripping MAdCAM-1, so it cannot enter the gut wall. Inside the tissue, anti-IL-23, anti-TNF and JAK drugs block the cytokine signals instead. Only the first two act on traffic (Slides 50, 57, 60, 63, 66).",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="A lymphocyte moves from lymph node to blood to inflamed gut tissue. Gate 1, leaving the lymph node, is blocked by S1P modulators. Gate 2, crossing the vessel wall into the gut, is blocked by vedolizumab. In the gut, IL-23 inhibitors, TNF inhibitors and JAK inhibitors block cytokine signals.">
  <style>
    .dggi39b-node { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi39b-blood { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi39b-gut { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2; }
    .dggi39b-gate { stroke: var(--dg-warm); stroke-width: 6; stroke-linecap: round; }
    .dggi39b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi39b-s { font-size: 12px; text-anchor: middle; }
    .dggi39b-path { stroke: var(--dg-muted); stroke-width: 2; stroke-dasharray: 6 5; fill: none; }
    .dggi39b-cell { fill: var(--dg-cool); stroke: var(--dg-surface); stroke-width: 1.5; }
    .dggi39b-m1 { animation: dggi39bone 5s ease-in-out infinite; }
    .dggi39b-m2 { animation: dggi39btwo 5s ease-in-out infinite; }
    .dggi39b-sig { animation: dggi39bpulse 2.4s ease-in-out infinite; }
    @keyframes dggi39bone { 0% { transform: translateX(0); } 45% { transform: translateX(52px); } 55% { transform: translateX(52px); } 100% { transform: translateX(0); } }
    @keyframes dggi39btwo { 0% { transform: translateX(0); } 45% { transform: translateX(96px); } 55% { transform: translateX(96px); } 100% { transform: translateX(0); } }
    @keyframes dggi39bpulse { 0%, 100% { opacity: .5; } 50% { opacity: 1; } }
  </style>
  <ellipse cx="100" cy="128" rx="86" ry="66" class="dggi39b-node"/>
  <rect x="206" y="78" width="176" height="100" rx="10" class="dggi39b-blood"/>
  <rect x="402" y="48" width="230" height="160" rx="12" class="dggi39b-gut"/>
  <text x="100" y="88" class="dggi39b-t">Lymph node</text>
  <text x="294" y="98" class="dggi39b-t">Blood</text>
  <text x="517" y="70" class="dggi39b-t">Inflamed gut wall</text>
  <path d="M60 134 H440" class="dggi39b-path"/><polygon points="452,134 439,127 439,141" fill="var(--dg-muted)"/>
  <g class="dggi39b-m1"><circle cx="66" cy="134" r="11" class="dggi39b-cell"/><circle cx="92" cy="118" r="9" class="dggi39b-cell"/><circle cx="88" cy="152" r="9" class="dggi39b-cell"/></g>
  <g class="dggi39b-m2"><circle cx="262" cy="134" r="11" class="dggi39b-cell"/></g>
  <line x1="196" y1="108" x2="196" y2="160" class="dggi39b-gate"/>
  <line x1="392" y1="108" x2="392" y2="160" class="dggi39b-gate"/>
  <path d="M196 166 V218 M392 166 V218" stroke="var(--dg-warm)" stroke-width="1.5" fill="none"/>
  <text x="172" y="236" class="dggi39b-t">S1P modulators</text>
  <text x="172" y="253" class="dggi39b-s">receptor internalized,</text>
  <text x="172" y="269" class="dggi39b-s">cell cannot leave</text>
  <text x="382" y="236" class="dggi39b-t">Vedolizumab</text>
  <text x="382" y="253" class="dggi39b-s">integrin cannot bind</text>
  <text x="382" y="269" class="dggi39b-s">MAdCAM-1</text>
  <g class="dggi39b-sig">
    <text x="542" y="102" class="dggi39b-s">IL-23 drives Th17</text>
    <text x="542" y="142" class="dggi39b-s">TNF on p55, p75</text>
    <text x="542" y="182" class="dggi39b-s">JAK to STAT to genes</text>
  </g>
  <text x="550" y="236" class="dggi39b-t">Cytokine blockers</text>
  <text x="550" y="253" class="dggi39b-s">anti-IL-23, anti-TNF,</text>
  <text x="550" y="269" class="dggi39b-s">JAK inhibitors</text>
  <text x="100" y="30" class="dggi39b-s">Gate 1: exit to blood</text>
  <text x="306" y="30" class="dggi39b-s">Gate 2: entry to gut</text>
</svg>`
};
