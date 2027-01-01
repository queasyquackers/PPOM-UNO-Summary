window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi42-sequence"] = {
  title: "Adenoma to carcinoma sequence",
  caption: "A normal lining cell becomes a small adenoma, then a large one, then a carcinoma. APC loss comes early, K-ras activation is found in half of large adenomas and cancers, and p53 loss comes late. The lower tracks compare the lecture's timing: about 5-10 years in sporadic disease and 2-3 years in Lynch syndrome. Removing the polyp at any point before carcinoma stops the sequence.",
  svg: `
<svg viewBox="0 0 640 310" role="img" aria-label="Normal lining progresses to small adenoma, large adenoma and carcinoma. APC loss is early, K-ras activation is seen in large adenomas, and p53 loss is late. Sporadic progression takes 5 to 10 years and Lynch progression takes 2 to 3 years.">
  <style>
    .dggi42a-wall { stroke: var(--dg-line); stroke-width: 8; stroke-linecap: round; }
    .dggi42a-t { font-size: 13px; font-weight: 700; fill: var(--dg-ink); text-anchor: middle; }
    .dggi42a-g { font-size: 13px; font-weight: 700; fill: var(--dg-accent); text-anchor: middle; }
    .dggi42a-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi42a-ad { fill: var(--dg-accent); opacity: .75; }
    .dggi42a-ca { fill: var(--dg-warm); }
    .dggi42a-tick { stroke: var(--dg-accent); stroke-width: 2; }
    .dggi42a-track { stroke: var(--dg-line); stroke-width: 6; stroke-linecap: round; }
    .dggi42a-p1 { animation: dggi42aslow 8s linear infinite; }
    .dggi42a-p2 { animation: dggi42afast 8s linear infinite; }
    .dggi42a-pulse { animation: dggi42apulse 8s ease-in-out infinite; }
    @keyframes dggi42aslow { 0% { transform: translateX(-400px) } 92%,100% { transform: translateX(0) } }
    @keyframes dggi42afast { 0% { transform: translateX(-140px) } 30%,100% { transform: translateX(0) } }
    @keyframes dggi42apulse { 0%,100% { opacity: .7 } 50% { opacity: 1 } }
  </style>
  <text x="80" y="24" class="dggi42a-t">Normal lining</text>
  <text x="240" y="24" class="dggi42a-t">Small adenoma</text>
  <text x="400" y="24" class="dggi42a-t">Large adenoma</text>
  <text x="560" y="24" class="dggi42a-t">Carcinoma</text>
  <line x1="24" y1="130" x2="616" y2="130" class="dggi42a-wall"/>
  <circle cx="240" cy="115" r="12" class="dggi42a-ad"/>
  <rect x="393" y="101" width="14" height="27" class="dggi42a-ad"/>
  <circle cx="400" cy="75" r="26" class="dggi42a-ad"/>
  <g class="dggi42a-pulse">
    <circle cx="560" cy="80" r="34" class="dggi42a-ca"/>
    <ellipse cx="560" cy="128" rx="26" ry="34" class="dggi42a-ca"/>
  </g>
  <line x1="160" y1="142" x2="160" y2="160" class="dggi42a-tick"/>
  <text x="160" y="177" class="dggi42a-g">APC lost (early)</text>
  <line x1="330" y1="142" x2="330" y2="160" class="dggi42a-tick"/>
  <text x="330" y="177" class="dggi42a-g">K-ras activated</text>
  <line x1="480" y1="142" x2="480" y2="160" class="dggi42a-tick"/>
  <text x="480" y="177" class="dggi42a-g">p53 lost (late)</text>
  <text x="24" y="228" class="dggi42a-s">Sporadic</text>
  <line x1="110" y1="224" x2="510" y2="224" class="dggi42a-track"/>
  <circle cx="510" cy="224" r="8" fill="var(--dg-cool)" class="dggi42a-p1"/>
  <text x="530" y="228" class="dggi42a-s">5-10 years</text>
  <text x="24" y="273" class="dggi42a-s">Lynch</text>
  <line x1="110" y1="269" x2="250" y2="269" class="dggi42a-track"/>
  <circle cx="250" cy="269" r="8" fill="var(--dg-warm)" class="dggi42a-p2"/>
  <text x="270" y="273" class="dggi42a-s">2-3 years</text>
  <text x="310" y="300" class="dggi42a-s" text-anchor="middle">Time from adenoma to carcinoma: shorter bar, faster cancer</text>
</svg>`
};
