/* 05 · Confirma tu despegue. Se envía deslizando el dron hasta el final (o tocándolo / Enter).
   Envía JSON por POST a C.evento.rsvpEndpoint (si está configurado) y siempre guarda la respuesta en el celular. */
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { C } from "../config.js";
import { $, ENDPOINT, INV, reduce, store, toast, vibrar } from "./util.js";
import { bip, despegue } from "./musica.js";
import { confeti } from "./cielo.js";
import { marcarConfirmado } from "./checklist.js";

gsap.registerPlugin(Draggable, DrawSVGPlugin);
const MAX = C.evento.maxAcompanantes ?? 1;

export function iniciarRsvp() {
  const form = $("#rsvpForm"), listo = $("#listo"), fondo = $("#segFondo");
  const campoAcomp = $("#campoAcomp"), out = $("#acomp"), menos = $("#menos"), mas = $("#mas");
  const mensaje = $("#mensaje"), pista = $("#deslizar"), pulgar = $("#pulgar"), pistaTexto = $("#deslizarTexto");
  let acomp = 0, enviando = false;

  if (INV) $("#rsvpTitulo").textContent = `${INV.primerNombre}, ¿despegamos juntos?`;
  if (MAX <= 0) campoAcomp.remove();

  const asiste = () => form.querySelector("input[name=asiste]:checked").value === "si";

  function pintarSegmento(animar = true) {
    const si = asiste();
    gsap.to(fondo, { xPercent: si ? 0 : 100, backgroundColor: si ? "#005da9" : "#5d7286", duration: animar && !reduce ? .45 : 0, ease: "power3.out" });
    pistaTexto.textContent = si ? "Desliza para confirmar" : "Desliza para enviar";
    $("#mensajeLabel").firstChild.textContent = si ? "Algo que debamos saber " : "Déjanos un mensaje ";
    mensaje.placeholder = si ? "Restricciones alimentarias, una canción, un saludo…" : "Te vamos a extrañar. ¿Unas palabras para el equipo?";
    if (campoAcomp.isConnected) {
      const v = { height: si ? "auto" : 0, opacity: si ? 1 : 0, marginBottom: si ? 0 : -20 };
      if (animar && !reduce) gsap.to(campoAcomp, { ...v, duration: .4, ease: "power2.inOut" });
      else gsap.set(campoAcomp, v);
    }
  }
  form.addEventListener("change", (e) => { if (e.target.name === "asiste") { vibrar(6); pintarSegmento(); } });

  function pintarContador() {
    out.textContent = acomp;
    menos.disabled = acomp <= 0;
    mas.disabled = acomp >= MAX;
    if (!reduce) gsap.fromTo(out, { scale: 1.35 }, { scale: 1, duration: .4, ease: "back.out(3)" });
  }
  menos.addEventListener("click", () => { if (acomp > 0) { acomp--; pintarContador(); } });
  mas.addEventListener("click", () => { if (acomp < MAX) { acomp++; pintarContador(); } });

  /* Deslizador: arrastrar el dron hasta el final envía la respuesta */
  const recorrido = () => pista.clientWidth - pulgar.offsetWidth - 12;
  const pintarPista = () => pista.style.setProperty("--p", Math.max(0, Math.min(1, gsap.getProperty(pulgar, "x") / recorrido())));
  const volver = () => gsap.to(pulgar, { x: 0, duration: .4, ease: "back.out(2)", onUpdate: pintarPista });
  const drag = Draggable.create(pulgar, {
    type: "x", bounds: { minX: 0, maxX: 10000 },
    onPress() { this.applyBounds({ minX: 0, maxX: recorrido() }); },
    onDrag: pintarPista,
    onRelease() { if (this.x > recorrido() * .85) llegar(); else volver(); },
    onClick() { llegar(); }
  })[0];
  pulgar.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); llegar(); } });
  function llegar() {
    if (enviando) return;
    gsap.to(pulgar, { x: recorrido(), duration: .35, ease: "power2.out", onUpdate: pintarPista, onComplete: () => form.requestSubmit() });
  }

  function mostrarListo(r, animar) {
    const si = r.asiste === "si";
    const nombre = INV ? INV.primerNombre : "";
    listo.classList.toggle("no", !si);
    $("#listoTitulo").textContent = si ? `¡Despegue confirmado${nombre ? ", " + nombre : ""}!` : `Gracias por avisar${nombre ? ", " + nombre : ""}`;
    $("#listoTexto").textContent = si
      ? `Tu lugar está reservado${r.acompanantes ? " para ti y una persona más" : ""}. ${C.evento.diaSemana} ${C.evento.fechaCorta}, ${C.evento.hora}.`
      : "Te vamos a extrañar en la mesa. Si cambias de planes, aquí mismo puedes actualizar tu respuesta.";
    form.hidden = true;
    listo.hidden = false;
    marcarConfirmado(si);
    if (!animar || reduce) return;
    gsap.timeline()
      .from(listo, { y: 20, opacity: 0, duration: .5, ease: "power3.out" })
      .fromTo(".listo-check circle", { drawSVG: "0%" }, { drawSVG: "100%", duration: .7, ease: "power2.inOut" }, "<.1")
      .fromTo(".listo-check path", { drawSVG: "0%" }, { drawSVG: "100%", duration: .4, ease: "power2.out" }, "-=.15")
      .from(listo.querySelectorAll("h3, p, button"), { y: 10, opacity: 0, duration: .45, stagger: .07 }, "-=.2");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (enviando) return;
    enviando = true;
    drag.disable();
    const r = {
      id: INV ? INV.id : "general",
      nombre: INV ? INV.nombre : "Invitado sin enlace personal",
      asiste: asiste() ? "si" : "no",
      acompanantes: asiste() ? acomp : 0,
      mensaje: mensaje.value.trim(),
      enviadoEl: new Date().toISOString()
    };
    pistaTexto.textContent = "Enviando…";
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
        if (!res.ok) throw new Error(res.status);
      }
      store.set("rsvp", r);
      vibrar([20, 50, 30]);
      mostrarListo(r, true);
      if (r.asiste === "si") { despegue(1.6); setTimeout(confeti, 250); } else bip(880);
    } catch {
      toast("No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      enviando = false;
      drag.enable();
      gsap.set(pulgar, { x: 0 }); pintarPista();
      pintarSegmento(false);
    }
  });

  $("#cambiar").addEventListener("click", () => {
    listo.hidden = true;
    form.hidden = false;
    if (!reduce) gsap.from(form, { y: 16, opacity: 0, duration: .45, ease: "power3.out" });
  });

  const previa = store.get("rsvp");
  if (previa) {
    form.querySelector(`input[value=${previa.asiste === "si" ? "si" : "no"}]`).checked = true;
    acomp = Math.min(MAX, previa.acompanantes || 0);
    mensaje.value = previa.mensaje || "";
    mostrarListo(previa, false);
  }
  pintarSegmento(false);
  out.textContent = acomp;
  menos.disabled = acomp <= 0;
  mas.disabled = acomp >= MAX;
}
