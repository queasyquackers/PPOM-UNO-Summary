window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi14-cck-release"] = {
  title: "How a fatty meal releases bile",
  caption: "Fat in the duodenum releases CCK. CCK contracts the gallbladder and relaxes the sphincter of Oddi directly through the blood, and it also signals vagal afferents. The vagus then repeats both effects with different transmitters: acetylcholine on the gallbladder, nitric oxide and VIP on the sphincter (Slides 13-14).",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Fat in the duodenum releases CCK. CCK in blood and the vagal reflex both contract the gallbladder and relax the sphincter of Oddi, so bile flows from the gallbladder through the open sphincter into the duodenum.">
  <style>
    .dggi14a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi14a-t { font-size: 14px; font-weight: 700; }
    .dggi14a-s { font-size: 12px; }
    .dggi14a-h { stroke: var(--dg-warm); stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi14adash 1.4s linear infinite; }
    .dggi14a-n { stroke: var(--dg-cool); stroke-width: 3; fill: none; stroke-dasharray: 8 6; animation: dggi14adash 1.4s linear infinite; }
    .dggi14a-hh { fill: var(--dg-warm); }
    .dggi14a-nh { fill: var(--dg-cool); }
    .dggi14a-gb { fill: var(--dg-good); opacity: .8; transform-origin: 400px 205px; animation: dggi14asqueeze 3.6s ease-in-out infinite; }
    .dggi14a-duct { stroke: var(--dg-good); stroke-width: 9; opacity: .35; }
    .dggi14a-bile { fill: var(--dg-good); animation: dggi14aflow 3.6s linear infinite; }
    .dggi14a-gate { stroke: var(--dg-ink); stroke-width: 5; stroke-linecap: round; }
    @keyframes dggi14adash { to { stroke-dashoffset: -14; } }
    @keyframes dggi14asqueeze { 0%,100% { transform: scale(1); } 50% { transform: scale(.82); } }
    @keyframes dggi14aflow { 0%,20% { transform: translateX(0); opacity: 0; } 35% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateX(120px); opacity: 0; } }
  </style>
  <rect x="14" y="108" width="128" height="62" rx="10" class="dggi14a-box"/>
  <text x="78" y="134" text-anchor="middle" class="dggi14a-t">Duodenal fat</text>
  <text x="78" y="154" text-anchor="middle" class="dggi14a-s">releases CCK</text>
  <rect x="196" y="16" width="150" height="62" rx="10" class="dggi14a-box"/>
  <text x="271" y="42" text-anchor="middle" class="dggi14a-t">Vagal reflex</text>
  <text x="271" y="62" text-anchor="middle" class="dggi14a-s">dorsal vagal complex</text>
  <path d="M100 108 L100 47 L186 47" class="dggi14a-n"/>
  <polygon points="184,40 196,47 184,54" class="dggi14a-nh"/>
  <text x="18" y="98" class="dggi14a-s">afferent</text>
  <path d="M346 38 L520 38 L520 158" class="dggi14a-n"/>
  <polygon points="513,156 520,168 527,156" class="dggi14a-nh"/>
  <text x="528" y="100" class="dggi14a-s">NO and VIP:</text>
  <text x="528" y="116" class="dggi14a-s">relax</text>
  <path d="M346 60 L400 60 L400 138" class="dggi14a-n"/>
  <polygon points="393,136 400,148 407,136" class="dggi14a-nh"/>
  <text x="408" y="92" class="dggi14a-s">ACh:</text>
  <text x="408" y="108" class="dggi14a-s">contract</text>
  <path d="M142 139 L240 139 L240 205 L334 205" class="dggi14a-h"/>
  <polygon points="332,198 344,205 332,212" class="dggi14a-hh"/>
  <text x="250" y="196" class="dggi14a-s">CCK: contract</text>
  <path d="M240 205 L240 278 L520 278 L520 252" class="dggi14a-h"/>
  <polygon points="513,254 520,242 527,254" class="dggi14a-hh"/>
  <text x="250" y="270" class="dggi14a-s">CCK in blood: relax the sphincter</text>
  <line x1="430" y1="205" x2="570" y2="205" class="dggi14a-duct"/>
  <ellipse cx="400" cy="205" rx="46" ry="32" class="dggi14a-gb"/>
  <text x="400" y="254" text-anchor="middle" class="dggi14a-t">Gallbladder</text>
  <circle cx="446" cy="205" r="5" class="dggi14a-bile"/>
  <line x1="520" y1="176" x2="520" y2="194" class="dggi14a-gate"/>
  <line x1="520" y1="216" x2="520" y2="234" class="dggi14a-gate"/>
  <text x="532" y="236" class="dggi14a-s">Sphincter of</text>
  <text x="532" y="251" class="dggi14a-s">Oddi, open</text>
  <text x="574" y="194" class="dggi14a-s">Bile to</text>
  <text x="574" y="209" class="dggi14a-s">duodenum</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi14-enterohepatic-loop"] = {
  title: "The bile salt loop",
  caption: "Bile salts leave the liver, work on fat in the small intestine, and are actively taken up with sodium in the terminal ileum. Portal blood returns 95% to the liver, and 5% leaves in feces. New synthesis from cholesterol replaces what is lost (Slides 11, 26-27).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Loop: liver to gallbladder to duodenum to terminal ileum, then portal blood returns 95 percent of bile salts to the liver while 5 percent is lost in feces.">
  <style>
    .dggi14b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi14b-t { font-size: 14px; font-weight: 700; }
    .dggi14b-s { font-size: 12px; }
    .dggi14b-bile { stroke: var(--dg-good); stroke-width: 4; fill: none; stroke-dasharray: 10 7; animation: dggi14bdash 1.5s linear infinite; }
    .dggi14b-blood { stroke: var(--dg-cool); stroke-width: 6; fill: none; stroke-dasharray: 10 7; animation: dggi14bdash 1.5s linear infinite; }
    .dggi14b-loss { stroke: var(--dg-warm); stroke-width: 2; fill: none; stroke-dasharray: 5 6; animation: dggi14bslow 2.6s linear infinite; }
    .dggi14b-bh { fill: var(--dg-good); }
    .dggi14b-ch { fill: var(--dg-cool); }
    .dggi14b-lh { fill: var(--dg-warm); }
    @keyframes dggi14bdash { to { stroke-dashoffset: -17; } }
    @keyframes dggi14bslow { to { stroke-dashoffset: -11; } }
  </style>
  <rect x="130" y="24" width="128" height="58" rx="10" class="dggi14b-box"/>
  <text x="194" y="48" text-anchor="middle" class="dggi14b-t">Liver</text>
  <text x="194" y="67" text-anchor="middle" class="dggi14b-s">makes bile salts</text>
  <text x="8" y="34" class="dggi14b-s">New synthesis</text>
  <text x="8" y="72" class="dggi14b-s">from cholesterol</text>
  <path d="M8 52 L118 52" class="dggi14b-loss"/>
  <polygon points="117,46 129,52 117,58" class="dggi14b-lh"/>
  <rect x="316" y="24" width="128" height="58" rx="10" class="dggi14b-box"/>
  <text x="380" y="48" text-anchor="middle" class="dggi14b-t">Gallbladder</text>
  <text x="380" y="67" text-anchor="middle" class="dggi14b-s">concentrates</text>
  <path d="M258 53 L304 53" class="dggi14b-bile"/>
  <polygon points="303,46 316,53 303,60" class="dggi14b-bh"/>
  <rect x="500" y="24" width="128" height="58" rx="10" class="dggi14b-box"/>
  <text x="564" y="48" text-anchor="middle" class="dggi14b-t">Duodenum</text>
  <text x="564" y="67" text-anchor="middle" class="dggi14b-s">emulsify fat</text>
  <path d="M444 53 L488 53" class="dggi14b-bile"/>
  <polygon points="487,46 500,53 487,60" class="dggi14b-bh"/>
  <rect x="480" y="176" width="148" height="62" rx="10" class="dggi14b-box"/>
  <text x="554" y="202" text-anchor="middle" class="dggi14b-t">Terminal ileum</text>
  <text x="554" y="222" text-anchor="middle" class="dggi14b-s">Na-linked uptake</text>
  <path d="M564 82 L564 164" class="dggi14b-bile"/>
  <polygon points="557,163 564,176 571,163" class="dggi14b-bh"/>
  <path d="M480 194 L194 194 L194 96" class="dggi14b-blood"/>
  <polygon points="185,97 194,83 203,97" class="dggi14b-ch"/>
  <text x="212" y="182" class="dggi14b-t">Portal blood: 95% returns</text>
  <path d="M480 226 L320 226" class="dggi14b-loss"/>
  <polygon points="321,220 309,226 321,232" class="dggi14b-lh"/>
  <text x="298" y="231" text-anchor="end" class="dggi14b-s">Feces: 5% lost, with its cholesterol</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi14-fxr-feedback"] = {
  title: "How the ileum turns down bile acid synthesis",
  caption: "Read the steps in order. Absorbed bile acid binds and activates FXR in the ileal enterocyte, FXR pairs with RXR and raises FGF19, and FGF19 travels in portal blood to the hepatocyte, where it limits CYP7A1. If the ileum absorbs less bile acid, every step weakens and synthesis rises (Slide 29).",
  svg: `<svg viewBox="0 0 640 260" role="img" aria-label="Bile acid enters the ileal enterocyte through ASBT and binds FXR, which pairs with RXR and raises FGF19. FGF19 crosses in portal blood to the hepatocyte and reduces CYP7A1, so less cholesterol becomes bile acid.">
  <style>
    .dggi14c-cell { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi14c-t { font-size: 14px; font-weight: 700; }
    .dggi14c-s { font-size: 12.5px; }
    .dggi14c-up { stroke: var(--dg-good); stroke-width: 3; fill: none; }
    .dggi14c-uh { fill: var(--dg-good); }
    .dggi14c-port { stroke: var(--dg-cool); stroke-width: 5; stroke-dasharray: 9 6; fill: none; animation: dggi14cdash 1.4s linear infinite; }
    .dggi14c-ph { fill: var(--dg-cool); }
    .dggi14c-stop { stroke: var(--dg-warm); stroke-width: 4; fill: none; }
    .dggi14c-1 { animation: dggi14cstep 6s ease-in-out infinite; }
    .dggi14c-2 { animation: dggi14cstep 6s ease-in-out infinite 1s; }
    .dggi14c-3 { animation: dggi14cstep 6s ease-in-out infinite 2s; }
    .dggi14c-4 { animation: dggi14cstep 6s ease-in-out infinite 3s; }
    .dggi14c-5 { animation: dggi14cstep 6s ease-in-out infinite 4s; }
    @keyframes dggi14cdash { to { stroke-dashoffset: -15; } }
    @keyframes dggi14cstep { 0%,35%,100% { opacity: .6; } 12% { opacity: 1; } }
  </style>
  <rect x="14" y="34" width="246" height="212" rx="14" class="dggi14c-cell"/>
  <text x="137" y="24" text-anchor="middle" class="dggi14c-t">Ileal enterocyte</text>
  <rect x="392" y="34" width="234" height="212" rx="14" class="dggi14c-cell"/>
  <text x="509" y="24" text-anchor="middle" class="dggi14c-t">Hepatocyte</text>
  <g class="dggi14c-1">
    <text x="137" y="66" text-anchor="middle" class="dggi14c-s">1. Bile acid enters by ASBT</text>
  </g>
  <line x1="137" y1="76" x2="137" y2="102" class="dggi14c-up"/>
  <polygon points="130,101 137,113 144,101" class="dggi14c-uh"/>
  <g class="dggi14c-2">
    <text x="137" y="134" text-anchor="middle" class="dggi14c-s">2. It binds FXR; FXR joins RXR</text>
  </g>
  <line x1="137" y1="144" x2="137" y2="174" class="dggi14c-up"/>
  <polygon points="130,173 137,185 144,173" class="dggi14c-uh"/>
  <g class="dggi14c-3">
    <text x="137" y="208" text-anchor="middle" class="dggi14c-s">3. More FGF19 made</text>
  </g>
  <path d="M208 203 L380 203" class="dggi14c-port"/>
  <polygon points="379,195 393,203 379,211" class="dggi14c-ph"/>
  <text x="326" y="188" text-anchor="middle" class="dggi14c-s">Portal blood</text>
  <g class="dggi14c-4">
    <text x="509" y="208" text-anchor="middle" class="dggi14c-s">4. FGF19 binds its receptor</text>
  </g>
  <path d="M509 190 L509 150 M496 150 L522 150" class="dggi14c-stop"/>
  <text x="530" y="174" class="dggi14c-s">limits</text>
  <text x="509" y="138" text-anchor="middle" class="dggi14c-t">CYP7A1</text>
  <g class="dggi14c-5">
    <text x="509" y="66" text-anchor="middle" class="dggi14c-s">5. Less bile acid made</text>
  </g>
  <text x="408" y="100" class="dggi14c-s">Cholesterol</text>
  <line x1="480" y1="96" x2="540" y2="96" class="dggi14c-up" stroke-dasharray="4 4"/>
  <polygon points="539,90 551,96 539,102" class="dggi14c-uh"/>
  <text x="556" y="100" class="dggi14c-s">Bile acid</text>
  <line x1="509" y1="124" x2="509" y2="102" class="dggi14c-up"/>
</svg>`
};
