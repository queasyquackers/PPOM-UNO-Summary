window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};
window.LECTURE_DIAGRAMS["gi26-tube-angle"] = {
  title: "Infant and adult eustachian tubes",
  caption: "The adult tube is wider and angles more inferiorly, so middle ear fluid runs down to the pharynx. The infant tube is narrower and less inclined, so congestion stops the fluid and it stays in the middle ear. Angles and widths are schematic, not measured (Slide 6).",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Two panels. In the infant, a narrow, nearly level tube is blocked by congestion and fluid stays in the middle ear. In the adult, a wider tube slopes down to the pharynx and fluid drains.">
  <style>
    .dggi26a-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi26a-h { font-size: 15px; font-weight: 700; text-anchor: middle; }
    .dggi26a-t { font-size: 12.5px; text-anchor: middle; }
    .dggi26a-wallN { fill: none; stroke: var(--dg-accent); stroke-width: 18; }
    .dggi26a-lumN { fill: none; stroke: var(--dg-surface); stroke-width: 11; }
    .dggi26a-wallW { fill: none; stroke: var(--dg-accent); stroke-width: 32; }
    .dggi26a-lumW { fill: none; stroke: var(--dg-surface); stroke-width: 24; }
    .dggi26a-plug { fill: var(--dg-warm); }
    .dggi26a-fluid { fill: var(--dg-cool); }
    .dggi26a-s1 { fill: var(--dg-cool); animation: dggi26astuck 2.4s ease-in-out infinite; }
    .dggi26a-d1 { fill: var(--dg-cool); animation: dggi26adrain 2.6s linear infinite; }
    .dggi26a-d2 { fill: var(--dg-cool); animation: dggi26adrain 2.6s linear infinite 1.3s; }
    @keyframes dggi26astuck { 0%,100% { transform: translate(0,0) } 50% { transform: translate(22px,3px) } }
    @keyframes dggi26adrain { from { transform: translate(0,0) } to { transform: translate(112px,84px) } }
  </style>
  <text x="155" y="22" class="dggi26a-h">Infant</text>
  <text x="485" y="22" class="dggi26a-h">Adult</text>
  <path d="M 95 98 L 220 114" class="dggi26a-wallN"/><path d="M 92 97.6 L 223 114.4" class="dggi26a-lumN"/>
  <rect x="15" y="55" width="84" height="84" rx="12" class="dggi26a-box"/>
  <rect x="21" y="92" width="72" height="41" rx="8" class="dggi26a-fluid"/>
  <text x="57" y="80" class="dggi26a-t">Middle ear</text>
  <rect x="216" y="70" width="80" height="150" rx="12" class="dggi26a-box"/><text x="256" y="175" class="dggi26a-t">Pharynx</text>
  <circle cx="110" cy="100" r="5" class="dggi26a-s1"/>
  <ellipse cx="158" cy="106" rx="14" ry="8" class="dggi26a-plug"/><text x="158" y="80" class="dggi26a-t">congestion</text>
  <text x="155" y="246" class="dggi26a-t">Narrower, less inclined: fluid is trapped</text>
  <path d="M 409 90 L 564 206" class="dggi26a-wallW"/><path d="M 406 87.8 L 567 208.2" class="dggi26a-lumW"/>
  <rect x="345" y="55" width="84" height="84" rx="12" class="dggi26a-box"/><text x="387" y="100" class="dggi26a-t">Middle ear</text>
  <rect x="546" y="70" width="80" height="150" rx="12" class="dggi26a-box"/><text x="586" y="110" class="dggi26a-t">Pharynx</text>
  <circle cx="436" cy="110" r="6" class="dggi26a-d1"/><circle cx="436" cy="110" r="6" class="dggi26a-d2"/>
  <path d="M 440 160 L 490 197" stroke="var(--dg-good)" stroke-width="3" fill="none"/><polygon points="502,206 484,203 494,190" fill="var(--dg-good)"/>
  <text x="485" y="246" class="dggi26a-t">Wider, more inferior angle: fluid drains</text>
</svg>`
};
window.LECTURE_DIAGRAMS["gi26-lymph-path"] = {
  title: "Ear lymph must cross the thoracic inlet",
  caption: "Lymph from the ear passes the nodes around the ear and the cervical lymphatics, then crosses the thoracic inlet to reach the lymphatic ducts and veins. The inlet is the gateway, so treating it supports flow from everything upstream. Diaphragm motion and a gentle thoracic pump also help move lymph (Slides 7, 22).",
  svg: `<svg viewBox="0 0 650 210" role="img" aria-label="Lymph flows from the ear to the preauricular and postauricular nodes, the superficial then deep cervical lymphatics, the thoracic inlet, and finally the thoracic and right lymphatic ducts and the veins. The thoracic inlet is highlighted as the gateway.">
  <style>
    .dggi26b-box { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi26b-key { fill: var(--dg-panel); stroke: var(--dg-warm); stroke-width: 3; }
    .dggi26b-h { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi26b-t { font-size: 12px; text-anchor: middle; }
    .dggi26b-flow { fill: none; stroke: var(--dg-good); stroke-width: 4; stroke-dasharray: 8 5; animation: dggi26bflow 1.2s linear infinite; }
    .dggi26b-hd { fill: var(--dg-good); }
    .dggi26b-help { fill: none; stroke: var(--dg-accent); stroke-width: 2.5; }
    .dggi26b-hh { fill: var(--dg-accent); }
    @keyframes dggi26bflow { from { stroke-dashoffset: 39 } to { stroke-dashoffset: 0 } }
  </style>
  <rect x="8" y="35" width="62" height="74" rx="10" class="dggi26b-box"/><text x="39" y="77" class="dggi26b-h">Ear</text>
  <path d="M 72 72 L 92 72" class="dggi26b-flow"/><polygon points="103,72 90,65 90,79" class="dggi26b-hd"/>
  <rect x="106" y="35" width="112" height="74" rx="10" class="dggi26b-box"/><text x="162" y="62" class="dggi26b-h">Nodes at the ear</text><text x="162" y="81" class="dggi26b-t">preauricular,</text><text x="162" y="97" class="dggi26b-t">postauricular</text>
  <path d="M 220 72 L 240 72" class="dggi26b-flow"/><polygon points="251,72 238,65 238,79" class="dggi26b-hd"/>
  <rect x="254" y="35" width="112" height="74" rx="10" class="dggi26b-box"/><text x="310" y="62" class="dggi26b-h">Cervical chain</text><text x="310" y="81" class="dggi26b-t">superficial,</text><text x="310" y="97" class="dggi26b-t">then deep</text>
  <path d="M 368 72 L 388 72" class="dggi26b-flow"/><polygon points="399,72 386,65 386,79" class="dggi26b-hd"/>
  <rect x="402" y="25" width="100" height="94" rx="10" class="dggi26b-key"/><text x="452" y="62" class="dggi26b-h">Thoracic inlet</text><text x="452" y="83" class="dggi26b-t">the gateway</text>
  <path d="M 504 72 L 522 72" class="dggi26b-flow"/><polygon points="533,72 520,65 520,79" class="dggi26b-hd"/>
  <rect x="536" y="35" width="106" height="74" rx="10" class="dggi26b-box"/><text x="589" y="62" class="dggi26b-h">Lymphatic ducts</text><text x="589" y="81" class="dggi26b-t">thoracic, right;</text><text x="589" y="97" class="dggi26b-t">then veins</text>
  <path d="M 452 158 L 452 136" class="dggi26b-help"/><polygon points="452,123 445,137 459,137" class="dggi26b-hh"/>
  <text x="452" y="175" class="dggi26b-h">MFR or BLT opens the inlet</text>
  <text x="452" y="194" class="dggi26b-t">Diaphragm motion and gentle thoracic pump help flow</text>
</svg>`
};
