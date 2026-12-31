window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi13-counterflow"] = {
  title: "Blood and bile run in opposite directions",
  caption: "Portal vein and hepatic artery blood mix in the sinusoid and flow toward the central vein, losing oxygen from zone I to zone III. Bile travels the other way, through canaliculi between hepatocytes to the bile duct in the portal triad. The canaliculus has no wall of its own; the facing hepatocyte membranes form it. Plasma in the space of Disse bathes the hepatocyte's blood-facing surface (Slides 5, 9, 16, 20, 28).",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Blood flows left to right from the portal vein and hepatic artery through the sinusoid to the central vein, while bile flows right to left through the canaliculus, an unwalled channel between two rows of hepatocytes, to the bile duct. Zones one to three run from the portal triad to the central vein.">
  <style>
    .dggi13a-ves { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi13a-cell { fill: var(--dg-surface); stroke: var(--dg-muted); stroke-width: 1.5; }
    .dggi13a-name { font-size: 13px; font-weight: 700; }
    .dggi13a-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi13a-gap { stroke: var(--dg-ink); stroke-width: 2.5; stroke-dasharray: 14 6; }
    .dggi13a-blood { fill: var(--dg-warm); animation: dggi13ablood 6s linear infinite; }
    .dggi13a-bile { fill: var(--dg-good); animation: dggi13abile 6s linear infinite; }
    .dggi13a-d2 { animation-delay: -2s; }
    .dggi13a-d3 { animation-delay: -4s; }
    .dggi13a-la { stroke: var(--dg-warm); fill: var(--dg-warm); stroke-width: 3; }
    .dggi13a-lb { stroke: var(--dg-good); fill: var(--dg-good); stroke-width: 3; }
    @keyframes dggi13ablood { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(370px); opacity: 0 } }
    @keyframes dggi13abile { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(-370px); opacity: 0 } }
  </style>
  <text x="66" y="20" text-anchor="middle" class="dggi13a-name">Portal triad</text>
  <text x="574" y="20" text-anchor="middle" class="dggi13a-name">Central vein</text>
  <text x="195" y="20" text-anchor="middle" class="dggi13a-sub">Zone I: most O2</text>
  <text x="320" y="20" text-anchor="middle" class="dggi13a-sub">Zone II</text>
  <text x="445" y="20" text-anchor="middle" class="dggi13a-sub">Zone III: least O2</text>
  <rect x="12" y="34" width="108" height="54" rx="12" class="dggi13a-ves"/>
  <text x="66" y="58" text-anchor="middle" class="dggi13a-name">Portal vein</text>
  <text x="66" y="75" text-anchor="middle" class="dggi13a-sub">75% of inflow</text>
  <rect x="12" y="96" width="108" height="44" rx="12" class="dggi13a-ves"/>
  <text x="66" y="115" text-anchor="middle" class="dggi13a-name">Hepatic artery</text>
  <text x="66" y="131" text-anchor="middle" class="dggi13a-sub">25% of inflow</text>
  <rect x="12" y="192" width="108" height="44" rx="12" class="dggi13a-ves"/>
  <text x="66" y="219" text-anchor="middle" class="dggi13a-name">Bile duct</text>
  <rect x="520" y="34" width="108" height="106" rx="16" class="dggi13a-ves"/>
  <text x="574" y="92" text-anchor="middle" class="dggi13a-sub">to hepatic vein</text>
  <rect x="120" y="60" width="400" height="54" class="dggi13a-ves"/>
  <text x="320" y="78" text-anchor="middle" class="dggi13a-sub">Sinusoid: mixed blood</text>
  <line x1="120" y1="114" x2="520" y2="114" class="dggi13a-gap"/>
  <circle cx="134" cy="97" r="6" class="dggi13a-blood"/>
  <circle cx="134" cy="97" r="6" class="dggi13a-blood dggi13a-d2"/>
  <circle cx="134" cy="97" r="6" class="dggi13a-blood dggi13a-d3"/>
  <text x="320" y="131" text-anchor="middle" class="dggi13a-sub">Space of Disse (plasma)</text>
  <rect x="140" y="140" width="116" height="66" rx="6" class="dggi13a-cell"/>
  <rect x="262" y="140" width="116" height="66" rx="6" class="dggi13a-cell"/>
  <rect x="384" y="140" width="116" height="66" rx="6" class="dggi13a-cell"/>
  <text x="198" y="178" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <text x="320" y="178" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <text x="442" y="178" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <rect x="140" y="222" width="116" height="32" rx="6" class="dggi13a-cell"/>
  <rect x="262" y="222" width="116" height="32" rx="6" class="dggi13a-cell"/>
  <rect x="384" y="222" width="116" height="32" rx="6" class="dggi13a-cell"/>
  <text x="198" y="242" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <text x="320" y="242" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <text x="442" y="242" text-anchor="middle" class="dggi13a-sub">Hepatocyte</text>
  <circle cx="494" cy="214" r="5" class="dggi13a-bile"/>
  <circle cx="494" cy="214" r="5" class="dggi13a-bile dggi13a-d2"/>
  <circle cx="494" cy="214" r="5" class="dggi13a-bile dggi13a-d3"/>
  <text x="510" y="219" class="dggi13a-sub">Bile canaliculus</text>
  <line x1="150" y1="272" x2="210" y2="272" class="dggi13a-la"/>
  <polygon points="210,266 222,272 210,278" class="dggi13a-la"/>
  <text x="232" y="277" class="dggi13a-name">Blood</text>
  <line x1="392" y1="272" x2="452" y2="272" class="dggi13a-lb"/>
  <polygon points="392,266 380,272 392,278" class="dggi13a-lb"/>
  <text x="462" y="277" class="dggi13a-name">Bile</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi13-pancreas-loop"] = {
  title: "Two hormones, two pancreatic cells",
  caption: "Chyme in the duodenum makes enteroendocrine cells release secretin and CCK. Slide 39 draws acidic chyme as the start of both arms; acid is the main trigger for secretin, while fat is the trigger for CCK (Slide 29). Secretin acts on centroacinar cells for bicarbonate; CCK acts on acinar cells for enzymes. Neutralizing the acid removes the secretin stimulus, which is the negative feedback arrow on the left (Slide 39).",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Chyme in the duodenum, containing acid and fat, stimulates enteroendocrine cells. Secretin acts on centroacinar cells to release bicarbonate, which neutralizes the acid and feeds back negatively on the secretin stimulus. Cholecystokinin acts on acinar cells to release enzymes for digestion.">
  <style>
    .dggi13b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi13b-t { font-size: 13px; font-weight: 700; }
    .dggi13b-s { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi13bflow 1.6s linear infinite; }
    .dggi13b-c { stroke: var(--dg-warm); stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi13bflow 1.6s linear infinite; }
    .dggi13b-f { stroke: var(--dg-good); stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi13bflow 1.6s linear infinite; }
    .dggi13b-sh { fill: var(--dg-cool); }
    .dggi13b-ch { fill: var(--dg-warm); }
    .dggi13b-fh { fill: var(--dg-good); }
    @keyframes dggi13bflow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="150" y="8" width="400" height="44" rx="10" class="dggi13b-box"/>
  <text x="350" y="26" text-anchor="middle" class="dggi13b-t">Chyme in duodenum (acid, fat)</text>
  <text x="350" y="43" text-anchor="middle" class="dggi13b-t">acts on enteroendocrine cells</text>
  <path d="M250 52 V78" class="dggi13b-s"/><polygon points="243,76 257,76 250,88" class="dggi13b-sh"/>
  <path d="M450 52 V78" class="dggi13b-c"/><polygon points="443,76 457,76 450,88" class="dggi13b-ch"/>
  <rect x="165" y="90" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="250" y="111" text-anchor="middle" class="dggi13b-t">Secretin</text>
  <rect x="365" y="90" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="450" y="111" text-anchor="middle" class="dggi13b-t">CCK</text>
  <path d="M250 122 V142" class="dggi13b-s"/><polygon points="243,140 257,140 250,152" class="dggi13b-sh"/>
  <path d="M450 122 V142" class="dggi13b-c"/><polygon points="443,140 457,140 450,152" class="dggi13b-ch"/>
  <rect x="165" y="154" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="250" y="175" text-anchor="middle" class="dggi13b-t">Centroacinar cells</text>
  <rect x="365" y="154" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="450" y="175" text-anchor="middle" class="dggi13b-t">Acinar cells</text>
  <path d="M250 186 V206" class="dggi13b-s"/><polygon points="243,204 257,204 250,216" class="dggi13b-sh"/>
  <path d="M450 186 V206" class="dggi13b-c"/><polygon points="443,204 457,204 450,216" class="dggi13b-ch"/>
  <rect x="165" y="218" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="250" y="239" text-anchor="middle" class="dggi13b-t">Bicarbonate-rich juice</text>
  <rect x="365" y="218" width="170" height="32" rx="8" class="dggi13b-box"/>
  <text x="450" y="239" text-anchor="middle" class="dggi13b-t">Digestive enzymes</text>
  <path d="M250 250 V266" class="dggi13b-s"/><polygon points="243,264 257,264 250,276" class="dggi13b-sh"/>
  <path d="M450 250 V266" class="dggi13b-c"/><polygon points="443,264 457,264 450,276" class="dggi13b-ch"/>
  <text x="250" y="294" text-anchor="middle" class="dggi13b-t">Chyme neutralized</text>
  <text x="450" y="294" text-anchor="middle" class="dggi13b-t">Digestion</text>
  <path d="M182 290 H90 V30 H138" class="dggi13b-f"/><polygon points="136,23 136,37 149,30" class="dggi13b-fh"/>
  <text x="80" y="156" text-anchor="end" class="dggi13b-t">Less acid,</text>
  <text x="80" y="173" text-anchor="end" class="dggi13b-t">less signal</text>
  <text x="112" y="22" text-anchor="middle" class="dggi13b-t">(-)</text>
</svg>`
};
