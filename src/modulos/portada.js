/* Portada: el dron espera en la pista. «Iniciar vuelo» hace la cuenta 3·2·1, los motores aceleran,
   el dron despega y las tres franjas de la marca barren la pantalla hacia la invitación. */
import { gsap } from "gsap";
import { $, INV, reduce, vibrar } from "./util.js";
import { dronSVG, girarAspas, parpadear } from "./dron.js";
import { arrancarMusica, bip, despegue } from "./musica.js";

export function iniciarPortada(alAbrir) {
  const portada = $("#portada"), cont = $("#dronPortada");
  cont.insertAdjacentHTML("afterbegin", dronSVG({ regalo: true }));
  const svg = cont.querySelector("svg");
  const aspas = girarAspas(svg, 1.2);
  gsap.set("#franjas i", { xPercent: -130, skewX: -24 });
  gsap.set("#franjas", { opacity: 1 });
  parpadear(svg);
  if (INV) $("#portadaPara").innerHTML = `Invitación para <b>${INV.primerNombre}</b>`;

  const intro = gsap.timeline({ delay: .15 })
    .from(".portada-logo", { y: -16, opacity: 0, duration: .7, ease: "power3.out" })
    .from(svg, { y: -260, scale: .6, rotation: -20, duration: 1.4, ease: "power3.out" }, "<.1")
    .from(".portada-sombra", { scale: .3, opacity: 0, duration: 1.4, ease: "power3.out" }, "<")
    .from(".portada-texto > *", { y: 22, opacity: 0, duration: .7, stagger: .08, ease: "power3.out" }, "-=.8");
  const flotar = gsap.to(svg, { y: -10, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.5 });
  gsap.to(".portada-sombra", { scale: .9, opacity: .5, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.5 });

  let abierta = false;
  $("#abrir").addEventListener("click", () => {
    if (abierta) return;
    abierta = true;
    vibrar(20);
    arrancarMusica();
    intro.progress(1);
    if (reduce) { fin(); return; }

    despegue(2.4);
    flotar.kill();
    const cuenta = $("#cuentaAtras");
    const tl = gsap.timeline();
    tl.to(".portada-texto", { opacity: 0, y: 20, duration: .3 })
      .to(aspas, { timeScale: 7, duration: 1.3, ease: "power2.in" }, 0);
    ["3", "2", "1"].forEach((n, i) => {
      tl.call(() => { cuenta.textContent = n; bip(i === 2 ? 1760 : 1175, .1); }, null, .15 + i * .38)
        .fromTo(cuenta, { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: .2, ease: "power2.out" }, .15 + i * .38)
        .to(cuenta, { opacity: 0, duration: .15 }, .4 + i * .38);
    });
    tl.to(svg, { y: 14, scale: .96, duration: .35, ease: "power2.inOut" }, .9)
      .to(svg, { y: -innerHeight, scale: 1.8, duration: .9, ease: "power3.in" }, 1.3)
      .to(".portada-sombra", { scale: .2, opacity: 0, duration: .6 }, 1.3)
      .to(".portada-logo", { opacity: 0, y: -20, duration: .4 }, 1.3)
      .fromTo("#franjas i", { xPercent: -130 }, { xPercent: 0, duration: .55, stagger: .08, ease: "power3.in" }, 1.75)
      .call(fin, null, 2.5)
      .to("#franjas i", { xPercent: 130, duration: .6, stagger: .08, ease: "power3.out" }, 2.55);
  });

  function fin() {
    aspas.forEach((a) => a.kill());
    portada.remove();
    document.body.classList.remove("bloqueado");
    $("#inv").hidden = false;
    scrollTo(0, 0);
    alAbrir();
  }
}
