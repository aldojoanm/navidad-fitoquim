/* Portada: un bidón de Fitoquim con la etiqueta "Fórmula Navidad" a nombre del invitado.
   «Abrir la fórmula» desenrosca la tapa, el bidón se inclina, cae el chorro y tres olas
   con los colores de la marca suben y llenan la pantalla hasta entrar a la invitación. */
import { gsap } from "gsap";
import { $, $$, INV, esc, reduce, vibrar } from "./util.js";
import { arrancarMusica, bip, verter } from "./musica.js";

function bidonSVG(para) {
  return `<svg class="bidon-svg" viewBox="0 0 200 250" aria-hidden="true">
  <defs>
    <linearGradient id="bCuerpo" x1="0" x2="1">
      <stop offset="0" stop-color="#003a6b"/><stop offset=".18" stop-color="#0a6fc2"/>
      <stop offset=".55" stop-color="#005da9"/><stop offset="1" stop-color="#002a52"/>
    </linearGradient>
    <linearGradient id="bTapa" x1="0" x2="1">
      <stop offset="0" stop-color="#008fb5"/><stop offset=".4" stop-color="#3fd0f2"/><stop offset="1" stop-color="#0087ad"/>
    </linearGradient>
    <clipPath id="bEtq"><rect x="38" y="88" width="124" height="134" rx="6"/></clipPath>
  </defs>
  <path d="M116 66V36q0-12 12-12h30q12 0 12 12v30" fill="none" stroke="#004a88" stroke-width="13"/>
  <rect class="bidon-cuello" x="42" y="42" width="34" height="26" rx="3" fill="#00427c"/>
  <rect x="22" y="60" width="156" height="180" rx="16" fill="url(#bCuerpo)"/>
  <path d="M30 86v130M170 86v130" stroke="rgba(255,255,255,.12)" stroke-width="3" stroke-linecap="round"/>
  <rect x="38" y="88" width="124" height="134" rx="6" fill="#fff"/>
  <rect x="38" y="88" width="124" height="28" rx="6" fill="#005da9"/>
  <rect x="38" y="104" width="124" height="12" fill="#005da9"/>
  <image href="/assets/fito-palabra.png" x="52" y="96" width="96" height="9.5"/>
  <text x="100" y="136" text-anchor="middle" class="b-kicker">CONCENTRADO DE CELEBRACIÓN</text>
  <text x="100" y="159" text-anchor="middle" class="b-nombre">FÓRMULA</text>
  <text x="100" y="181" text-anchor="middle" class="b-nombre b-azul">NAVIDAD</text>
  <text x="100" y="199" text-anchor="middle" class="b-para">Para: ${esc(para)}</text>
  <rect x="38" y="208" width="42" height="14" fill="#8fdeef"/>
  <rect x="80" y="208" width="41" height="14" fill="#00b2de"/>
  <rect x="121" y="208" width="41" height="14" fill="#005da9"/>
  <g clip-path="url(#bEtq)"><g transform="skewX(-20)"><rect class="bidon-brillo" x="60" y="80" width="22" height="150" fill="rgba(255,255,255,.55)"/></g></g>
  <circle class="bidon-boca" cx="43" cy="44" r="1" fill="none"/>
  <g class="bidon-tapa">
    <rect x="36" y="22" width="46" height="24" rx="4" fill="url(#bTapa)"/>
    <path d="M44 25v18M51 25v18M58 25v18M65 25v18M72 25v18" stroke="rgba(0,42,82,.28)" stroke-width="2"/>
  </g>
</svg>`;
}

export function iniciarPortada(alAbrir) {
  const portada = $("#portada"), cont = $("#bidon");
  cont.insertAdjacentHTML("afterbegin", bidonSVG(INV ? INV.primerNombre : "todo el equipo"));
  const svg = cont.querySelector("svg");
  if (INV) $("#portadaPara").innerHTML = `Preparada para <b>${esc(INV.primerNombre)}</b>`;
  gsap.set("#marea", { autoAlpha: 1 });
  gsap.set(".ola", { yPercent: 105 });
  moverOlas();

  const intro = gsap.timeline({ delay: .15 })
    .from(".portada-logo", { y: -16, opacity: 0, duration: .7, ease: "power3.out" })
    .from(svg, { y: 120, rotation: 8, opacity: 0, duration: 1.1, ease: "back.out(1.4)" }, "<.1")
    .from(".bidon-sombra", { scale: .3, opacity: 0, duration: 1, ease: "power3.out" }, "<.2")
    /* fromTo con valores explícitos: el botón tiene transición CSS y un .from lo dejaba invisible */
    .fromTo(".portada-texto > *", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .08, ease: "power3.out", clearProps: "transform,opacity" }, "-=.7")
    .add(() => $("#abrir").classList.add("latir"));
  /* El bidón se mece; un brillo cruza la etiqueta de vez en cuando */
  const vaiven = gsap.to(svg, { rotation: -2, transformOrigin: "50% 100%", duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.4 });
  const brillo = gsap.fromTo(".bidon-brillo", { x: -90 }, { x: 190, duration: 1.3, ease: "power2.inOut", repeat: -1, repeatDelay: 2.4, delay: 1.6 });

  let abierta = false;
  /* Se abre con el botón o tocando el bidón */
  $("#abrir").addEventListener("click", abrir);
  cont.addEventListener("click", abrir);
  function abrir() {
    if (abierta) return;
    abierta = true;
    vibrar(20);
    arrancarMusica();
    intro.progress(1);
    if (reduce) { fin(); return; }
    vaiven.kill(); brillo.kill();

    const tapa = svg.querySelector(".bidon-tapa");
    const tl = gsap.timeline();
    tl.to(".portada-texto", { opacity: 0, y: 20, duration: .3 })
      .to(svg, { rotation: 0, duration: .3 }, 0);
    /* Desenroscar: tres giros cortos con su clic, y la tapa salta */
    [0, 1, 2].forEach((i) => {
      tl.call(() => { bip(2600 - i * 300, .03); vibrar(8); }, null, .3 + i * .22)
        .to(tapa, { rotation: -14, y: -2 * (i + 1), svgOrigin: "59 34", duration: .1, ease: "power2.out" }, .3 + i * .22)
        .to(tapa, { rotation: 0, svgOrigin: "59 34", duration: .1, ease: "power2.in" }, .4 + i * .22);
    });
    tl.to(tapa, { x: -70, y: -150, rotation: -260, opacity: 0, svgOrigin: "59 34", duration: .7, ease: "power2.out" }, 1)
      /* Se inclina y cae el chorro */
      .to(svg, { rotation: -52, x: 50, y: 10, transformOrigin: "50% 60%", duration: .7, ease: "power2.inOut" }, 1.05)
      .to(".bidon-sombra", { scaleX: .7, x: 30, opacity: .4, duration: .7 }, 1.05)
      .to(".portada-logo", { opacity: 0, y: -20, duration: .4 }, 1.05)
      .call(chorro, null, 1.6)
      .to(".ola", { yPercent: 0, duration: 1, stagger: .14, ease: "power2.inOut" }, 1.95)
      .call(fin, null, 3.2)
      .to(".ola", { yPercent: -110, duration: .9, stagger: .1, ease: "power2.in" }, 3.25)
      .set("#marea", { autoAlpha: 0 });
  }

  /* El chorro sale de la boca del bidón (ya inclinado) y cae recto hasta el piso */
  function chorro() {
    verter(2);
    const r = svg.querySelector(".bidon-boca").getBoundingClientRect();
    const c = $("#chorro"), x = r.left + r.width / 2, y = r.top + r.height / 2;
    gsap.set(c, { left: x, top: y, height: 0, autoAlpha: 1 });
    gsap.to(c, { height: innerHeight - y + 20, duration: .4, ease: "power2.in" });
    gsap.to(c, { autoAlpha: 0, duration: .3, delay: 1.4 });
  }

  function fin() {
    portada.remove();
    document.body.classList.remove("bloqueado");
    $("#inv").hidden = false;
    scrollTo(0, 0);
    alAbrir();
  }
}

/* Olas: ondulación continua de las crestas */
function moverOlas() {
  if (reduce) return;
  $$(".ola svg").forEach((s, i) => gsap.to(s, { xPercent: -50, duration: 2.2 + i * .5, ease: "none", repeat: -1 }));
}
