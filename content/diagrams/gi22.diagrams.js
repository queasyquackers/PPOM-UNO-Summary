window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi22-stone"] = {
  title: "Where the stone sits decides the disease",
  caption: "Follow one stone as it moves through positions 1 to 4. The green line shows the normal path of liver bile; a stone at 3 or 4 stops it there. In the gallbladder and cystic duct, liver bile still drains, so bilirubin is generally normal. From the common bile duct onward, bile from the liver backs up and the patient becomes jaundiced. At the common channel the pancreatic duct can be blocked too, which raises lipase. Infection of the trapped bile at position 3 or 4 is ascending cholangitis.",
  svg: `<svg viewBox="0 0 650 312" role="img" aria-label="Biliary tree with four numbered stone positions. Position 1, gallbladder: symptomatic cholelithiasis with intermittent pain. Position 2, cystic duct: acute cholecystitis with constant pain, fever and normal bilirubin. Position 3, common bile duct: choledocholithiasis with jaundice. Position 4, common channel: gallstone pancreatitis with elevated lipase.">
  <style>
    .dggi22a-liver { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi22a-tube { fill: none; stroke: var(--dg-line); stroke-width: 20; stroke-linecap: round; stroke-linejoin: round; }
    .dggi22a-bile { fill: none; stroke: var(--dg-good); stroke-width: 3; stroke-dasharray: 5 9; animation: dggi22aflow 1.6s linear infinite; }
    .dggi22a-gb { fill: var(--dg-panel); stroke: var(--dg-good); stroke-width: 2; }
    .dggi22a-duo { fill: var(--dg-panel); stroke: var(--dg-muted); stroke-width: 1.5; }
    .dggi22a-stone { fill: var(--dg-warm); }
    .dggi22a-num { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .dggi22a-numc { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 1.5; }
    .dggi22a-lab { font-size: 12px; }
    .dggi22a-row { fill: var(--dg-surface); stroke: var(--dg-line); stroke-width: 1.2; }
    .dggi22a-h { font-size: 13px; font-weight: 700; }
    .dggi22a-s { font-size: 12px; }
    .dggi22a-hi { fill: none; stroke: var(--dg-warm); stroke-width: 3; opacity: 0; animation: dggi22astep 12s linear infinite; }
    .dggi22a-d2 { animation-delay: 3s; }
    .dggi22a-d3 { animation-delay: 6s; }
    .dggi22a-d4 { animation-delay: 9s; }
    .dggi22a-past3 { animation: dggi22apast3 12s linear infinite; }
    .dggi22a-past4 { animation: dggi22apast4 12s linear infinite; }
    @keyframes dggi22apast3 { 0% { opacity: 1 } 49% { opacity: 1 } 50% { opacity: 0 } 74% { opacity: 0 } 75% { opacity: 1 } 100% { opacity: 1 } }
    @keyframes dggi22apast4 { 0% { opacity: 1 } 49% { opacity: 1 } 50% { opacity: 0 } 99% { opacity: 0 } 100% { opacity: 1 } }
    @keyframes dggi22aflow { from { stroke-dashoffset: 14 } to { stroke-dashoffset: 0 } }
    @keyframes dggi22astep { 0% { opacity: 0 } 2% { opacity: 1 } 23% { opacity: 1 } 25% { opacity: 0 } 100% { opacity: 0 } }
  </style>
  <rect x="60" y="10" width="220" height="52" rx="20" class="dggi22a-liver"/>
  <text x="152" y="40" class="dggi22a-h">Liver</text>
  <path d="M200 66 V256" class="dggi22a-tube"/>
  <path d="M108 140 H200" class="dggi22a-tube"/>
  <path d="M200 236 H296" class="dggi22a-tube"/>
  <path d="M200 62 V172" class="dggi22a-bile"/>
  <g class="dggi22a-past3"><path d="M200 172 V232" class="dggi22a-bile"/></g>
  <g class="dggi22a-past4"><path d="M200 232 V262" class="dggi22a-bile"/></g>
  <ellipse cx="66" cy="140" rx="50" ry="32" class="dggi22a-gb"/>
  <rect x="110" y="266" width="180" height="34" rx="12" class="dggi22a-duo"/>
  <text x="166" y="288" class="dggi22a-lab">Duodenum</text>
  <text x="32" y="192" class="dggi22a-lab">Gallbladder</text>
  <text x="122" y="122" class="dggi22a-lab">Cystic duct</text>
  <text x="218" y="100" class="dggi22a-lab">Common</text>
  <text x="218" y="115" class="dggi22a-lab">hepatic duct</text>
  <text x="218" y="180" class="dggi22a-lab">Common</text>
  <text x="218" y="195" class="dggi22a-lab">bile duct</text>
  <text x="226" y="219" class="dggi22a-lab">Pancreatic duct</text>
  <circle cx="66" cy="140" r="9" class="dggi22a-stone"/>
  <circle cx="150" cy="140" r="9" class="dggi22a-stone"/>
  <circle cx="200" cy="184" r="9" class="dggi22a-stone"/>
  <circle cx="200" cy="244" r="9" class="dggi22a-stone"/>
  <circle cx="66" cy="140" r="15" class="dggi22a-hi"/>
  <circle cx="150" cy="140" r="15" class="dggi22a-hi dggi22a-d2"/>
  <circle cx="200" cy="184" r="15" class="dggi22a-hi dggi22a-d3"/>
  <circle cx="200" cy="244" r="15" class="dggi22a-hi dggi22a-d4"/>
  <circle cx="40" cy="140" r="10" class="dggi22a-numc"/>
  <text x="40" y="144" class="dggi22a-num">1</text>
  <circle cx="150" cy="166" r="10" class="dggi22a-numc"/>
  <text x="150" y="170" class="dggi22a-num">2</text>
  <circle cx="174" cy="196" r="10" class="dggi22a-numc"/>
  <text x="174" y="200" class="dggi22a-num">3</text>
  <circle cx="174" cy="244" r="10" class="dggi22a-numc"/>
  <text x="174" y="248" class="dggi22a-num">4</text>
  <rect x="336" y="10" width="304" height="66" rx="9" class="dggi22a-row"/>
  <text x="348" y="30" class="dggi22a-h">1 Gallbladder: cholelithiasis</text>
  <text x="348" y="48" class="dggi22a-s">Pain comes and goes after fatty food</text>
  <text x="348" y="65" class="dggi22a-s">Bilirubin normal</text>
  <rect x="336" y="85" width="304" height="66" rx="9" class="dggi22a-row"/>
  <text x="348" y="105" class="dggi22a-h">2 Cystic duct: acute cholecystitis</text>
  <text x="348" y="123" class="dggi22a-s">Constant pain, fever, Murphy sign</text>
  <text x="348" y="140" class="dggi22a-s">Bilirubin generally normal</text>
  <rect x="336" y="160" width="304" height="66" rx="9" class="dggi22a-row"/>
  <text x="348" y="180" class="dggi22a-h">3 Common bile duct: choledocholithiasis</text>
  <text x="348" y="198" class="dggi22a-s">Jaundice, dilated duct</text>
  <text x="348" y="215" class="dggi22a-s">Direct bilirubin, ALP and GGT elevated</text>
  <rect x="336" y="235" width="304" height="66" rx="9" class="dggi22a-row"/>
  <text x="348" y="255" class="dggi22a-h">4 Common channel: pancreatitis</text>
  <text x="348" y="273" class="dggi22a-s">Severe pain that moves to the back</text>
  <text x="348" y="290" class="dggi22a-s">Lipase elevated</text>
  <rect x="336" y="10" width="304" height="66" rx="9" class="dggi22a-hi"/>
  <rect x="336" y="85" width="304" height="66" rx="9" class="dggi22a-hi dggi22a-d2"/>
  <rect x="336" y="160" width="304" height="66" rx="9" class="dggi22a-hi dggi22a-d3"/>
  <rect x="336" y="235" width="304" height="66" rx="9" class="dggi22a-hi dggi22a-d4"/>
</svg>`
};

window.LECTURE_DIAGRAMS["gi22-hida"] = {
  title: "HIDA scan: does it fill, does it empty?",
  caption: "Tracer follows bile from the liver to the duodenum. Normally it also fills the gallbladder, which then empties after CCK. In acute cholecystitis a stone blocks the cystic duct, so the gallbladder never fills although the duodenum does. In biliary dyskinesia the gallbladder fills but empties poorly after CCK (ejection fraction below 40% on Slide 21).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Three HIDA scan patterns. Normal: tracer fills the gallbladder and it empties after CCK. Acute cholecystitis: tracer reaches the duodenum but the gallbladder stays empty because a stone blocks the cystic duct. Biliary dyskinesia: the gallbladder fills but most tracer remains after CCK.">
  <style>
    .dggi22b-card { fill: var(--dg-surface); stroke: var(--dg-line); stroke-width: 1.3; }
    .dggi22b-organ { fill: var(--dg-panel); stroke: var(--dg-muted); stroke-width: 1.5; }
    .dggi22b-tube { fill: none; stroke: var(--dg-line); stroke-width: 12; stroke-linecap: round; }
    .dggi22b-flow { fill: none; stroke: var(--dg-accent); stroke-width: 4; stroke-dasharray: 6 8; animation: dggi22bflow 1.4s linear infinite; }
    .dggi22b-fill { fill: var(--dg-accent); transform-box: fill-box; transform-origin: center; }
    .dggi22b-norm { transform: scale(.3); animation: dggi22bnorm 7s ease-in-out infinite; }
    .dggi22b-dysk { transform: scale(.88); animation: dggi22bdysk 7s ease-in-out infinite; }
    .dggi22b-stone { fill: var(--dg-warm); }
    .dggi22b-h { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi22b-s { font-size: 12px; text-anchor: middle; }
    @keyframes dggi22bflow { from { stroke-dashoffset: 14 } to { stroke-dashoffset: 0 } }
    @keyframes dggi22bnorm { 0% { transform: scale(.1) } 45% { transform: scale(1) } 60% { transform: scale(1) } 80% { transform: scale(.3) } 100% { transform: scale(.3) } }
    @keyframes dggi22bdysk { 0% { transform: scale(.1) } 45% { transform: scale(1) } 60% { transform: scale(1) } 80% { transform: scale(.88) } 100% { transform: scale(.88) } }
  </style>
  <rect x="6" y="6" width="202" height="258" rx="12" class="dggi22b-card"/>
  <rect x="219" y="6" width="202" height="258" rx="12" class="dggi22b-card"/>
  <rect x="432" y="6" width="202" height="258" rx="12" class="dggi22b-card"/>
  <text x="107" y="28" class="dggi22b-h">Normal</text>
  <text x="320" y="28" class="dggi22b-h">Acute cholecystitis</text>
  <text x="533" y="28" class="dggi22b-h">Biliary dyskinesia</text>
  <rect x="46" y="40" width="130" height="34" rx="14" class="dggi22b-organ"/>
  <text x="111" y="62" class="dggi22b-s">Liver</text>
  <path d="M142 80 V176 M142 122 H86" class="dggi22b-tube"/>
  <path d="M142 74 V180 M142 122 H86" class="dggi22b-flow"/>
  <ellipse cx="58" cy="122" rx="32" ry="24" class="dggi22b-organ"/>
  <ellipse cx="58" cy="122" rx="28" ry="20" class="dggi22b-fill dggi22b-norm"/>
  <rect x="92" y="182" width="100" height="26" rx="10" class="dggi22b-organ"/>
  <text x="142" y="199" class="dggi22b-s">Duodenum</text>
  <text x="107" y="230" class="dggi22b-s">Gallbladder fills,</text>
  <text x="107" y="248" class="dggi22b-s">then empties after CCK</text>
  <rect x="259" y="40" width="130" height="34" rx="14" class="dggi22b-organ"/>
  <text x="324" y="62" class="dggi22b-s">Liver</text>
  <path d="M355 80 V176 M355 122 H299" class="dggi22b-tube"/>
  <path d="M355 74 V180" class="dggi22b-flow"/>
  <ellipse cx="271" cy="122" rx="32" ry="24" class="dggi22b-organ"/>
  <text x="271" y="126" class="dggi22b-s">empty</text>
  <circle cx="322" cy="122" r="9" class="dggi22b-stone"/>
  <text x="318" y="150" class="dggi22b-s">stone</text>
  <rect x="305" y="182" width="100" height="26" rx="10" class="dggi22b-organ"/>
  <text x="355" y="199" class="dggi22b-s">Duodenum</text>
  <text x="320" y="230" class="dggi22b-s">Gallbladder never fills;</text>
  <text x="320" y="248" class="dggi22b-s">duodenum still fills</text>
  <rect x="472" y="40" width="130" height="34" rx="14" class="dggi22b-organ"/>
  <text x="537" y="62" class="dggi22b-s">Liver</text>
  <path d="M568 80 V176 M568 122 H512" class="dggi22b-tube"/>
  <path d="M568 74 V180 M568 122 H512" class="dggi22b-flow"/>
  <ellipse cx="484" cy="122" rx="32" ry="24" class="dggi22b-organ"/>
  <ellipse cx="484" cy="122" rx="28" ry="20" class="dggi22b-fill dggi22b-dysk"/>
  <rect x="518" y="182" width="100" height="26" rx="10" class="dggi22b-organ"/>
  <text x="568" y="199" class="dggi22b-s">Duodenum</text>
  <text x="533" y="230" class="dggi22b-s">Gallbladder fills but</text>
  <text x="533" y="248" class="dggi22b-s">empties poorly after CCK</text>
</svg>`
};
