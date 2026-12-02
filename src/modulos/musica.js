/* "Jingle Bells" (James Lord Pierpont, 1857, dominio público) sintetizado con Web Audio:
   melodía de campanas brillantes, bajo de polca y cascabeles.
   Si config.musica.archivo tiene un MP3, se usa ese archivo.
   También los efectos: motores del dron, bip del checklist y despegue. */
import { C } from "../config.js";
import { $ } from "./util.js";

const VOL = Math.max(0, Math.min(1, C.musica?.volumen ?? .5));
const F = (n) => 440 * Math.pow(2, (n - 69) / 12);
const NOTA = { C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79 };
/* Estribillo en Do, en corcheas */
const L1 = [["E5",2],["E5",2],["E5",4],["E5",2],["E5",2],["E5",4],["E5",2],["G5",2],["C5",3],["D5",1],["E5",8]];
const L2 = [["F5",2],["F5",2],["F5",3],["F5",1],["F5",2],["E5",2],["E5",2],["E5",1],["E5",1],["E5",2],["D5",2],["D5",2],["E5",2],["D5",4],["G5",4]];
const L4 = [["F5",2],["F5",2],["F5",3],["F5",1],["F5",2],["E5",2],["E5",2],["E5",1],["E5",1],["G5",2],["G5",2],["F5",2],["D5",2],["C5",8]];
const MELODIA = [...L1, ...L2, ...L1, ...L4];
/* Un acorde por compás (8 corcheas) */
const BAJO = ["C","C","C","C","F","C","G","G","C","C","C","C","F","C","G","C"];
const RAIZ = { C: [48, 55], F: [53, 48], G: [55, 50] };
const CORCHEA = .17;
const TOTAL = 16 * 8 * CORCHEA;

let ctx, master, timer, sonando = false, proximo = 0, audio = null;
if (C.musica?.archivo) { audio = new Audio(C.musica.archivo); audio.preload = "auto"; audio.loop = true; audio.volume = VOL; }

function init() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp).connect(ctx.destination);
}
function ruido(seg) {
  const len = Math.floor(ctx.sampleRate * seg), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}
let BUF_RUIDO;
function campana(freq, t, vel, dur, destino) {
  const g = ctx.createGain(); g.connect(destino);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(.16 * vel, t + .006);
  g.gain.exponentialRampToValueAtTime(.0005, t + dur + .35);
  [[1, "triangle", 1], [2, "sine", .35], [3.01, "sine", .12]].forEach(([m, tipo, a]) => {
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = tipo; o.frequency.value = freq * m; og.gain.value = a;
    o.connect(og).connect(g); o.start(t); o.stop(t + dur + .4);
  });
}
function bajo(freq, t) {
  const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
  o.type = "sawtooth"; o.frequency.value = freq; lp.type = "lowpass"; lp.frequency.value = 520;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + CORCHEA * 1.8);
  o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t + CORCHEA * 2);
}
function cascabel(t, a = .05) {
  const s = ctx.createBufferSource(); s.buffer = BUF_RUIDO;
  const bp = ctx.createBiquadFilter(); bp.type = "highpass"; bp.frequency.value = 7000;
  const g = ctx.createGain(); g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(.0005, t + .09);
  s.connect(bp).connect(g).connect(master); s.start(t); s.stop(t + .1);
}
function programar(inicio) {
  let t = inicio;
  MELODIA.forEach(([n, d]) => { campana(F(NOTA[n]), t, .9, d * CORCHEA, master); t += d * CORCHEA; });
  BAJO.forEach((a, c) => {
    const t0 = inicio + c * 8 * CORCHEA;
    for (let b = 0; b < 4; b++) bajo(F(RAIZ[a][b % 2]), t0 + b * 2 * CORCHEA);
  });
  for (let i = 0; i < 16 * 8; i++) cascabel(inicio + i * CORCHEA, i % 2 ? .025 : .05);
}
function bucle() {
  if (!sonando) return;
  if (ctx.currentTime > proximo - 1.5) { programar(proximo); proximo += TOTAL; }
  timer = setTimeout(bucle, 400);
}

async function play() {
  try {
    if (audio) { await audio.play(); sonando = true; return true; }
    if (!ctx) init();
    if (ctx.state !== "running") await ctx.resume();
    if (!BUF_RUIDO) BUF_RUIDO = ruido(.12);
    if (!sonando) {
      sonando = true;
      if (proximo < ctx.currentTime) proximo = ctx.currentTime + .2;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(VOL, ctx.currentTime + 1);
      bucle();
    }
    return true;
  } catch { return false; }
}
function pause() {
  if (audio) { audio.pause(); sonando = false; return; }
  if (!ctx || !sonando) return;
  sonando = false; clearTimeout(timer);
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + .5);
  setTimeout(() => { if (!sonando) { try { master.disconnect(); } catch {} ctx.close(); ctx = null; proximo = 0; BUF_RUIDO = null; } }, 600);
}

/* Efectos: usan un contexto propio para sonar aunque la música esté apagada */
let fx;
function efx() {
  if (!fx) fx = new (window.AudioContext || window.webkitAudioContext)();
  if (fx.state !== "running") fx.resume();
  return fx;
}
/* Motores del dron que aceleran y se van */
export function despegue(seg = 2.6) {
  try {
    const a = efx(), t = a.currentTime + .02;
    const out = a.createGain(); out.connect(a.destination);
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.22, t + .5);
    out.gain.setValueAtTime(.22, t + seg * .6); out.gain.exponentialRampToValueAtTime(.001, t + seg);
    const lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(2400, t + seg * .7);
    lp.connect(out);
    [1, 1.5, 2.02].forEach((m) => {
      const o = a.createOscillator(); o.type = "sawtooth";
      o.frequency.setValueAtTime(38 * m, t); o.frequency.exponentialRampToValueAtTime(150 * m, t + seg * .75);
      const g = a.createGain(); g.gain.value = .25 / m; o.connect(g).connect(lp); o.start(t); o.stop(t + seg + .1);
    });
    const len = a.sampleRate * seg, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = buf;
    const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(3000, t + seg * .7);
    const gn = a.createGain(); gn.gain.value = .5; s.connect(bp).connect(gn).connect(lp); s.start(t);
  } catch {}
}
/* Bip corto de instrumento */
export function bip(freq = 1760, dur = .08) {
  try {
    const a = efx(), t = a.currentTime + .01;
    const o = a.createOscillator(), g = a.createGain();
    o.type = "square"; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .005); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  } catch {}
}

const btn = $("#musicaBtn");
function pintar() {
  btn.setAttribute("aria-pressed", String(sonando));
  btn.setAttribute("aria-label", sonando ? "Pausar música" : "Activar música");
}
btn.addEventListener("click", async () => { if (sonando) pause(); else await play(); pintar(); });

/* Al iniciar el vuelo siempre suena. Si el navegador la bloquea, arranca con el siguiente toque. */
export async function arrancarMusica() {
  const ok = await play(); pintar();
  if (ok) return;
  const reintentar = async (e) => {
    if (e.target.closest && e.target.closest("#musicaBtn")) return;
    if (await play()) { pintar(); removeEventListener("pointerdown", reintentar); }
  };
  addEventListener("pointerdown", reintentar);
}
