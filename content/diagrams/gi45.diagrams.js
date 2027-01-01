window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi45-sacral-rock"] = {
  title: "Sacral rocking follows the breath",
  caption: "Side view of a prone patient, head to the left, so posterior is up. The dashed outline is neutral. Inhalation brings sacral extension, so the base moves posteriorly. Exhalation brings sacral flexion, so the base moves anteriorly. The movement is exaggerated so that you can see it (Slide 7).",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="Two panels of the sacrum in a prone patient. During inhalation the sacral base moves posteriorly, which is extension. During exhalation the sacral base moves anteriorly, which is flexion.">
  <style>
    .dggi45a-p { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi45a-n { fill: none; stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .dggi45a-s { fill: var(--dg-surface); stroke-width: 3; stroke-linejoin: round; }
    .dggi45a-h { font-size: 15px; font-weight: 700; }
    .dggi45a-t { font-size: 13px; }
    .dggi45a-i { transform-origin: 165px 135px; transform: rotate(14deg); animation: dggi45ain 4s ease-in-out infinite; }
    .dggi45a-e { transform-origin: 485px 135px; transform: rotate(-14deg); animation: dggi45aex 4s ease-in-out infinite; }
    @keyframes dggi45ain { 0%, 100% { transform: rotate(0deg) } 45%, 65% { transform: rotate(14deg) } }
    @keyframes dggi45aex { 0%, 100% { transform: rotate(0deg) } 45%, 65% { transform: rotate(-14deg) } }
  </style>
  <rect x="8" y="8" width="304" height="234" rx="12" class="dggi45a-p"/>
  <rect x="328" y="8" width="304" height="234" rx="12" class="dggi45a-p"/>
  <text x="24" y="34" class="dggi45a-h">Inhale: extension</text>
  <text x="344" y="34" class="dggi45a-h">Exhale: flexion</text>
  <path d="M 90 112 L 200 118 L 250 146 L 190 150 L 90 158 Z" class="dggi45a-n"/>
  <path d="M 410 112 L 520 118 L 570 146 L 510 150 L 410 158 Z" class="dggi45a-n"/>
  <path d="M 90 112 L 200 118 L 250 146 L 190 150 L 90 158 Z" class="dggi45a-s dggi45a-i" stroke="var(--dg-cool)"/>
  <path d="M 410 112 L 520 118 L 570 146 L 510 150 L 410 158 Z" class="dggi45a-s dggi45a-e" stroke="var(--dg-warm)"/>
  <path d="M 52 150 L 52 96" stroke="var(--dg-cool)" stroke-width="5"/>
  <polygon points="52,80 42,98 62,98" fill="var(--dg-cool)"/>
  <path d="M 372 116 L 372 170" stroke="var(--dg-warm)" stroke-width="5"/>
  <polygon points="372,186 362,168 382,168" fill="var(--dg-warm)"/>
  <text x="24" y="64" class="dggi45a-t">Posterior (up)</text>
  <text x="344" y="64" class="dggi45a-t">Posterior (up)</text>
  <text x="240" y="196" class="dggi45a-t">Coccyx</text>
  <text x="560" y="196" class="dggi45a-t">Coccyx</text>
  <text x="24" y="208" class="dggi45a-t">Head side</text>
  <text x="344" y="208" class="dggi45a-t">Head side</text>
  <text x="24" y="230" class="dggi45a-h">Base moves posteriorly</text>
  <text x="344" y="230" class="dggi45a-h">Base moves anteriorly</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi45-si-path"] = {
  title: "The path of the thigh in SI articulation",
  caption: "Left SI dysfunction, seen from above with the patient's head at the top. The right ASIS is held for the whole procedure. Compression through the left femur is kept on while the left knee travels the loop: flexion and full adduction, then abduction, then extension back to the table (Slides 16-18). The path is schematic.",
  svg: `<svg viewBox="0 0 640 310" role="img" aria-label="View from above of a supine patient. The physician stands on the patient's right and holds the right ASIS. The left knee moves in a loop from flexion and adduction, to abduction, to extension.">
  <style>
    .dggi45b-b { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 2; }
    .dggi45b-l { fill: none; stroke: var(--dg-accent); stroke-width: 3; stroke-dasharray: 8 7; animation: dggi45bflow 1.4s linear infinite; }
    .dggi45b-d { fill: var(--dg-accent); }
    .dggi45b-n { font-size: 13px; font-weight: 700; }
    .dggi45b-w { font-size: 13px; font-weight: 700; fill: var(--dg-surface) !important; }
    .dggi45b-t { font-size: 13px; }
    .dggi45b-k { fill: var(--dg-warm); animation: dggi45bmove 7s ease-in-out infinite; }
    @keyframes dggi45bflow { from { stroke-dashoffset: 30 } to { stroke-dashoffset: 0 } }
    @keyframes dggi45bmove { 0%, 8% { transform: translate(0px, 0px) } 32% { transform: translate(-70px, -116px) } 62% { transform: translate(64px, -96px) } 90%, 100% { transform: translate(0px, 0px) } }
  </style>
  <ellipse cx="240" cy="26" rx="22" ry="20" class="dggi45b-b"/>
  <rect x="192" y="50" width="96" height="92" rx="20" class="dggi45b-b"/>
  <rect x="196" y="138" width="36" height="160" rx="16" class="dggi45b-b"/>
  <circle cx="204" cy="128" r="9" fill="var(--dg-good)"/>
  <text x="14" y="112" class="dggi45b-n">Physician on</text>
  <text x="14" y="130" class="dggi45b-n">patient's right</text>
  <text x="14" y="154" class="dggi45b-t">Left palm holds</text>
  <text x="14" y="172" class="dggi45b-t">the right ASIS</text>
  <path d="M 124 126 L 190 128" stroke="var(--dg-good)" stroke-width="3"/>
  <path d="M 276 138 L 318 268" stroke="var(--dg-line)" stroke-width="20" stroke-linecap="round"/>
  <path d="M 318 268 C 262 246 228 176 248 152 C 290 128 372 140 382 172 C 388 206 352 250 318 268" class="dggi45b-l"/>
  <circle cx="318" cy="268" r="9" class="dggi45b-k"/>
  <circle cx="248" cy="152" r="12" class="dggi45b-d"/><text x="244" y="157" class="dggi45b-w">1</text>
  <circle cx="382" cy="172" r="12" class="dggi45b-d"/><text x="378" y="177" class="dggi45b-w">2</text>
  <circle cx="344" cy="254" r="12" class="dggi45b-d"/><text x="340" y="259" class="dggi45b-w">3</text>
  <text x="424" y="44" class="dggi45b-n">Before the loop</text>
  <text x="424" y="63" class="dggi45b-t">Flex left knee and hip</text>
  <text x="424" y="81" class="dggi45b-t">Compress through the femur</text>
  <text x="424" y="116" class="dggi45b-n">1  Full adduction + flexion</text>
  <text x="424" y="146" class="dggi45b-n">2  Abduction</text>
  <text x="424" y="164" class="dggi45b-t">Limited by tight adductors</text>
  <text x="424" y="194" class="dggi45b-n">3  Extension</text>
  <text x="424" y="212" class="dggi45b-t">Heel touches, leg straightens</text>
  <text x="424" y="248" class="dggi45b-n">Result</text>
  <text x="424" y="266" class="dggi45b-t">Left ilium moves on sacrum</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi45-sacral-c"] = {
  title: "Building the Sacral C",
  caption: "Right-on-left backward torsion, seen from above with the patient supine and the head at the top. The patient's right is on your left. Moving the pelvis toward the patient's left and side bending the trunk right makes the C. Trunk rotation to the left is then added without losing the C, while the right ASIS stays fixed (Slides 19-23).",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Three steps for a right-on-left backward sacral torsion. Start straight, translate the pelvis to the patient's left to make right side bending, then rotate the trunk left against a fixed right ASIS.">
  <style>
    .dggi45c-p { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi45c-s { fill: none; stroke: var(--dg-ink); stroke-width: 7; stroke-linecap: round; }
    .dggi45c-h { font-size: 14px; font-weight: 700; }
    .dggi45c-t { font-size: 12.5px; }
    .dggi45c-o { fill: var(--dg-surface); stroke: var(--dg-ink); stroke-width: 3; }
    .dggi45c-a { animation: dggi45cpush 2.6s ease-in-out infinite; }
    .dggi45c-r { fill: none; stroke: var(--dg-warm); stroke-width: 5; stroke-dasharray: 10 6; animation: dggi45crot 1.3s linear infinite; }
    @keyframes dggi45cpush { 0%, 100% { transform: translateX(-8px) } 50% { transform: translateX(6px) } }
    @keyframes dggi45crot { from { stroke-dashoffset: 32 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="6" y="6" width="202" height="288" rx="12" class="dggi45c-p"/>
  <rect x="219" y="6" width="202" height="288" rx="12" class="dggi45c-p"/>
  <rect x="432" y="6" width="202" height="288" rx="12" class="dggi45c-p"/>
  <text x="18" y="28" class="dggi45c-h">1  Start supine</text>
  <text x="231" y="28" class="dggi45c-h">2  Make the C</text>
  <text x="444" y="28" class="dggi45c-h">3  Rotate left, thrust</text>
  <circle cx="107" cy="58" r="13" class="dggi45c-o"/>
  <path d="M 107 74 L 107 226" class="dggi45c-s"/>
  <path d="M 78 92 L 136 92" class="dggi45c-s"/>
  <path d="M 84 170 L 130 170" class="dggi45c-s"/>
  <text x="18" y="134" class="dggi45c-t">Right</text>
  <text x="168" y="134" class="dggi45c-t">Left</text>
  <circle cx="290" cy="58" r="13" class="dggi45c-o"/>
  <path d="M 296 74 C 336 118 346 180 300 226" class="dggi45c-s"/>
  <path d="M 276 104 L 334 82" class="dggi45c-s"/>
  <path d="M 306 166 L 352 176" class="dggi45c-s"/>
  <g class="dggi45c-a"><path d="M 246 170 L 280 170" stroke="var(--dg-cool)" stroke-width="6"/><polygon points="296,170 278,160 278,180" fill="var(--dg-cool)"/></g>
  <circle cx="503" cy="58" r="13" class="dggi45c-o"/>
  <path d="M 509 74 C 549 118 559 180 513 226" class="dggi45c-s"/>
  <path d="M 489 104 L 547 82" class="dggi45c-s"/>
  <path d="M 519 166 L 565 176" class="dggi45c-s"/>
  <path d="M 474 126 C 492 148 556 146 580 112" class="dggi45c-r"/>
  <polygon points="590,98 570,108 585,121" fill="var(--dg-warm)"/>
  <circle cx="517" cy="166" r="9" fill="var(--dg-good)"/>
  <text x="444" y="188" class="dggi45c-t">Right ASIS</text>
  <text x="444" y="204" class="dggi45c-t">held</text>
  <text x="18" y="254" class="dggi45c-t">Physician stands on the</text>
  <text x="18" y="272" class="dggi45c-t">patient's left side</text>
  <text x="231" y="254" class="dggi45c-t">Pelvis moves right to left</text>
  <text x="231" y="272" class="dggi45c-t">Trunk side bends right</text>
  <text x="444" y="254" class="dggi45c-t">Keep right side bending</text>
  <text x="444" y="272" class="dggi45c-t">Right base moves anteriorly</text>
</svg>`
};
