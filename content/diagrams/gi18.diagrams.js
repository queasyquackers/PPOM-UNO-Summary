window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi18-nerve-exits"] = {
  title: "One region, four nerves",
  caption: "Cranial nerves IX, X and XI share the jugular foramen between the occiput and temporal bone, while XII uses the hypoglossal canal within the occiput. Moving dots show each nerve carrying signals to its target. Strain at this small region can therefore disturb swallowing, digestion, neck motion and tongue control together. Schematic, not to scale (Slides 17-22).",
  svg: `
<svg viewBox="0 0 640 290" role="img" aria-label="Cranial nerves nine, ten and eleven pass through the jugular foramen to the stylopharyngeus, the other pharyngeal muscles and gut, and the neck muscles. Nerve twelve passes through the hypoglossal canal to the tongue. Signs of dysfunction are listed beside each target.">
  <style>
    .dggi18a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi18a-h { font-size: 13px; font-weight: 700; }
    .dggi18a-t { font-size: 12.5px; font-weight: 700; }
    .dggi18a-s { font-size: 11.5px; }
    .dggi18a-j { stroke: var(--dg-accent); stroke-width: 3; }
    .dggi18a-k { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi18a-dj { fill: var(--dg-accent); }
    .dggi18a-dk { fill: var(--dg-warm); }
    .dggi18a-d { animation: dggi18amove 3.6s linear infinite; }
    .dggi18a-d2 { animation-delay: .5s; }
    .dggi18a-d3 { animation-delay: 1s; }
    .dggi18a-d4 { animation-delay: 1.5s; }
    @keyframes dggi18amove { 0% { transform: translateX(0); opacity: 0 } 12% { opacity: 1 } 88% { opacity: 1 } 100% { transform: translateX(220px); opacity: 0 } }
  </style>
  <text x="112" y="18" text-anchor="middle" class="dggi18a-h">Exit</text>
  <text x="350" y="18" class="dggi18a-h">Target, then signs of dysfunction</text>
  <rect x="62" y="32" width="116" height="168" rx="14" class="dggi18a-box"/>
  <text x="120" y="224" text-anchor="middle" class="dggi18a-s">Between occiput and temporal</text>
  <rect x="62" y="232" width="116" height="36" rx="12" class="dggi18a-box"/>
  <text x="120" y="284" text-anchor="middle" class="dggi18a-s">Within the occiput</text>
  <line x1="50" y1="64" x2="334" y2="64" class="dggi18a-j"/>
  <line x1="50" y1="118" x2="334" y2="118" class="dggi18a-j"/>
  <line x1="50" y1="172" x2="334" y2="172" class="dggi18a-j"/>
  <line x1="50" y1="258" x2="334" y2="258" class="dggi18a-k"/>
  <text x="120" y="50" text-anchor="middle" class="dggi18a-t">Jugular foramen</text>
  <text x="120" y="249" text-anchor="middle" class="dggi18a-s">Hypoglossal canal</text>
  <text x="42" y="69" text-anchor="end" class="dggi18a-t">IX</text>
  <text x="42" y="123" text-anchor="end" class="dggi18a-t">X</text>
  <text x="42" y="177" text-anchor="end" class="dggi18a-t">XI</text>
  <text x="42" y="263" text-anchor="end" class="dggi18a-t">XII</text>
  <circle cx="110" cy="64" r="6" class="dggi18a-dj dggi18a-d"/>
  <circle cx="110" cy="118" r="6" class="dggi18a-dj dggi18a-d dggi18a-d2"/>
  <circle cx="110" cy="172" r="6" class="dggi18a-dj dggi18a-d dggi18a-d3"/>
  <circle cx="110" cy="258" r="6" class="dggi18a-dk dggi18a-d dggi18a-d4"/>
  <text x="350" y="60" class="dggi18a-t">Stylopharyngeus</text>
  <text x="350" y="76" class="dggi18a-s">Poor suck and swallow</text>
  <text x="350" y="114" class="dggi18a-t">Other pharyngeal muscles, gut</text>
  <text x="350" y="130" class="dggi18a-s">Increased gag reflex, reflux, colic</text>
  <text x="350" y="168" class="dggi18a-t">Sternocleidomastoid, trapezius</text>
  <text x="350" y="184" class="dggi18a-s">Less neck motion, favors one side</text>
  <text x="350" y="250" class="dggi18a-t">Tongue</text>
  <text x="350" y="266" class="dggi18a-s">Thrusting, stiffness, weak suck</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi18-milk-supply"] = {
  title: "How a tongue-tie lowers milk supply",
  caption: "Follow the steps from left to right. A tethered tongue cannot reach the palate, so the baby chomps and removes little milk. The mother's body reads this as low demand and makes less. Supply organizes within the first 5 days postpartum, so the latch needs early help (Slides 27-28).",
  svg: `
<svg viewBox="0 0 640 200" role="img" aria-label="Four linked steps: the tongue cannot reach the palate, the baby chomps, less milk is removed, and the mother makes less milk. Early treatment of the latch interrupts the sequence at the first step.">
  <style>
    .dggi18b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi18b-t { font-size: 13px; font-weight: 700; }
    .dggi18b-s { font-size: 12px; }
    .dggi18b-l { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi18b-p { fill: var(--dg-warm); }
    .dggi18b-g { stroke: var(--dg-good); stroke-width: 3; }
    .dggi18b-q { fill: var(--dg-good); }
    .dggi18b-hl { fill: none; stroke: var(--dg-warm); stroke-width: 3; animation: dggi18bstep 6s linear infinite; }
    .dggi18b-h2 { animation-delay: -4.5s; }
    .dggi18b-h3 { animation-delay: -3s; }
    .dggi18b-h4 { animation-delay: -1.5s; }
    @keyframes dggi18bstep { 0% { opacity: 1 } 22% { opacity: 1 } 28% { opacity: .1 } 95% { opacity: .1 } 100% { opacity: 1 } }
  </style>
  <rect x="10" y="30" width="130" height="66" rx="12" class="dggi18b-box"/>
  <rect x="173" y="30" width="130" height="66" rx="12" class="dggi18b-box"/>
  <rect x="336" y="30" width="130" height="66" rx="12" class="dggi18b-box"/>
  <rect x="499" y="30" width="130" height="66" rx="12" class="dggi18b-box"/>
  <rect x="10" y="30" width="130" height="66" rx="12" class="dggi18b-hl"/>
  <rect x="173" y="30" width="130" height="66" rx="12" class="dggi18b-hl dggi18b-h2"/>
  <rect x="336" y="30" width="130" height="66" rx="12" class="dggi18b-hl dggi18b-h3"/>
  <rect x="499" y="30" width="130" height="66" rx="12" class="dggi18b-hl dggi18b-h4"/>
  <text x="75" y="58" text-anchor="middle" class="dggi18b-t">Tethered tongue</text>
  <text x="75" y="78" text-anchor="middle" class="dggi18b-s">cannot reach palate</text>
  <text x="238" y="58" text-anchor="middle" class="dggi18b-t">Baby chomps</text>
  <text x="238" y="78" text-anchor="middle" class="dggi18b-s">instead of suckling</text>
  <text x="401" y="58" text-anchor="middle" class="dggi18b-t">Less milk removed</text>
  <text x="401" y="78" text-anchor="middle" class="dggi18b-s">low demand signal</text>
  <text x="564" y="58" text-anchor="middle" class="dggi18b-t">Supply falls</text>
  <text x="564" y="78" text-anchor="middle" class="dggi18b-s">less milk is made</text>
  <line x1="142" y1="63" x2="162" y2="63" class="dggi18b-l"/>
  <polygon points="161,56 172,63 161,70" class="dggi18b-p"/>
  <line x1="305" y1="63" x2="325" y2="63" class="dggi18b-l"/>
  <polygon points="324,56 335,63 324,70" class="dggi18b-p"/>
  <line x1="468" y1="63" x2="488" y2="63" class="dggi18b-l"/>
  <polygon points="487,56 498,63 487,70" class="dggi18b-p"/>
  <line x1="75" y1="138" x2="75" y2="110" class="dggi18b-g"/>
  <polygon points="68,111 75,99 82,111" class="dggi18b-q"/>
  <text x="10" y="158" class="dggi18b-t">Break the chain here, within the first 5 days</text>
  <text x="10" y="177" class="dggi18b-s">Lactation support, ENT assessment, osteopathic treatment</text>
</svg>`
};
