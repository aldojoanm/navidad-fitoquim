/* El campo visto desde arriba y la ruta de pulverización del dron:
   pasadas de ida y vuelta (como un vuelo real) que, juntas, dibujan un árbol de Navidad. */

const W = 360, H = 450;
const TIERS = [
  { y0: 92, y1: 170, a0: 10, a1: 62 },
  { y0: 160, y1: 262, a0: 30, a1: 100 },
  { y0: 250, y1: 362, a0: 46, a1: 138 }
];
const PASO = 15;
const COLORES = ["#ffcf5a", "#8fdeef", "#ffffff", "#ff5a5f", "#ffcf5a", "#00b2de"];

/* Vértices de la ruta + luces en los extremos de cada pasada */
function ruta() {
  const pts = [{ x: W / 2, y: 70 }];
  const luces = [];
  let izq = true;
  TIERS.forEach((t) => {
    for (let y = t.y0; y <= t.y1; y += PASO) {
      const a = t.a0 + (t.a1 - t.a0) * ((y - t.y0) / (t.y1 - t.y0));
      const xa = W / 2 + (izq ? -a : a), xb = W / 2 + (izq ? a : -a);
      pts.push({ x: xa, y }, { x: xb, y });
      luces.push({ i: pts.length - 1, x: xb, y });
      izq = !izq;
    }
  });
  /* Tronco: tres pasadas cortas */
  for (let y = 372; y <= 402; y += 15) {
    const xa = W / 2 + (izq ? -16 : 16), xb = W / 2 + (izq ? 16 : -16);
    pts.push({ x: xa, y }, { x: xb, y });
    izq = !izq;
  }
  /* Distancia acumulada para saber en qué momento del vuelo se enciende cada luz */
  const acum = [0];
  for (let i = 1; i < pts.length; i++) acum.push(acum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const total = acum[acum.length - 1];
  luces.forEach((l, k) => { l.t = acum[l.i] / total; l.c = COLORES[k % COLORES.length]; });
  return { pts, luces };
}

export function campoSVG() {
  const { pts, luces } = ruta();
  const d = "M" + pts.map((p) => `${p.x.toFixed(1)} ${p.y}`).join("L");
  const surcos = Array.from({ length: Math.ceil(W / 14) + 1 }, (_, i) => `<line x1="${i * 14}" y1="0" x2="${i * 14}" y2="${H}" />`).join("");
  const star = (r1, r2) => Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? r2 : r1, a = -Math.PI / 2 + i * Math.PI / 5;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  const svg = `<svg class="campo" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs>
      <radialGradient id="campoLuz" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#0a3f74"/><stop offset="1" stop-color="#03213f" stop-opacity="0"/></radialGradient>
      <filter id="brillo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#campoLuz)" />
    <g class="surcos" stroke="#8fdeef" stroke-opacity=".1" stroke-width="2">${surcos}</g>
    <path class="ruta-guia" d="${d}" fill="none" stroke="#8fdeef" stroke-opacity=".14" stroke-width="1.2" stroke-dasharray="3 6" />
    <path class="ruta-halo" d="${d}" fill="none" stroke="#00b2de" stroke-opacity=".45" stroke-width="10" stroke-linejoin="round" filter="url(#brillo)" />
    <path class="ruta" id="rutaDron" d="${d}" fill="none" stroke="#8fdeef" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" />
    <g class="luces">${luces.map((l) => `<g transform="translate(${l.x.toFixed(1)} ${l.y})"><circle class="luz" r="5" fill="${l.c}" /><circle class="luz-halo" r="12" fill="${l.c}" opacity=".35" filter="url(#brillo)" /></g>`).join("")}</g>
    <g class="estrella" transform="translate(${W / 2} 62)">
      <polygon points="${star(30, 13)}" fill="#ffcf5a" opacity=".45" filter="url(#brillo)" />
      <polygon points="${star(22, 9.5)}" fill="#ffcf5a" />
    </g>
  </svg>`;
  return { svg, luces };
}
