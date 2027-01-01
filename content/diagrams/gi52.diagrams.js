window.LECTURE_DIAGRAMS = window.LECTURE_DIAGRAMS || {};

window.LECTURE_DIAGRAMS["gi52-acid-alkali"] = {
  title: "Acid coagulates, alkali keeps going",
  caption: "Both panels show the esophageal wall from lumen to outer surface. Acid causes coagulation necrosis with an eschar, and the body buffers it well, so injury tends to stay shallower. Alkali liquefies tissue and is poorly buffered, so it passes from cell to cell and can cross the whole wall. Depths are schematic: a strong acid can also perforate, especially where it pools in the antrum.",
  svg: `<svg viewBox="0 0 640 270" role="img" aria-label="Two cross sections of the esophageal wall. On the left, acid forms an eschar in the mucosa and its spread tends to stop in the upper layers. On the right, alkali moves through mucosa, submucosa, muscle and the outer layer and perforates the wall.">
  <style>
    .dggi52a-lay { fill: var(--dg-panel); stroke: var(--dg-line); stroke-width: 1.5; }
    .dggi52a-t { font-size: 14px; font-weight: 700; text-anchor: middle; }
    .dggi52a-s { font-size: 12px; text-anchor: middle; }
    .dggi52a-l { font-size: 12px; text-anchor: middle; }
    .dggi52a-esch { fill: var(--dg-ink); opacity: .8; }
    .dggi52a-liq { fill: var(--dg-warm); opacity: .22; }
    .dggi52a-acid { fill: var(--dg-cool); animation: dggi52aacid 4s ease-out infinite; }
    .dggi52a-alk { fill: var(--dg-warm); animation: dggi52aalk 4s linear infinite; }
    .dggi52a-d2 { animation-delay: -1.3s; }
    .dggi52a-d3 { animation-delay: -2.6s; }
    .dggi52a-ac { stroke: var(--dg-cool); stroke-width: 3; fill: none; }
    .dggi52a-kc { stroke: var(--dg-warm); stroke-width: 3; fill: none; }
    @keyframes dggi52aacid { 0% { transform: translateY(0) } 60% { transform: translateY(40px); opacity: 1 } 100% { transform: translateY(40px); opacity: 0 } }
    @keyframes dggi52aalk { 0% { transform: translateY(0) } 90% { transform: translateY(168px); opacity: 1 } 100% { transform: translateY(176px); opacity: 0 } }
  </style>
  <text x="128" y="20" class="dggi52a-t">ACID</text>
  <text x="128" y="38" class="dggi52a-s">coagulation necrosis</text>
  <text x="512" y="20" class="dggi52a-t">ALKALI</text>
  <text x="512" y="38" class="dggi52a-s">liquefaction necrosis</text>
  <rect x="18" y="72" width="220" height="38" class="dggi52a-lay"/>
  <rect x="18" y="110" width="220" height="38" class="dggi52a-lay"/>
  <rect x="18" y="148" width="220" height="48" class="dggi52a-lay"/>
  <rect x="18" y="196" width="220" height="20" class="dggi52a-lay"/>
  <rect x="402" y="72" width="220" height="38" class="dggi52a-lay"/>
  <rect x="402" y="110" width="220" height="38" class="dggi52a-lay"/>
  <rect x="402" y="148" width="220" height="48" class="dggi52a-lay"/>
  <rect x="402" y="196" width="220" height="20" class="dggi52a-lay"/>
  <text x="320" y="62" class="dggi52a-s">lumen</text>
  <text x="320" y="96" class="dggi52a-l">mucosa</text>
  <text x="320" y="134" class="dggi52a-l">submucosa</text>
  <text x="320" y="176" class="dggi52a-l">muscle</text>
  <text x="320" y="211" class="dggi52a-l">outer surface</text>
  <rect x="68" y="72" width="120" height="16" rx="4" class="dggi52a-esch"/>
  <path d="M440 72 H584 L546 216 H478 Z" class="dggi52a-liq"/>
  <path d="M206 64 V124 m-6 -8 l6 9 l6 -9" class="dggi52a-ac"/>
  <path d="M604 64 V232 m-6 -8 l6 9 l6 -9" class="dggi52a-kc"/>
  <circle cx="92" cy="62" r="6" class="dggi52a-acid"/>
  <circle cx="128" cy="62" r="6" class="dggi52a-acid dggi52a-d2"/>
  <circle cx="164" cy="62" r="6" class="dggi52a-acid dggi52a-d3"/>
  <circle cx="488" cy="62" r="6" class="dggi52a-alk"/>
  <circle cx="512" cy="62" r="6" class="dggi52a-alk dggi52a-d2"/>
  <circle cx="536" cy="62" r="6" class="dggi52a-alk dggi52a-d3"/>
  <text x="128" y="238" class="dggi52a-s">eschar; acid is well buffered</text>
  <text x="128" y="256" class="dggi52a-s">usually shallower</text>
  <text x="500" y="252" class="dggi52a-s">poorly buffered: cell to cell, perforation</text>
</svg>`
};

window.LECTURE_DIAGRAMS["gi52-battery-path"] = {
  title: "Where the swallowed object is decides what you do",
  caption: "Follow an object from mouth to stool. In a child it lodges first at the cricopharyngeus; in an adult, at the lower esophagus, usually above a stricture. Anything impacted in the esophagus comes out, and a button battery there is an emergency because necrosis can occur within 6 hours. Past the pylorus most objects pass, but the duodenal sweep can stop objects over 6 cm and the ileocecal valve can collect sharp or irregular ones.",
  svg: `<svg viewBox="0 0 640 250" role="img" aria-label="A path from mouth through esophagus, stomach, pylorus, duodenal sweep and ileocecal valve to stool. Sticking points are marked at the cricopharyngeus, lower esophagus, duodenal sweep and ileocecal valve. Before the pylorus, in the esophagus, removal is required. After the pylorus, observation is possible.">
  <style>
    .dggi52b-eso { fill: none; stroke: var(--dg-warm); stroke-width: 22; opacity: .25; stroke-linecap: round; }
    .dggi52b-sto { fill: none; stroke: var(--dg-line); stroke-width: 22; stroke-linecap: round; }
    .dggi52b-bow { fill: none; stroke: var(--dg-good); stroke-width: 22; opacity: .25; stroke-linecap: round; }
    .dggi52b-obj { fill: var(--dg-accent); stroke: var(--dg-ink); stroke-width: 1.5; animation: dggi52bgo 9s linear infinite; }
    .dggi52b-mark { stroke: var(--dg-ink); stroke-width: 2.5; }
    .dggi52b-pyl { stroke: var(--dg-accent); stroke-width: 3; stroke-dasharray: 6 4; }
    .dggi52b-t { font-size: 13px; font-weight: 700; text-anchor: middle; }
    .dggi52b-s { font-size: 11.5px; text-anchor: middle; }
    @keyframes dggi52bgo {
      0% { transform: translateX(0) } 12% { transform: translateX(62px) } 24% { transform: translateX(62px) }
      36% { transform: translateX(172px) } 46% { transform: translateX(172px) } 62% { transform: translateX(352px) }
      72% { transform: translateX(352px) } 84% { transform: translateX(472px) } 90% { transform: translateX(472px) } 100% { transform: translateX(580px) }
    }
  </style>
  <path d="M30 120 H210" class="dggi52b-eso"/>
  <path d="M232 120 H300" class="dggi52b-sto"/>
  <path d="M326 120 H612" class="dggi52b-bow"/>
  <line x1="92" y1="100" x2="92" y2="140" class="dggi52b-mark"/>
  <line x1="202" y1="100" x2="202" y2="140" class="dggi52b-mark"/>
  <line x1="313" y1="52" x2="313" y2="192" class="dggi52b-pyl"/>
  <line x1="382" y1="100" x2="382" y2="140" class="dggi52b-mark"/>
  <line x1="502" y1="100" x2="502" y2="140" class="dggi52b-mark"/>
  <circle cx="30" cy="120" r="9" class="dggi52b-obj"/>
  <text x="92" y="74" class="dggi52b-s">cricopharyngeus</text>
  <text x="92" y="90" class="dggi52b-s">(child)</text>
  <text x="202" y="74" class="dggi52b-s">lower esophagus</text>
  <text x="202" y="90" class="dggi52b-s">(adult)</text>
  <text x="266" y="156" class="dggi52b-s">stomach</text>
  <text x="313" y="44" class="dggi52b-t">PYLORUS</text>
  <text x="392" y="74" class="dggi52b-s">duodenal sweep</text>
  <text x="392" y="90" class="dggi52b-s">over 6 cm</text>
  <text x="510" y="74" class="dggi52b-s">ileocecal valve</text>
  <text x="510" y="90" class="dggi52b-s">sharp, irregular</text>
  <text x="604" y="156" class="dggi52b-s">stool</text>
  <text x="130" y="184" class="dggi52b-t">Impacted here: remove</text>
  <text x="130" y="202" class="dggi52b-s">battery = immediate endoscopy</text>
  <text x="130" y="219" class="dggi52b-s">necrosis within 6 hours</text>
  <text x="470" y="184" class="dggi52b-t">Past here: may observe</text>
  <text x="470" y="202" class="dggi52b-s">follow-up in 24 hours, serial films,</text>
  <text x="470" y="219" class="dggi52b-s">check the stool</text>
</svg>`
};
