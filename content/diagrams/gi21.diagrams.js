window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi21-lobule"] = {
  title: "One sinusoid, two kinds of risk",
  caption: "Blood enters at the portal tract and crosses the hepatocytes to the central vein. Zone 1 meets infections and toxins first. Oxygen is used along the way, so zone 3 has the least and dies first in shock. The zone of damage is a clue to the cause, but some drugs and toxins, such as acetaminophen, also injure zone 3.",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="Blood flows from the portal tract on the left through zones 1, 2 and 3 to the central vein on the right. Oxygen is highest in zone 1 and lowest in zone 3. Zone 1 is most exposed to toxins and infection. Zone 3 is most susceptible to ischemia.">
  <style>
    .dggi21a-tract { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi21a-cell { fill: var(--dg-surface); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi21a-sin { fill: var(--dg-panel); }
    .dggi21a-wedge { fill: var(--dg-cool); opacity: .55; }
    .dggi21a-b { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi21a-s { font-size: 12px; text-anchor: middle; }
    .dggi21a-flow { fill: none; stroke: var(--dg-cool); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 2 26; animation: dggi21aflow 1.8s linear infinite; }
    .dggi21a-head { fill: var(--dg-cool); }
    .dggi21a-tox { fill: none; stroke: var(--dg-accent); stroke-width: 3; animation: dggi21apulse 3s ease-in-out infinite; }
    .dggi21a-isc { fill: none; stroke: var(--dg-warm); stroke-width: 3; animation: dggi21apulse 3s ease-in-out infinite 1.5s; }
    @keyframes dggi21aflow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
    @keyframes dggi21apulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <rect x="10" y="50" width="94" height="110" rx="12" class="dggi21a-tract"/>
  <text x="57" y="76" class="dggi21a-b">Portal tract</text>
  <text x="57" y="100" class="dggi21a-s">portal vein</text>
  <text x="57" y="118" class="dggi21a-s">hepatic artery</text>
  <text x="57" y="136" class="dggi21a-s">bile duct</text>
  <rect x="516" y="50" width="94" height="110" rx="12" class="dggi21a-tract"/>
  <text x="563" y="100" class="dggi21a-b">Central</text>
  <text x="563" y="118" class="dggi21a-b">vein</text>
  <rect x="112" y="50" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <rect x="246" y="50" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <rect x="380" y="50" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <rect x="112" y="120" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <rect x="246" y="120" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <rect x="380" y="120" width="128" height="40" rx="6" class="dggi21a-cell"/>
  <text x="176" y="75" class="dggi21a-b">Zone 1</text>
  <text x="310" y="75" class="dggi21a-b">Zone 2</text>
  <text x="444" y="75" class="dggi21a-b">Zone 3</text>
  <rect x="104" y="94" width="412" height="22" class="dggi21a-sin"/>
  <path d="M112 105 H494" class="dggi21a-flow"/>
  <path d="M514 105 l-14 -8 v16 z" class="dggi21a-head"/>
  <rect x="108" y="44" width="136" height="122" rx="10" class="dggi21a-tox"/>
  <rect x="376" y="44" width="136" height="122" rx="10" class="dggi21a-isc"/>
  <text x="176" y="30" class="dggi21a-s">toxins, infection first</text>
  <text x="444" y="30" class="dggi21a-s">ischemia first</text>
  <path d="M112 186 V226 H508 V219 Z" class="dggi21a-wedge"/>
  <text x="57" y="212" class="dggi21a-b">Oxygen</text>
  <text x="176" y="248" class="dggi21a-s">highest</text>
  <text x="444" y="248" class="dggi21a-s">lowest</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi21-hbv-serology"] = {
  title: "Hepatitis B markers over time",
  caption: "Read each bar as the time a marker is detectable. In a resolving infection HBsAg clears, a gap follows in which IgM anti-HBc is the clue, and then anti-HBs appears. In chronic infection HBsAg stays and anti-HBs never appears. Bar lengths show order only, not exact weeks.",
  svg: `<svg viewBox="0 0 640 316" role="img" aria-label="Two timelines. Resolving infection: HBsAg appears first, then HBeAg and DNA, then IgM anti-HBc, which persists through a window phase after HBsAg clears. IgG anti-HBc follows, and anti-HBs appears after the window. Chronic infection: HBsAg and replication markers persist, IgM changes to IgG anti-HBc, and anti-HBs is absent.">
  <style>
    .dggi21b-panel { fill: var(--dg-panel); }
    .dggi21b-win { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2; stroke-dasharray: 5 4; }
    .dggi21b-ag { fill: var(--dg-warm); }
    .dggi21b-core { fill: var(--dg-cool); }
    .dggi21b-ab { fill: var(--dg-good); }
    .dggi21b-t { font-size: 13px; font-weight: 700; }
    .dggi21b-l { font-size: 12px; }
    .dggi21b-m { font-size: 11px; font-weight: 700; text-anchor: middle; }
    .dggi21b-ax { stroke: var(--dg-muted); stroke-width: 1.5; }
    .dggi21b-scan { stroke: var(--dg-ink); stroke-width: 2; opacity: .5; animation: dggi21bscan 9s linear infinite; }
    @keyframes dggi21bscan { from { transform: translateX(0) } to { transform: translateX(480px) } }
  </style>
  <text x="10" y="18" class="dggi21b-t">Acute infection that resolves</text>
  <rect x="140" y="28" width="490" height="116" rx="8" class="dggi21b-panel"/>
  <rect x="350" y="30" width="66" height="112" class="dggi21b-win"/>
  <text x="383" y="24" class="dggi21b-m">window</text>
  <text x="10" y="46" class="dggi21b-l">HBsAg</text>
  <rect x="160" y="36" width="190" height="12" rx="6" class="dggi21b-ag"/>
  <text x="10" y="68" class="dggi21b-l">HBeAg, HBV DNA</text>
  <rect x="178" y="58" width="130" height="12" rx="6" class="dggi21b-ag"/>
  <text x="10" y="90" class="dggi21b-l">IgM anti-HBc</text>
  <rect x="215" y="80" width="215" height="12" rx="6" class="dggi21b-core"/>
  <text x="10" y="112" class="dggi21b-l">IgG anti-HBc</text>
  <rect x="430" y="102" width="190" height="12" rx="6" class="dggi21b-core"/>
  <text x="10" y="134" class="dggi21b-l">Anti-HBs</text>
  <rect x="416" y="124" width="204" height="12" rx="6" class="dggi21b-ab"/>
  <text x="10" y="176" class="dggi21b-t">Infection that becomes chronic</text>
  <rect x="140" y="186" width="490" height="108" rx="8" class="dggi21b-panel"/>
  <text x="10" y="204" class="dggi21b-l">HBsAg</text>
  <rect x="160" y="194" width="460" height="12" rx="6" class="dggi21b-ag"/>
  <text x="10" y="226" class="dggi21b-l">HBeAg, HBV DNA</text>
  <rect x="178" y="216" width="442" height="12" rx="6" class="dggi21b-ag"/>
  <text x="10" y="248" class="dggi21b-l">IgM, then IgG</text>
  <text x="10" y="262" class="dggi21b-l">anti-HBc</text>
  <rect x="215" y="242" width="405" height="12" rx="6" class="dggi21b-core"/>
  <text x="10" y="284" class="dggi21b-l">Anti-HBs</text>
  <text x="385" y="284" class="dggi21b-m">does not appear</text>
  <line x1="140" y1="150" x2="630" y2="150" class="dggi21b-ax"/>
  <text x="590" y="164" class="dggi21b-m">time</text>
  <line x1="140" y1="300" x2="630" y2="300" class="dggi21b-ax"/>
  <text x="590" y="313" class="dggi21b-m">time</text>
  <line x1="145" y1="28" x2="145" y2="294" class="dggi21b-scan"/>
</svg>`
};

window.LECTURE_DIAGRAMS["gi21-copper"] = {
  title: "Wilson disease: copper with no exit",
  caption: "ATP7B normally moves copper into bile and helps load it onto ceruloplasmin. Without it both exits close. Copper collects in the hepatocyte, injures it, and then spills into blood to reach the brain, cornea and urine. That is why ceruloplasmin is low while urinary and hepatic copper are high.",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="Left, a normal hepatocyte takes up copper, and ATP7B sends it into bile and onto ceruloplasmin for release into blood. Right, in Wilson disease both exits are blocked, copper collects in the hepatocyte and spills to the brain, cornea and urine.">
  <style>
    .dggi21c-cell { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi21c-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi21c-s { font-size: 12px; text-anchor: middle; }
    .dggi21c-g { fill: none; stroke: var(--dg-good); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 2 14; animation: dggi21cflow 1.4s linear infinite; }
    .dggi21c-w { fill: none; stroke: var(--dg-warm); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 2 14; animation: dggi21cflow 1.4s linear infinite; }
    .dggi21c-i { fill: none; stroke: var(--dg-cool); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 2 14; animation: dggi21cflow 1.4s linear infinite; }
    .dggi21c-gh { fill: var(--dg-good); }
    .dggi21c-wh { fill: var(--dg-warm); }
    .dggi21c-ih { fill: var(--dg-cool); }
    .dggi21c-off { stroke: var(--dg-line); stroke-width: 4; }
    .dggi21c-x { stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; }
    .dggi21c-cu { fill: var(--dg-warm); animation: dggi21cpile 3s ease-in-out infinite; }
    .dggi21c-div { stroke: var(--dg-line); stroke-width: 2; }
    @keyframes dggi21cflow { from { stroke-dashoffset: 16 } to { stroke-dashoffset: 0 } }
    @keyframes dggi21cpile { 0%,100% { opacity: .65 } 50% { opacity: 1 } }
  </style>
  <text x="155" y="20" class="dggi21c-t">Normal</text>
  <text x="480" y="20" class="dggi21c-t">Wilson disease</text>
  <line x1="318" y1="10" x2="318" y2="280" class="dggi21c-div"/>
  <text x="155" y="44" class="dggi21c-s">copper from blood</text>
  <path d="M155 52 V84" class="dggi21c-i"/>
  <path d="M155 98 l-8 -13 h16 z" class="dggi21c-ih"/>
  <rect x="85" y="100" width="140" height="84" rx="14" class="dggi21c-cell"/>
  <text x="155" y="132" class="dggi21c-t">Hepatocyte</text>
  <text x="155" y="154" class="dggi21c-s">ATP7B working</text>
  <path d="M115 186 V222" class="dggi21c-g"/>
  <path d="M115 238 l-8 -13 h16 z" class="dggi21c-gh"/>
  <text x="85" y="258" class="dggi21c-t">Bile</text>
  <path d="M197 186 V222" class="dggi21c-g"/>
  <path d="M197 238 l-8 -13 h16 z" class="dggi21c-gh"/>
  <text x="214" y="258" class="dggi21c-t">Ceruloplasmin</text>
  <text x="214" y="274" class="dggi21c-s">to blood</text>
  <text x="430" y="44" class="dggi21c-s">copper from blood</text>
  <path d="M430 52 V84" class="dggi21c-i"/>
  <path d="M430 98 l-8 -13 h16 z" class="dggi21c-ih"/>
  <rect x="350" y="100" width="160" height="84" rx="14" class="dggi21c-cell"/>
  <text x="430" y="122" class="dggi21c-t">Copper builds up</text>
  <g class="dggi21c-cu">
    <circle cx="378" cy="146" r="7"/><circle cx="400" cy="140" r="7"/><circle cx="422" cy="148" r="7"/>
    <circle cx="444" cy="140" r="7"/><circle cx="466" cy="147" r="7"/><circle cx="488" cy="141" r="7"/>
    <circle cx="390" cy="166" r="7"/><circle cx="412" cy="168" r="7"/><circle cx="434" cy="165" r="7"/>
    <circle cx="456" cy="168" r="7"/><circle cx="478" cy="165" r="7"/>
  </g>
  <line x1="388" y1="188" x2="388" y2="236" class="dggi21c-off"/>
  <path d="M378 202 l20 20 M398 202 l-20 20" class="dggi21c-x"/>
  <text x="372" y="258" class="dggi21c-t">Bile</text>
  <text x="372" y="274" class="dggi21c-s">little copper</text>
  <line x1="472" y1="188" x2="472" y2="236" class="dggi21c-off"/>
  <path d="M462 202 l20 20 M482 202 l-20 20" class="dggi21c-x"/>
  <text x="482" y="258" class="dggi21c-t">Ceruloplasmin</text>
  <text x="482" y="274" class="dggi21c-s">low in blood</text>
  <path d="M512 142 H544" class="dggi21c-w"/>
  <path d="M562 142 l-13 -8 v16 z" class="dggi21c-wh"/>
  <text x="598" y="116" class="dggi21c-s">spills to</text>
  <text x="598" y="138" class="dggi21c-t">brain</text>
  <text x="598" y="156" class="dggi21c-t">cornea</text>
  <text x="598" y="174" class="dggi21c-t">urine</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi21-outflow"] = {
  title: "Where is the block? Before, within or after the liver",
  caption: "Blood normally runs from gut and spleen through the liver to the heart, and pressure rises behind any block. A block before the liver (1) congests the gut and spleen. Cirrhosis (2) raises portal pressure from inside. A block after the liver (3), or a failing right heart, congests the liver itself, with damage centered on zone 3.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Blood flows from gut and spleen through the portal vein to the liver, then through the hepatic vein to the right heart. Block 1, portal vein thrombosis, causes varices, splenomegaly and intestinal congestion. Block 2, cirrhosis, causes ascites, varices and hepatomegaly. Block 3, Budd-Chiari syndrome or right heart failure, causes a congested, enlarged liver.">
  <style>
    .dggi21d-box { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 1.8; }
    .dggi21d-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi21d-s { font-size: 12px; text-anchor: middle; }
    .dggi21d-tube { stroke: var(--dg-line); stroke-width: 16; }
    .dggi21d-flow { fill: none; stroke: var(--dg-cool); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 2 18; animation: dggi21dflow 1.5s linear infinite; }
    .dggi21d-dot { fill: var(--dg-warm); }
    .dggi21d-n { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi21d-ring { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 3; }
    .dggi21d-p1 { animation: dggi21dp 6s ease-in-out infinite; }
    .dggi21d-p2 { animation: dggi21dp 6s ease-in-out infinite 2s; }
    .dggi21d-p3 { animation: dggi21dp 6s ease-in-out infinite 4s; }
    .dggi21d-link { stroke: var(--dg-warm); stroke-width: 1.5; stroke-dasharray: 4 4; }
    @keyframes dggi21dflow { from { stroke-dashoffset: 20 } to { stroke-dashoffset: 0 } }
    @keyframes dggi21dp { 0%,40%,100% { opacity: .7 } 18% { opacity: 1 } }
  </style>
  <line x1="118" y1="65" x2="250" y2="65" class="dggi21d-tube"/>
  <line x1="390" y1="65" x2="522" y2="65" class="dggi21d-tube"/>
  <path d="M120 65 H522" class="dggi21d-flow"/>
  <rect x="10" y="32" width="108" height="66" rx="12" class="dggi21d-box"/>
  <text x="64" y="61" class="dggi21d-t">Gut and</text>
  <text x="64" y="79" class="dggi21d-t">spleen</text>
  <rect x="250" y="22" width="140" height="86" rx="16" class="dggi21d-box"/>
  <text x="320" y="46" class="dggi21d-t">Liver</text>
  <rect x="522" y="32" width="108" height="66" rx="12" class="dggi21d-box"/>
  <text x="576" y="61" class="dggi21d-t">Right</text>
  <text x="576" y="79" class="dggi21d-t">heart</text>
  <text x="184" y="44" class="dggi21d-s">portal vein</text>
  <text x="456" y="44" class="dggi21d-s">hepatic vein</text>
  <g class="dggi21d-p1">
    <circle cx="184" cy="65" r="14" class="dggi21d-ring"/><text x="184" y="70" class="dggi21d-n">1</text>
    <line x1="184" y1="80" x2="120" y2="136" class="dggi21d-link"/>
    <rect x="10" y="138" width="196" height="118" rx="10" class="dggi21d-box"/>
    <text x="108" y="160" class="dggi21d-t">Before the liver</text>
    <text x="108" y="180" class="dggi21d-s">portal vein thrombosis</text>
    <text x="108" y="206" class="dggi21d-s">varices, splenomegaly,</text>
    <text x="108" y="222" class="dggi21d-s">intestinal congestion</text>
  </g>
  <g class="dggi21d-p2">
    <circle cx="320" cy="75" r="14" class="dggi21d-ring"/><text x="320" y="80" class="dggi21d-n">2</text>
    <line x1="320" y1="108" x2="320" y2="136" class="dggi21d-link"/>
    <rect x="222" y="138" width="196" height="118" rx="10" class="dggi21d-box"/>
    <text x="320" y="160" class="dggi21d-t">Within the liver</text>
    <text x="320" y="180" class="dggi21d-s">cirrhosis (most common)</text>
    <text x="320" y="206" class="dggi21d-s">ascites, varices,</text>
    <text x="320" y="222" class="dggi21d-s">hepatomegaly</text>
  </g>
  <g class="dggi21d-p3">
    <circle cx="456" cy="65" r="14" class="dggi21d-ring"/><text x="456" y="70" class="dggi21d-n">3</text>
    <line x1="456" y1="80" x2="520" y2="136" class="dggi21d-link"/>
    <rect x="434" y="138" width="196" height="118" rx="10" class="dggi21d-box"/>
    <text x="532" y="160" class="dggi21d-t">After the liver</text>
    <text x="532" y="180" class="dggi21d-s">Budd-Chiari, right heart failure</text>
    <text x="532" y="206" class="dggi21d-s">congested, enlarged liver,</text>
    <text x="532" y="222" class="dggi21d-s">ascites, jaundice</text>
    <text x="532" y="242" class="dggi21d-s">zone 3 damage (nutmeg)</text>
  </g>
</svg>`
};
