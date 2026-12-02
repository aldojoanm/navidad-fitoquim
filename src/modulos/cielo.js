/* Cielo nocturno: estrellas que titilan y gotitas de rocío celeste que suben despacio.
   También estallidos y confeti con los colores de Fitoquim. */
import { reduce } from "./util.js";

const cv = document.getElementById("cielo");
const cx = cv.getContext("2d");
const cvC = document.getElementById("confeti");
const cxC = cvC.getContext("2d");
export const MARCA = ["143,222,239", "0,178,222", "0,93,169", "255,255,255", "255,207,90"];

let W = 0, H = 0, dpr = 1, estrellas = [], gotas = [], chispas = [], prev = 0;

function medir() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  for (const c of [cv, cvC]) { c.width = W * dpr; c.height = H * dpr; }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cxC.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = reduce ? 30 : Math.round(Math.min(90, (W * H) / 6000));
  estrellas = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: .4 + Math.random() * 1.3,
    f: Math.random() * 6.28, v: .01 + Math.random() * .03, oro: Math.random() < .12
  }));
  gotas = Array.from({ length: reduce ? 0 : 16 }, () => nuevaGota(true));
}
function nuevaGota(cualquiera) {
  return { x: Math.random() * W, y: cualquiera ? Math.random() * H : H + 10, r: 1.5 + Math.random() * 2.5, v: .15 + Math.random() * .35, o: Math.random() * 6.28 };
}

function cuadro(t) {
  const k = prev ? Math.min(3, (t - prev) / 16.67) : 1;
  prev = t;
  cx.clearRect(0, 0, W, H);
  for (const s of estrellas) {
    if (!reduce) s.f += s.v * k;
    const a = .25 + (Math.sin(s.f) + 1) * .3;
    cx.fillStyle = s.oro ? `rgba(255,207,90,${a})` : `rgba(220,244,252,${a})`;
    cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.283); cx.fill();
  }
  for (const g of gotas) {
    g.y -= g.v * k; g.o += .012 * k; g.x += Math.sin(g.o) * .3 * k;
    if (g.y < -10) Object.assign(g, nuevaGota(false));
    cx.fillStyle = "rgba(143,222,239,.22)";
    cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 6.283); cx.fill();
  }
  cxC.clearRect(0, 0, W, H);
  for (let i = chispas.length - 1; i >= 0; i--) {
    const p = chispas[i];
    p.vida -= k;
    p.vy += p.g * k; p.vx *= Math.pow(.985, k);
    p.x += p.vx * k; p.y += p.vy * k; p.rot += p.vr * k;
    const a = Math.max(0, p.vida / p.vida0);
    if (a <= 0 || p.y > H + 30) { chispas.splice(i, 1); continue; }
    cxC.fillStyle = `rgba(${p.c},${a})`;
    if (p.tira) {
      cxC.save(); cxC.translate(p.x, p.y); cxC.rotate(p.rot);
      cxC.fillRect(-p.r, -p.r * .35, p.r * 2, p.r * .7); cxC.restore();
    } else { cxC.beginPath(); cxC.arc(p.x, p.y, p.r, 0, 6.283); cxC.fill(); }
  }
  requestAnimationFrame(cuadro);
}

export function estallido(x, y, n = 60, fuerza = 7, colores = MARCA) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, s = 1.5 + Math.random() * fuerza;
    chispas.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, g: .16, r: 1.5 + Math.random() * 3.5,
      c: colores[i % colores.length], vida: 90, vida0: 90, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, tira: Math.random() > .5 });
  }
}

export function confeti() {
  if (reduce) return;
  for (let i = 0; i < 160; i++) {
    chispas.push({ x: Math.random() * W, y: -20 - Math.random() * H * .4, vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3,
      g: .05, r: 4 + Math.random() * 5, c: MARCA[i % MARCA.length], vida: 220, vida0: 220,
      rot: Math.random() * 6, vr: (Math.random() - .5) * .25, tira: Math.random() > .4 });
  }
}

export function iniciarCielo() {
  medir();
  addEventListener("resize", medir);
  requestAnimationFrame(cuadro);
}
