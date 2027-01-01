window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi47-pain-shift"] = {
  title: "Why appendicitis pain moves",
  caption: "Early on, a distended appendix stretches visceral fibers that enter near T10, so the brain places a vague ache at the umbilicus. Once inflammation reaches the parietal peritoneum, somatic fibers give sharp pain in the right lower quadrant. The patient faces you, so their right side is on your left.",
  svg: `<svg viewBox="0 0 620 290" role="img" aria-label="Front view of an abdomen. A vague area of pain at the umbilicus appears first, then a sharp point of pain appears in the patient's right lower quadrant.">
  <style>
    .dggi47a-t { font-size: 13px; }
    .dggi47a-b { font-size: 14px; font-weight: 700; }
    .dggi47a-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi47a-body { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi47a-one { animation: dggi47aone 8s ease-in-out infinite; }
    .dggi47a-two { animation: dggi47atwo 8s ease-in-out infinite; }
    .dggi47a-dot { animation: dggi47amove 8s ease-in-out infinite; }
    @keyframes dggi47aone { 0%,40% { opacity: 1 } 58%,92% { opacity: .3 } 100% { opacity: 1 } }
    @keyframes dggi47atwo { 0%,40% { opacity: .3 } 58%,92% { opacity: 1 } 100% { opacity: .3 } }
    @keyframes dggi47amove { 0%,36% { transform: translate(0,0); opacity: 0 } 40% { opacity: 1 } 56% { transform: translate(-46px,56px); opacity: 1 } 60%,100% { transform: translate(-46px,56px); opacity: 0 } }
  </style>
  <path d="M70 22 C62 80 78 120 66 170 C58 210 62 240 84 268 L216 268 C238 240 242 210 234 170 C222 120 238 80 230 22 Z" class="dggi47a-body"/>
  <circle cx="150" cy="140" r="4" fill="var(--dg-ink)"/>
  <text x="150" y="62" text-anchor="middle" class="dggi47a-s">epigastric: foregut</text>
  <text x="150" y="252" text-anchor="middle" class="dggi47a-s">suprapubic: hindgut</text>
  <text x="48" y="285" text-anchor="middle" class="dggi47a-s">patient's right</text>
  <text x="254" y="285" text-anchor="middle" class="dggi47a-s">patient's left</text>
  <g class="dggi47a-one">
    <circle cx="150" cy="140" r="36" fill="var(--dg-cool)" opacity=".28"/>
    <circle cx="150" cy="140" r="20" fill="var(--dg-cool)" opacity=".3"/>
  </g>
  <line x1="138" y1="158" x2="112" y2="188" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <circle cx="150" cy="140" r="6" fill="var(--dg-accent)" class="dggi47a-dot"/>
  <g class="dggi47a-two">
    <circle cx="104" cy="196" r="9" fill="var(--dg-warm)"/>
    <circle cx="104" cy="196" r="15" fill="none" stroke="var(--dg-warm)" stroke-width="2"/>
  </g>
  <g class="dggi47a-one">
    <rect x="300" y="26" width="300" height="102" rx="10" fill="var(--dg-panel)" stroke="var(--dg-cool)" stroke-width="2"/>
    <text x="316" y="50" class="dggi47a-b">1. Visceral pain</text>
    <text x="316" y="72" class="dggi47a-t">Lumen blocked, appendix stretches</text>
    <text x="316" y="92" class="dggi47a-t">Fibers enter near T10, both sides</text>
    <text x="316" y="112" class="dggi47a-t">Vague, midline, periumbilical</text>
  </g>
  <g class="dggi47a-two">
    <rect x="300" y="156" width="300" height="102" rx="10" fill="var(--dg-panel)" stroke="var(--dg-warm)" stroke-width="2"/>
    <text x="316" y="180" class="dggi47a-b">2. Parietal pain</text>
    <text x="316" y="202" class="dggi47a-t">Inflammation reaches the peritoneum</text>
    <text x="316" y="222" class="dggi47a-t">Somatic fibers map one exact spot</text>
    <text x="316" y="242" class="dggi47a-t">Sharp, right lower quadrant</text>
  </g>
</svg>`
};

window.LECTURE_DIAGRAMS["gi47-bile-level"] = {
  title: "Is the vomit green?",
  caption: "Bile enters at the duodenum. A block above the bile duct (pyloric stenosis) keeps bile out of the vomit. A block below it (most duodenal atresias, and all jejunal or ileal atresias) sends bile back up, so the vomit is green. The gut is drawn as a straight tube.",
  svg: `<svg viewBox="0 0 620 290" role="img" aria-label="Two rows showing the upper gut as a tube. In the top row the block lies above the bile duct and only stomach contents move back to the mouth. In the bottom row the block lies below the bile duct and bile moves back to the mouth.">
  <style>
    .dggi47b-b { font-size: 14px; font-weight: 700; }
    .dggi47b-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi47b-tube { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi47b-duct { stroke: var(--dg-good); stroke-width: 7; stroke-linecap: round; }
    .dggi47b-block { fill: var(--dg-warm); }
    .dggi47b-m1 { animation: dggi47bup 4s linear infinite; }
    .dggi47b-m2 { animation: dggi47bback 4s linear infinite; }
    .dggi47b-m3 { animation: dggi47bdown 4s linear infinite; }
    @keyframes dggi47bup { 0% { transform: translateX(0); opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(-150px); opacity: 0 } }
    @keyframes dggi47bback { 0% { transform: translateX(0); opacity: 1 } 92% { opacity: 1 } 100% { transform: translateX(-250px); opacity: 0 } }
    @keyframes dggi47bdown { 0% { transform: translateX(0); opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(120px); opacity: 0 } }
  </style>
  <text x="20" y="22" class="dggi47b-b">Block ABOVE the bile duct: nonbilious</text>
  <rect x="40" y="58" width="550" height="36" rx="16" class="dggi47b-tube"/>
  <line x1="350" y1="36" x2="350" y2="58" class="dggi47b-duct"/>
  <text x="362" y="46" class="dggi47b-s">bile duct</text>
  <rect x="268" y="56" width="16" height="40" rx="3" class="dggi47b-block"/>
  <g class="dggi47b-m1" fill="var(--dg-muted)"><circle cx="246" cy="70" r="6"/><circle cx="226" cy="82" r="6"/></g>
  <g class="dggi47b-m3" fill="var(--dg-good)"><circle cx="360" cy="70" r="6"/><circle cx="380" cy="82" r="6"/></g>
  <polygon points="36,76 20,68 20,84" fill="var(--dg-muted)" transform="rotate(180 28 76)"/>
  <text x="50" y="114" class="dggi47b-s">to mouth</text>
  <text x="130" y="114" class="dggi47b-s">stomach</text>
  <text x="276" y="114" text-anchor="middle" class="dggi47b-s">pylorus</text>
  <text x="350" y="114" text-anchor="middle" class="dggi47b-s">duodenum</text>
  <text x="510" y="114" text-anchor="middle" class="dggi47b-s">jejunum and ileum</text>
  <text x="40" y="134" class="dggi47b-s">Example: hypertrophic pyloric stenosis, 2-6 weeks old</text>
  <line x1="20" y1="150" x2="600" y2="150" stroke="var(--dg-line)" stroke-width="1.5"/>
  <text x="20" y="174" class="dggi47b-b">Block BELOW the bile duct: bilious (green)</text>
  <rect x="40" y="208" width="550" height="36" rx="16" class="dggi47b-tube"/>
  <line x1="350" y1="186" x2="350" y2="208" class="dggi47b-duct"/>
  <text x="362" y="196" class="dggi47b-s">bile duct</text>
  <rect x="398" y="206" width="16" height="40" rx="3" class="dggi47b-block"/>
  <g class="dggi47b-m2" fill="var(--dg-good)"><circle cx="350" cy="220" r="6"/><circle cx="330" cy="232" r="6"/><circle cx="372" cy="230" r="6"/></g>
  <polygon points="36,226 20,218 20,234" fill="var(--dg-good)" transform="rotate(180 28 226)"/>
  <text x="50" y="264" class="dggi47b-s">to mouth</text>
  <text x="130" y="264" class="dggi47b-s">stomach</text>
  <text x="350" y="264" text-anchor="middle" class="dggi47b-s">duodenum</text>
  <text x="510" y="264" text-anchor="middle" class="dggi47b-s">jejunum and ileum</text>
  <text x="40" y="284" class="dggi47b-s">Examples: most duodenal atresias, jejunal and ileal atresia, first 24-48 hours</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi47-telescope"] = {
  title: "Intussusception: one segment slides into the next",
  caption: "A lead point, such as an enlarged Peyer's patch or a Meckel's diverticulum, is carried forward and drags the proximal bowel into the more distal bowel. Cut across the overlap and you see rings within rings: the target sign on ultrasound. An air enema pushes from the distal side to undo it.",
  svg: `<svg viewBox="0 0 620 250" role="img" aria-label="A proximal bowel segment with a lead point slides to the right inside a wider distal segment. At the far right, concentric rings show the target sign seen on ultrasound.">
  <style>
    .dggi47c-b { font-size: 14px; font-weight: 700; }
    .dggi47c-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi47c-in { animation: dggi47cslide 6s ease-in-out infinite; }
    .dggi47c-air { animation: dggi47cpulse 3s ease-in-out infinite; }
    @keyframes dggi47cslide { 0%,10% { transform: translateX(-74px) } 60%,85% { transform: translateX(0) } 100% { transform: translateX(-74px) } }
    @keyframes dggi47cpulse { 0%,100% { opacity: .5 } 50% { opacity: 1 } }
  </style>
  <text x="20" y="24" class="dggi47c-b">Proximal</text>
  <text x="270" y="24" class="dggi47c-b">Distal</text>
  <text x="530" y="24" text-anchor="middle" class="dggi47c-b">Target sign</text>
  <rect x="180" y="58" width="230" height="92" rx="10" fill="var(--dg-panel)" stroke="var(--dg-ink)" stroke-width="3"/>
  <g class="dggi47c-in">
    <rect x="94" y="80" width="214" height="48" rx="8" fill="var(--dg-surface)" stroke="var(--dg-accent)" stroke-width="3"/>
    <line x1="106" y1="104" x2="282" y2="104" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="306" cy="104" r="12" fill="var(--dg-warm)"/>
  </g>
  <line x1="60" y1="176" x2="196" y2="176" stroke="var(--dg-accent)" stroke-width="4"/>
  <polygon points="196,168 212,176 196,184" fill="var(--dg-accent)"/>
  <text x="60" y="198" class="dggi47c-s">proximal bowel is pulled forward</text>
  <g class="dggi47c-air">
    <line x1="410" y1="176" x2="316" y2="176" stroke="var(--dg-cool)" stroke-width="4"/>
    <polygon points="316,168 300,176 316,184" fill="var(--dg-cool)"/>
  </g>
  <text x="300" y="198" class="dggi47c-s">air enema pushes back</text>
  <circle cx="66" cy="228" r="7" fill="var(--dg-warm)"/>
  <text x="80" y="232" class="dggi47c-s">lead point: Peyer's patch, Meckel's diverticulum, polyp or tumor</text>
  <circle cx="530" cy="104" r="52" fill="var(--dg-panel)" stroke="var(--dg-ink)" stroke-width="4"/>
  <circle cx="530" cy="104" r="33" fill="var(--dg-surface)" stroke="var(--dg-accent)" stroke-width="4"/>
  <circle cx="530" cy="104" r="13" fill="var(--dg-accent)"/>
  <text x="530" y="176" text-anchor="middle" class="dggi47c-s">cross-section of</text>
  <text x="530" y="192" text-anchor="middle" class="dggi47c-s">the overlap</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi47-twist"] = {
  title: "Sigmoid volvulus: twist, trap, release",
  caption: "A long, mobile sigmoid loop turns on its mesentery. The twist closes the lumen and the vessels together, so gas is trapped and the wall can become ischemic. If the bowel is still healthy, a rectal tube passed through the twist lets gas out; if it is necrotic or perforated, go to surgery.",
  svg: `<svg viewBox="0 0 620 280" role="img" aria-label="Three panels. First, a long sigmoid loop rotates on a narrow base. Second, the loop is twisted closed and swells with trapped gas. Third, a rectal tube passes the twist and gas escapes downward.">
  <style>
    .dggi47d-b { font-size: 14px; font-weight: 700; }
    .dggi47d-s { font-size: 12px; fill: var(--dg-muted); }
    .dggi47d-gut { fill: none; stroke: var(--dg-accent); stroke-width: 15; stroke-linecap: round; }
    .dggi47d-turn { transform-origin: 105px 190px; animation: dggi47dturn 5s ease-in-out infinite; }
    .dggi47d-swell { transform-origin: 310px 176px; animation: dggi47dswell 5s ease-in-out infinite; }
    .dggi47d-gas { animation: dggi47dgas 3s linear infinite; }
    @keyframes dggi47dturn { 0%,10% { transform: scaleX(1) } 50%,60% { transform: scaleX(-.15) } 100% { transform: scaleX(1) } }
    @keyframes dggi47dswell { 0% { transform: scale(.78) } 70%,100% { transform: scale(1) } }
    @keyframes dggi47dgas { 0% { transform: translateY(0); opacity: 1 } 85% { opacity: 1 } 100% { transform: translateY(96px); opacity: 0 } }
  </style>
  <line x1="207" y1="14" x2="207" y2="268" stroke="var(--dg-line)" stroke-width="1.5"/>
  <line x1="413" y1="14" x2="413" y2="268" stroke="var(--dg-line)" stroke-width="1.5"/>
  <text x="105" y="24" text-anchor="middle" class="dggi47d-b">1. Loop twists</text>
  <text x="310" y="24" text-anchor="middle" class="dggi47d-b">2. Gas is trapped</text>
  <text x="516" y="24" text-anchor="middle" class="dggi47d-b">3. Tube releases it</text>
  <g class="dggi47d-turn">
    <path d="M92 190 C44 140 50 56 105 56 C160 56 166 140 118 190" class="dggi47d-gut"/>
    <path d="M105 184 L105 84 M105 130 L78 104 M105 130 L132 104" stroke="var(--dg-warm)" stroke-width="2.5" fill="none"/>
  </g>
  <path d="M92 190 L92 226 M118 190 L118 226" class="dggi47d-gut"/>
  <text x="105" y="252" text-anchor="middle" class="dggi47d-s">mesentery and vessels</text>
  <text x="105" y="267" text-anchor="middle" class="dggi47d-s">turn with the bowel</text>
  <g class="dggi47d-swell">
    <ellipse cx="310" cy="108" rx="72" ry="62" fill="var(--dg-panel)" stroke="var(--dg-warm)" stroke-width="6"/>
    <line x1="310" y1="64" x2="310" y2="168" stroke="var(--dg-warm)" stroke-width="4"/>
    <text x="275" y="112" text-anchor="middle" class="dggi47d-s">gas</text>
    <text x="345" y="112" text-anchor="middle" class="dggi47d-s">gas</text>
  </g>
  <path d="M300 172 C300 190 322 196 322 226 M322 172 C322 190 298 196 298 226" fill="none" stroke="var(--dg-accent)" stroke-width="7"/>
  <text x="310" y="252" text-anchor="middle" class="dggi47d-s">coffee bean on plain film;</text>
  <text x="310" y="267" text-anchor="middle" class="dggi47d-s">lumen and vessels closed</text>
  <ellipse cx="516" cy="108" rx="52" ry="48" fill="var(--dg-panel)" stroke="var(--dg-accent)" stroke-width="6"/>
  <path d="M507 158 L507 230 M525 158 L525 230" stroke="var(--dg-accent)" stroke-width="5" fill="none"/>
  <line x1="516" y1="120" x2="516" y2="234" stroke="var(--dg-cool)" stroke-width="5"/>
  <g class="dggi47d-gas" fill="var(--dg-good)"><circle cx="516" cy="126" r="5"/><circle cx="516" cy="110" r="4"/></g>
  <text x="516" y="252" text-anchor="middle" class="dggi47d-s">stable bowel only; then</text>
  <text x="516" y="267" text-anchor="middle" class="dggi47d-s">elective resection</text>
</svg>`
};
