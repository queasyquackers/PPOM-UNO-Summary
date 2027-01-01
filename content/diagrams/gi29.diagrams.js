window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi29-emesis-map"] = {
  title: "Four routes to the vomiting center",
  caption: "Each trigger reaches the vomiting center by its own route, and each route has its own receptors, so the cause of the nausea picks the drug. Motion travels by histamine and muscarinic signals, gut injury by serotonin and the vagus, blood-borne drugs through the chemoreceptor trigger zone, and fear from higher centers. The label on the right names the drug class that fits each route. Receptors follow Slides 4 and 5.",
  svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Four inputs converge on the vomiting center in the medulla. Blood-borne drugs act on the chemoreceptor trigger zone through dopamine 2, serotonin 3 and neurokinin 1 receptors. Gut irritation acts through serotonin 3 receptors and the vagus. Motion acts through histamine 1 and muscarinic receptors. Fear and anticipation act through higher centers. A matching drug class is listed for each.">
  <style>
    .dggi29a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi29a-vc { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi29a-t { font-size: 13px; font-weight: 700; }
    .dggi29a-s { font-size: 11px; }
    .dggi29a-m { text-anchor: middle; }
    .dggi29a-base { fill: none; stroke: var(--dg-line); stroke-width: 3; }
    .dggi29a-flow { fill: none; stroke: var(--dg-warm); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 3 21; animation: dggi29aflow 1.6s linear infinite; }
    .dggi29a-head { fill: var(--dg-warm); }
    .dggi29a-rx { fill: var(--dg-surface); stroke: var(--dg-good); stroke-width: 1.5; }
    @keyframes dggi29aflow { from { stroke-dashoffset: 24 } to { stroke-dashoffset: 0 } }
  </style>
  <text x="10" y="16" class="dggi29a-t">Trigger and receptors</text>
  <text x="420" y="16" class="dggi29a-t">What blocks this route</text>
  <rect x="10" y="26" width="210" height="54" rx="8" class="dggi29a-box"/>
  <text x="20" y="46" class="dggi29a-t">Fear, anticipation</text>
  <text x="20" y="66" class="dggi29a-s">higher centers</text>
  <rect x="10" y="94" width="210" height="54" rx="8" class="dggi29a-box"/>
  <text x="20" y="114" class="dggi29a-t">Drugs in blood: CTZ</text>
  <text x="20" y="134" class="dggi29a-s">D2, 5-HT3, NK1 (area postrema)</text>
  <rect x="10" y="162" width="210" height="54" rx="8" class="dggi29a-box"/>
  <text x="20" y="182" class="dggi29a-t">Gut irritation</text>
  <text x="20" y="202" class="dggi29a-s">5-HT3, then vagus nerve</text>
  <rect x="10" y="230" width="210" height="54" rx="8" class="dggi29a-box"/>
  <text x="20" y="250" class="dggi29a-t">Motion: inner ear</text>
  <text x="20" y="270" class="dggi29a-s">H1, muscarinic (nerve VIII)</text>
  <path d="M222 53 C262 53 262 134 290 134" class="dggi29a-base"/>
  <path d="M222 121 C256 121 262 148 290 148" class="dggi29a-base"/>
  <path d="M222 189 C256 189 262 162 290 162" class="dggi29a-base"/>
  <path d="M222 257 C262 257 262 176 290 176" class="dggi29a-base"/>
  <path d="M222 53 C262 53 262 134 290 134" class="dggi29a-flow"/>
  <path d="M222 121 C256 121 262 148 290 148" class="dggi29a-flow"/>
  <path d="M222 189 C256 189 262 162 290 162" class="dggi29a-flow"/>
  <path d="M222 257 C262 257 262 176 290 176" class="dggi29a-flow"/>
  <polygon points="289,129 303,134 289,139" class="dggi29a-head"/>
  <polygon points="289,143 303,148 289,153" class="dggi29a-head"/>
  <polygon points="289,157 303,162 289,167" class="dggi29a-head"/>
  <polygon points="289,171 303,176 289,181" class="dggi29a-head"/>
  <rect x="304" y="118" width="98" height="74" rx="10" class="dggi29a-vc"/>
  <text x="353" y="146" class="dggi29a-t dggi29a-m">Vomiting</text>
  <text x="353" y="162" class="dggi29a-t dggi29a-m">center</text>
  <text x="353" y="180" class="dggi29a-s dggi29a-m">medulla</text>
  <rect x="420" y="26" width="210" height="54" rx="8" class="dggi29a-rx"/>
  <text x="430" y="57" class="dggi29a-s">Benzodiazepine before the visit</text>
  <rect x="420" y="94" width="210" height="54" rx="8" class="dggi29a-rx"/>
  <text x="430" y="117" class="dggi29a-s">D2, 5-HT3 and NK1 blockers;</text>
  <text x="430" y="134" class="dggi29a-s">dexamethasone as add-on</text>
  <rect x="420" y="162" width="210" height="54" rx="8" class="dggi29a-rx"/>
  <text x="430" y="193" class="dggi29a-s">5-HT3 blockers (the setrons)</text>
  <rect x="420" y="230" width="210" height="54" rx="8" class="dggi29a-rx"/>
  <text x="430" y="253" class="dggi29a-s">First-generation antihistamines,</text>
  <text x="430" y="270" class="dggi29a-s">scopolamine</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi29-retrograde"] = {
  title: "Cannabinoids signal backward",
  caption: "Follow the numbers. Transmitter crosses forward and activates the postsynaptic cell (1), which responds by releasing an endocannabinoid (2). That messenger diffuses backward to the CB1 receptor on the presynaptic terminal (3), and Gi signaling turns transmitter release down (4). Dronabinol and nabilone skip the first steps and activate CB1 directly. Based on Slide 16.",
  svg: `<svg viewBox="0 0 620 290" role="img" aria-label="A presynaptic terminal releases transmitter onto a postsynaptic cell. The postsynaptic cell releases an endocannabinoid that travels back to the CB1 receptor on the presynaptic terminal, where Gi signaling reduces transmitter release. Dronabinol and nabilone activate CB1 directly.">
  <style>
    .dggi29b-pre { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2; }
    .dggi29b-post { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi29b-t { font-size: 13px; font-weight: 700; }
    .dggi29b-s { font-size: 11px; }
    .dggi29b-line1 { stroke: var(--dg-cool); stroke-width: 2; stroke-dasharray: 4 4; }
    .dggi29b-line2 { stroke: var(--dg-warm); stroke-width: 2; stroke-dasharray: 4 4; }
    .dggi29b-c { fill: var(--dg-cool); }
    .dggi29b-w { fill: var(--dg-warm); }
    .dggi29b-g { fill: var(--dg-good); }
    .dggi29b-cb { fill: var(--dg-surface); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi29b-down { animation: dggi29bdown 4s linear infinite; }
    .dggi29b-up { animation: dggi29bup 4s linear infinite; }
    .dggi29b-stop { stroke: var(--dg-warm); stroke-width: 3; fill: none; animation: dggi29bglow 4s ease-in-out infinite; }
    @keyframes dggi29bdown { 0% { transform: translateY(0); opacity: 1 } 40% { transform: translateY(66px); opacity: 1 } 50%, 95% { transform: translateY(66px); opacity: 0 } 100% { transform: translateY(0); opacity: 0 } }
    @keyframes dggi29bup { 0%, 45% { transform: translateY(0); opacity: 0 } 50% { opacity: 1 } 85% { transform: translateY(-62px); opacity: 1 } 100% { transform: translateY(-62px); opacity: 0 } }
    @keyframes dggi29bglow { 0%, 60% { opacity: .5 } 85% { opacity: 1 } 100% { opacity: .5 } }
  </style>
  <rect x="150" y="14" width="300" height="98" rx="16" class="dggi29b-pre"/>
  <text x="166" y="36" class="dggi29b-t">Presynaptic terminal</text>
  <rect x="150" y="200" width="300" height="74" rx="16" class="dggi29b-post"/>
  <text x="166" y="256" class="dggi29b-t">Postsynaptic cell</text>
  <circle cx="200" cy="84" r="13" fill="none" stroke="var(--dg-cool)" stroke-width="2"/>
  <circle cx="200" cy="84" r="4" class="dggi29b-c"/>
  <line x1="200" y1="116" x2="200" y2="186" class="dggi29b-line1"/>
  <polygon points="193,184 207,184 200,197" class="dggi29b-c"/>
  <g class="dggi29b-down"><circle cx="193" cy="120" r="5" class="dggi29b-c"/><circle cx="207" cy="124" r="5" class="dggi29b-c"/></g>
  <text x="20" y="146" class="dggi29b-t">1 Transmitter</text>
  <text x="20" y="162" class="dggi29b-s">travels forward</text>
  <text x="222" y="226" class="dggi29b-t">2 Endocannabinoid made</text>
  <line x1="400" y1="196" x2="400" y2="130" class="dggi29b-line2"/>
  <polygon points="393,130 407,130 400,117" class="dggi29b-w"/>
  <g class="dggi29b-up"><polygon points="400,182 408,190 400,198 392,190" class="dggi29b-w"/></g>
  <text x="464" y="158" class="dggi29b-t">3 Travels backward</text>
  <text x="464" y="174" class="dggi29b-s">retrograde messenger</text>
  <rect x="378" y="90" width="44" height="24" rx="6" class="dggi29b-cb"/>
  <text x="386" y="107" class="dggi29b-t">CB1</text>
  <g class="dggi29b-stop"><path d="M376 96 L226 86"/><path d="M226 76 L226 96"/></g>
  <text x="240" y="70" class="dggi29b-t">4 Gi: less release</text>
  <line x1="500" y1="102" x2="438" y2="102" stroke="var(--dg-good)" stroke-width="3"/>
  <polygon points="440,95 440,109 426,102" class="dggi29b-g"/>
  <text x="506" y="98" class="dggi29b-t">Dronabinol,</text>
  <text x="506" y="114" class="dggi29b-t">nabilone</text>
</svg>`
};
