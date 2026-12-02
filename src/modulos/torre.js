/* 02 · Torre de control: el mensaje personal llega como una transmisión de radio.
   Las letras aparecen con el scroll y las barras de la onda se mueven mientras se ve. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { C } from "../config.js";
import { $, INV, reduce } from "./util.js";

export function prepararTorre() {
  $("#torreTitulo").textContent = INV ? `Mensaje para ${INV.primerNombre}` : "Mensaje para todo el equipo";
  $("#torreDestino").textContent = INV ? INV.primerNombre : "Equipo";
  $("#torreTexto").textContent = INV ? INV.mensaje : C.mensajeGeneral;
  $("#onda").innerHTML = Array.from({ length: 32 }, () => "<i></i>").join("");
}

export function iniciarTorre() {
  const barras = [...document.querySelectorAll("#onda i")];
  if (reduce) return;
  const onda = gsap.to(barras, {
    scaleY: () => .15 + Math.random() * .85, duration: .18, ease: "none",
    repeat: -1, repeatRefresh: true, stagger: { each: .02, from: "center" }, paused: true
  });
  ScrollTrigger.create({ trigger: "#torre", start: "top bottom", end: "bottom top", onToggle: (st) => st.isActive ? onda.play() : onda.pause() });

  const split = SplitText.create("#torreTexto", { type: "words,chars" });
  gsap.fromTo(split.chars, { opacity: 0 }, {
    opacity: 1, stagger: .02, ease: "none",
    scrollTrigger: { trigger: "#torreTexto", start: "top 78%", end: "bottom 50%", scrub: true }
  });
  gsap.from(".torre-firma", { opacity: 0, y: 12, duration: .6, scrollTrigger: { trigger: ".torre-firma", start: "top 88%", once: true } });
}
