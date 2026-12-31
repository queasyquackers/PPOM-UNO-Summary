window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi6-saliva-duct"] = {
  title: "Two-step saliva formation and flow rate",
  caption:
    "Step 1: acinar cells make an isotonic fluid. Step 2: duct cells absorb Na+ and Cl- and add K+ and HCO3-, so saliva leaves hypotonic. " +
    "The droplet in the slow duct spends longer next to the duct cells and is modified more; the droplet in the fast duct leaves early, " +
    "so its composition stays closer to plasma (Slide 8). Bicarbonate is the exception: on the Slide 8 graph it rises with flow and stays above plasma.",
  svg: `
<svg viewBox="0 0 640 290" role="img" aria-label="Two salivary ducts. In both, isotonic fluid leaves the acinus, sodium and chloride are absorbed and potassium and bicarbonate are secreted. With slow flow the saliva ends hypotonic and heavily modified; with fast flow it stays closer to plasma.">
  <style>
    .dggi6a-wall { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi6a-t { font-size: 13px; font-weight: 700; }
    .dggi6a-s { font-size: 11.5px; }
    .dggi6a-out { stroke: var(--dg-warm); fill: var(--dg-warm); }
    .dggi6a-in { stroke: var(--dg-cool); fill: var(--dg-cool); }
    .dggi6a-ln { stroke-width: 4; }
    .dggi6a-ln2 { stroke-width: 2; }
    .dggi6a-slow { fill: var(--dg-accent); animation: dggi6aflow 8s linear infinite; }
    .dggi6a-fast { fill: var(--dg-accent); animation: dggi6aflow 2.2s linear infinite; }
    @keyframes dggi6aflow {
      0% { transform: translateX(0); opacity: 0 }
      8% { opacity: 1 }
      92% { opacity: 1 }
      100% { transform: translateX(330px); opacity: 0 }
    }
  </style>
  <text x="16" y="24" class="dggi6a-t">1. Acinus: isotonic</text>
  <text x="190" y="24" class="dggi6a-t">2. Duct cells exchange ions</text>
  <text x="482" y="24" class="dggi6a-t">Saliva in the mouth</text>

  <circle cx="75" cy="95" r="36" class="dggi6a-wall"/>
  <rect x="108" y="80" width="362" height="30" class="dggi6a-wall"/>
  <circle cx="122" cy="95" r="9" class="dggi6a-slow"/>
  <text x="50" y="99" class="dggi6a-s">Slow</text>
  <line x1="220" y1="80" x2="220" y2="56" class="dggi6a-out dggi6a-ln"/>
  <polygon points="212,56 220,42 228,56" class="dggi6a-out"/>
  <text x="234" y="56" class="dggi6a-s">Na+, Cl- absorbed</text>
  <line x1="220" y1="148" x2="220" y2="126" class="dggi6a-in dggi6a-ln"/>
  <polygon points="212,126 220,112 228,126" class="dggi6a-in"/>
  <text x="234" y="140" class="dggi6a-s">K+, HCO3- secreted</text>
  <text x="482" y="90" class="dggi6a-s">More time in the duct:</text>
  <text x="482" y="107" class="dggi6a-t">more hypotonic</text>

  <circle cx="75" cy="215" r="36" class="dggi6a-wall"/>
  <rect x="108" y="200" width="362" height="30" class="dggi6a-wall"/>
  <circle cx="122" cy="215" r="9" class="dggi6a-fast"/>
  <text x="52" y="219" class="dggi6a-s">Fast</text>
  <line x1="220" y1="200" x2="220" y2="186" class="dggi6a-out dggi6a-ln2"/>
  <polygon points="215,186 220,177 225,186" class="dggi6a-out"/>
  <text x="234" y="190" class="dggi6a-s">less absorbed</text>
  <line x1="220" y1="254" x2="220" y2="241" class="dggi6a-in dggi6a-ln2"/>
  <polygon points="215,241 220,232 225,241" class="dggi6a-in"/>
  <text x="234" y="252" class="dggi6a-s">less K+ added</text>
  <text x="482" y="210" class="dggi6a-s">Less time in the duct:</text>
  <text x="482" y="227" class="dggi6a-t">closer to plasma</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi6-swallow-pressures"] = {
  title: "Esophageal pressures during one swallow",
  caption:
    "Follow the bolus on the left as the time marker sweeps across the tracings. The upper sphincter (UES) dips to let the bolus in, then closes. " +
    "A contraction wave moves down the body behind the bolus. The lower sphincter (LES) is already relaxed (VIP) before the wave arrives, " +
    "then closes to prevent reflux. Tracings are schematic, drawn from the normal pattern on Slide 22.",
  svg: `
<svg viewBox="0 0 640 310" role="img" aria-label="An esophagus with a bolus moving down it, beside five pressure tracings. The upper sphincter dips then closes, a pressure wave passes down the esophageal body, and the lower sphincter falls early and recovers after the bolus passes.">
  <style>
    .dggi6b-tube { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi6b-t { font-size: 12.5px; font-weight: 700; }
    .dggi6b-s { font-size: 11px; }
    .dggi6b-w { fill: none; stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi6b-sp { fill: none; stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi6b-base { stroke: var(--dg-line); stroke-width: 1; }
    .dggi6b-bolus { fill: var(--dg-cool); animation: dggi6bbolus 7s linear infinite; }
    .dggi6b-sweep { stroke: var(--dg-cool); stroke-width: 1.5; stroke-dasharray: 4 3; animation: dggi6bsweep 7s linear infinite; }
    @keyframes dggi6bsweep {
      0% { transform: translateX(-110px) }
      100% { transform: translateX(210px) }
    }
    @keyframes dggi6bbolus {
      0% { transform: translateY(-105px) }
      9% { transform: translateY(-105px) }
      17% { transform: translateY(-52px) }
      30% { transform: translateY(0) }
      52% { transform: translateY(55px) }
      62% { transform: translateY(108px); opacity: 1 }
      67% { opacity: 1 }
      70% { transform: translateY(135px); opacity: 0 }
      100% { transform: translateY(135px); opacity: 0 }
    }
  </style>
  <path d="M42,24 L98,24 L84,84 L84,104 L94,120 L94,250 L82,268 L82,284 L110,300 L30,300 L58,284 L58,268 L46,250 L46,120 L56,104 L56,84 Z" class="dggi6b-tube"/>
  <ellipse cx="70" cy="155" rx="11" ry="13" class="dggi6b-bolus"/>

  <text x="125" y="48" class="dggi6b-t">Pharynx</text>
  <text x="125" y="100" class="dggi6b-t">UES</text>
  <text x="125" y="114" class="dggi6b-s">relaxes, then closes</text>
  <text x="125" y="157" class="dggi6b-t">Upper body</text>
  <text x="125" y="171" class="dggi6b-s">striated muscle</text>
  <text x="125" y="212" class="dggi6b-t">Lower body</text>
  <text x="125" y="226" class="dggi6b-s">smooth muscle</text>
  <text x="125" y="266" class="dggi6b-t">LES</text>
  <text x="125" y="280" class="dggi6b-s">relaxes early (VIP)</text>

  <line x1="260" y1="58" x2="590" y2="58" class="dggi6b-base"/>
  <line x1="260" y1="116" x2="590" y2="116" class="dggi6b-base"/>
  <line x1="260" y1="170" x2="590" y2="170" class="dggi6b-base"/>
  <line x1="260" y1="226" x2="590" y2="226" class="dggi6b-base"/>
  <line x1="260" y1="284" x2="590" y2="284" class="dggi6b-base"/>

  <path d="M260,56 L292,56 L300,24 L310,56 L590,56" class="dggi6b-w"/>
  <path d="M260,94 L298,94 L306,114 L318,112 L330,76 L344,94 L590,94" class="dggi6b-sp"/>
  <path d="M260,168 L355,168 Q372,102 390,168 L590,168" class="dggi6b-w"/>
  <path d="M260,224 L425,224 Q445,152 466,224 L590,224" class="dggi6b-w"/>
  <path d="M260,262 L306,262 L322,282 L488,282 Q508,234 530,260 L590,262" class="dggi6b-sp"/>
  <line x1="370" y1="16" x2="370" y2="290" class="dggi6b-sweep"/>
  <text x="545" y="304" class="dggi6b-s">time</text>
</svg>`
};
