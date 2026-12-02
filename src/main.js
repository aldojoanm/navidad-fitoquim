/* Fitoquim · Cena de Navidad 2026 · "Fórmula Navidad"
   Recorrido con scroll (GSAP ScrollTrigger): el bidón se abre → las gotas forman una molécula
   con forma de árbol → la invitación entera es la etiqueta del producto. */
import "./modulos/musica.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { $, $$, DEMO, INV, reduce } from "./modulos/util.js";
import { estallido, iniciarCielo } from "./modulos/cielo.js";
import { iniciarPortada } from "./modulos/portada.js";
import { guirnaldaSVG, moleculaSVG } from "./modulos/molecula.js";
import { iniciarEtiqueta, prepararEtiqueta } from "./modulos/etiqueta.js";
import { iniciarAgenda } from "./modulos/agenda.js";
import { iniciarRsvp } from "./modulos/rsvp.js";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });
if (DEMO) { gsap.ticker.lagSmoothing(0); window.gsap = gsap; window.ScrollTrigger = ScrollTrigger; }

if (INV) {
  document.title = `${INV.primerNombre}, tu fórmula de Navidad · Fitoquim`;
  $("#heroSub").textContent = `${INV.primerNombre}, esta fórmula no funciona sin ti.`;
}

$("#molecula").innerHTML = moleculaSVG();
$("#guirnalda").innerHTML = guirnaldaSVG();
iniciarCielo();
prepararEtiqueta();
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

const atomos = $$(".atomo");
/* Cada gota cae desde arriba hasta su lugar; de abajo hacia arriba, como si se fuera llenando */
const orden = atomos.map((_, i) => i).reverse();
const caida = atomos.map((_, i) => ({ x: gsap.utils.random(-50, 50), y: -260 - i * 14 - gsap.utils.random(0, 60) }));

function alAbrir() {
  requestAnimationFrame(tonos);
  if (reduce) { gsap.set("#heroCierre", { autoAlpha: 1 }); iniciarEtiqueta(); return; }

  gsap.set(".molecula .enlace", { drawSVG: "0%" });
  gsap.set(".guia", { drawSVG: "0%" });
  gsap.set(".estrella-m", { scale: 0, transformOrigin: "50% 50%" });
  atomos.forEach((a, i) => gsap.set(a, { ...caida[i], scale: .45, opacity: 0 }));
  gsap.set(".detalle, .atomo-halo", { opacity: 0 });
  gsap.timeline({ delay: .1 })
    .from(".hero-logo", { opacity: 0, y: -12, duration: .6 })
    .from(".h-in", { y: 24, opacity: 0, duration: .7, ease: "power3.out", stagger: .08 }, "<.1")
    .to(".guia", { drawSVG: "100%", duration: 1.4, stagger: .03, ease: "power2.inOut" }, "<.3");
  setTimeout(montarScroll, 500);
}

function montarScroll() {
  const ir = (el, desde, hasta, pos = 0) => hero.fromTo(el, { ...desde }, { ...hasta, immediateRender: false, ease: hasta.ease || "none" }, pos);
  gsap.set("#heroCierre", { autoAlpha: 0 });
  const hero = gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "+=240%", pin: true, scrub: .6, anticipatePin: 1 } });
  const subir = -Math.min($(".hero-texto").offsetHeight * .75, innerHeight * .22);

  ir(".hero-texto", { y: 0, opacity: 1 }, { y: -120, opacity: 0, duration: .25 });
  ir(".hero-logo", { opacity: 1 }, { opacity: .25, duration: .2 });
  ir(".hero-bajar", { opacity: 1 }, { opacity: 0, duration: .1 });
  ir("#molecula", { y: 0, scale: 1 }, { y: subir, scale: 1.08, duration: .35, ease: "power2.inOut" });
  /* La maceta (anillo aromático) primero */
  ir(".anillo .enlace", { drawSVG: "0%" }, { drawSVG: "100%", duration: .2 }, .1);
  /* Las gotas caen y se vuelven esferas con su símbolo */
  orden.forEach((i, k) => {
    const t = .15 + k * .055;
    ir(atomos[i], { ...caida[i], scale: .45, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: .22, ease: "bounce.out" }, t);
    ir(atomos[i].querySelector(".detalle"), { opacity: 0 }, { opacity: 1, duration: .06 }, t + .17);
    ir(atomos[i].querySelector(".atomo-halo"), { opacity: 0 }, { opacity: .25, duration: .08 }, t + .17);
  });
  /* Los enlaces se dibujan como una guirnalda que sube */
  const enlaces = $$(".enlaces .enlace").reverse();
  enlaces.forEach((e, k) => ir(e, { drawSVG: "0%" }, { drawSVG: "100%", duration: .12 }, .55 + k * .02));
  ir(".guias", { opacity: 1 }, { opacity: 0, duration: .2 }, .7);
  ir(".enlace-estrella", { drawSVG: "0%" }, { drawSVG: "100%", duration: .08 }, 1);
  ir(".estrella-m", { scale: 0, rotation: -140 }, { scale: 1, rotation: 0, duration: .2, ease: "back.out(2.5)" }, 1.05);
  hero.call(() => {
    if (hero.scrollTrigger.direction < 0) return;
    const r = $(".estrella-m polygon").getBoundingClientRect();
    estallido(r.left + r.width / 2, r.top + r.height / 2, 60, 7, ["255,207,90", "255,255,255", "143,222,239"]);
  }, null, 1.1);
  ir("#heroCierre", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .25, ease: "power2.out" }, 1.15);
  hero.to({}, { duration: .45 });

  /* La estrella late y los adornos titilan una vez armado el árbol */
  gsap.to(".estrella-m circle", { scale: 1.25, opacity: .6, transformOrigin: "50% 50%", duration: 1.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  $$(".atomo-halo").forEach((h) => gsap.to(h, { attr: { r: 30 }, duration: gsap.utils.random(.9, 1.6), yoyo: true, repeat: -1, ease: "sine.inOut", delay: Math.random() }));

  iniciarEtiqueta();
  /* Pie: la cuerda se tiende, caen las esferas y se quedan meciéndose */
  const colgantes = $$(".colgante");
  gsap.set(".cuerda", { drawSVG: "0%" });
  gsap.set(colgantes, { y: -60, opacity: 0 });
  ScrollTrigger.create({
    trigger: "#pie", start: "top 85%", once: true,
    onEnter: () => {
      gsap.timeline()
        .to(".cuerda", { drawSVG: "100%", duration: 1, ease: "power2.inOut" })
        .to(colgantes, { y: 0, opacity: 1, duration: .9, stagger: .09, ease: "bounce.out" }, .3)
        .from(".pie-cuerpo > *", { y: 24, opacity: 0, stagger: .12, duration: .8, ease: "power3.out" }, .4);
      colgantes.forEach((g, i) => gsap.fromTo(g, { rotation: -5 }, {
        rotation: 5, svgOrigin: `${g.dataset.x} ${g.dataset.y}`, duration: 1.4 + (i % 3) * .3,
        yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.2 + i * .1
      }));
    }
  });
  ScrollTrigger.refresh();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => ScrollTrigger.refresh());
}
