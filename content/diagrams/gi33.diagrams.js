window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi33-b12-relay"] = {
  title: "Vitamin B12: three partners, three places",
  caption: "Vitamin B12 enters the stomach on food protein, is passed to R protein, and only meets intrinsic factor (IF) in the duodenum after pancreatic protease removes R protein. Intrinsic factor is released in the stomach but does not bind there. The B12-IF complex is absorbed in the terminal ileum. The bottom row shows what breaks each step (Slide 20; the pancreatic example follows from the protease step).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Vitamin B12 moves from stomach to duodenum to terminal ileum. In the stomach it leaves food protein and binds R protein while intrinsic factor travels separately. In the duodenum pancreatic protease degrades R protein and B12 binds intrinsic factor. In the terminal ileum the complex is absorbed into blood. Loss of intrinsic factor, loss of pancreatic protease and ileal resection each stop absorption.">
  <style>
    .dggi33a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi33a-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi33a-s { font-size: 12px; text-anchor: middle; }
    .dggi33a-line { stroke: var(--dg-muted); stroke-width: 2; }
    .dggi33a-head { fill: var(--dg-muted); }
    .dggi33a-b { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 3; }
    .dggi33a-r { fill: var(--dg-surface); stroke: var(--dg-cool); stroke-width: 3; }
    .dggi33a-i { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 3; }
    .dggi33a-k { font-size: 12px; font-weight: 700; text-anchor: middle; }
    .dggi33a-bad { stroke: var(--dg-warm); stroke-width: 1.5; stroke-dasharray: 4 4; fill: none; }
    .dggi33a-p1 { animation: dggi33aglow 6s ease-in-out infinite; }
    .dggi33a-p2 { animation: dggi33aglow 6s ease-in-out infinite 2s; }
    .dggi33a-p3 { animation: dggi33aglow 6s ease-in-out infinite 4s; }
    @keyframes dggi33aglow { 0%, 34%, 100% { opacity: .55 } 12%, 24% { opacity: 1 } }
  </style>
  <rect x="8" y="10" width="190" height="172" rx="14" class="dggi33a-box"/>
  <rect x="225" y="10" width="190" height="172" rx="14" class="dggi33a-box"/>
  <rect x="442" y="10" width="190" height="172" rx="14" class="dggi33a-box"/>
  <text x="103" y="32" class="dggi33a-h">1 Stomach</text>
  <text x="320" y="32" class="dggi33a-h">2 Duodenum</text>
  <text x="537" y="32" class="dggi33a-h">3 Terminal ileum</text>
  <line x1="198" y1="80" x2="216" y2="80" class="dggi33a-line"/>
  <polygon points="214,74 225,80 214,86" class="dggi33a-head"/>
  <line x1="415" y1="80" x2="433" y2="80" class="dggi33a-line"/>
  <polygon points="431,74 442,80 431,86" class="dggi33a-head"/>
  <g class="dggi33a-p1">
    <circle cx="52" cy="80" r="19" class="dggi33a-b"/><text x="52" y="84" class="dggi33a-k">B12</text>
    <circle cx="90" cy="80" r="19" class="dggi33a-r"/><text x="90" y="84" class="dggi33a-k">R</text>
    <circle cx="158" cy="80" r="19" class="dggi33a-i"/><text x="158" y="84" class="dggi33a-k">IF</text>
  </g>
  <text x="103" y="126" class="dggi33a-s">B12 leaves food protein</text>
  <text x="103" y="144" class="dggi33a-s">and binds R protein</text>
  <text x="103" y="162" class="dggi33a-s">IF is present but unbound</text>
  <g class="dggi33a-p2">
    <circle cx="262" cy="80" r="19" class="dggi33a-r" stroke-dasharray="5 5"/><text x="262" y="84" class="dggi33a-k">R</text>
    <circle cx="334" cy="80" r="19" class="dggi33a-b"/><text x="334" y="84" class="dggi33a-k">B12</text>
    <circle cx="372" cy="80" r="19" class="dggi33a-i"/><text x="372" y="84" class="dggi33a-k">IF</text>
  </g>
  <text x="320" y="126" class="dggi33a-s">Pancreatic protease</text>
  <text x="320" y="144" class="dggi33a-s">degrades R protein</text>
  <text x="320" y="162" class="dggi33a-s">B12 now binds IF</text>
  <g class="dggi33a-p3">
    <circle cx="518" cy="80" r="19" class="dggi33a-b"/><text x="518" y="84" class="dggi33a-k">B12</text>
    <circle cx="556" cy="80" r="19" class="dggi33a-i"/><text x="556" y="84" class="dggi33a-k">IF</text>
  </g>
  <text x="537" y="126" class="dggi33a-s">The B12-IF complex</text>
  <text x="537" y="144" class="dggi33a-s">is absorbed</text>
  <text x="320" y="206" class="dggi33a-k">What breaks each step</text>
  <rect x="8" y="216" width="190" height="42" rx="8" class="dggi33a-bad"/>
  <text x="103" y="242" class="dggi33a-s">No IF: pernicious anemia</text>
  <rect x="225" y="216" width="190" height="42" rx="8" class="dggi33a-bad"/>
  <text x="320" y="242" class="dggi33a-s">No protease: R stays bound</text>
  <rect x="442" y="216" width="190" height="42" rx="8" class="dggi33a-bad"/>
  <text x="537" y="242" class="dggi33a-s">Ileum resected or infarcted</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi33-peristaltic-reflex"] = {
  title: "The peristaltic reflex",
  caption: "Stretch and serotonin activate a sensory neuron in the gut wall. Ascending interneurons excite muscle above the bolus through acetylcholine (ACh) and substance P, while descending interneurons relax muscle below it through nitric oxide (NO) and VIP. The bolus moves toward the relaxed side. The whole circuit lies in the wall, so it works without the brain or spinal cord (Slides 22-23).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="A gut tube with a bolus in the middle. A sensory neuron above the bolus signals left to an excitatory motor neuron that contracts the muscle on the proximal side with acetylcholine and substance P, and right to an inhibitory motor neuron that relaxes the muscle on the distal side with nitric oxide and VIP. The bolus moves to the right.">
  <style>
    .dggi33b-tube { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 3; }
    .dggi33b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi33b-s { font-size: 12px; text-anchor: middle; }
    .dggi33b-ex { stroke: var(--dg-warm); stroke-width: 2.5; fill: none; stroke-dasharray: 7 5; animation: dggi33bflow 1.5s linear infinite; }
    .dggi33b-in { stroke: var(--dg-cool); stroke-width: 2.5; fill: none; stroke-dasharray: 7 5; animation: dggi33bflow 1.5s linear infinite; }
    .dggi33b-se { stroke: var(--dg-accent); stroke-width: 2.5; fill: none; stroke-dasharray: 7 5; animation: dggi33bflow 1.5s linear infinite; }
    .dggi33b-ne { fill: var(--dg-warm); }
    .dggi33b-ni { fill: var(--dg-cool); }
    .dggi33b-ns { fill: var(--dg-accent); }
    .dggi33b-bolus { fill: var(--dg-good); animation: dggi33bmove 4s ease-in-out infinite; }
    .dggi33b-arrow { stroke: var(--dg-good); stroke-width: 3; }
    .dggi33b-ahead { fill: var(--dg-good); }
    @keyframes dggi33bflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
    @keyframes dggi33bmove { 0%, 15% { transform: translateX(0) } 70%, 100% { transform: translateX(52px) } }
  </style>
  <path d="M20 130 C80 130 110 158 160 158 C220 158 240 124 310 124 C400 124 420 112 480 112 C540 112 570 128 620 128 V212 C570 212 540 228 480 228 C420 228 400 216 310 216 C240 216 220 182 160 182 C110 182 80 210 20 210 Z" class="dggi33b-tube"/>
  <ellipse cx="292" cy="170" rx="44" ry="30" class="dggi33b-bolus"/>
  <path d="M310 124 V62" class="dggi33b-se"/>
  <path d="M298 50 H172" class="dggi33b-ex"/>
  <path d="M160 62 V154" class="dggi33b-ex"/>
  <path d="M322 50 H468" class="dggi33b-in"/>
  <path d="M480 62 V108" class="dggi33b-in"/>
  <circle cx="310" cy="50" r="12" class="dggi33b-ns"/>
  <circle cx="160" cy="50" r="12" class="dggi33b-ne"/>
  <circle cx="480" cy="50" r="12" class="dggi33b-ni"/>
  <text x="310" y="28" class="dggi33b-t">Sensory neuron</text>
  <text x="120" y="28" class="dggi33b-t">Excitatory motor neuron</text>
  <text x="510" y="28" class="dggi33b-t">Inhibitory motor neuron</text>
  <text x="235" y="68" class="dggi33b-s">ascending</text>
  <text x="396" y="68" class="dggi33b-s">descending</text>
  <text x="92" y="102" class="dggi33b-s">ACh, substance P</text>
  <text x="530" y="92" class="dggi33b-s">NO, VIP</text>
  <text x="366" y="104" class="dggi33b-s">stretch, 5-HT</text>
  <text x="130" y="246" class="dggi33b-t">CONTRACTS above</text>
  <text x="490" y="252" class="dggi33b-t">RELAXES below</text>
  <line x1="266" y1="244" x2="362" y2="244" class="dggi33b-arrow"/>
  <polygon points="360,236 376,244 360,252" class="dggi33b-ahead"/>
  <text x="314" y="264" class="dggi33b-s">distal</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi33-slow-waves"] = {
  title: "From slow wave to contraction",
  caption: "Interstitial cells of Cajal keep the slow-wave rhythm going at rest. Stretch, acetylcholine or parasympathetic input depolarizes the membrane, so wave peaks fire spikes, and more depolarization gives more spikes and a stronger contraction. Norepinephrine or sympathetic input hyperpolarizes the membrane and contraction falls. The traces are schematic, based on the slide 31 graph.",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Membrane potential over time in four states. At rest, slow waves stay below the spike threshold. With mild stimulation the waves rise and carry a few spikes. With strong stimulation they carry many spikes. With sympathetic input the trace drops below rest and has no spikes. Bars below show contraction strength: little, moderate, strong and reduced.">
  <style>
    .dggi33c-ax { stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi33c-th { stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 5 5; }
    .dggi33c-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi33c-s { font-size: 12px; text-anchor: middle; }
    .dggi33c-l { font-size: 12px; }
    .dggi33c-w { fill: none; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
    .dggi33c-bar { fill: var(--dg-good); }
    .dggi33c-dot { fill: var(--dg-accent); animation: dggi33csweep 8s linear infinite; }
    @keyframes dggi33csweep { from { transform: translateX(0) } to { transform: translateX(572px) } }
  </style>
  <line x1="50" y1="48" x2="50" y2="186" class="dggi33c-ax"/>
  <line x1="50" y1="186" x2="630" y2="186" class="dggi33c-ax"/>
  <line x1="195" y1="48" x2="195" y2="250" class="dggi33c-ax"/>
  <line x1="340" y1="48" x2="340" y2="250" class="dggi33c-ax"/>
  <line x1="485" y1="48" x2="485" y2="250" class="dggi33c-ax"/>
  <line x1="50" y1="112" x2="630" y2="112" class="dggi33c-th"/>
  <text x="56" y="106" class="dggi33c-l">spike threshold</text>
  <text x="122" y="20" class="dggi33c-t">Rest</text>
  <text x="122" y="38" class="dggi33c-s">slow waves</text>
  <text x="267" y="20" class="dggi33c-t">Some stimulation</text>
  <text x="267" y="38" class="dggi33c-s">stretch, ACh</text>
  <text x="412" y="20" class="dggi33c-t">More stimulation</text>
  <text x="412" y="38" class="dggi33c-s">more depolarized</text>
  <text x="557" y="20" class="dggi33c-t">Sympathetic</text>
  <text x="557" y="38" class="dggi33c-s">norepinephrine</text>
  <path d="M54 145 Q72 115 90 145 T126 145 T162 145 T192 145" class="dggi33c-w" stroke="var(--dg-cool)"/>
  <path d="M198 136 Q212 110 226 108 L230 62 L234 108 L240 62 L244 110 Q256 140 268 136 Q280 110 292 108 L296 62 L300 108 L306 62 L310 110 Q322 140 336 134" class="dggi33c-w" stroke="var(--dg-warm)"/>
  <path d="M343 120 Q350 106 356 104 L360 56 L364 102 L369 56 L373 102 L378 56 L382 102 L387 56 L391 104 Q404 124 416 106 L420 56 L424 102 L429 56 L433 102 L438 56 L442 102 L447 56 L451 104 Q466 124 482 118" class="dggi33c-w" stroke="var(--dg-good)"/>
  <path d="M488 166 Q506 156 524 166 T560 166 T596 166 T626 166" class="dggi33c-w" stroke="var(--dg-accent)"/>
  <circle cx="54" cy="186" r="6" class="dggi33c-dot"/>
  <text x="4" y="120" class="dggi33c-l">mV</text>
  <text x="4" y="226" class="dggi33c-l">Force</text>
  <rect x="102" y="232" width="40" height="8" rx="2" class="dggi33c-bar"/>
  <rect x="247" y="218" width="40" height="22" rx="2" class="dggi33c-bar"/>
  <rect x="392" y="200" width="40" height="40" rx="2" class="dggi33c-bar"/>
  <rect x="537" y="237" width="40" height="3" rx="1" class="dggi33c-bar"/>
  <text x="122" y="264" class="dggi33c-s">little</text>
  <text x="267" y="264" class="dggi33c-s">moderate</text>
  <text x="412" y="264" class="dggi33c-s">strong</text>
  <text x="557" y="264" class="dggi33c-s">reduced</text>
</svg>`
};
