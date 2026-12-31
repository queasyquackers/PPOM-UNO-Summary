window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi17-orexin-gate"] = {
  title: "Poor sleep removes a brake on head pain",
  caption: "Orexin normally helps inhibit pain pathways in the trigeminal nucleus caudalis. With inconsistent sleep, orexin release falls and the brake weakens, so more pain signal reaches the ventral posteromedial thalamus. This is one proposed mechanism of tension-type headache; the exact cause is unknown (Slide 6).",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Two rows compare good and poor sleep. With good sleep, orexin inhibits the trigeminal nucleus caudalis and little pain signal reaches the thalamus. With poor sleep, orexin falls and more pain signal reaches the thalamus.">
  <style>
    .dggi17a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi17a-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi17a-t { font-size: 12.5px; text-anchor: middle; }
    .dggi17a-stop { stroke: var(--dg-good); stroke-width: 5; fill: none; }
    .dggi17a-weak { stroke: var(--dg-muted); stroke-width: 2; stroke-dasharray: 4 5; fill: none; }
    .dggi17a-low { stroke: var(--dg-line); stroke-width: 3; fill: none; }
    .dggi17a-high { stroke: var(--dg-warm); stroke-width: 6; fill: none; }
    .dggi17a-lowh { fill: var(--dg-muted); }
    .dggi17a-highh { fill: var(--dg-warm); }
    .dggi17a-d1 { fill: var(--dg-muted); animation: dggi17amove 5s linear infinite; }
    .dggi17a-d2 { fill: var(--dg-warm); animation: dggi17amove 1.8s linear infinite; }
    .dggi17a-d3 { fill: var(--dg-warm); animation: dggi17amove 1.8s linear infinite .9s; }
    @keyframes dggi17amove { from { transform: translateX(0) } to { transform: translateX(84px) } }
  </style>
  <text x="85" y="20" class="dggi17a-h">Sleep</text><text x="315" y="20" class="dggi17a-h">Trigeminal nucleus caudalis</text><text x="560" y="20" class="dggi17a-h">VPM thalamus</text>
  <rect x="15" y="40" width="140" height="80" rx="10" class="dggi17a-box"/><text x="85" y="75" class="dggi17a-h">Good sleep</text><text x="85" y="96" class="dggi17a-t">normal orexin</text>
  <path d="M 158 80 L 222 80 M 222 62 L 222 98" class="dggi17a-stop"/><text x="190" y="56" class="dggi17a-t">inhibits</text>
  <rect x="235" y="40" width="160" height="80" rx="10" class="dggi17a-box"/><text x="315" y="75" class="dggi17a-h">Pain pathway</text><text x="315" y="96" class="dggi17a-t">held in check</text>
  <path d="M 398 80 L 488 80" class="dggi17a-low"/><polygon points="502,80 486,72 486,88" class="dggi17a-lowh"/><circle cx="402" cy="80" r="5" class="dggi17a-d1"/>
  <rect x="505" y="40" width="115" height="80" rx="10" class="dggi17a-box"/><text x="562" y="85" class="dggi17a-t">less pain signal</text>
  <rect x="15" y="160" width="140" height="80" rx="10" class="dggi17a-box"/><text x="85" y="195" class="dggi17a-h">Poor sleep</text><text x="85" y="216" class="dggi17a-t">reduced orexin</text>
  <path d="M 158 200 L 222 200 M 222 182 L 222 218" class="dggi17a-weak"/><text x="190" y="176" class="dggi17a-t">weak brake</text>
  <rect x="235" y="160" width="160" height="80" rx="10" class="dggi17a-box"/><text x="315" y="195" class="dggi17a-h">Pain pathway</text><text x="315" y="216" class="dggi17a-t">less inhibited</text>
  <path d="M 398 200 L 488 200" class="dggi17a-high"/><polygon points="503,200 484,189 484,211" class="dggi17a-highh"/><circle cx="402" cy="200" r="7" class="dggi17a-d2"/><circle cx="402" cy="200" r="7" class="dggi17a-d3"/>
  <rect x="505" y="160" width="115" height="80" rx="10" class="dggi17a-box"/><text x="562" y="195" class="dggi17a-t">more pain signal</text><text x="562" y="216" class="dggi17a-h">Headache</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi17-cluster-reflex"] = {
  title: "The trigeminal-autonomic reflex in cluster headache",
  caption: "Pain signals from cranial vessels and dura enter through V1. One path reaches the thalamus and cortex and is felt as pain. The other activates the superior salivatory nucleus, whose parasympathetic output runs through the facial nerve and sphenopalatine ganglion to cause tearing and rhinorrhea on the same side (Slide 8).",
  svg: `<svg viewBox="0 0 640 280" role="img" aria-label="Cranial vessels and dura signal through V1 to the trigeminocervical complex. From there one path goes to the thalamus and cortex for pain, and another goes to the superior salivatory nucleus, the sphenopalatine ganglion and then the eye and nose.">
  <style>
    .dggi17b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi17b-key { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi17b-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi17b-t { font-size: 12.5px; text-anchor: middle; }
    .dggi17b-pain { fill: none; stroke: var(--dg-warm); stroke-width: 3.5; stroke-dasharray: 9 6; animation: dggi17bflow 1.1s linear infinite; }
    .dggi17b-para { fill: none; stroke: var(--dg-cool); stroke-width: 3.5; stroke-dasharray: 9 6; animation: dggi17bflow 1.1s linear infinite; }
    .dggi17b-painh { fill: var(--dg-warm); }
    .dggi17b-parah { fill: var(--dg-cool); }
    @keyframes dggi17bflow { from { stroke-dashoffset: 45 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="10" y="20" width="150" height="66" rx="10" class="dggi17b-box"/><text x="85" y="48" class="dggi17b-h">Cranial vessels</text><text x="85" y="68" class="dggi17b-h">and dura</text>
  <path d="M 163 53 L 232 53" class="dggi17b-pain"/><polygon points="247,53 231,45 231,61" class="dggi17b-painh"/><text x="203" y="38" class="dggi17b-t">V1</text>
  <rect x="250" y="20" width="160" height="66" rx="10" class="dggi17b-key"/><text x="330" y="48" class="dggi17b-h">Trigeminocervical</text><text x="330" y="68" class="dggi17b-h">complex</text>
  <path d="M 413 53 L 472 53" class="dggi17b-pain"/><polygon points="487,53 471,45 471,61" class="dggi17b-painh"/>
  <rect x="490" y="20" width="140" height="66" rx="10" class="dggi17b-box"/><text x="560" y="48" class="dggi17b-h">Thalamus, cortex</text><text x="560" y="68" class="dggi17b-t">periocular pain</text>
  <path d="M 330 89 L 330 154" class="dggi17b-para"/><polygon points="330,169 322,153 338,153" class="dggi17b-parah"/><text x="395" y="132" class="dggi17b-t">reflex activation</text>
  <rect x="250" y="172" width="160" height="70" rx="10" class="dggi17b-key"/><text x="330" y="202" class="dggi17b-h">Superior salivatory</text><text x="330" y="222" class="dggi17b-h">nucleus</text>
  <path d="M 247 207 L 178 207" class="dggi17b-para"/><polygon points="163,207 179,199 179,215" class="dggi17b-parah"/><text x="206" y="192" class="dggi17b-t">CN VII</text>
  <rect x="10" y="172" width="150" height="70" rx="10" class="dggi17b-box"/><text x="85" y="202" class="dggi17b-h">Sphenopalatine</text><text x="85" y="222" class="dggi17b-h">ganglion</text>
  <path d="M 85 245 L 85 264 L 560 264 L 560 258" class="dggi17b-para"/><polygon points="560,244 552,260 568,260" class="dggi17b-parah"/>
  <rect x="490" y="172" width="140" height="70" rx="10" class="dggi17b-box"/><text x="560" y="194" class="dggi17b-h">Eye and nose</text><text x="560" y="213" class="dggi17b-t">vasodilation,</text><text x="560" y="230" class="dggi17b-t">tears, rhinorrhea</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi17-convergence"] = {
  title: "Why neck pain is felt in the head",
  caption: "C1-C3 spinal nerves and the trigeminal nerve both send pain signals to the trigeminocervical nucleus. In cervicogenic headache the signal starts in the neck (solid path), but the shared relay lets it be felt in the frontoparietal and orbital regions. Treating the neck therefore treats the source (Slide 9).",
  svg: `<svg viewBox="0 0 640 240" role="img" aria-label="Irritated neck structures signal through C1 to C3 to the trigeminocervical nucleus. The trigeminal nerve from the face joins the same nucleus. The pain is perceived in the forehead and orbit.">
  <style>
    .dggi17c-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi17c-src { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 2.5; }
    .dggi17c-key { fill: var(--dg-panel); stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi17c-h { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi17c-t { font-size: 12.5px; text-anchor: middle; }
    .dggi17c-line { fill: none; stroke: var(--dg-warm); stroke-width: 4; }
    .dggi17c-quiet { fill: none; stroke: var(--dg-muted); stroke-width: 2; stroke-dasharray: 4 5; }
    .dggi17c-lh { fill: var(--dg-warm); }
    .dggi17c-qh { fill: var(--dg-muted); }
    .dggi17c-p1 { fill: var(--dg-warm); animation: dggi17cup 3s linear infinite; }
    .dggi17c-p2 { fill: var(--dg-warm); animation: dggi17cout 3s linear infinite; }
    @keyframes dggi17cup { 0% { transform: translate(0,0); opacity: 1 } 45% { transform: translate(68px,-42px); opacity: 1 } 50%,100% { transform: translate(68px,-42px); opacity: 0 } }
    @keyframes dggi17cout { 0%,50% { transform: translateX(0); opacity: 0 } 55% { transform: translateX(0); opacity: 1 } 100% { transform: translateX(58px); opacity: 1 } }
  </style>
  <rect x="10" y="20" width="160" height="70" rx="10" class="dggi17c-box"/><text x="90" y="50" class="dggi17c-h">Face and orbit</text><text x="90" y="70" class="dggi17c-t">trigeminal nerve</text>
  <rect x="10" y="146" width="160" height="70" rx="10" class="dggi17c-src"/><text x="90" y="176" class="dggi17c-h">Irritated neck</text><text x="90" y="196" class="dggi17c-t">C1, C2, C3</text>
  <path d="M 173 56 L 237 94" class="dggi17c-quiet"/><polygon points="250,101 232,99 240,86" class="dggi17c-qh"/>
  <path d="M 173 181 L 236 142" class="dggi17c-line"/><polygon points="250,133 241,149 231,135" class="dggi17c-lh"/><circle cx="173" cy="181" r="7" class="dggi17c-p1"/>
  <rect x="253" y="80" width="165" height="76" rx="12" class="dggi17c-key"/><text x="335" y="112" class="dggi17c-h">Trigeminocervical</text><text x="335" y="132" class="dggi17c-h">nucleus</text>
  <path d="M 421 118 L 472 118" class="dggi17c-line"/><polygon points="488,118 470,109 470,127" class="dggi17c-lh"/><circle cx="421" cy="118" r="7" class="dggi17c-p2"/>
  <rect x="491" y="80" width="140" height="76" rx="10" class="dggi17c-box"/><text x="561" y="106" class="dggi17c-h">Felt in the head</text><text x="561" y="125" class="dggi17c-t">frontoparietal</text><text x="561" y="142" class="dggi17c-t">and orbital pain</text>
  <text x="400" y="200" class="dggi17c-t">Source: neck. Perceived site: head.</text>
</svg>`
};
