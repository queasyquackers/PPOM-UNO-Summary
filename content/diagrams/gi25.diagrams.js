window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi25-free-air"] = {
  title: "Why position matters for free air",
  caption: "Free air rises to the highest point of the abdomen. Upright, it collects under the diaphragm. With the left side down, it collects between the right abdominal wall and the liver. The lecture allows up to 10 minutes in position before the film (Slides 23-24). CT remains much more sensitive.",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="Two abdomens. Upright, free air bubbles rise to collect under the diaphragm. In the left lateral decubitus position, with the left side down, bubbles rise to collect between the right abdominal wall and the liver.">
  <style>
    .dggi25a-body { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi25a-liver { fill: var(--dg-warm); opacity: .35; }
    .dggi25a-air { fill: var(--dg-cool); opacity: .55; }
    .dggi25a-b { fill: var(--dg-cool); animation: dggi25arise 4s ease-in infinite; }
    .dggi25a-b2 { animation-delay: 1.3s; }
    .dggi25a-b3 { animation-delay: 2.6s; }
    .dggi25a-h { font-size: 14px; font-weight: 700; }
    .dggi25a-t { font-size: 12px; }
    @keyframes dggi25arise { 0% { transform: translateY(0); opacity: 0 } 15% { opacity: 1 } 85% { opacity: 1 } 100% { transform: translateY(-75px); opacity: 0 } }
  </style>
  <text x="150" y="22" text-anchor="middle" class="dggi25a-h">Upright</text>
  <rect x="75" y="50" width="150" height="180" rx="34" class="dggi25a-body"/>
  <path d="M84 92 Q88 80 100 80 L160 80 Q150 122 88 128 Z" class="dggi25a-liver"/>
  <path d="M87 78 Q92 54 116 54 L184 54 Q208 54 213 78 Z" class="dggi25a-air"/>
  <text x="112" y="104" text-anchor="middle" class="dggi25a-t">Liver</text>
  <text x="150" y="72" text-anchor="middle" class="dggi25a-t">Free air</text>
  <circle cx="135" cy="170" r="5" class="dggi25a-b"/>
  <circle cx="165" cy="165" r="4" class="dggi25a-b dggi25a-b2"/>
  <circle cx="185" cy="172" r="5" class="dggi25a-b dggi25a-b3"/>
  <text x="150" y="252" text-anchor="middle" class="dggi25a-t">Air sits under the diaphragm</text>
  <text x="440" y="22" text-anchor="middle" class="dggi25a-h">Left lateral decubitus</text>
  <rect x="330" y="65" width="220" height="140" rx="34" class="dggi25a-body"/>
  <path d="M342 94 L430 94 Q420 142 338 146 Z" class="dggi25a-liver"/>
  <path d="M342 91 Q346 69 366 69 L514 69 Q534 69 538 91 Z" class="dggi25a-air"/>
  <text x="372" y="120" text-anchor="middle" class="dggi25a-t">Liver</text>
  <text x="440" y="86" text-anchor="middle" class="dggi25a-t">Free air</text>
  <circle cx="440" cy="175" r="5" class="dggi25a-b"/>
  <circle cx="475" cy="170" r="4" class="dggi25a-b dggi25a-b2"/>
  <circle cx="505" cy="176" r="5" class="dggi25a-b dggi25a-b3"/>
  <text x="440" y="56" text-anchor="middle" class="dggi25a-t">Right side up</text>
  <text x="440" y="222" text-anchor="middle" class="dggi25a-t">Left side down</text>
  <text x="440" y="252" text-anchor="middle" class="dggi25a-t">Air sits beside the liver</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi25-sbo-ileus"] = {
  title: "Small bowel obstruction versus ileus",
  caption: "In obstruction, contents still move but back up behind a blockage, so small bowel dilates more than colon and a transition point may be seen. In ileus, movement fails throughout, so small bowel and colon dilate to a similar degree. Some gas in the colon does not exclude obstruction (Slides 27-28). Widths are schematic.",
  svg: `<svg viewBox="0 0 620 270" role="img" aria-label="Top: small bowel obstruction, with wide small bowel narrowing at a transition point and a narrower colon containing a little gas. Bottom: ileus, with small bowel and colon dilated to a similar degree and contents not moving.">
  <style>
    .dggi25b-tube { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi25b-gas { fill: var(--dg-cool); }
    .dggi25b-move { animation: dggi25bpush 2.6s ease-in-out infinite; }
    .dggi25b-mark { stroke: var(--dg-warm); stroke-width: 4; animation: dggi25bpulse 2.6s ease-in-out infinite; }
    .dggi25b-h { font-size: 14px; font-weight: 700; }
    .dggi25b-t { font-size: 12px; }
    @keyframes dggi25bpush { 0%,100% { transform: translateX(0) } 50% { transform: translateX(22px) } }
    @keyframes dggi25bpulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <text x="20" y="22" class="dggi25b-h">Small bowel obstruction: small bowel wider than colon</text>
  <path d="M20 42 L270 42 Q290 42 300 66 L350 66 L350 60 L600 60 L600 92 L350 92 L350 84 L300 84 Q290 108 270 108 L20 108 Z" class="dggi25b-tube"/>
  <g class="dggi25b-move">
    <circle cx="70" cy="75" r="13" class="dggi25b-gas"/><circle cx="135" cy="75" r="13" class="dggi25b-gas"/><circle cx="200" cy="75" r="13" class="dggi25b-gas"/>
  </g>
  <circle cx="475" cy="76" r="6" class="dggi25b-gas"/>
  <line x1="300" y1="54" x2="300" y2="96" class="dggi25b-mark"/>
  <text x="140" y="126" text-anchor="middle" class="dggi25b-t">Dilated small bowel</text>
  <text x="310" y="126" text-anchor="middle" class="dggi25b-t">Transition point</text>
  <text x="480" y="126" text-anchor="middle" class="dggi25b-t">Colon, may hold some gas</text>
  <text x="20" y="162" class="dggi25b-h">Ileus: both dilated to a similar degree</text>
  <rect x="20" y="180" width="580" height="62" rx="10" class="dggi25b-tube"/>
  <line x1="330" y1="180" x2="330" y2="242" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="90" cy="211" r="13" class="dggi25b-gas"/><circle cx="170" cy="211" r="13" class="dggi25b-gas"/><circle cx="250" cy="211" r="13" class="dggi25b-gas"/>
  <circle cx="400" cy="211" r="13" class="dggi25b-gas"/><circle cx="470" cy="211" r="13" class="dggi25b-gas"/><circle cx="540" cy="211" r="13" class="dggi25b-gas"/>
  <text x="175" y="260" text-anchor="middle" class="dggi25b-t">Dilated small bowel</text>
  <text x="465" y="260" text-anchor="middle" class="dggi25b-t">Dilated colon</text>
</svg>`
};
