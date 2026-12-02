/* Dron agrícola visto desde arriba (cuatro brazos, tanque y luces de navegación roja y verde).
   Las aspas tienen la clase .aspa para hacerlas girar con GSAP. */
import { gsap } from "gsap";

let n = 0;
export function dronSVG({ clase = "", regalo = false } = {}) {
  const k = ++n;
  const rotor = (x, y) => `
    <g transform="translate(${x} ${y})">
      <circle r="35" class="dron-disco" />
      <g class="aspa"><rect x="-33" y="-3" width="66" height="6" rx="3" /><rect x="-3" y="-33" width="6" height="66" rx="3" opacity=".35" /></g>
      <circle r="6.5" class="dron-motor" />
    </g>`;
  return `<svg class="dron ${clase}" viewBox="-110 -110 220 ${regalo ? 330 : 220}" aria-hidden="true">
    <defs>
      <linearGradient id="dCuerpo${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe3ee"/></linearGradient>
      <radialGradient id="dTanque${k}" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#8fdeef"/><stop offset="1" stop-color="#00b2de"/></radialGradient>
    </defs>
    ${regalo ? `<g class="dron-regalo">
      <line x1="0" y1="20" x2="0" y2="150" stroke="#cfe3ee" stroke-width="2" />
      <g transform="translate(0 182)">
        <rect x="-34" y="-30" width="68" height="60" rx="6" fill="#ffffff" />
        <rect x="-34" y="-30" width="68" height="16" rx="4" fill="#e9f5fa" />
        <rect x="-6" y="-30" width="12" height="60" fill="#00b2de" />
        <path d="M0 -30c-14-20-32-14-22-2 6 6 16 4 22 2zm0 0c14-20 32-14 22-2-6 6-16 4-22 2z" fill="#005da9" />
      </g>
    </g>` : ""}
    <g class="dron-brazos" stroke="#dfeaf2" stroke-width="10" stroke-linecap="round">
      <line x1="-14" y1="-14" x2="-62" y2="-62" /><line x1="14" y1="-14" x2="62" y2="-62" />
      <line x1="-14" y1="14" x2="-62" y2="62" /><line x1="14" y1="14" x2="62" y2="62" />
    </g>
    ${rotor(-62, -62)}${rotor(62, -62)}${rotor(-62, 62)}${rotor(62, 62)}
    <rect x="-27" y="-36" width="54" height="72" rx="16" fill="url(#dCuerpo${k})" />
    <rect x="-27" y="10" width="54" height="9" fill="#005da9" />
    <circle cy="-8" r="15" fill="url(#dTanque${k})" />
    <circle cy="-8" r="5" fill="#ffffff" opacity=".7" />
    <circle cx="-20" cy="-30" r="4.5" class="dron-luz luz-roja" />
    <circle cx="20" cy="-30" r="4.5" class="dron-luz luz-verde" />
  </svg>`;
}

/* Hace girar las aspas; devuelve los tweens para cambiarles la velocidad */
export function girarAspas(svg, vueltasPorSeg = 2) {
  return [...svg.querySelectorAll(".aspa")].map((a, i) =>
    gsap.to(a, { rotation: i % 2 ? -360 : 360, svgOrigin: "0 0", duration: 1 / vueltasPorSeg, ease: "none", repeat: -1 }));
}

/* Luces de navegación que parpadean */
export function parpadear(svg) {
  gsap.to(svg.querySelectorAll(".dron-luz"), { opacity: .25, duration: .5, repeat: -1, yoyo: true, ease: "steps(1)", stagger: .25 });
}
