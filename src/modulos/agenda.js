/* 04 · Coordenadas: datos, cuenta regresiva, mapa y calendario (Google o .ics). */
import { gsap } from "gsap";
import { C } from "../config.js";
import { $, $$, FIN, INICIO, INV, reduce, toast } from "./util.js";

const E = C.evento;
const z = (n) => String(n).padStart(2, "0");
const utc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function iniciarAgenda() {
  $("#agFecha").textContent = `${E.diaSemana} ${E.fechaCorta}`;
  $("#agHora").textContent = `${E.hora} h`;
  $("#agLugar").textContent = E.lugar;
  $("#agDir").textContent = E.direccion;
  $("#bannerFecha").textContent = `${E.diaSemana.slice(0, 3)} ${E.fechaCorta.replace(" de diciembre", " dic")} · ${E.hora}`;
  $("#btnMapa").href = E.mapa;

  /* Cuenta regresiva */
  const celdas = Object.fromEntries($$("#cuenta b").map((b) => [b.dataset.u, b]));
  function tick() {
    let s = Math.max(0, Math.floor((INICIO - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    for (const k in v) {
      const t = z(v[k]);
      if (celdas[k].textContent !== t) {
        celdas[k].textContent = t;
        if (!reduce && k !== "d") gsap.fromTo(celdas[k], { yPercent: -35, opacity: .2 }, { yPercent: 0, opacity: 1, duration: .35, ease: "power2.out" });
      }
    }
  }
  tick();
  setInterval(tick, 1000);

  /* Calendario */
  const titulo = `${E.titulo} ${E.organizador}`;
  const detalle = `${INV ? INV.mision + "\n\n" : ""}Ubicación: ${E.mapa}`;
  const g = new URL("https://calendar.google.com/calendar/render");
  g.searchParams.set("action", "TEMPLATE");
  g.searchParams.set("text", titulo);
  g.searchParams.set("dates", `${utc(INICIO)}/${utc(FIN)}`);
  g.searchParams.set("details", detalle);
  g.searchParams.set("location", `${E.lugar}, ${E.direccion}`);
  $("#btnGoogle").href = g.toString();

  const btn = $("#btnAgendar"), op = $("#agendarOpciones");
  btn.addEventListener("click", () => {
    const abrir = op.hidden;
    op.hidden = !abrir;
    btn.setAttribute("aria-expanded", String(abrir));
    if (abrir && !reduce) gsap.from(op.children, { y: -8, opacity: 0, duration: .35, stagger: .06, ease: "power2.out" });
  });

  $("#btnIcs").addEventListener("click", () => {
    const esc = (s) => s.replace(/[,;\\]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fitoquim//Cena de Navidad 2026//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT", `UID:cena-navidad-2026-${INV ? INV.id : "equipo"}@fitoquim`, `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(INICIO)}`, `DTEND:${utc(FIN)}`, `SUMMARY:${esc(titulo)}`, `DESCRIPTION:${esc(detalle)}`,
      `LOCATION:${esc(E.lugar + ", " + E.direccion)}`,
      "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", `DESCRIPTION:${esc(titulo)}`, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "cena-navidad-fitoquim.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Evento descargado. Ábrelo para agregarlo a tu calendario.");
  });
}
