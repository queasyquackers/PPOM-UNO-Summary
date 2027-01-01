window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi40-dyspepsia"] = {
  title: "Same meal, three stomachs",
  caption: "Each stomach receives the same food bolus. The healthy stomach relaxes to make room and sends no pain signal. With impaired accommodation the wall does not respond, so the patient feels full early. With visceral hypersensitivity the stomach relaxes normally, but the pain threshold is low, so ordinary distension hurts. The dashed ring is the size at which distension becomes painful; the drawing is schematic.",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="Three stomachs receive the same meal. The healthy stomach expands and stays inside its pain threshold. The stomach with impaired accommodation does not expand, causing early fullness. The hypersensitive stomach expands normally but crosses a lower pain threshold, causing pain.">
  <style>
    .dggi40a-panel { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi40a-h { font-size: 14px; font-weight: 700; text-anchor: middle; fill: var(--dg-ink); }
    .dggi40a-t { font-size: 12px; text-anchor: middle; fill: var(--dg-ink); }
    .dggi40a-r { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi40a-wall { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 4; }
    .dggi40a-tight { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 6; }
    .dggi40a-grow { transform-box: fill-box; transform-origin: center; animation: dggi40agrow 4s ease-in-out infinite; }
    .dggi40a-food { fill: var(--dg-cool); animation: dggi40afood 4s ease-in-out infinite; }
    .dggi40a-ring { fill: none; stroke: var(--dg-muted); stroke-width: 2; stroke-dasharray: 5 5; }
    .dggi40a-low { fill: none; stroke: var(--dg-warm); stroke-width: 2.5; stroke-dasharray: 5 5; }
    .dggi40a-pain { stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; fill: none; animation: dggi40apain 4s ease-in-out infinite; }
    .dggi40a-good { fill: var(--dg-good); }
    .dggi40a-warm { fill: var(--dg-warm); }
    @keyframes dggi40agrow { 0%, 15% { transform: scale(0.6) } 50%, 85% { transform: scale(1) } 100% { transform: scale(0.6) } }
    @keyframes dggi40afood { 0% { transform: translateY(-48px) } 20%, 85% { transform: translateY(0) } 100% { transform: translateY(-48px) } }
    @keyframes dggi40apain { 0%, 30% { opacity: 0.15 } 45%, 85% { opacity: 1 } 100% { opacity: 0.15 } }
  </style>
  <rect x="6" y="6" width="202" height="278" rx="12" class="dggi40a-panel"/>
  <rect x="219" y="6" width="202" height="278" rx="12" class="dggi40a-panel"/>
  <rect x="432" y="6" width="202" height="278" rx="12" class="dggi40a-panel"/>
  <text x="107" y="30" class="dggi40a-h">Healthy</text>
  <text x="320" y="30" class="dggi40a-h">Impaired accommodation</text>
  <text x="533" y="30" class="dggi40a-h">Visceral hypersensitivity</text>
  <circle cx="107" cy="132" r="76" class="dggi40a-ring"/>
  <circle cx="107" cy="132" r="54" class="dggi40a-wall dggi40a-grow"/>
  <circle cx="107" cy="132" r="22" class="dggi40a-food"/>
  <text x="107" y="230" class="dggi40a-t">Relaxes for the meal</text>
  <text x="107" y="248" class="dggi40a-t">Normal pain threshold</text>
  <text x="107" y="271" class="dggi40a-r dggi40a-good">No symptoms</text>
  <circle cx="320" cy="132" r="76" class="dggi40a-ring"/>
  <circle cx="320" cy="132" r="31" class="dggi40a-tight"/>
  <circle cx="320" cy="132" r="22" class="dggi40a-food"/>
  <text x="320" y="230" class="dggi40a-t">Wall does not respond</text>
  <text x="320" y="248" class="dggi40a-t">Same food, same size</text>
  <text x="320" y="271" class="dggi40a-r dggi40a-warm">Fullness, early satiation</text>
  <circle cx="533" cy="132" r="54" class="dggi40a-wall dggi40a-grow"/>
  <circle cx="533" cy="132" r="22" class="dggi40a-food"/>
  <circle cx="533" cy="132" r="42" class="dggi40a-low"/>
  <path d="M590 88 l14 -12 M598 132 h18 M590 176 l14 12 M476 88 l-14 -12 M468 132 h-18 M476 176 l-14 12" class="dggi40a-pain"/>
  <text x="533" y="230" class="dggi40a-t">Relaxes normally</text>
  <text x="533" y="248" class="dggi40a-t">Low pain threshold</text>
  <text x="533" y="271" class="dggi40a-r dggi40a-warm">Pain at normal stretch</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi40-fodmap"] = {
  title: "FODMAPs: water first, gas second, then the brain",
  caption: "FODMAPs move from left to right. In the small bowel they pull water into the lumen by osmosis. In the colon, bacteria ferment them to gas and short-chain fatty acids. Both steps stretch the bowel, which happens in everyone; the stretch becomes pain and bloating only when the gut-brain axis is hypersensitive.",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="FODMAPs enter the small bowel and draw water into the lumen. They pass to the colon, where bacteria ferment them into gas and short-chain fatty acids. Distension sends a signal to the brain, felt as pain and bloating in patients with visceral hypersensitivity.">
  <style>
    .dggi40b-tube { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 3; }
    .dggi40b-box { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2; }
    .dggi40b-h { font-size: 14px; font-weight: 700; text-anchor: middle; fill: var(--dg-ink); }
    .dggi40b-t { font-size: 12px; text-anchor: middle; fill: var(--dg-ink); }
    .dggi40b-food { fill: var(--dg-good); animation: dggi40bfood 5s linear infinite; }
    .dggi40b-water { stroke: var(--dg-cool); stroke-width: 4; fill: none; stroke-dasharray: 8 7; animation: dggi40bdash 1.2s linear infinite; }
    .dggi40b-wh { fill: var(--dg-cool); }
    .dggi40b-wt { font-size: 13px; font-weight: 700; text-anchor: middle; fill: var(--dg-cool); }
    .dggi40b-gas { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; transform-box: fill-box; transform-origin: center; animation: dggi40bgas 2.5s ease-in-out infinite; }
    .dggi40b-nerve { stroke: var(--dg-warm); stroke-width: 3; fill: none; stroke-dasharray: 8 7; animation: dggi40bdash 1s linear infinite; }
    .dggi40b-nh { fill: var(--dg-warm); }
    @keyframes dggi40bfood { from { transform: translateX(0) } to { transform: translateX(56px) } }
    @keyframes dggi40bdash { from { stroke-dashoffset: 15 } to { stroke-dashoffset: 0 } }
    @keyframes dggi40bgas { 0%, 100% { transform: scale(0.75) } 50% { transform: scale(1.15) } }
  </style>
  <rect x="200" y="8" width="240" height="56" rx="12" class="dggi40b-box"/>
  <text x="320" y="31" class="dggi40b-h">Brain, hypersensitive axis</text>
  <text x="320" y="50" class="dggi40b-t">stretch is felt as pain and bloating</text>
  <path d="M170 148 V36 H188" class="dggi40b-nerve"/>
  <path d="M198 36 l-11 -6 v12 z" class="dggi40b-nh"/>
  <path d="M470 132 V36 H452" class="dggi40b-nerve"/>
  <path d="M442 36 l11 -6 v12 z" class="dggi40b-nh"/>
  <text x="90" y="92" class="dggi40b-t">distension signal</text>
  <text x="550" y="92" class="dggi40b-t">distension signal</text>
  <path d="M20 148 H310 V132 H620 V232 H310 V206 H20 Z" class="dggi40b-tube"/>
  <circle cx="50" cy="166" r="7" class="dggi40b-food"/>
  <circle cx="130" cy="188" r="7" class="dggi40b-food"/>
  <circle cx="220" cy="168" r="7" class="dggi40b-food"/>
  <circle cx="345" cy="206" r="7" class="dggi40b-food"/>
  <path d="M80 246 V216 M160 246 V216 M240 246 V216" class="dggi40b-water"/>
  <path d="M80 200 l-7 13 h14 z M160 200 l-7 13 h14 z M240 200 l-7 13 h14 z" class="dggi40b-wh"/>
  <circle cx="440" cy="172" r="15" class="dggi40b-gas"/>
  <circle cx="500" cy="194" r="19" class="dggi40b-gas"/>
  <circle cx="560" cy="168" r="14" class="dggi40b-gas"/>
  <text x="160" y="262" class="dggi40b-wt">water drawn in</text>
  <text x="160" y="284" class="dggi40b-h">1. Small bowel: osmosis</text>
  <text x="465" y="256" class="dggi40b-t">gas + short-chain fatty acids</text>
  <text x="465" y="284" class="dggi40b-h">2. Colon: fermentation</text>
</svg>`
};
