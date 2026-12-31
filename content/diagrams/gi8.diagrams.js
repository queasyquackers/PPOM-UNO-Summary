window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi8-thyroid-descent"] = {
  title: "Thyroid descent and where a thyroglossal cyst forms",
  caption: "The thyroid starts at the foramen cecum in the tongue base and descends in the midline to the anterior neck (moving dot). The dashed track is the duct, which normally obliterates; a persistent segment becomes a cyst. The lining depends on the level: stratified squamous near the tongue, pseudostratified columnar lower down (Slide 5). Surgery removes the cyst, the tract and part of the hyoid (Slide 6).",
  svg: `
<svg viewBox="0 0 620 300" role="img" aria-label="Midline track from the foramen cecum at the tongue base down past the hyoid bone to the thyroid in the anterior neck. An upper cyst on the track is labeled stratified squamous lining and a lower cyst is labeled pseudostratified columnar lining.">
  <style>
    .dggi8a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi8a-lbl { font-size: 14px; font-weight: 700; }
    .dggi8a-sub { font-size: 12px; fill: var(--dg-muted); }
    .dggi8a-track { stroke: var(--dg-muted); stroke-width: 2.5; stroke-dasharray: 5 5; }
    .dggi8a-hy { fill: var(--dg-panel); stroke: var(--dg-ink); stroke-width: 2; }
    .dggi8a-up { fill: var(--dg-warm); opacity: .85; }
    .dggi8a-low { fill: var(--dg-cool); opacity: .85; }
    .dggi8a-lead { stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi8a-move { fill: var(--dg-accent); animation: dggi8afall 6s ease-in-out infinite; }
    @keyframes dggi8afall { 0% { transform: translateY(0) } 70% { transform: translateY(196px) } 100% { transform: translateY(196px) } }
  </style>
  <rect x="210" y="14" width="200" height="38" rx="14" class="dggi8a-box"/>
  <text x="310" y="38" text-anchor="middle" class="dggi8a-lbl">Tongue base</text>
  <text x="200" y="38" text-anchor="end" class="dggi8a-sub">Start: foramen cecum</text>
  <line x1="310" y1="52" x2="310" y2="244" class="dggi8a-track"/>
  <circle cx="310" cy="92" r="15" class="dggi8a-up"/>
  <line x1="330" y1="92" x2="392" y2="92" class="dggi8a-lead"/>
  <text x="400" y="89" class="dggi8a-lbl">Cyst near the tongue</text>
  <text x="400" y="107" class="dggi8a-sub">Stratified squamous lining</text>
  <rect x="262" y="134" width="96" height="16" rx="8" class="dggi8a-hy"/>
  <text x="250" y="147" text-anchor="end" class="dggi8a-lbl">Hyoid bone</text>
  <circle cx="310" cy="192" r="15" class="dggi8a-low"/>
  <line x1="330" y1="192" x2="392" y2="192" class="dggi8a-lead"/>
  <text x="400" y="189" class="dggi8a-lbl">Lower cyst</text>
  <text x="400" y="207" class="dggi8a-sub">Pseudostratified columnar lining</text>
  <rect x="230" y="244" width="160" height="38" rx="16" class="dggi8a-box"/>
  <text x="310" y="268" text-anchor="middle" class="dggi8a-lbl">Thyroid gland</text>
  <text x="220" y="268" text-anchor="end" class="dggi8a-sub">End: midline anterior neck</text>
  <circle cx="310" cy="57" r="7" class="dggi8a-move"/>
</svg>`
};
window.LECTURE_DIAGRAMS["gi8-scc-pathways"] = {
  title: "Two routes to oropharyngeal squamous cell carcinoma",
  caption: "Top: the tobacco and alcohol route passes through a visible lesion (leukoplakia or erythroplakia) and dysplasia before a keratinizing cancer; progression is possible, not inevitable. Bottom: the HPV-16 route reaches a nonkeratinizing, p16-positive cancer without a readily identified precursor. Early detection is also hard because the oropharynx, unlike the cervix, is not easy to reach for cytologic screening (Slides 16, 17, 21, 22).",
  svg: `
<svg viewBox="0 0 640 270" role="img" aria-label="Top row: tobacco and alcohol lead to leukoplakia or erythroplakia with dysplasia, then may lead to keratinizing carcinoma with common distant metastasis and poor outcome. Bottom row: HPV 16 leads directly to nonkeratinizing p16 positive carcinoma with rare distant metastasis and good outcome.">
  <style>
    .dggi8b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi8b-w { stroke: var(--dg-warm); stroke-width: 2; }
    .dggi8b-c { stroke: var(--dg-cool); stroke-width: 2; }
    .dggi8b-lbl { font-size: 13px; font-weight: 700; }
    .dggi8b-sub { font-size: 11.5px; fill: var(--dg-muted); }
    .dggi8b-lw { stroke: var(--dg-warm); stroke-width: 3; }
    .dggi8b-lc { stroke: var(--dg-cool); stroke-width: 3; }
    .dggi8b-fw { fill: var(--dg-warm); }
    .dggi8b-fc { fill: var(--dg-cool); }
    .dggi8b-d1 { animation: dggi8bgo1 6s ease-in-out infinite; }
    .dggi8b-d2 { animation: dggi8bgo2 6s linear infinite; }
    @keyframes dggi8bgo1 { 0% { transform: translateX(0) } 25% { transform: translateX(44px) } 60% { transform: translateX(224px) } 90% { transform: translateX(268px) } 100% { transform: translateX(268px) } }
    @keyframes dggi8bgo2 { 0% { transform: translateX(0) } 60% { transform: translateX(268px) } 100% { transform: translateX(268px) } }
  </style>
  <rect x="10" y="30" width="130" height="66" rx="10" class="dggi8b-box dggi8b-w"/>
  <text x="75" y="60" text-anchor="middle" class="dggi8b-lbl">Tobacco, alcohol</text>
  <text x="75" y="79" text-anchor="middle" class="dggi8b-sub">about 20% of SCC</text>
  <line x1="144" y1="63" x2="184" y2="63" class="dggi8b-lw"/>
  <polygon points="182,56 196,63 182,70" class="dggi8b-fw"/>
  <rect x="200" y="30" width="166" height="66" rx="10" class="dggi8b-box dggi8b-w"/>
  <text x="283" y="54" text-anchor="middle" class="dggi8b-lbl">Leukoplakia or</text>
  <text x="283" y="70" text-anchor="middle" class="dggi8b-lbl">erythroplakia</text>
  <text x="283" y="87" text-anchor="middle" class="dggi8b-sub">dysplasia, may progress</text>
  <line x1="370" y1="63" x2="408" y2="63" class="dggi8b-lw" stroke-dasharray="6 4"/>
  <polygon points="406,56 420,63 406,70" class="dggi8b-fw"/>
  <rect x="424" y="24" width="206" height="78" rx="10" class="dggi8b-box dggi8b-w"/>
  <text x="527" y="43" text-anchor="middle" class="dggi8b-lbl">Keratinizing SCC</text>
  <text x="527" y="60" text-anchor="middle" class="dggi8b-sub">keratin whorls</text>
  <text x="527" y="76" text-anchor="middle" class="dggi8b-sub">distant spread common</text>
  <text x="527" y="92" text-anchor="middle" class="dggi8b-sub">poor outcome</text>
  <circle cx="148" cy="108" r="6" class="dggi8b-fw dggi8b-d1"/>
  <rect x="10" y="166" width="130" height="66" rx="10" class="dggi8b-box dggi8b-c"/>
  <text x="75" y="196" text-anchor="middle" class="dggi8b-lbl">HPV-16</text>
  <text x="75" y="215" text-anchor="middle" class="dggi8b-sub">about 80% of SCC</text>
  <line x1="144" y1="199" x2="408" y2="199" class="dggi8b-lc"/>
  <polygon points="406,192 420,199 406,206" class="dggi8b-fc"/>
  <text x="280" y="186" text-anchor="middle" class="dggi8b-sub">no readily identified precursor</text>
  <rect x="424" y="160" width="206" height="78" rx="10" class="dggi8b-box dggi8b-c"/>
  <text x="527" y="179" text-anchor="middle" class="dggi8b-lbl">Nonkeratinizing SCC, p16+</text>
  <text x="527" y="196" text-anchor="middle" class="dggi8b-sub">basaloid nests in lymphocytes</text>
  <text x="527" y="212" text-anchor="middle" class="dggi8b-sub">distant spread rare</text>
  <text x="527" y="228" text-anchor="middle" class="dggi8b-sub">good outcome</text>
  <circle cx="148" cy="214" r="6" class="dggi8b-fc dggi8b-d2"/>
</svg>`
};
