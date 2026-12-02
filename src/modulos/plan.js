/* 03 · Tu plan de vuelo (escena fijada): una tarjeta de embarque que gira con el scroll
   y muestra la misión del invitado. También se puede girar tocándola. */
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { C } from "../config.js";
import { $, INV, reduce } from "./util.js";
import { dronSVG } from "./dron.js";
import { bip } from "./musica.js";

gsap.registerPlugin(ScrollToPlugin);
const E = C.evento;

export function prepararPlan() {
  $("#pasajero").textContent = INV ? INV.nombre : "Equipo Fitoquim";
  $("#vueloN").textContent = E.vuelo;
  $("#planFecha").textContent = E.fechaCorta.replace(" de diciembre", " DIC");
  $("#planHora").textContent = E.hora;
  $("#planAsiento").textContent = String(INV ? INV.numero : 0).padStart(2, "0");
  $("#planMision").textContent = INV ? INV.mision : C.misionGeneral;
  $("#planDron").innerHTML = dronSVG();
}

export function iniciarPlan() {
  const carta = $("#tarjetaVuelo");
  if (reduce) { gsap.set(carta, { rotationY: 180 }); return; }

  gsap.from(".plan-escena", { y: 140, ease: "none", scrollTrigger: { trigger: "#plan", start: "top bottom", end: "top top", scrub: true } });
  let sono = false;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: "#plan", start: "top top", end: "+=160%", pin: true, scrub: .6, anticipatePin: 1 }
  })
    .fromTo("#planDron", { left: "12%" }, { left: "88%", duration: 1, ease: "power1.inOut" }, 0)
    .to(carta, { rotationX: 6, rotationZ: -2, y: -10, duration: .4, ease: "power1.out" }, .8)
    .call(() => { if (!sono) { sono = true; bip(1319); setTimeout(() => bip(1760), 120); } }, null, 1.2)
    .to(carta, { rotationY: 180, rotationX: 0, rotationZ: 0, y: 0, duration: 1, ease: "power2.inOut" }, 1.2)
    .to({}, { duration: .5 });

  /* Tocar la tarjeta la gira (lleva el scroll al final o al inicio de la escena) */
  const st = tl.scrollTrigger;
  const ir = () => {
    const destino = st.progress > .6 ? st.start + 2 : st.end - 2;
    gsap.to(window, { scrollTo: destino, duration: 1.6, ease: "power1.inOut" });
  };
  carta.addEventListener("click", ir);
  carta.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ir(); } });
}
