window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi23-window"] = {
  title: "Hepatitis B: why the window period hides infection",
  caption: "The sweeping line moves through acute hepatitis B that resolves. HBsAg falls below detection before anti-HBs rises above it, so in the shaded window both surface tests are negative. Anti-HBc is present throughout that gap and may be the only marker. Curve heights are schematic; the order of the markers follows the Slide 26 graph.",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Schematic timeline of resolving hepatitis B. Surface antigen rises and falls first. Core antibody rises during acute disease and persists. Surface antibody rises last. Between the fall of surface antigen and the rise of surface antibody is the window period, when core antibody may be the only marker.">
  <style>
    .dggi23a-win { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi23a-ax { stroke: var(--dg-ink); stroke-width: 1.8; }
    .dggi23a-det { stroke: var(--dg-muted); stroke-width: 1.2; stroke-dasharray: 4 4; }
    .dggi23a-ag { fill: none; stroke: var(--dg-warm); stroke-width: 3.5; }
    .dggi23a-core { fill: none; stroke: var(--dg-cool); stroke-width: 3.5; }
    .dggi23a-ab { fill: none; stroke: var(--dg-good); stroke-width: 3.5; }
    .dggi23a-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi23a-s { font-size: 11px; text-anchor: middle; }
    .dggi23a-sweep { stroke: var(--dg-ink); stroke-width: 2; animation: dggi23asweep 9s linear infinite; }
    @keyframes dggi23asweep { from { transform: translateX(-270px) } to { transform: translateX(255px) } }
  </style>
  <rect x="300" y="50" width="110" height="196" class="dggi23a-win"/>
  <text x="355" y="26" class="dggi23a-t">WINDOW PERIOD</text>
  <text x="355" y="42" class="dggi23a-s">both surface tests negative</text>
  <line x1="60" y1="246" x2="620" y2="246" class="dggi23a-ax"/>
  <line x1="60" y1="50" x2="60" y2="246" class="dggi23a-ax"/>
  <line x1="60" y1="212" x2="620" y2="212" class="dggi23a-det"/>
  <text x="560" y="206" class="dggi23a-s">detection limit</text>
  <path d="M95 246 C130 240 145 74 200 74 C250 74 262 190 300 212 C312 224 322 240 335 246" class="dggi23a-ag"/>
  <path d="M170 246 C205 200 235 110 310 104 C400 96 500 100 620 104" class="dggi23a-core"/>
  <path d="M385 246 C395 230 402 222 410 212 C450 160 500 136 620 130" class="dggi23a-ab"/>
  <text x="196" y="64" class="dggi23a-t">HBsAg</text>
  <text x="355" y="92" class="dggi23a-t">Anti-HBc</text>
  <text x="560" y="154" class="dggi23a-t">Anti-HBs</text>
  <line x1="355" y1="50" x2="355" y2="246" class="dggi23a-sweep"/>
  <text x="180" y="266" class="dggi23a-t">Acute disease</text>
  <text x="355" y="266" class="dggi23a-t">Check anti-HBc</text>
  <text x="530" y="266" class="dggi23a-t">Recovery</text>
  <text x="340" y="289" class="dggi23a-s">time after exposure</text>
  </svg>`
};

window.LECTURE_DIAGRAMS["gi23-alcohol"] = {
  title: "Alcohol and the liver: which steps can reverse",
  caption: "Orange arrows show injury from drinking; green arrows show recovery with abstinence. Steatosis and hepatitis both have green arrows leading back. Cirrhosis has none on the Slide 43 figure, so stopping before that point matters most.",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="Healthy liver becomes steatosis with exposure or hepatitis with severe exposure. Steatosis and hepatitis can convert into each other. Abstinence returns steatosis and hepatitis toward healthy liver. Continued exposure from steatosis or repeated attacks of hepatitis lead to cirrhosis, which has no return arrow.">
  <style>
    .dggi23b-box { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 1.5; }
    .dggi23b-end { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 3; }
    .dggi23b-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi23b-s { font-size: 11px; text-anchor: middle; }
    .dggi23b-bad { fill: none; stroke: var(--dg-warm); stroke-width: 3; stroke-dasharray: 9 5; animation: dggi23bflow 1.6s linear infinite; }
    .dggi23b-ok { fill: none; stroke: var(--dg-good); stroke-width: 3; stroke-dasharray: 9 5; animation: dggi23bflow 1.6s linear infinite; }
    .dggi23b-hb { fill: var(--dg-warm); }
    .dggi23b-hg { fill: var(--dg-good); }
    @keyframes dggi23bflow { from { stroke-dashoffset: 28 } to { stroke-dashoffset: 0 } }
  </style>
  <path d="M250 46 L128 112" class="dggi23b-bad"/>
  <path d="M120 120 l6 -13 l7 11 z" class="dggi23b-hb"/>
  <path d="M168 120 L262 70" class="dggi23b-ok"/>
  <path d="M271 65 l-13 1 l6 11 z" class="dggi23b-hg"/>
  <path d="M390 46 L512 112" class="dggi23b-bad"/>
  <path d="M520 120 l-6 -13 l-7 11 z" class="dggi23b-hb"/>
  <path d="M472 120 L378 70" class="dggi23b-ok"/>
  <path d="M369 65 l13 1 l-6 11 z" class="dggi23b-hg"/>
  <path d="M192 140 H438" class="dggi23b-bad"/>
  <path d="M449 140 l-12 -6 v12 z" class="dggi23b-hb"/>
  <path d="M448 162 H202" class="dggi23b-ok"/>
  <path d="M191 162 l12 -6 v12 z" class="dggi23b-hg"/>
  <path d="M120 182 L238 244" class="dggi23b-bad"/>
  <path d="M248 249 l-14 0 l6 -11 z" class="dggi23b-hb"/>
  <path d="M520 182 L402 244" class="dggi23b-bad"/>
  <path d="M392 249 l14 0 l-6 -11 z" class="dggi23b-hb"/>
  <rect x="250" y="14" width="140" height="50" rx="10" class="dggi23b-box"/>
  <text x="320" y="44" class="dggi23b-t">Healthy liver</text>
  <rect x="40" y="122" width="150" height="60" rx="10" class="dggi23b-box"/>
  <text x="115" y="147" class="dggi23b-t">Steatosis</text>
  <text x="115" y="166" class="dggi23b-s">fat in hepatocytes</text>
  <rect x="450" y="122" width="150" height="60" rx="10" class="dggi23b-box"/>
  <text x="525" y="147" class="dggi23b-t">Hepatitis</text>
  <text x="525" y="166" class="dggi23b-s">necrosis, inflammation</text>
  <rect x="250" y="228" width="140" height="62" rx="10" class="dggi23b-end"/>
  <text x="320" y="254" class="dggi23b-t">Cirrhosis</text>
  <text x="320" y="273" class="dggi23b-s">fibrosis and nodules</text>
  <text x="140" y="76" class="dggi23b-s">exposure</text>
  <text x="500" y="76" class="dggi23b-s">severe exposure</text>
  <text x="320" y="96" class="dggi23b-t">Abstinence</text>
  <text x="320" y="111" class="dggi23b-s">(green arrows)</text>
  <text x="320" y="132" class="dggi23b-s">severe exposure</text>
  <text x="320" y="180" class="dggi23b-s">abstinence</text>
  <text x="125" y="232" class="dggi23b-s">continued exposure</text>
  <text x="515" y="232" class="dggi23b-s">repeated attacks</text>
  </svg>`
};
