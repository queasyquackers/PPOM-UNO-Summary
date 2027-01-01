window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi48-groin-paths"] = {
  title:   "Three groin hernias, three paths",
  caption: "Right groin seen from the front, so lateral is on the left. An indirect hernia enters the deep ring lateral to the inferior epigastric vessels and travels the whole canal; a direct hernia pushes through the inguinal triangle medial to those vessels; both leave by the superficial ring. After that ring, an inguinal hernia descends in front of the ligament into the scrotum; only a femoral hernia passes beneath the ligament, between the femoral vein and the lacunar ligament (Slides 25-27, 30-33). Schematic, not to scale.",
  svg:     `<svg viewBox="0 0 640 318" role="img" aria-label="Schematic of the right groin. The indirect hernia enters the deep inguinal ring lateral to the inferior epigastric vessels and runs the full inguinal canal. The direct hernia enters the inguinal triangle medial to the vessels. Both exit the superficial ring. The femoral hernia passes beneath the inguinal ligament, medial to the femoral vein.">
  <style>
    .dggi48a-t { font-size: 12px; }
    .dggi48a-b { font-size: 13px; font-weight: 700; }
    .dggi48a-s { font-size: 11px; }
    .dggi48a-tri { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi48a-lig { stroke: var(--dg-ink); stroke-width: 5; stroke-linecap: round; }
    .dggi48a-ves { stroke: var(--dg-muted); stroke-width: 5; fill: none; stroke-linecap: round; }
    .dggi48a-ring { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi48a-p { fill: none; stroke-width: 2.5; stroke-dasharray: 6 5; }
    .dggi48a-i { animation: dggi48aind 9s ease-in-out infinite; }
    .dggi48a-d { animation: dggi48adir 9s ease-in-out infinite; }
    .dggi48a-f { animation: dggi48afem 9s ease-in-out infinite; }
    @keyframes dggi48aind { 0% { transform: translate(0,0) } 24% { transform: translate(240px,77px) } 31%,92% { transform: translate(250px,128px) } 100% { transform: translate(0,0) } }
    @keyframes dggi48adir { 0%,33% { transform: translate(0,0) } 52%,92% { transform: translate(66px,62px) } 100% { transform: translate(0,0) } }
    @keyframes dggi48afem { 0%,58% { transform: translate(0,0) } 76%,92% { transform: translate(0,48px) } 100% { transform: translate(0,0) } }
  </style>
  <polygon points="310,183 440,50 520,50 520,244" class="dggi48a-tri"/>
  <line x1="520" y1="30" x2="520" y2="244" stroke="var(--dg-ink)" stroke-width="2.5"/>
  <path d="M310 183 Q 365 130 440 50" class="dggi48a-ves"/>
  <rect x="384" y="214" width="20" height="96" fill="var(--dg-cool)" opacity=".3"/>
  <line x1="60" y1="110" x2="540" y2="250" class="dggi48a-lig"/>
  <ellipse cx="255" cy="138" rx="17" ry="12" class="dggi48a-ring"/>
  <ellipse cx="495" cy="214" rx="17" ry="12" class="dggi48a-ring"/>
  <path d="M255 138 L495 215 L505 266" class="dggi48a-p" stroke="var(--dg-accent)"/>
  <path d="M429 152 L495 214" class="dggi48a-p" stroke="var(--dg-warm)"/>
  <path d="M424 238 L424 290" class="dggi48a-p" stroke="var(--dg-good)"/>
  <circle cx="255" cy="138" r="8" fill="var(--dg-accent)" class="dggi48a-i"/>
  <circle cx="429" cy="152" r="8" fill="var(--dg-warm)" class="dggi48a-d"/>
  <circle cx="424" cy="240" r="8" fill="var(--dg-good)" class="dggi48a-f"/>
  <text x="20" y="26" class="dggi48a-s">LATERAL</text>
  <text x="572" y="26" class="dggi48a-s">MEDIAL</text>
  <text x="196" y="92" class="dggi48a-b" style="fill:var(--dg-accent)">1 Indirect</text>
  <text x="196" y="108" class="dggi48a-t">deep ring, lateral</text>
  <text x="440" y="114" class="dggi48a-b" style="fill:var(--dg-warm)">2 Direct</text>
  <text x="440" y="130" class="dggi48a-t">medial</text>
  <text x="438" y="290" class="dggi48a-b" style="fill:var(--dg-good)">3 Femoral</text>
  <text x="438" y="306" class="dggi48a-s">lacunar ligament medially</text>
  <text x="290" y="42" class="dggi48a-t">Inferior epigastric vessels</text>
  <text x="528" y="120" class="dggi48a-t">Rectus sheath</text>
  <text x="528" y="135" class="dggi48a-t">(lateral edge)</text>
  <text x="528" y="200" class="dggi48a-t">Superficial ring</text>
  <text x="528" y="272" class="dggi48a-t">To scrotum, in</text>
  <text x="528" y="287" class="dggi48a-t">front of ligament</text>
  <text x="62" y="160" class="dggi48a-t">Inguinal ligament</text>
  <text x="302" y="290" class="dggi48a-t">Femoral vein</text>
  <text x="302" y="305" class="dggi48a-s">(lateral border)</text>
  <text x="20" y="226" class="dggi48a-b">Above the ligament: inguinal</text>
  <text x="20" y="246" class="dggi48a-b">Below the ligament: femoral</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi48-processus"] = {
  title:   "Processus vaginalis: closed or patent",
  caption: "The testis descends behind the pouch, not inside it. The peritoneal pouch that accompanies the testis normally closes at 36-40 weeks and leaves only the tunica vaginalis. If it stays open, abdominal contents can follow it (indirect inguinal hernia) or fluid can collect in it (hydrocele) (Slide 29). Symptoms may not appear until adulthood.",
  svg:     `<svg viewBox="0 0 620 290" role="img" aria-label="Three panels. First, the testis descends behind a peritoneal pouch. Second, the pouch closes at 36 to 40 weeks, leaving the tunica vaginalis around the testis. Third, a pouch that stays open lets bowel or fluid pass down from the peritoneal cavity.">
  <style>
    .dggi48b-h { font-size: 13px; font-weight: 700; }
    .dggi48b-t { font-size: 12px; }
    .dggi48b-cav { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi48b-tube { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi48b-tes { fill: var(--dg-muted); }
    .dggi48b-down { animation: dggi48bdown 7s ease-in-out infinite; }
    .dggi48b-close { opacity: .25; stroke-dasharray: 4 4; animation: dggi48bclose 7s ease-in-out infinite; }
    .dggi48b-bowel { animation: dggi48bbowel 7s ease-in-out infinite; }
    @keyframes dggi48bdown { 0% { transform: translateY(-92px) } 50%,100% { transform: translateY(0) } }
    @keyframes dggi48bclose { 0%,20% { opacity: 1 } 60%,100% { opacity: .2 } }
    @keyframes dggi48bbowel { 0%,15% { transform: translateY(-96px) } 65%,100% { transform: translateY(0) } }
  </style>
  <text x="20" y="24" class="dggi48b-h">1 Third trimester: descent</text>
  <text x="226" y="24" class="dggi48b-h">2 Normal: pouch closes</text>
  <text x="432" y="24" class="dggi48b-h">3 Pouch stays open</text>
  <rect x="20" y="38" width="170" height="50" rx="8" class="dggi48b-cav"/>
  <rect x="226" y="38" width="170" height="50" rx="8" class="dggi48b-cav"/>
  <rect x="432" y="38" width="170" height="50" rx="8" class="dggi48b-cav"/>
  <text x="30" y="58" class="dggi48b-t">Peritoneal cavity</text>
  <text x="236" y="58" class="dggi48b-t">Peritoneal cavity</text>
  <text x="442" y="58" class="dggi48b-t">Peritoneal cavity</text>
  <path d="M94 88 L94 190 Q105 204 116 190 L116 88" class="dggi48b-tube"/>
  <ellipse cx="134" cy="212" rx="15" ry="20" class="dggi48b-tes dggi48b-down"/>
  <text x="20" y="260" class="dggi48b-t">Gubernaculum guides the</text>
  <text x="20" y="276" class="dggi48b-t">testis down, behind the pouch</text>
  <path d="M300 88 L300 176 M322 88 L322 176" class="dggi48b-tube dggi48b-close"/>
  <ellipse cx="311" cy="208" rx="26" ry="30" class="dggi48b-tube"/>
  <ellipse cx="311" cy="212" rx="15" ry="20" class="dggi48b-tes"/>
  <text x="226" y="260" class="dggi48b-t">36-40 weeks: remnant is</text>
  <text x="226" y="276" class="dggi48b-t">the tunica vaginalis</text>
  <path d="M500 88 L500 178 Q484 190 484 208 Q484 238 517 238 Q550 238 550 208 Q550 190 534 178 L534 88" class="dggi48b-tube"/>
  <ellipse cx="517" cy="216" rx="15" ry="18" class="dggi48b-tes"/>
  <g class="dggi48b-bowel"><circle cx="517" cy="168" r="13" fill="var(--dg-warm)"/></g>
  <text x="556" y="140" class="dggi48b-t">Bowel</text>
  <text x="556" y="156" class="dggi48b-t">or fluid</text>
  <text x="432" y="260" class="dggi48b-t">Indirect inguinal hernia</text>
  <text x="432" y="276" class="dggi48b-t">or hydrocele</text>
</svg>`
};
