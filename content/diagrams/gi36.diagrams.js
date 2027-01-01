window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi36-spread"] = {
  title: "How the two diseases spread",
  caption: "Top: ulcerative colitis begins in the rectum and extends proximally without a gap, staying in the mucosa and superficial submucosa. Bottom: Crohn disease appears in separate segments (skip lesions) and each one crosses the full wall, which is why fissures can become fistulas. Slides 6, 11, 24 and 25; segment positions are schematic.",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Two bowel segments. In ulcerative colitis a shallow band of inflammation grows continuously from the rectum toward the proximal colon. In Crohn disease separate full-thickness patches appear with normal bowel between them.">
  <style>
    .dggi36a-wall { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi36a-mid { stroke: var(--dg-line); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi36a-t { font-size: 14px; font-weight: 700; }
    .dggi36a-s { font-size: 12px; }
    .dggi36a-uc { fill: var(--dg-warm); opacity: .85; transform-box: fill-box; transform-origin: right center; animation: dggi36agrow 6s ease-in-out infinite; }
    .dggi36a-cd { fill: var(--dg-accent); opacity: .85; animation: dggi36ashow 6s ease-in-out infinite; }
    .dggi36a-d2 { animation-delay: .7s; }
    .dggi36a-d3 { animation-delay: 1.4s; }
    @keyframes dggi36agrow { 0% { transform: scaleX(.12) } 65%,100% { transform: scaleX(1) } }
    @keyframes dggi36ashow { 0% { opacity: .15 } 35%,100% { opacity: .85 } }
  </style>
  <text x="20" y="22" class="dggi36a-t">Ulcerative colitis: continuous and shallow</text>
  <rect x="20" y="50" width="480" height="56" class="dggi36a-wall"/>
  <rect x="120" y="51" width="379" height="17" class="dggi36a-uc"/>
  <line x1="20" y1="69" x2="500" y2="69" class="dggi36a-mid"/>
  <text x="510" y="64" class="dggi36a-s">mucosa,</text>
  <text x="510" y="80" class="dggi36a-s">superf. submucosa</text>
  <text x="510" y="102" class="dggi36a-s">deeper wall spared</text>
  <text x="20" y="126" class="dggi36a-s">proximal colon</text>
  <text x="500" y="126" text-anchor="end" class="dggi36a-s">rectum (start)</text>
  <line x1="390" y1="122" x2="150" y2="122" stroke="var(--dg-warm)" stroke-width="3"/>
  <polygon points="150,115 134,122 150,129" fill="var(--dg-warm)"/>
  <text x="20" y="172" class="dggi36a-t">Crohn disease: patchy and transmural</text>
  <rect x="20" y="200" width="480" height="56" class="dggi36a-wall"/>
  <rect x="60" y="201" width="80" height="54" class="dggi36a-cd"/>
  <rect x="220" y="201" width="60" height="54" class="dggi36a-cd dggi36a-d2"/>
  <rect x="370" y="201" width="90" height="54" class="dggi36a-cd dggi36a-d3"/>
  <line x1="20" y1="219" x2="500" y2="219" class="dggi36a-mid"/>
  <text x="180" y="276" text-anchor="middle" class="dggi36a-s">normal</text>
  <text x="325" y="276" text-anchor="middle" class="dggi36a-s">normal</text>
  <text x="510" y="224" class="dggi36a-s">full wall</text>
  <text x="510" y="240" class="dggi36a-s">thickness</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi36-ileum"] = {
  title: "One sick ileum, two kinds of stone",
  caption: "An inflamed terminal ileum fails to reabsorb bile acids. The upper path depletes the bile salt pool and makes bile lithogenic, causing gallstones. The lower path causes fat malabsorption: fat binds calcium, oxalate is left free and absorbed, and calcium oxalate kidney stones form. Slide 31.",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="Flow chart. Inflamed terminal ileum leads to bile acid loss. One branch leads to low bile salts, lithogenic bile and gallstones. The other leads to unabsorbed fat binding calcium, free oxalate absorption and kidney stones.">
  <style>
    .dggi36b-b { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi36b-r { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi36b-t { font-size: 13px; text-anchor: middle; }
    .dggi36b-h { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi36b-f { fill: none; stroke: var(--dg-accent); stroke-width: 3; stroke-dasharray: 8 6; animation: dggi36bflow 1.2s linear infinite; }
    .dggi36b-p { fill: var(--dg-accent); }
    @keyframes dggi36bflow { to { stroke-dashoffset: -14 } }
  </style>
  <rect x="10" y="95" width="130" height="60" rx="8" class="dggi36b-b"/>
  <text x="75" y="120" class="dggi36b-h">Inflamed ileum</text>
  <text x="75" y="139" class="dggi36b-t">bile acids lost</text>
  <path d="M75 95 V50 H162" class="dggi36b-f"/><polygon points="162,43 176,50 162,57" class="dggi36b-p"/>
  <path d="M75 155 V200 H162" class="dggi36b-f"/><polygon points="162,193 176,200 162,207" class="dggi36b-p"/>
  <rect x="178" y="20" width="130" height="60" rx="8" class="dggi36b-b"/>
  <text x="243" y="45" class="dggi36b-t">Bile salt pool</text><text x="243" y="63" class="dggi36b-t">depleted</text>
  <path d="M308 50 H328" class="dggi36b-f"/><polygon points="328,43 342,50 328,57" class="dggi36b-p"/>
  <rect x="344" y="20" width="130" height="60" rx="8" class="dggi36b-b"/>
  <text x="409" y="45" class="dggi36b-t">Bile becomes</text><text x="409" y="63" class="dggi36b-t">lithogenic</text>
  <path d="M474 50 H494" class="dggi36b-f"/><polygon points="494,43 508,50 494,57" class="dggi36b-p"/>
  <rect x="510" y="20" width="120" height="60" rx="8" class="dggi36b-r"/>
  <text x="570" y="55" class="dggi36b-h">Gallstones</text>
  <rect x="178" y="170" width="130" height="60" rx="8" class="dggi36b-b"/>
  <text x="243" y="195" class="dggi36b-t">Unabsorbed fat</text><text x="243" y="213" class="dggi36b-t">binds calcium</text>
  <path d="M308 200 H328" class="dggi36b-f"/><polygon points="328,193 342,200 328,207" class="dggi36b-p"/>
  <rect x="344" y="170" width="130" height="60" rx="8" class="dggi36b-b"/>
  <text x="409" y="195" class="dggi36b-t">Free oxalate</text><text x="409" y="213" class="dggi36b-t">absorbed</text>
  <path d="M474 200 H494" class="dggi36b-f"/><polygon points="494,193 508,200 494,207" class="dggi36b-p"/>
  <rect x="510" y="170" width="120" height="60" rx="8" class="dggi36b-r"/>
  <text x="570" y="195" class="dggi36b-h">Kidney stones</text><text x="570" y="213" class="dggi36b-t">calcium oxalate</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi36-hairpin"] = {
  title: "Why the surface dies first",
  caption: "Capillaries run alongside the gland from crypt to surface, make a hairpin turn, and descend to post-capillary venules. Surface epithelium is therefore most vulnerable when flow falls, while the crypt stem cells are relatively protected and can rebuild the lining. Slide 37.",
  svg: `<svg viewBox="0 0 620 300" role="img" aria-label="A colonic crypt with a capillary rising beside it from the base to the surface, turning over and descending to a venule. The surface epithelium is marked vulnerable and the crypt base is marked protected.">
  <style>
    .dggi36c-v { fill: none; stroke: var(--dg-line); stroke-width: 15; stroke-linecap: round; }
    .dggi36c-up { fill: none; stroke: var(--dg-warm); stroke-width: 4; stroke-dasharray: 9 8; animation: dggi36cflow 1.4s linear infinite; }
    .dggi36c-dn { fill: none; stroke: var(--dg-cool); stroke-width: 4; stroke-dasharray: 9 8; animation: dggi36cflow 1.4s linear infinite; }
    .dggi36c-cr { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi36c-su { stroke: var(--dg-warm); stroke-width: 9; animation: dggi36cfade 2.8s ease-in-out infinite; }
    .dggi36c-h { font-size: 14px; font-weight: 700; }
    .dggi36c-s { font-size: 12px; }
    @keyframes dggi36cflow { to { stroke-dashoffset: -17 } }
    @keyframes dggi36cfade { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
  </style>
  <text x="30" y="24" class="dggi36c-s">gut lumen</text>
  <line x1="30" y1="50" x2="120" y2="50" class="dggi36c-su"/>
  <line x1="180" y1="50" x2="380" y2="50" class="dggi36c-su"/>
  <path d="M120 50 V205 A30 30 0 0 0 180 205 V50" class="dggi36c-cr"/>
  <circle cx="150" cy="214" r="11" fill="var(--dg-good)"/>
  <path d="M225 262 V105 A30 30 0 0 1 285 105 V262" class="dggi36c-v"/>
  <path d="M225 262 V105 A30 30 0 0 1 255 75" class="dggi36c-up"/>
  <path d="M255 75 A30 30 0 0 1 285 105 V262" class="dggi36c-dn"/>
  <polygon points="217,172 225,156 233,172" fill="var(--dg-warm)"/>
  <polygon points="277,172 285,188 293,172" fill="var(--dg-cool)"/>
  <text x="225" y="288" text-anchor="middle" class="dggi36c-s">capillary</text>
  <text x="300" y="288" text-anchor="middle" class="dggi36c-s">venule</text>
  <text x="150" y="268" text-anchor="middle" class="dggi36c-s">stem cells</text>
  <text x="400" y="48" class="dggi36c-h">Surface epithelium</text>
  <text x="400" y="67" class="dggi36c-s">most vulnerable; sloughs first</text>
  <text x="400" y="110" class="dggi36c-h">Hairpin turn</text>
  <text x="400" y="129" class="dggi36c-s">flow rises, turns, then descends</text>
  <text x="400" y="200" class="dggi36c-h">Crypt stem cells</text>
  <text x="400" y="219" class="dggi36c-s">relatively protected; repair the lining</text>
</svg>`
};
