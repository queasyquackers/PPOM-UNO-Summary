window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi10-les-balance"] = {
  title: "Why the sphincter opens normally but not in achalasia",
  caption: "Left: excitatory neurons (acetylcholine, substance P) close the lower esophageal sphincter and inhibitory neurons (NO, VIP) open it, so the swallowed bolus passes. Right: in achalasia the inhibitory ganglion cells are gone, the closing signal is unopposed, and the bolus stops above a tight sphincter while the esophagus dilates (Slides 15-17).",
  svg: `
<svg viewBox="0 0 640 300" role="img" aria-label="Two panels. Normal: closing and opening signals both reach the lower sphincter and food passes into the stomach. Achalasia: only the closing signal remains, the sphincter is shut, and food collects in a dilated esophagus.">
  <style>
    .dggi10a-lbl { font-size: 15px; font-weight: 700; }
    .dggi10a-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi10a-tube { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi10a-st { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi10a-sph { fill: var(--dg-warm); }
    .dggi10a-exc { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi10a-inh { stroke: var(--dg-good); stroke-width: 3; }
    .dggi10a-gone { stroke: var(--dg-line); stroke-width: 3; stroke-dasharray: 5 5; }
    .dggi10a-fe { fill: var(--dg-warm); }
    .dggi10a-fi { fill: var(--dg-good); }
    .dggi10a-food { fill: var(--dg-accent); }
    .dggi10a-go { animation: dggi10apass 5s ease-in-out infinite; }
    .dggi10a-stop { animation: dggi10ahold 5s ease-in-out infinite; }
    @keyframes dggi10apass { 0% { transform: translateY(-80px) } 80% { transform: translateY(116px) } 100% { transform: translateY(116px) } }
    @keyframes dggi10ahold { 0% { transform: translateY(-84px) } 45% { transform: translateY(0) } 55% { transform: translateY(-8px) } 65% { transform: translateY(0) } 100% { transform: translateY(0) } }
  </style>
  <text x="160" y="22" text-anchor="middle" class="dggi10a-lbl">Normal</text>
  <rect x="138" y="36" width="44" height="140" rx="8" class="dggi10a-tube"/>
  <rect x="100" y="206" width="120" height="58" rx="24" class="dggi10a-st"/>
  <text x="160" y="284" text-anchor="middle" class="dggi10a-sub">Stomach: food passes</text>
  <rect x="122" y="178" width="20" height="26" rx="6" class="dggi10a-sph"/>
  <rect x="178" y="178" width="20" height="26" rx="6" class="dggi10a-sph"/>
  <line x1="60" y1="191" x2="106" y2="191" class="dggi10a-exc"/>
  <polygon points="106,184 118,191 106,198" class="dggi10a-fe"/>
  <line x1="260" y1="191" x2="214" y2="191" class="dggi10a-inh"/>
  <polygon points="214,184 202,191 214,198" class="dggi10a-fi"/>
  <text x="56" y="152" text-anchor="middle" class="dggi10a-lbl">Close</text>
  <text x="56" y="168" text-anchor="middle" class="dggi10a-sub">ACh, substance P</text>
  <text x="256" y="152" text-anchor="middle" class="dggi10a-lbl">Open</text>
  <text x="256" y="168" text-anchor="middle" class="dggi10a-sub">NO, VIP</text>
  <circle cx="160" cy="130" r="10" class="dggi10a-food dggi10a-go"/>
  <line x1="320" y1="14" x2="320" y2="288" class="dggi10a-gone"/>
  <text x="480" y="22" text-anchor="middle" class="dggi10a-lbl">Achalasia</text>
  <path d="M440 36 L520 36 L520 130 Q520 160 484 178 L476 178 Q440 160 440 130 Z" class="dggi10a-tube"/>
  <rect x="420" y="206" width="120" height="58" rx="24" class="dggi10a-st"/>
  <text x="480" y="284" text-anchor="middle" class="dggi10a-sub">Food held above a shut sphincter</text>
  <rect x="459" y="178" width="20" height="26" rx="6" class="dggi10a-sph"/>
  <rect x="481" y="178" width="20" height="26" rx="6" class="dggi10a-sph"/>
  <line x1="384" y1="191" x2="443" y2="191" class="dggi10a-exc"/>
  <polygon points="443,184 455,191 443,198" class="dggi10a-fe"/>
  <line x1="580" y1="191" x2="508" y2="191" class="dggi10a-gone"/>
  <text x="382" y="152" text-anchor="middle" class="dggi10a-lbl">Close</text>
  <text x="382" y="168" text-anchor="middle" class="dggi10a-sub">unopposed</text>
  <text x="580" y="152" text-anchor="middle" class="dggi10a-lbl">Open: lost</text>
  <text x="580" y="168" text-anchor="middle" class="dggi10a-sub">no NO or VIP cells</text>
  <circle cx="466" cy="120" r="9" class="dggi10a-food"/>
  <circle cx="494" cy="122" r="9" class="dggi10a-food"/>
  <circle cx="480" cy="146" r="10" class="dggi10a-food dggi10a-stop"/>
</svg>`
};
window.LECTURE_DIAGRAMS["gi10-motility-traces"] = {
  title: "Reading the manometry: timing, force, and the sphincter",
  caption: "Schematic pressure tracings after one swallow, with time running left to right. Ask three things: do the peaks step down in sequence, are they too tall, and does the LES line dip (relax)? Achalasia fails at the LES, diffuse spasm fails at timing, and nutcracker keeps its timing but is too strong (Slides 15-20). Heights are illustrative, not measured values.",
  svg: `
<svg viewBox="0 0 650 282" role="img" aria-label="Four manometry panels. Normal peaks move in sequence and the lower sphincter relaxes. Achalasia has weak nonprogressive peaks and a sphincter that never dips. Diffuse spasm has repeated simultaneous peaks. Nutcracker has sequential very tall peaks.">
  <style>
    .dggi10b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi10b-lbl { font-size: 14px; font-weight: 700; }
    .dggi10b-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi10b-tr { fill: none; stroke-width: 2.5; }
    .dggi10b-n { stroke: var(--dg-good); }
    .dggi10b-a { stroke: var(--dg-cool); }
    .dggi10b-w { stroke: var(--dg-warm); }
    .dggi10b-les { stroke: var(--dg-ink); }
    .dggi10b-sw { stroke: var(--dg-accent); stroke-width: 2; opacity: .6; animation: dggi10bsweep 6s linear infinite; }
    @keyframes dggi10bsweep { 0% { transform: translateX(0) } 90% { transform: translateX(118px) } 100% { transform: translateX(118px) } }
  </style>
  <text x="58" y="82" text-anchor="end" class="dggi10b-sub">Upper</text>
  <text x="58" y="128" text-anchor="end" class="dggi10b-sub">Middle</text>
  <text x="58" y="174" text-anchor="end" class="dggi10b-sub">Lower</text>
  <text x="58" y="212" text-anchor="end" class="dggi10b-sub">LES</text>
  <rect x="66" y="34" width="138" height="204" rx="10" class="dggi10b-box"/>
  <text x="135" y="22" text-anchor="middle" class="dggi10b-lbl">Normal</text>
  <path d="M74 82 L91 82 Q96 82 98 64 Q100 61 102 64 Q104 82 109 82 L196 82" class="dggi10b-tr dggi10b-n"/>
  <path d="M74 128 L117 128 Q122 128 124 110 Q126 107 128 110 Q130 128 135 128 L196 128" class="dggi10b-tr dggi10b-n"/>
  <path d="M74 174 L143 174 Q148 174 150 156 Q152 153 154 156 Q156 174 161 174 L196 174" class="dggi10b-tr dggi10b-n"/>
  <path d="M74 208 L88 208 Q93 226 100 226 L162 226 Q170 226 176 208 L196 208" class="dggi10b-tr dggi10b-les"/>
  <text x="135" y="256" text-anchor="middle" class="dggi10b-sub">In sequence,</text><text x="135" y="272" text-anchor="middle" class="dggi10b-sub">LES relaxes</text>
  <line x1="76" y1="38" x2="76" y2="234" class="dggi10b-sw"/>
  <rect x="212" y="34" width="138" height="204" rx="10" class="dggi10b-box"/>
  <text x="281" y="22" text-anchor="middle" class="dggi10b-lbl">Achalasia</text>
  <path d="M220 82 L265 82 Q270 82 272 76 Q274 73 276 76 Q278 82 283 82 L342 82" class="dggi10b-tr dggi10b-a"/>
  <path d="M220 128 L265 128 Q270 128 272 122 Q274 119 276 122 Q278 128 283 128 L342 128" class="dggi10b-tr dggi10b-a"/>
  <path d="M220 174 L265 174 Q270 174 272 168 Q274 165 276 168 Q278 174 283 174 L342 174" class="dggi10b-tr dggi10b-a"/>
  <path d="M220 200 L342 200" class="dggi10b-tr dggi10b-les"/>
  <text x="281" y="256" text-anchor="middle" class="dggi10b-sub">Peristalsis lost,</text><text x="281" y="272" text-anchor="middle" class="dggi10b-sub">LES stays closed</text>
  <line x1="222" y1="38" x2="222" y2="234" class="dggi10b-sw"/>
  <rect x="358" y="34" width="138" height="204" rx="10" class="dggi10b-box"/>
  <text x="427" y="22" text-anchor="middle" class="dggi10b-lbl">Diffuse spasm</text>
  <path d="M366 82 L389 82 Q394 82 396 62 Q398 59 400 62 Q402 82 407 82 L415 82 Q420 82 422 62 Q424 59 426 62 Q428 82 433 82 L441 82 Q446 82 448 62 Q450 59 452 62 Q454 82 459 82 L488 82" class="dggi10b-tr dggi10b-w"/>
  <path d="M366 128 L389 128 Q394 128 396 108 Q398 105 400 108 Q402 128 407 128 L415 128 Q420 128 422 108 Q424 105 426 108 Q428 128 433 128 L441 128 Q446 128 448 108 Q450 105 452 108 Q454 128 459 128 L488 128" class="dggi10b-tr dggi10b-w"/>
  <path d="M366 174 L389 174 Q394 174 396 154 Q398 151 400 154 Q402 174 407 174 L415 174 Q420 174 422 154 Q424 151 426 154 Q428 174 433 174 L441 174 Q446 174 448 154 Q450 151 452 154 Q454 174 459 174 L488 174" class="dggi10b-tr dggi10b-w"/>
  <path d="M366 208 L380 208 Q385 226 392 226 L454 226 Q462 226 468 208 L488 208" class="dggi10b-tr dggi10b-les"/>
  <text x="427" y="256" text-anchor="middle" class="dggi10b-sub">Same time,</text><text x="427" y="272" text-anchor="middle" class="dggi10b-sub">not in sequence</text>
  <line x1="368" y1="38" x2="368" y2="234" class="dggi10b-sw"/>
  <rect x="504" y="34" width="138" height="204" rx="10" class="dggi10b-box"/>
  <text x="573" y="22" text-anchor="middle" class="dggi10b-lbl">Nutcracker</text>
  <path d="M512 82 L529 82 Q534 82 536 44 Q538 41 540 44 Q542 82 547 82 L634 82" class="dggi10b-tr dggi10b-w"/>
  <path d="M512 128 L555 128 Q560 128 562 90 Q564 87 566 90 Q568 128 573 128 L634 128" class="dggi10b-tr dggi10b-w"/>
  <path d="M512 174 L581 174 Q586 174 588 136 Q590 133 592 136 Q594 174 599 174 L634 174" class="dggi10b-tr dggi10b-w"/>
  <path d="M512 208 L526 208 Q531 226 538 226 L600 226 Q608 226 614 208 L634 208" class="dggi10b-tr dggi10b-les"/>
  <text x="573" y="256" text-anchor="middle" class="dggi10b-sub">In sequence,</text><text x="573" y="272" text-anchor="middle" class="dggi10b-sub">over 2 SD high</text>
  <line x1="514" y1="38" x2="514" y2="234" class="dggi10b-sw"/>
</svg>`
};
