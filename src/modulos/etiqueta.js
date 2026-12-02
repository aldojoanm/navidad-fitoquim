/* La etiqueta del producto: composición, recomendación del técnico, precauciones e instrucción
   especial (raspadita). La banda lateral con los colores de la marca avanza con el scroll. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { C } from "../config.js";
import { $, $$, INV, esc, reduce, store, vibrar } from "./util.js";
import { estallido } from "./cielo.js";
import { bip } from "./musica.js";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
const E = C.evento;

const ICONOS = {
  risa: '<circle cx="12" cy="12" r="9"/><path d="M8 10.2q1-1.6 2 0M14 10.2q1-1.6 2 0"/><path d="M7.5 13.5h9a4.5 4.5 0 0 1-9 0z"/>',
  plato: '<circle cx="12.5" cy="13" r="5.5"/><circle cx="12.5" cy="13" r="2.8"/><path d="M3.5 4v4.5a1.5 1.5 0 0 0 3 0V4M5 9.5V20M21 4c-1.6 1-2.2 3-2.2 6H21v10"/>',
  copa: '<path d="M7.5 3h9l-1 7a3.5 3.5 0 0 1-7 0z"/><path d="M12 13.5V20M8.5 21h7M9 7h6"/>',
  reloj: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 2M9 2.5h6M12 2.5V6"/>'
};

export function prepararEtiqueta() {
  $("#etProducto").textContent = C.producto.nombre;
  $("#etSub").textContent = C.producto.sub;
  $("#etLote").textContent = E.lote;
  $("#etUso").textContent = INV ? INV.nombre : "Todo el equipo Fitoquim";
  $("#etDosis").textContent = E.maxAcompanantes > 0
    ? `1 persona${INV ? " (tú)" : ""} + ${E.maxAcompanantes} acompañante${E.maxAcompanantes > 1 ? "s" : ""}`
    : "1 persona por invitación";

  $("#comp").innerHTML = C.composicion.map((c) => `
    <li class="comp-fila${c.valor ? "" : " cero"}">
      <span class="comp-item">${esc(c.item)}</span>
      <span class="comp-valor"><b data-v="${c.valor}">0</b> %</span>
      <span class="comp-barra"><i style="--v:${c.valor / 100}"></i></span>
    </li>`).join("");

  $("#notaTexto").textContent = INV ? INV.mensaje : C.mensajeGeneral;
  if (INV) $("#notaPara").textContent = `Para ${INV.primerNombre}`;

  $("#picto").innerHTML = C.precauciones.map((p) => `
    <li class="picto">
      <span class="picto-icono"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[p.icono] || ICONOS.risa}</svg></span>
      <b>${esc(p.titulo)}</b>
      <small>${esc(p.texto)}</small>
    </li>`).join("");

  $("#mision").textContent = INV ? INV.mision : C.misionGeneral;
  const aliados = C.aliados || [];
  if (aliados.length) $("#pieAliados").innerHTML = `Aplicación aérea con drones junto a nuestros aliados <b>${aliados.map(esc).join(" · ")}</b>`;
}

export function iniciarEtiqueta() {
  raspadita();
  if (reduce) {
    $$(".comp-valor b").forEach((b) => (b.textContent = b.dataset.v));
    gsap.set(".comp-barra i", { scaleX: (i, el) => +getComputedStyle(el).getPropertyValue("--v") });
    gsap.set(".banda-fill", { scaleY: 1 });
    return;
  }

  /* Cabecera de la etiqueta: marca, nombre del producto y datos entran uno tras otro.
     (No se mueve la etiqueta entera: desplazaría los disparadores de todo lo que lleva dentro.) */
  gsap.from(".et-cab > *", { y: 24, opacity: 0, stagger: .1, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".et-cab", start: "top 85%", once: true } });
  gsap.from(".et-meta > div", { opacity: 0, y: 10, stagger: .06, duration: .5, delay: .4, scrollTrigger: { trigger: ".et-cab", start: "top 85%", once: true } });
  /* Banda lateral = progreso de lectura */
  gsap.fromTo(".banda-fill", { scaleY: 0 }, {
    scaleY: 1, ease: "none",
    scrollTrigger: { trigger: ".etiqueta", start: "top 60%", end: "bottom bottom", scrub: true }
  });

  /* Títulos de sección: la barra azul se despliega */
  $$(".et-tit").forEach((t) => {
    gsap.from(t, { clipPath: "inset(0 100% 0 0)", duration: .7, ease: "power3.inOut", scrollTrigger: { trigger: t, start: "top 88%", once: true } });
  });

  /* Composición: barras y porcentajes */
  $$(".comp-fila").forEach((f, i) => {
    const barra = f.querySelector(".comp-barra i"), num = f.querySelector(".comp-valor b"), v = +num.dataset.v;
    const o = { n: 0 };
    gsap.timeline({ scrollTrigger: { trigger: f, start: "top 90%", once: true }, delay: i * .04 })
      .fromTo(barra, { scaleX: 0 }, { scaleX: v / 100, duration: 1.2, ease: "power3.out" })
      .to(o, { n: v, duration: 1.2, ease: "power3.out", onUpdate: () => (num.textContent = Math.round(o.n)) }, 0)
      .from(f.querySelector(".comp-item"), { x: -12, opacity: 0, duration: .5 }, 0);
  });

  /* Recomendación: las palabras se encienden al leer */
  const split = SplitText.create("#notaTexto", { type: "words" });
  gsap.fromTo(split.words, { opacity: .16 }, {
    opacity: 1, stagger: .1, ease: "none",
    scrollTrigger: { trigger: "#notaTexto", start: "top 80%", end: "bottom 45%", scrub: true }
  });

  /* Modo de uso */
  gsap.from(".dosis > div", { x: -16, opacity: 0, stagger: .08, duration: .6, ease: "power2.out", scrollTrigger: { trigger: ".dosis", start: "top 86%", once: true } });
  gsap.from("#cuenta > div", { y: 30, opacity: 0, stagger: .08, duration: .7, ease: "back.out(1.6)", scrollTrigger: { trigger: "#cuenta", start: "top 90%", once: true } });

  /* Precauciones: los pictogramas se dibujan */
  ScrollTrigger.create({
    trigger: "#picto", start: "top 82%", once: true,
    onEnter: () => gsap.timeline()
      .from(".picto", { y: 24, opacity: 0, stagger: .1, duration: .6, ease: "power3.out" })
      .fromTo(".picto svg > *", { drawSVG: "0%" }, { drawSVG: "100%", duration: .9, stagger: .05, ease: "power2.inOut" }, .15)
  });
}

/* Instrucción especial: se raspa con el dedo (o se revela con el botón) */
function raspadita() {
  const caja = $("#raspa"), cv = $("#raspaCanvas"), ctx = cv.getContext("2d"), btn = $("#raspaBtn");
  let listo = false, trazos = 0, ultimo = null, dpr = 1;

  if (store.get("raspada")) { revelar(false); return; }

  function pintar() {
    if (listo) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    const w = caja.clientWidth, h = caja.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#bfeaf5"); g.addColorStop(.5, "#8fdeef"); g.addColorStop(1, "#5cc8e4");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.25)";
    for (let i = 0; i < 260; i++) ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.05);
    ctx.fillStyle = "#005da9"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "800 20px Saira, sans-serif"; ctx.fillText("RASPA AQUÍ", 0, -8);
    ctx.font = "500 12px Saira, sans-serif"; ctx.fillStyle = "rgba(0,58,107,.75)"; ctx.fillText("y descubre tu misión", 0, 14);
    ctx.restore();
  }
  pintar();
  document.fonts?.ready.then(pintar);
  addEventListener("resize", () => { if (!listo) pintar(); });

  const punto = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function raspar(p) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 38;
    ctx.beginPath();
    if (ultimo) { ctx.moveTo(ultimo.x, ultimo.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    ctx.arc(p.x, p.y, 19, 0, 6.283); ctx.fill();
    ultimo = p;
    if (++trazos % 8 === 0) { vibrar(4); if (limpio() > .5) revelar(true); }
  }
  function limpio() {
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let vacio = 0, total = 0;
    for (let i = 3; i < d.length; i += 4 * 24) { total++; if (d[i] < 40) vacio++; }
    return vacio / total;
  }
  cv.addEventListener("pointerdown", (e) => { if (listo) return; cv.setPointerCapture(e.pointerId); ultimo = null; raspar(punto(e)); });
  cv.addEventListener("pointermove", (e) => { if (!listo && cv.hasPointerCapture(e.pointerId)) raspar(punto(e)); });
  cv.addEventListener("pointerup", () => (ultimo = null));
  btn.addEventListener("click", () => revelar(true));

  function revelar(animar) {
    if (listo) return;
    listo = true;
    store.set("raspada", true);
    caja.classList.add("revelada");
    btn.hidden = true;
    requestAnimationFrame(() => ScrollTrigger.refresh());
    if (!animar || reduce) { cv.remove(); return; }
    const r = caja.getBoundingClientRect();
    bip(1319); setTimeout(() => bip(1760), 110);
    estallido(r.left + r.width / 2, r.top + r.height / 2, 50, 6);
    gsap.timeline()
      .to(cv, { opacity: 0, scale: 1.06, duration: .5, ease: "power2.out", onComplete: () => cv.remove() })
      .from("#mision", { scale: .92, duration: .6, ease: "back.out(2)" }, 0);
  }
}
