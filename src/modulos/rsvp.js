/* Autorización de uso (confirmación). Al enviar, cae un sello "CONFIRMADO" sobre la etiqueta.
   Envía JSON por POST a C.evento.rsvpEndpoint (si está configurado) y siempre guarda la respuesta en el celular. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { C } from "../config.js";
import { $, ENDPOINT, INV, reduce, store, toast, vibrar } from "./util.js";
import { bip, golpe } from "./musica.js";
import { confeti } from "./cielo.js";

const MAX = C.evento.maxAcompanantes ?? 1;

export function iniciarRsvp() {
  const form = $("#rsvpForm"), listo = $("#listo"), fondo = $("#segFondo");
  const campoAcomp = $("#campoAcomp"), out = $("#acomp"), menos = $("#menos"), mas = $("#mas");
  const mensaje = $("#mensaje"), enviar = $("#enviar"), enviarTexto = $("#enviarTexto");
  let acomp = 0, enviando = false;

  if (INV) $("#rsvpPregunta").textContent = `${INV.primerNombre}, ¿autorizas tu asistencia?`;
  if (MAX <= 0) campoAcomp.remove();

  const asiste = () => form.querySelector("input[name=asiste]:checked").value === "si";

  function pintarSegmento(animar = true) {
    const si = asiste();
    gsap.to(fondo, { xPercent: si ? 0 : 100, backgroundColor: si ? "#005da9" : "#5d7286", duration: animar && !reduce ? .45 : 0, ease: "power3.out" });
    enviarTexto.textContent = si ? "Firmar y confirmar" : "Enviar respuesta";
    $("#mensajeLabel").firstChild.textContent = si ? "Observaciones " : "Déjanos un mensaje ";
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

  function mostrarListo(r, animar) {
    const si = r.asiste === "si";
    const nombre = INV ? INV.primerNombre : "";
    listo.classList.toggle("no", !si);
    $("#selloTexto").textContent = si ? "Confirmado" : "Recibido";
    $("#listoTitulo").textContent = si ? `¡Uso autorizado${nombre ? ", " + nombre : ""}!` : `Gracias por avisar${nombre ? ", " + nombre : ""}`;
    $("#listoTexto").textContent = si
      ? `Tu lugar está reservado${r.acompanantes ? " para ti y una persona más" : ""}. ${C.evento.diaSemana} ${C.evento.fechaCorta}, ${C.evento.hora}.`
      : "Te vamos a extrañar en la mesa. Si cambias de planes, aquí mismo puedes actualizar tu respuesta.";
    form.hidden = true;
    listo.hidden = false;
    requestAnimationFrame(() => ScrollTrigger.refresh());
    if (!animar || reduce) return;
    gsap.timeline()
      .from(listo, { y: 16, opacity: 0, duration: .4, ease: "power3.out" })
      .fromTo("#sello", { scale: 2.6, rotation: 8, opacity: 0 }, { scale: 1, rotation: -10, opacity: 1, duration: .32, ease: "power4.in" }, .15)
      .call(() => { golpe(); vibrar(40); }, null, .45)
      .fromTo(listo, { x: -4 }, { x: 0, duration: .3, ease: "elastic.out(1.2, .3)" }, .47)
      .from(listo.querySelectorAll("h3, p, button"), { y: 10, opacity: 0, duration: .45, stagger: .07 }, .6);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (enviando) return;
    enviando = true;
    enviar.disabled = true;
    const r = {
      id: INV ? INV.id : "general",
      nombre: INV ? INV.nombre : "Invitado sin enlace personal",
      asiste: asiste() ? "si" : "no",
      acompanantes: asiste() ? acomp : 0,
      mensaje: mensaje.value.trim(),
      enviadoEl: new Date().toISOString()
    };
    enviarTexto.textContent = "Enviando…";
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
        if (!res.ok) throw new Error(res.status);
      }
      store.set("rsvp", r);
      mostrarListo(r, true);
      if (r.asiste === "si") setTimeout(confeti, 550); else bip(880);
    } catch {
      toast("No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      enviando = false;
      enviar.disabled = false;
      pintarSegmento(false);
    }
  });

  $("#cambiar").addEventListener("click", () => {
    listo.hidden = true;
    form.hidden = false;
    requestAnimationFrame(() => ScrollTrigger.refresh());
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
