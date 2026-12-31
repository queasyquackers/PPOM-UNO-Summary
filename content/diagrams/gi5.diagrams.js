window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi5-salivary-duct"] = {
  title: "How ducts change saliva",
  caption: "Saliva flows left to right from the acinus through the three duct segments. The intercalated duct adds HCO3- and absorbs Cl-; the striated duct reabsorbs Na+ and adds K+ and HCO3-; the excretory duct only carries saliva out. Arrows pointing into the duct are secretion, and arrows pointing out are absorption (Slide 15).",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Saliva flows from an acinus through the intercalated duct, where bicarbonate enters and chloride leaves, then the striated duct, where sodium leaves and potassium and bicarbonate enter, then the excretory duct to the mouth.">
  <style>
    .dggi5a-tube { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi5a-name { font-size: 14px; font-weight: 700; }
    .dggi5a-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi5a-ion { font-size: 14px; font-weight: 700; }
    .dggi5a-in { stroke: var(--dg-cool); fill: var(--dg-cool); stroke-width: 3; }
    .dggi5a-out { stroke: var(--dg-warm); fill: var(--dg-warm); stroke-width: 3; }
    .dggi5a-drop { fill: var(--dg-accent); animation: dggi5aflow 7s linear infinite; }
    .dggi5a-d2 { animation-delay: -2.33s; }
    .dggi5a-d3 { animation-delay: -4.66s; }
    .dggi5a-down { animation: dggi5adown 2.4s ease-in-out infinite; }
    .dggi5a-exit { animation: dggi5aexit 2.4s ease-in-out infinite; }
    @keyframes dggi5aflow { 0% { transform: translateX(0); opacity: 0 } 8% { opacity: 1 } 92% { opacity: 1 } 100% { transform: translateX(510px); opacity: 0 } }
    @keyframes dggi5adown { 0%,100% { transform: translateY(-5px) } 50% { transform: translateY(5px) } }
    @keyframes dggi5aexit { 0%,100% { transform: translateY(-5px) } 50% { transform: translateY(5px) } }
  </style>
  <circle cx="66" cy="140" r="42" class="dggi5a-tube"/>
  <rect x="100" y="122" width="160" height="36" class="dggi5a-tube"/>
  <rect x="260" y="114" width="190" height="52" class="dggi5a-tube"/>
  <rect x="450" y="106" width="150" height="68" class="dggi5a-tube"/>
  <circle cx="75" cy="140" r="6" class="dggi5a-drop"/>
  <circle cx="75" cy="140" r="6" class="dggi5a-drop dggi5a-d2"/>
  <circle cx="75" cy="140" r="6" class="dggi5a-drop dggi5a-d3"/>
  <text x="66" y="28" text-anchor="middle" class="dggi5a-name">Acinus</text>
  <text x="180" y="28" text-anchor="middle" class="dggi5a-name">1. Intercalated</text>
  <text x="355" y="28" text-anchor="middle" class="dggi5a-name">2. Striated</text>
  <text x="525" y="28" text-anchor="middle" class="dggi5a-name">3. Excretory</text>
  <text x="180" y="45" text-anchor="middle" class="dggi5a-sub">cuboidal</text>
  <text x="355" y="45" text-anchor="middle" class="dggi5a-sub">columnar, infolded base</text>
  <text x="525" y="45" text-anchor="middle" class="dggi5a-sub">passageway to the mouth</text>
  <g class="dggi5a-down">
    <text x="180" y="72" text-anchor="middle" class="dggi5a-ion">HCO3-</text>
    <line x1="180" y1="80" x2="180" y2="104" class="dggi5a-in"/>
    <polygon points="174,104 186,104 180,114" class="dggi5a-in"/>
    <text x="318" y="68" text-anchor="middle" class="dggi5a-ion">K+</text>
    <line x1="318" y1="75" x2="318" y2="96" class="dggi5a-in"/>
    <polygon points="312,96 324,96 318,106" class="dggi5a-in"/>
    <text x="392" y="68" text-anchor="middle" class="dggi5a-ion">HCO3-</text>
    <line x1="392" y1="75" x2="392" y2="96" class="dggi5a-in"/>
    <polygon points="386,96 398,96 392,106" class="dggi5a-in"/>
  </g>
  <g class="dggi5a-exit">
    <line x1="180" y1="168" x2="180" y2="190" class="dggi5a-out"/>
    <polygon points="174,190 186,190 180,200" class="dggi5a-out"/>
    <text x="180" y="220" text-anchor="middle" class="dggi5a-ion">Cl-</text>
    <line x1="355" y1="176" x2="355" y2="196" class="dggi5a-out"/>
    <polygon points="349,196 361,196 355,206" class="dggi5a-out"/>
    <text x="355" y="226" text-anchor="middle" class="dggi5a-ion">Na+</text>
  </g>
  <line x1="150" y1="260" x2="176" y2="260" class="dggi5a-in"/>
  <text x="184" y="264" class="dggi5a-sub">secreted into saliva</text>
  <line x1="350" y1="260" x2="376" y2="260" class="dggi5a-out"/>
  <text x="384" y="264" class="dggi5a-sub">absorbed from saliva</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi5-parietal-acid"] = {
  title: "Parietal cell acid secretion",
  caption: "Histamine, gastrin and acetylcholine arrive on the blood side and bind basolateral receptors. That stimulates the H+/K+-ATPase on the canaliculus, which pumps H+ out in exchange for K+. K+ and Cl- leave through ion channels; the K+ is reused by the pump, and H+ and Cl- form HCl in the lumen (Slide 35).",
  svg: `<svg viewBox="0 0 640 290" role="img" aria-label="A parietal cell with histamine H2, gastrin and acetylcholine M3 receptors on its basolateral side. They stimulate the proton pump on the canaliculus, which moves hydrogen ions out and potassium in, while potassium and chloride leave through ion channels. Hydrogen and chloride form hydrochloric acid.">
  <style>
    .dggi5b-cell { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi5b-head { font-size: 13px; font-weight: 700; }
    .dggi5b-lbl { font-size: 13px; }
    .dggi5b-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi5b-rec { fill: var(--dg-accent); }
    .dggi5b-sig { stroke: var(--dg-accent); stroke-width: 2.5; stroke-dasharray: 6 5; fill: none; animation: dggi5bdash 1.6s linear infinite; }
    .dggi5b-tip { fill: var(--dg-accent); }
    .dggi5b-pump { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi5b-chan { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 2.5; }
    .dggi5b-kchan { fill: var(--dg-surface); stroke: var(--dg-cool); stroke-width: 2.5; }
    .dggi5b-h { fill: var(--dg-warm); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi5b-k { fill: var(--dg-cool); stroke: var(--dg-cool); stroke-width: 2.5; }
    .dggi5b-c { fill: var(--dg-good); stroke: var(--dg-good); stroke-width: 2.5; }
    .dggi5b-right { animation: dggi5bright 2.4s ease-in-out infinite; }
    .dggi5b-left { animation: dggi5bleft 2.4s ease-in-out infinite; }
    @keyframes dggi5bdash { to { stroke-dashoffset: -22 } }
    @keyframes dggi5bright { 0%,100% { transform: translateX(-4px) } 50% { transform: translateX(6px) } }
    @keyframes dggi5bleft { 0%,100% { transform: translateX(4px) } 50% { transform: translateX(-6px) } }
  </style>
  <text x="20" y="24" class="dggi5b-head">Blood side</text>
  <text x="290" y="24" text-anchor="middle" class="dggi5b-head">Parietal cell</text>
  <text x="625" y="24" text-anchor="end" class="dggi5b-head">Canaliculus (lumen)</text>
  <rect x="160" y="38" width="270" height="222" rx="16" class="dggi5b-cell"/>
  <text x="20" y="87" class="dggi5b-lbl">Histamine (H2)</text>
  <text x="20" y="147" class="dggi5b-lbl">Gastrin</text>
  <text x="20" y="207" class="dggi5b-lbl">ACh (M3)</text>
  <rect x="150" y="72" width="20" height="22" rx="4" class="dggi5b-rec"/>
  <rect x="150" y="132" width="20" height="22" rx="4" class="dggi5b-rec"/>
  <rect x="150" y="192" width="20" height="22" rx="4" class="dggi5b-rec"/>
  <path d="M176 83 L338 110" class="dggi5b-sig"/>
  <path d="M176 143 L338 118" class="dggi5b-sig"/>
  <path d="M176 203 L338 126" class="dggi5b-sig"/>
  <polygon points="338,106 338,130 352,118" class="dggi5b-tip"/>
  <text x="245" y="76" text-anchor="middle" class="dggi5b-sub">stimulate</text>
  <circle cx="430" cy="118" r="34" class="dggi5b-pump"/>
  <text x="430" y="115" text-anchor="middle" class="dggi5b-sub">H+/K+</text>
  <text x="430" y="130" text-anchor="middle" class="dggi5b-sub">ATPase</text>
  <g class="dggi5b-right">
    <line x1="474" y1="102" x2="514" y2="102" class="dggi5b-h"/>
    <polygon points="514,96 514,108 525,102" class="dggi5b-h"/>
    <text x="534" y="107" class="dggi5b-head">H+</text>
  </g>
  <g class="dggi5b-left">
    <line x1="484" y1="136" x2="524" y2="136" class="dggi5b-k"/>
    <polygon points="484,130 484,142 473,136" class="dggi5b-k"/>
    <text x="534" y="141" class="dggi5b-head">K+</text>
  </g>
  <rect x="414" y="162" width="32" height="26" rx="6" class="dggi5b-kchan"/>
  <text x="404" y="179" text-anchor="end" class="dggi5b-sub">K+ channel</text>
  <g class="dggi5b-right">
    <line x1="456" y1="175" x2="514" y2="175" class="dggi5b-k"/>
    <polygon points="514,169 514,181 525,175" class="dggi5b-k"/>
    <text x="534" y="180" class="dggi5b-head">K+</text>
  </g>
  <rect x="414" y="200" width="32" height="26" rx="6" class="dggi5b-chan"/>
  <text x="404" y="217" text-anchor="end" class="dggi5b-sub">Cl- channel</text>
  <g class="dggi5b-right">
    <line x1="456" y1="213" x2="514" y2="213" class="dggi5b-c"/>
    <polygon points="514,207 514,219 525,213" class="dggi5b-c"/>
    <text x="534" y="218" class="dggi5b-head">Cl-</text>
  </g>
  <text x="625" y="252" text-anchor="end" class="dggi5b-head">H+ + Cl- = HCl</text>
  <text x="320" y="280" text-anchor="middle" class="dggi5b-sub">All three stimuli increase H+ secretion</text>
</svg>`
};
