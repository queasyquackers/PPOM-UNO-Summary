window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi27-opening"] = {
  title: "The disk travels with the condyle",
  caption: "Side view with the front of the face to the right. Early opening is mainly rotation in the mandibular fossa. As the mouth opens wider, the condyle and disk glide forward and down together, so the disk keeps cushioning bone from bone. Closing reverses the path (Slides 3, 14-15). The drawing is schematic, not to scale.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Three side views of the jaw joint. First, the closed condyle sits in the fossa under its disk. Second, in early opening the condyle rotates in the fossa. Third, in wide opening the condyle and disk glide forward and down together.">
  <style>
    .dggi27a-bone { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi27a-jaw { fill: var(--dg-surface); stroke: var(--dg-accent); stroke-width: 3; }
    .dggi27a-neck { stroke: var(--dg-accent); stroke-width: 11; stroke-linecap: round; }
    .dggi27a-disk { fill: none; stroke: var(--dg-warm); stroke-width: 7; stroke-linecap: round; }
    .dggi27a-ghost { fill: none; stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 4 4; }
    .dggi27a-arr { fill: none; stroke: var(--dg-good); stroke-width: 3; }
    .dggi27a-arrh { fill: var(--dg-good); }
    .dggi27a-h { font-size: 15px; font-weight: 700; text-anchor: middle; }
    .dggi27a-t { font-size: 13px; text-anchor: middle; }
    .dggi27a-rot { transform-origin: 320px 112px; animation: dggi27arot 4s ease-in-out infinite; }
    .dggi27a-glide { animation: dggi27aglide 4s ease-in-out infinite; }
    @keyframes dggi27arot { 0%,10% { transform: rotate(-14deg) } 55%,85% { transform: rotate(0deg) } 100% { transform: rotate(-14deg) } }
    @keyframes dggi27aglide { 0%,10% { transform: translate(-46px,-22px) } 55%,85% { transform: translate(0,0) } 100% { transform: translate(-46px,-22px) } }
  </style>
  <text x="105" y="20" class="dggi27a-h">1. Closed</text>
  <text x="320" y="20" class="dggi27a-h">2. Early opening</text>
  <text x="535" y="20" class="dggi27a-h">3. Wide opening</text>
  <path d="M 20 40 L 190 40 L 190 102 Q 165 118 145 102 Q 135 72 105 72 Q 75 72 65 102 L 20 102 Z" class="dggi27a-bone"/>
  <path d="M 235 40 L 405 40 L 405 102 Q 380 118 360 102 Q 350 72 320 72 Q 290 72 280 102 L 235 102 Z" class="dggi27a-bone"/>
  <path d="M 450 40 L 620 40 L 620 102 Q 595 118 575 102 Q 565 72 535 72 Q 505 72 495 102 L 450 102 Z" class="dggi27a-bone"/>
  <text x="105" y="60" class="dggi27a-t">temporal bone</text>
  <text x="320" y="60" class="dggi27a-t">mandibular fossa</text>
  <text x="535" y="60" class="dggi27a-t">temporal bone</text>
  <line x1="105" y1="122" x2="105" y2="190" class="dggi27a-neck"/>
  <circle cx="105" cy="112" r="17" class="dggi27a-jaw"/>
  <path d="M 84 100 Q 105 78 126 100" class="dggi27a-disk"/>
  <line x1="320" y1="112" x2="320" y2="190" class="dggi27a-ghost"/>
  <g class="dggi27a-rot"><line x1="320" y1="112" x2="301" y2="188" class="dggi27a-neck"/><circle cx="320" cy="112" r="17" class="dggi27a-jaw"/></g>
  <path d="M 299 100 Q 320 78 341 100" class="dggi27a-disk"/>
  <circle cx="539" cy="114" r="17" class="dggi27a-ghost"/>
  <g class="dggi27a-glide"><line x1="585" y1="140" x2="557" y2="208" class="dggi27a-neck"/><circle cx="585" cy="138" r="17" class="dggi27a-jaw"/><path d="M 564 127 Q 583 106 606 125" class="dggi27a-disk"/></g>
  <path d="M 490 160 Q 515 176 540 178" class="dggi27a-arr"/><polygon points="552,178 538,170 538,186" class="dggi27a-arrh"/>
  <text x="105" y="224" class="dggi27a-t">disk between</text><text x="105" y="241" class="dggi27a-t">condyle and fossa</text>
  <text x="320" y="224" class="dggi27a-t">condyle mainly</text><text x="320" y="241" class="dggi27a-t">rotates in place</text>
  <text x="535" y="234" class="dggi27a-t">condyle + disk glide</text><text x="535" y="251" class="dggi27a-t">forward and down</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi27-lateral-glide"] = {
  title: "One lateral pterygoid pushes the jaw to the other side",
  caption: "View from above, with the chin at the top and the patient's left on the left. The left lateral pterygoid pulls the left condyle forward, which swings the chin to the right. The right side does the reverse. When both contract together, the jaw opens and protrudes (Slides 15-16).",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="View of the mandible from above. The left lateral pterygoid contracts, the left condyle moves forward, and the chin swings to the right of the midline.">
  <style>
    .dggi27b-jaw { fill: none; stroke: var(--dg-accent); stroke-width: 13; stroke-linecap: round; stroke-linejoin: round; }
    .dggi27b-con { fill: var(--dg-accent); }
    .dggi27b-ghost { fill: none; stroke: var(--dg-muted); stroke-width: 2; stroke-dasharray: 5 5; }
    .dggi27b-mid { stroke: var(--dg-line); stroke-width: 2; }
    .dggi27b-mus { stroke: var(--dg-warm); stroke-width: 9; stroke-linecap: round; animation: dggi27bpulse 4s ease-in-out infinite; }
    .dggi27b-swing { transform-origin: 320px 215px; animation: dggi27bswing 4s ease-in-out infinite; }
    .dggi27b-arr { stroke: var(--dg-good); stroke-width: 4; fill: none; }
    .dggi27b-arrh { fill: var(--dg-good); }
    .dggi27b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi27b-h { font-size: 15px; font-weight: 700; text-anchor: middle; }
    .dggi27b-t { font-size: 13px; text-anchor: middle; }
    @keyframes dggi27bswing { 0%,10% { transform: rotate(-9deg) } 50%,85% { transform: rotate(0deg) } 100% { transform: rotate(-9deg) } }
    @keyframes dggi27bpulse { 0%,10% { opacity: .35 } 50%,85% { opacity: 1 } 100% { opacity: .35 } }
  </style>
  <line x1="220" y1="38" x2="220" y2="240" class="dggi27b-mid"/>
  <path d="M 120 215 Q 130 75 220 65 Q 310 75 320 215" class="dggi27b-ghost"/>
  <g class="dggi27b-swing"><g transform="rotate(9 320 215)"><path d="M 120 215 Q 130 75 220 65 Q 310 75 320 215" class="dggi27b-jaw"/><circle cx="120" cy="215" r="13" class="dggi27b-con"/><circle cx="320" cy="215" r="13" class="dggi27b-con"/></g></g>
  <line x1="128" y1="176" x2="182" y2="130" class="dggi27b-mus"/>
  <path d="M 88 218 L 88 186" class="dggi27b-arr"/><polygon points="88,172 80,188 96,188" class="dggi27b-arrh"/>
  <path d="M 222 30 L 256 30" class="dggi27b-arr"/><polygon points="271,30 255,22 255,38" class="dggi27b-arrh"/>
  <text x="170" y="35" class="dggi27b-h">Chin</text>
  <text x="95" y="258" class="dggi27b-h">Left condyle</text><text x="325" y="258" class="dggi27b-h">Right condyle</text>
  <rect x="420" y="30" width="200" height="56" rx="10" class="dggi27b-box"/><text x="520" y="54" class="dggi27b-h">Left lateral pterygoid</text><text x="520" y="73" class="dggi27b-t">contracts</text>
  <path d="M 520 88 L 520 104" class="dggi27b-arr"/><polygon points="520,117 512,102 528,102" class="dggi27b-arrh"/>
  <rect x="420" y="119" width="200" height="56" rx="10" class="dggi27b-box"/><text x="520" y="143" class="dggi27b-h">Left condyle</text><text x="520" y="162" class="dggi27b-t">glides forward</text>
  <path d="M 520 177 L 520 193" class="dggi27b-arr"/><polygon points="520,206 512,191 528,191" class="dggi27b-arrh"/>
  <rect x="420" y="208" width="200" height="56" rx="10" class="dggi27b-box"/><text x="520" y="232" class="dggi27b-h">Chin moves right</text><text x="520" y="251" class="dggi27b-t">the opposite side</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi27-incisor-path"] = {
  title: "Watch the path of the incisors",
  caption: "Follow the lower incisors as the patient opens and closes several times. Normal motion traces a straight vertical line. A C- or S-shaped path means the mandible is deviating sideways. Normal adult opening is about 40 mm (Slide 27). The curves are schematic and can go to either side.",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Three incisor paths during jaw opening: a straight vertical line is normal, while a C-shaped path and an S-shaped path show sideways deviation.">
  <style>
    .dggi27c-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi27c-mid { stroke: var(--dg-muted); stroke-width: 1.5; stroke-dasharray: 4 5; }
    .dggi27c-good { fill: none; stroke: var(--dg-good); stroke-width: 4; }
    .dggi27c-bad { fill: none; stroke: var(--dg-warm); stroke-width: 4; }
    .dggi27c-dot { fill: var(--dg-accent); stroke: var(--dg-surface); stroke-width: 2; }
    .dggi27c-h { font-size: 15px; font-weight: 700; text-anchor: middle; }
    .dggi27c-t { font-size: 13px; text-anchor: middle; }
    .dggi27c-m1 { animation: dggi27cs 5s ease-in-out infinite alternate; }
    .dggi27c-m2 { animation: dggi27cc 5s linear infinite alternate; }
    .dggi27c-m3 { animation: dggi27cz 5s linear infinite alternate; }
    @keyframes dggi27cs { from { transform: translate(0,0) } to { transform: translate(0,150px) } }
    @keyframes dggi27cc { 0% { transform: translate(0,0) } 12.5% { transform: translate(-16px,19px) } 25% { transform: translate(-27px,37px) } 37.5% { transform: translate(-34px,56px) } 50% { transform: translate(-36px,75px) } 62.5% { transform: translate(-34px,94px) } 75% { transform: translate(-27px,113px) } 87.5% { transform: translate(-16px,131px) } 100% { transform: translate(0,150px) } }
    @keyframes dggi27cz { 0% { transform: translate(0,0) } 12.5% { transform: translate(-18px,19px) } 25% { transform: translate(-24px,37px) } 37.5% { transform: translate(-18px,56px) } 50% { transform: translate(0,75px) } 62.5% { transform: translate(18px,94px) } 75% { transform: translate(24px,113px) } 87.5% { transform: translate(18px,131px) } 100% { transform: translate(0,150px) } }
  </style>
  <rect x="15" y="10" width="190" height="260" rx="12" class="dggi27c-box"/><rect x="225" y="10" width="190" height="260" rx="12" class="dggi27c-box"/><rect x="435" y="10" width="190" height="260" rx="12" class="dggi27c-box"/>
  <text x="110" y="34" class="dggi27c-h">Straight</text><text x="320" y="34" class="dggi27c-h">C-shaped</text><text x="530" y="34" class="dggi27c-h">S-shaped</text>
  <text x="62" y="62" class="dggi27c-t">closed</text><text x="62" y="216" class="dggi27c-t">open</text>
  <text x="160" y="130" class="dggi27c-t">about</text><text x="160" y="147" class="dggi27c-t">40 mm</text>
  <line x1="110" y1="57" x2="110" y2="207" class="dggi27c-good"/>
  <line x1="320" y1="57" x2="320" y2="207" class="dggi27c-mid"/><path d="M 320 57 Q 248 132 320 207" class="dggi27c-bad"/>
  <line x1="530" y1="57" x2="530" y2="207" class="dggi27c-mid"/><path d="M 530 57 Q 482 94.5 530 132 Q 578 169.5 530 207" class="dggi27c-bad"/>
  <circle cx="110" cy="57" r="8" class="dggi27c-dot dggi27c-m1"/><circle cx="320" cy="57" r="8" class="dggi27c-dot dggi27c-m2"/><circle cx="530" cy="57" r="8" class="dggi27c-dot dggi27c-m3"/>
  <text x="110" y="245" class="dggi27c-h">Normal</text><text x="320" y="245" class="dggi27c-h">Deviation</text><text x="530" y="245" class="dggi27c-h">Deviation</text>
</svg>`
};
