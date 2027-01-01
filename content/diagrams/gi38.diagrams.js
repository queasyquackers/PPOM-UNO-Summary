window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi38-four-phases"] = {
  title: "Four phases, four places to fail",
  caption: "Nutrients must pass four gates in order: lumen, brush border, enterocyte, lacteal. Each disease below a gate stops the journey at that gate. Ask how far the nutrient got, and you have named the phase. Phases and examples are from Slides 4, 9 and 10.",
  svg: `
<svg viewBox="0 0 640 250" role="img" aria-label="A nutrient travels left to right through four gates: phase 1 intraluminal digestion, phase 2 terminal digestion, phase 3 transepithelial transport and phase 4 lymphatic transport. Pancreatic insufficiency is listed under phase 1, lactase deficiency under phase 2, celiac disease, tropical sprue and Crohn disease under phase 3, and lymphangiectasia, abetalipoproteinemia and Whipple disease under phase 4.">
  <style>
    .dggi38a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi38a-h { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi38a-s { font-size: 12px; text-anchor: middle; }
    .dggi38a-d { font-size: 12px; text-anchor: middle; font-weight: 600; }
    .dggi38a-gate { stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; }
    .dggi38a-path { stroke: var(--dg-accent); stroke-width: 2; stroke-dasharray: 5 5; }
    .dggi38a-dot { fill: var(--dg-accent); animation: dggi38amove 9s linear infinite; }
    @keyframes dggi38amove {
      0% { transform: translateX(0); opacity: 0 }
      5% { opacity: 1 }
      90% { transform: translateX(590px); opacity: 1 }
      100% { transform: translateX(590px); opacity: 0 }
    }
    .dggi38a-g1 { animation: dggi38apulse 9s linear infinite .5s backwards; }
    .dggi38a-g2 { animation: dggi38apulse 9s linear infinite 2.7s backwards; }
    .dggi38a-g3 { animation: dggi38apulse 9s linear infinite 4.85s backwards; }
    .dggi38a-g4 { animation: dggi38apulse 9s linear infinite 7s backwards; }
    @keyframes dggi38apulse { 0% { opacity: .55 } 12% { opacity: 1 } 26% { opacity: .55 } 100% { opacity: .55 } }
  </style>
  <rect x="8" y="20" width="148" height="120" rx="10" class="dggi38a-box"/>
  <rect x="166" y="20" width="148" height="120" rx="10" class="dggi38a-box"/>
  <rect x="324" y="20" width="148" height="120" rx="10" class="dggi38a-box"/>
  <rect x="482" y="20" width="148" height="120" rx="10" class="dggi38a-box"/>
  <text x="82" y="42" class="dggi38a-h">1 Intraluminal</text>
  <text x="240" y="42" class="dggi38a-h">2 Terminal</text>
  <text x="398" y="42" class="dggi38a-h">3 Transepithelial</text>
  <text x="556" y="42" class="dggi38a-h">4 Lymphatic</text>
  <text x="82" y="60" class="dggi38a-s">enzymes and bile</text>
  <text x="240" y="60" class="dggi38a-s">brush border</text>
  <text x="398" y="60" class="dggi38a-s">healthy villi</text>
  <text x="556" y="60" class="dggi38a-s">chylomicrons, lacteals</text>
  <line x1="20" y1="100" x2="622" y2="100" class="dggi38a-path"/>
  <line x1="140" y1="78" x2="140" y2="122" class="dggi38a-gate dggi38a-g1"/>
  <line x1="298" y1="78" x2="298" y2="122" class="dggi38a-gate dggi38a-g2"/>
  <line x1="456" y1="78" x2="456" y2="122" class="dggi38a-gate dggi38a-g3"/>
  <line x1="614" y1="78" x2="614" y2="122" class="dggi38a-gate dggi38a-g4"/>
  <circle cx="24" cy="100" r="8" class="dggi38a-dot"/>
  <text x="320" y="164" class="dggi38a-s">Diseases that stop the journey at each gate</text>
  <text x="82" y="190" class="dggi38a-d">Pancreatic</text>
  <text x="82" y="207" class="dggi38a-d">insufficiency</text>
  <text x="240" y="190" class="dggi38a-d">Lactase</text>
  <text x="240" y="207" class="dggi38a-d">deficiency</text>
  <text x="398" y="190" class="dggi38a-d">Celiac disease</text>
  <text x="398" y="207" class="dggi38a-d">Tropical sprue</text>
  <text x="398" y="224" class="dggi38a-d">Crohn disease</text>
  <text x="556" y="190" class="dggi38a-d">Lymphangiectasia</text>
  <text x="556" y="207" class="dggi38a-d">Abetalipoproteinemia</text>
  <text x="556" y="224" class="dggi38a-d">Whipple disease</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi38-dxylose"] = {
  title: "What a D-xylose result means",
  caption: "D-xylose needs no pancreatic enzymes or bile, so in this lecture a low result points to damaged mucosa or to bacteria consuming the sugar. It crosses healthy mucosa even when the pancreas has failed, is held back by damaged mucosa, and is consumed early when bacteria overgrow the small bowel. Based on Slide 8; dot movement is schematic.",
  svg: `
<svg viewBox="0 0 640 270" role="img" aria-label="Three lanes show D-xylose moving from the lumen toward the blood. In pancreatic insufficiency it crosses healthy mucosa and the result is normal. In celiac disease or tropical sprue it stops at damaged mucosa and the result is low. In bacterial overgrowth bacteria consume it in the lumen and the result is low.">
  <style>
    .dggi38b-lane { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi38b-h { font-size: 13px; font-weight: 700; }
    .dggi38b-s { font-size: 12px; }
    .dggi38b-ok { stroke: var(--dg-good); stroke-width: 5; stroke-dasharray: 8 7; }
    .dggi38b-bad { stroke: var(--dg-warm); stroke-width: 9; }
    .dggi38b-bug { fill: var(--dg-warm); }
    .dggi38b-x { fill: var(--dg-accent); }
    .dggi38b-m1 { animation: dggi38bcross 5s linear infinite; }
    .dggi38b-m2 { animation: dggi38bstop 5s ease-out infinite; }
    .dggi38b-m3 { animation: dggi38beat 5s linear infinite; }
    @keyframes dggi38bcross { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 85% { opacity: 1 } 100% { transform: translateX(215px); opacity: 0 } }
    @keyframes dggi38bstop { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 50% { transform: translateX(88px) } 90% { transform: translateX(88px); opacity: 1 } 100% { transform: translateX(88px); opacity: 0 } }
    @keyframes dggi38beat { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 45% { transform: translateX(45px); opacity: 1 } 60% { transform: translateX(50px); opacity: 0 } 100% { transform: translateX(50px); opacity: 0 } }
  </style>
  <text x="180" y="18" class="dggi38b-h">Lumen</text>
  <text x="290" y="18" class="dggi38b-h">Mucosa</text>
  <text x="385" y="18" class="dggi38b-h">Blood</text>
  <text x="490" y="18" class="dggi38b-h">D-xylose result</text>
  <rect x="168" y="28" width="290" height="66" rx="8" class="dggi38b-lane"/>
  <rect x="168" y="106" width="290" height="66" rx="8" class="dggi38b-lane"/>
  <rect x="168" y="184" width="290" height="66" rx="8" class="dggi38b-lane"/>
  <text x="8" y="56" class="dggi38b-h">Pancreatic</text>
  <text x="8" y="74" class="dggi38b-h">insufficiency</text>
  <text x="8" y="134" class="dggi38b-h">Celiac disease,</text>
  <text x="8" y="152" class="dggi38b-h">tropical sprue</text>
  <text x="8" y="212" class="dggi38b-h">Bacterial</text>
  <text x="8" y="230" class="dggi38b-h">overgrowth</text>
  <line x1="312" y1="32" x2="312" y2="90" class="dggi38b-ok"/>
  <line x1="312" y1="110" x2="312" y2="168" class="dggi38b-bad"/>
  <line x1="312" y1="188" x2="312" y2="246" class="dggi38b-ok"/>
  <g class="dggi38b-bug">
    <rect x="246" y="194" width="20" height="8" rx="4"/>
    <rect x="258" y="213" width="20" height="8" rx="4"/>
    <rect x="246" y="232" width="20" height="8" rx="4"/>
  </g>
  <g class="dggi38b-x dggi38b-m1"><circle cx="200" cy="52" r="6"/><circle cx="190" cy="72" r="6"/></g>
  <g class="dggi38b-x dggi38b-m2"><circle cx="200" cy="130" r="6"/><circle cx="190" cy="150" r="6"/></g>
  <g class="dggi38b-x dggi38b-m3"><circle cx="200" cy="208" r="6"/><circle cx="190" cy="228" r="6"/></g>
  <text x="472" y="56" class="dggi38b-h" style="fill: var(--dg-good)">Normal</text>
  <text x="472" y="74" class="dggi38b-s">mucosa is healthy</text>
  <text x="472" y="134" class="dggi38b-h" style="fill: var(--dg-warm)">Low</text>
  <text x="472" y="152" class="dggi38b-s">mucosa is damaged</text>
  <text x="472" y="212" class="dggi38b-h" style="fill: var(--dg-warm)">Low</text>
  <text x="472" y="230" class="dggi38b-s">bacteria consume it</text>
</svg>`
};
