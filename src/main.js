/* Fitoquim · Cena de Navidad 2026 · "Plan de vuelo"
   Recorrido con scroll (GSAP ScrollTrigger): despegue → árbol dibujado por el dron → checklist →
   torre de control → tarjeta de embarque → coordenadas → confirmación. */
import "./modulos/musica.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { C } from "./config.js";
import { $, $$, DEMO, INV, reduce } from "./modulos/util.js";
import { estallido, iniciarCielo } from "./modulos/cielo.js";
import { dronSVG, girarAspas, parpadear } from "./modulos/dron.js";
import { campoSVG } from "./modulos/arbol.js";
import { iniciarPortada } from "./modulos/portada.js";
import { iniciarChecklist, prepararChecklist } from "./modulos/checklist.js";
import { iniciarTorre, prepararTorre } from "./modulos/torre.js";
import { iniciarPlan, prepararPlan } from "./modulos/plan.js";
import { iniciarAgenda } from "./modulos/agenda.js";
import { iniciarRsvp } from "./modulos/rsvp.js";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });
if (DEMO) { gsap.ticker.lagSmoothing(0); window.gsap = gsap; window.ScrollTrigger = ScrollTrigger; }

if (INV) {
  document.title = `${INV.primerNombre}, prepárate para despegar · Navidad Fitoquim`;
  $("#heroSub").textContent = `${INV.primerNombre}, este vuelo es contigo.`;
}

/* Campo, ruta y drones */
const campo = campoSVG();
$("#campo").insertAdjacentHTML("afterbegin", campo.svg);
$("#dronHero").innerHTML = dronSVG({ clase: "dron-chico" });
$("#dronPie").innerHTML = dronSVG({ regalo: true });
const svgHero = $("#dronHero svg"), svgPie = $("#dronPie svg");
parpadear(svgHero); parpadear(svgPie);
girarAspas(svgHero, 4); girarAspas(svgPie, 4);
const aliados = C.aliados || [];
if (aliados.length) $("#pieAliados").innerHTML = `Volamos junto a nuestros aliados <b>${aliados.join(" · ")}</b>`;

iniciarCielo();
prepararChecklist();
prepararTorre();
prepararPlan();
iniciarAgenda();
iniciarRsvp();
iniciarPortada(alAbrir);

/* Sobre secciones oscuras: botón translúcido y cielo visible. Sobre claras: botón azul y sin cielo. */
function tonos() {
  const btn = $("#musicaBtn"), r = btn.getBoundingClientRect();
  const nocheEn = (x, y) => !!document.elementsFromPoint(x, y).find((e) => e.closest(".noche"));
  btn.classList.toggle("claro", !nocheEn(r.left + r.width / 2, r.bottom + 8));
  $("#cielo").style.opacity = nocheEn(innerWidth / 2, innerHeight * .5) || nocheEn(innerWidth / 2, innerHeight * .15) ? "1" : "0";
}
let rafTonos = 0;
addEventListener("scroll", () => { if (!rafTonos) rafTonos = requestAnimationFrame(() => { rafTonos = 0; tonos(); }); }, { passive: true });

const RUTA = "#rutaDron";
function ponerDron(p) {
  gsap.set("#dronHero", { motionPath: { path: RUTA, align: RUTA, alignOrigin: [.5, .5], start: p, end: p } });
}

function alAbrir() {
  requestAnimationFrame(tonos);
  ponerDron(0);
  if (reduce) {
    gsap.set([".ruta", ".ruta-halo"], { drawSVG: "100%" });
    gsap.set("#heroCierre", { autoAlpha: 1 });
    iniciarChecklist(); iniciarTorre(); iniciarPlan();
    return;
  }
  gsap.set([".ruta", ".ruta-halo"], { drawSVG: "0%" });
  gsap.set(".luces > g, .estrella", { scale: 0, transformOrigin: "50% 50%" });
  gsap.timeline({ delay: .15 })
    .from(".hero-logo", { opacity: 0, y: -12, duration: .6 })
    .from(".h-in", { y: 24, opacity: 0, duration: .7, ease: "power3.out", stagger: .08 }, "<.1")
    .from(".campo", { opacity: 0, y: 40, duration: 1, ease: "power3.out" }, "<.2")
    .fromTo(".ruta-guia", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, "<.2")
    .from(svgHero, { y: 260, scale: 2.2, opacity: 0, duration: 1.2, ease: "power3.out" }, "<");
  gsap.to(svgHero, { scale: 1.08, duration: 1.2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
  setTimeout(montarScroll, 600);
}

function montarScroll() {
  const ir = (el, desde, hasta, pos = 0) => hero.fromTo(el, { ...desde }, { ...hasta, immediateRender: false, ease: hasta.ease || "none" }, pos);
  gsap.set("#heroCierre", { autoAlpha: 0 });
  const hero = gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "+=280%", pin: true, scrub: .6, anticipatePin: 1 } });
  const subir = -Math.min($(".hero-texto").offsetHeight * .7, innerHeight * .2);

  ir(".hero-texto", { y: 0, opacity: 1 }, { y: -140, opacity: 0, duration: .25 });
  ir(".hero-logo", { opacity: 1 }, { opacity: 0, duration: .2 });
  ir(".hero-bajar", { opacity: 1 }, { opacity: 0, duration: .1 });
  ir("#campo", { y: 0, scale: 1 }, { y: subir, scale: 1.06, duration: .3, ease: "power2.inOut" });
  /* El vuelo: la ruta se pinta detrás del dron y cada luz se enciende cuando pasa */
  ir([".ruta", ".ruta-halo"], { drawSVG: "0%" }, { drawSVG: "100%", duration: 1 }, .25);
  hero.to("#dronHero", { motionPath: { path: RUTA, align: RUTA, alignOrigin: [.5, .5] }, duration: 1, ease: "none", immediateRender: false }, .25);
  $$(".luces > g").forEach((g, i) => ir(g, { scale: 0 }, { scale: 1, duration: .06, ease: "back.out(3)" }, .25 + campo.luces[i].t));
  /* Final: el dron sube, se enciende la estrella y aparece la frase */
  ir(svgHero, { y: 0, opacity: 1 }, { y: -700, opacity: 0, duration: .35, ease: "power2.in" }, 1.28);
  ir(".estrella", { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: .25, ease: "back.out(2.5)" }, 1.3);
  hero.call(() => {
    if (hero.scrollTrigger.direction < 0) return;
    const r = $(".estrella").getBoundingClientRect();
    estallido(r.left + r.width / 2, r.top + r.height / 2, 60, 7, ["255,207,90", "255,255,255", "143,222,239"]);
  }, null, 1.32);
  ir("#heroCierre", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .3, ease: "power2.out" }, 1.4);
  hero.to({}, { duration: .5 });

  iniciarChecklist();
  iniciarTorre();
  iniciarPlan();

  /* Franjas de la marca que se cruzan con el scroll */
  gsap.set(".franjas-sep i", { skewX: -24 });
  $$(".franjas-sep").forEach((sep) => {
    const inv = sep.classList.contains("invertida") ? -1 : 1;
    gsap.fromTo(sep.children, { xPercent: (i) => inv * (-24 - i * 10) }, {
      xPercent: (i) => inv * (24 + i * 10), ease: "none",
      scrollTrigger: { trigger: sep, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  /* Parallax general: data-vel > 0 baja más lento, < 0 sube más rápido */
  $$(".para[data-vel]").forEach((el) => {
    const v = +el.dataset.vel;
    gsap.fromTo(el, { y: v * 260 }, { y: -v * 260, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  $$(".cabecera").forEach((el) => {
    if (el.closest(".escena")) return;
    gsap.from(el, { opacity: 0, y: 24, duration: .8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });

  /* Coordenadas: la cuenta regresiva entra celda por celda */
  gsap.from("#cuenta > div", { y: 40, opacity: 0, stagger: .08, duration: .7, ease: "back.out(1.6)", scrollTrigger: { trigger: "#cuenta", start: "top 88%", once: true } });
  gsap.from(".ag-datos > div", { x: -20, opacity: 0, stagger: .1, duration: .6, ease: "power2.out", scrollTrigger: { trigger: ".ag-datos", start: "top 85%", once: true } });

  /* Pie: el dron llega con el regalo */
  gsap.set("#dronPie", { xPercent: -160, rotation: 12 });
  ScrollTrigger.create({
    trigger: "#pie", start: "top 75%", once: true,
    onEnter: () => gsap.timeline()
      .to("#dronPie", { xPercent: 0, rotation: 0, duration: 1.6, ease: "power3.out" })
      .from(".dron-regalo", { rotation: 18, svgOrigin: "0 20", duration: 1.6, ease: "elastic.out(1, .35)" }, "-=.6")
      .to("#dronPie", { y: -10, duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" })
  });

  ScrollTrigger.refresh();
}
