/* Hero: una molécula con forma de árbol de Navidad. Cada átomo es una esfera de adorno con su
   símbolo (los nutrientes del campo: N, P, K, Ca, Mg, S, Zn, Fe, Cu, B). Los enlaces son la guirnalda,
   un anillo aromático es la maceta y la estrella corona la fórmula. */

const COLOR = {
  cian: ["#7fe3f7", "#00b2de", "#00728f", "osc"],
  azul: ["#4f9be0", "#005da9", "#002f5c", "clr"],
  celeste: ["#ffffff", "#8fdeef", "#3fa9c6", "osc"],
  oro: ["#fff0b8", "#ffcf5a", "#c98a12", "osc"],
  blanco: ["#ffffff", "#e9f6fb", "#9cc3d4", "osc"]
};

export const ATOMOS = [
  { s: "N", x: 150, y: 98, c: "cian" },
  { s: "P", x: 113, y: 154, c: "oro" },
  { s: "K", x: 187, y: 154, c: "azul" },
  { s: "Ca", x: 76, y: 210, c: "azul" },
  { s: "Mg", x: 150, y: 210, c: "celeste" },
  { s: "S", x: 224, y: 210, c: "oro" },
  { s: "Zn", x: 40, y: 266, c: "celeste" },
  { s: "Fe", x: 113, y: 266, c: "cian" },
  { s: "Cu", x: 187, y: 266, c: "blanco" },
  { s: "B", x: 260, y: 266, c: "azul" }
];
/* [desde, hasta, enlace doble] */
const ENLACES = [
  [0, 1, 1], [0, 2, 0], [1, 2, 0], [1, 3, 0], [1, 4, 0], [2, 4, 0], [2, 5, 1], [3, 4, 0], [4, 5, 0],
  [3, 6, 1], [3, 7, 0], [4, 7, 0], [4, 8, 0], [5, 8, 0], [5, 9, 1], [6, 7, 0], [7, 8, 1], [8, 9, 0]
];
const R = 17;
const ANILLO = { x: 150, y: 336, r: 24 };

function linea(x1, y1, x2, y2, recorte = R + 3) {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  return [x1 + ux * recorte, y1 + uy * recorte, x2 - ux * recorte, y2 - uy * recorte, -uy, ux];
}

export function moleculaSVG() {
  const f = (n) => +n.toFixed(1);
  let enlaces = "";
  for (const [a, b, doble] of ENLACES) {
    const A = ATOMOS[a], B = ATOMOS[b];
    const [x1, y1, x2, y2, nx, ny] = linea(A.x, A.y, B.x, B.y);
    if (doble) {
      for (const k of [-3, 3]) enlaces += `<path class="enlace" d="M${f(x1 + nx * k)} ${f(y1 + ny * k)}L${f(x2 + nx * k)} ${f(y2 + ny * k)}"/>`;
    } else enlaces += `<path class="enlace" d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}"/>`;
  }
  /* Tronco: de Fe y Cu al anillo */
  const tope = { x: ANILLO.x, y: ANILLO.y - ANILLO.r };
  for (const i of [7, 8]) {
    const [x1, y1, x2, y2] = linea(ATOMOS[i].x, ATOMOS[i].y, tope.x, tope.y);
    enlaces += `<path class="enlace" d="M${f(x1)} ${f(y1)}L${f(x2 + (tope.x - x2) * .85)} ${f(y2 + (tope.y - y2) * .85)}"/>`;
  }
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (-90 + i * 60) * Math.PI / 180;
    return `${f(ANILLO.x + Math.cos(a) * ANILLO.r)} ${f(ANILLO.y + Math.sin(a) * ANILLO.r)}`;
  });
  const guia = enlaces.replaceAll('class="enlace"', 'class="guia"');

  const grads = Object.entries(COLOR).map(([k, [a, b, c]]) =>
    `<radialGradient id="m-${k}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join("");

  const atomos = ATOMOS.map((t) => `<g transform="translate(${t.x} ${t.y})"><g class="atomo">
    <circle class="atomo-halo" r="${R + 9}" fill="${COLOR[t.c][1]}"/>
    <circle r="${R}" fill="url(#m-${t.c})"/>
    <g class="detalle">
      <rect x="-4.5" y="${-R - 6}" width="9" height="7" rx="1.5" fill="#ffcf5a"/>
      <ellipse cx="-6" cy="-7" rx="5" ry="2.8" fill="rgba(255,255,255,.6)" transform="rotate(-35 -6 -7)"/>
      <text y="5" text-anchor="middle" class="sim ${COLOR[t.c][3]}">${t.s}</text>
    </g>
  </g></g>`).join("");

  return `<svg class="molecula" viewBox="0 0 300 380" role="img" aria-label="Molécula con forma de árbol de Navidad">
  <defs>${grads}
    <radialGradient id="m-luz"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="guias">${guia}<path class="guia" d="M${hex.join("L")}Z"/></g>
  <g class="enlaces">${enlaces}</g>
  <g class="anillo"><path class="enlace" d="M${hex.join("L")}Z"/><circle class="enlace" cx="${ANILLO.x}" cy="${ANILLO.y}" r="${ANILLO.r * .55}"/></g>
  <g class="atomos">${atomos}</g>
  <g class="estrella-m" transform="translate(150 38)">
    <circle r="34" fill="url(#m-luz)"/>
    <polygon fill="#ffcf5a" stroke="#fff0b8" stroke-width="1.5" stroke-linejoin="round"
      points="0,-20 5.6,-7 20,-6.2 9,3.3 12.4,17.6 0,9.6 -12.4,17.6 -9,3.3 -20,-6.2 -5.6,-7"/>
  </g>
  <path class="enlace enlace-estrella" d="M150 60L150 ${98 - R - 8}"/>
</svg>`;
}

/* Pie: guirnalda de esferas-átomo colgando de una cuerda curva */
export function guirnaldaSVG() {
  const f = (n) => +n.toFixed(1);
  const P0 = [-10, 12], P1 = [180, 86], P2 = [370, 12];
  const en = (t) => [0, 1].map((k) => (1 - t) ** 2 * P0[k] + 2 * (1 - t) * t * P1[k] + t ** 2 * P2[k]);
  const grads = Object.entries(COLOR).map(([k, [a, b, c]]) =>
    `<radialGradient id="g-${k}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join("");
  const bolas = [
    ["N", "cian", .1, 18], ["P", "oro", .23, 30], ["K", "azul", .36, 16], ["Ca", "celeste", .5, 34],
    ["Mg", "oro", .64, 18], ["Zn", "azul", .77, 28], ["Fe", "cian", .9, 14]
  ].map(([s, c, t, largo]) => {
    const [x, y] = en(t), r = 14;
    return `<g class="colgante" data-x="${f(x)}" data-y="${f(y)}">
      <path class="hilo" d="M${f(x)} ${f(y)}V${f(y + largo)}"/>
      <g transform="translate(${f(x)} ${f(y + largo + r + 4)})">
        <rect x="-4" y="${-r - 5}" width="8" height="6" rx="1.5" fill="#ffcf5a"/>
        <circle r="${r}" fill="url(#g-${c})"/>
        <ellipse cx="-5" cy="-6" rx="4" ry="2.3" fill="rgba(255,255,255,.6)" transform="rotate(-35 -5 -6)"/>
        <text y="4.5" text-anchor="middle" class="sim ${COLOR[c][3]}">${s}</text>
      </g>
    </g>`;
  }).join("");
  return `<svg class="guirnalda" viewBox="0 0 360 160" aria-hidden="true"><defs>${grads}</defs>
    <path class="cuerda" d="M${P0.join(" ")}Q${P1.join(" ")} ${P2.join(" ")}"/>${bolas}</svg>`;
}
