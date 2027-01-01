window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi32-mcell"] = {
  title: "From lumen to lymphoid tissue and back",
  caption: "An M cell takes up a microbe or macromolecule and passes it to the lymphoid nodule beneath. Lymphocytes and other antigen-presenting cells respond, and secretory IgA returns to the lumen. The M cell transfers the sample; the nodule makes the response (Slides 18-19).",
  svg: `<svg viewBox="0 0 620 300" role="img" aria-label="A microbe in the gut lumen is taken up by an M cell lying over a lymphoid nodule, passed to lymphocytes and antigen-presenting cells in the nodule, and secretory IgA then returns across the epithelium to the lumen.">
  <style>
    .dggi32a-ent { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi32a-brush { stroke: var(--dg-muted); stroke-width: 1.5; fill: none; }
    .dggi32a-m { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi32a-nod { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi32a-ly { fill: var(--dg-accent); opacity: .55; }
    .dggi32a-t { font-size: 14px; font-weight: 700; }
    .dggi32a-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi32a-ag { fill: var(--dg-warm); animation: dggi32ain 6s ease-in-out infinite; }
    .dggi32a-iga { stroke: var(--dg-cool); stroke-width: 3; fill: none; animation: dggi32aout 6s ease-in-out infinite; }
    .dggi32a-path1 { stroke: var(--dg-warm); stroke-width: 2; fill: none; }
    .dggi32a-path2 { stroke: var(--dg-cool); stroke-width: 2; fill: none; }
    .dggi32a-h1 { fill: var(--dg-warm); }
    .dggi32a-h2 { fill: var(--dg-cool); }
    @keyframes dggi32ain { 0% { transform: translateY(0); opacity: 1 } 45% { transform: translateY(142px); opacity: 1 } 55%,90% { transform: translateY(142px); opacity: 0 } 91% { transform: translateY(0); opacity: 0 } 100% { transform: translateY(0); opacity: 1 } }
    @keyframes dggi32aout { 0%,45% { transform: translateY(142px); opacity: 0 } 55% { transform: translateY(142px); opacity: 1 } 95%,100% { transform: translateY(0); opacity: 1 } }
  </style>
  <text x="28" y="24" class="dggi32a-t">Lumen</text>
  <rect x="28" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M31 92 v-8 M38 92 v-8 M45 92 v-8 M52 92 v-8 M59 92 v-8 M66 92 v-8" class="dggi32a-brush"/><rect x="74" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M77 92 v-8 M84 92 v-8 M91 92 v-8 M98 92 v-8 M105 92 v-8 M112 92 v-8" class="dggi32a-brush"/><rect x="120" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M123 92 v-8 M130 92 v-8 M137 92 v-8 M144 92 v-8 M151 92 v-8 M158 92 v-8" class="dggi32a-brush"/><rect x="258" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M261 92 v-8 M268 92 v-8 M275 92 v-8 M282 92 v-8 M289 92 v-8 M296 92 v-8" class="dggi32a-brush"/><rect x="304" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M307 92 v-8 M314 92 v-8 M321 92 v-8 M328 92 v-8 M335 92 v-8 M342 92 v-8" class="dggi32a-brush"/><rect x="350" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M353 92 v-8 M360 92 v-8 M367 92 v-8 M374 92 v-8 M381 92 v-8 M388 92 v-8" class="dggi32a-brush"/><rect x="396" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M399 92 v-8 M406 92 v-8 M413 92 v-8 M420 92 v-8 M427 92 v-8 M434 92 v-8" class="dggi32a-brush"/><rect x="442" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M445 92 v-8 M452 92 v-8 M459 92 v-8 M466 92 v-8 M473 92 v-8 M480 92 v-8" class="dggi32a-brush"/><rect x="488" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M491 92 v-8 M498 92 v-8 M505 92 v-8 M512 92 v-8 M519 92 v-8 M526 92 v-8" class="dggi32a-brush"/><rect x="534" y="92" width="44" height="62" rx="4" class="dggi32a-ent"/><path d="M537 92 v-8 M544 92 v-8 M551 92 v-8 M558 92 v-8 M565 92 v-8 M572 92 v-8" class="dggi32a-brush"/>
  <path d="M168 92 q7 -9 14 0 q7 -9 14 0 q7 -9 14 0 q7 -9 14 0 q7 -9 14 0 q7 -9 14 0 v36 q-42 -10 -84 0 z" class="dggi32a-m"/>
  <text x="223" y="116" text-anchor="middle" class="dggi32a-t">M cell</text>
  <ellipse cx="240" cy="206" rx="140" ry="44" class="dggi32a-nod"/>
  <circle cx="130" cy="202" r="6" class="dggi32a-ly"/><circle cx="152" cy="218" r="6" class="dggi32a-ly"/><circle cx="160" cy="188" r="6" class="dggi32a-ly"/><circle cx="186" cy="232" r="6" class="dggi32a-ly"/><circle cx="246" cy="232" r="6" class="dggi32a-ly"/><circle cx="270" cy="186" r="6" class="dggi32a-ly"/><circle cx="290" cy="222" r="6" class="dggi32a-ly"/><circle cx="312" cy="190" r="6" class="dggi32a-ly"/><circle cx="348" cy="206" r="6" class="dggi32a-ly"/>
  <line x1="190" y1="52" x2="190" y2="180" class="dggi32a-path1"/><polygon points="184,180 196,180 190,191" class="dggi32a-h1"/>
  <path d="M330 176 L330 56" class="dggi32a-path2"/><polygon points="324,58 336,58 330,47" class="dggi32a-h2"/>
  <circle cx="190" cy="46" r="8" class="dggi32a-ag"/>
  <path d="M352 62 v-12 M352 50 l-8 -9 M352 50 l8 -9" class="dggi32a-iga"/>
  <text x="172" y="42" text-anchor="end" class="dggi32a-t">1. Sample</text>
  <text x="172" y="58" text-anchor="end" class="dggi32a-s">microbe or macromolecule</text>
  <text x="370" y="44" class="dggi32a-t">3. Secretory IgA</text>
  <text x="370" y="60" class="dggi32a-s">immune surveillance</text>
  <text x="396" y="200" class="dggi32a-t">2. Lymphoid nodule</text>
  <text x="396" y="218" class="dggi32a-s">lymphocytes and other APCs</text>
  <text x="396" y="234" class="dggi32a-s">in the lamina propria (GALT)</text>
  <text x="28" y="284" class="dggi32a-s">Neighbors with a brush border are ordinary enterocytes. Microfolds mark the M cell.</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi32-motility"] = {
  title: "Segmentation vs peristalsis",
  caption: "Orange marks contracting muscle. In segmentation the rings squeeze where they are, so contents are compacted but do not advance. In peristalsis the contraction travels and moves contents distally as a mass (Slide 24).",
  svg: `<svg viewBox="0 0 620 290" role="img" aria-label="Two colon segments. In segmentation, fixed rings squeeze in place and the contents are divided but stay where they are. In peristalsis, one contraction ring travels distally and pushes the contents ahead of it.">
  <style>
    .dggi32b-tube { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi32b-t { font-size: 14px; font-weight: 700; }
    .dggi32b-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi32b-st { fill: var(--dg-accent); opacity: .7; }
    .dggi32b-ring { fill: var(--dg-warm); }
    .dggi32b-sq { animation: dggi32bsq 3s ease-in-out infinite; }
    .dggi32b-mv { animation: dggi32bmv 5s ease-in-out infinite; }
    .dggi32b-ar { stroke: var(--dg-good); stroke-width: 3; fill: none; }
    .dggi32b-ah { fill: var(--dg-good); }
    @keyframes dggi32bsq { 0%,100% { opacity: .3 } 50% { opacity: 1 } }
    @keyframes dggi32bmv { 0%,8% { transform: translateX(0); opacity: 1 } 80% { transform: translateX(270px); opacity: 1 } 90% { transform: translateX(270px); opacity: 0 } 91% { transform: translateX(0); opacity: 0 } 100% { transform: translateX(0); opacity: 1 } }
  </style>
  <text x="30" y="26" class="dggi32b-t">Segmentation: local squeezing</text>
  <rect x="30" y="42" width="560" height="52" rx="18" class="dggi32b-tube"/>
  <ellipse cx="95" cy="68" rx="42" ry="17" class="dggi32b-st"/><ellipse cx="210" cy="68" rx="42" ry="17" class="dggi32b-st"/><ellipse cx="325" cy="68" rx="42" ry="17" class="dggi32b-st"/><ellipse cx="440" cy="68" rx="42" ry="17" class="dggi32b-st"/><ellipse cx="540" cy="68" rx="42" ry="17" class="dggi32b-st"/>
  <g class="dggi32b-sq"><polygon points="143,42 161,42 152,60" class="dggi32b-ring"/><polygon points="143,94 161,94 152,76" class="dggi32b-ring"/></g><g class="dggi32b-sq"><polygon points="258,42 276,42 267,60" class="dggi32b-ring"/><polygon points="258,94 276,94 267,76" class="dggi32b-ring"/></g><g class="dggi32b-sq"><polygon points="373,42 391,42 382,60" class="dggi32b-ring"/><polygon points="373,94 391,94 382,76" class="dggi32b-ring"/></g><g class="dggi32b-sq"><polygon points="481,42 499,42 490,60" class="dggi32b-ring"/><polygon points="481,94 499,94 490,76" class="dggi32b-ring"/></g>
  <text x="30" y="116" class="dggi32b-s">Rings stay in place. Contents are divided and compacted, with no propulsion.</text>
  <text x="30" y="160" class="dggi32b-t">Peristalsis: distal mass movement</text>
  <rect x="30" y="176" width="560" height="52" rx="18" class="dggi32b-tube"/>
  <g class="dggi32b-mv"><polygon points="68,176 92,176 80,199" class="dggi32b-ring"/><polygon points="68,228 92,228 80,205" class="dggi32b-ring"/><ellipse cx="170" cy="202" rx="72" ry="18" class="dggi32b-st"/></g>
  <line x1="440" y1="248" x2="562" y2="248" class="dggi32b-ar"/><polygon points="562,241 562,255 576,248" class="dggi32b-ah"/>
  <text x="432" y="252" text-anchor="end" class="dggi32b-s">The ring travels and pushes contents ahead of it.</text>
  <text x="508" y="272" text-anchor="middle" class="dggi32b-s">toward the rectum</text>
</svg>`
};
