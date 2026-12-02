/* 01 · Checklist de despegue (escena fijada). Cada tramo de scroll marca un ítem,
   el indicador sube y suena un bip. El último queda pendiente: falta la confirmación del invitado. */
import { gsap } from "gsap";
import { C } from "../config.js";
import { $, esc, reduce, store } from "./util.js";
import { bip } from "./musica.js";

const R = 54, LARGO = 2 * Math.PI * R;

export function prepararChecklist() {
  $("#lista").innerHTML = C.checklist.map((c, i) => `
    <li class="item${c.pendiente ? " pendiente" : ""}">
      <span class="caja"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span class="item-texto">${esc(c.item)}</span>
      <span class="item-estado">${esc(c.estado)}</span>
    </li>`).join("");
  $("#medidor").innerHTML = `
    <svg viewBox="0 0 140 140">
      <circle cx="70" cy="70" r="${R}" class="medidor-fondo" />
      <circle cx="70" cy="70" r="${R}" class="medidor-arco" id="medidorArco" stroke-dasharray="${LARGO}" stroke-dashoffset="${LARGO}" />
    </svg>
    <div class="medidor-texto"><b id="medidorN">0</b><span>%</span><small id="medidorLabel">Revisando</small></div>`;
}

/* Si ya confirmó que viene, el último ítem queda listo */
export function marcarConfirmado(si) {
  const ult = $("#lista .item:last-child");
  if (!ult) return;
  ult.classList.toggle("ok-final", !!si);
  ult.querySelector(".item-estado").textContent = si ? "Confirmado" : C.checklist[C.checklist.length - 1].estado;
}

export function iniciarChecklist() {
  const items = [...document.querySelectorAll("#lista .item")];
  const n = items.length, listos = items.filter((it) => !it.classList.contains("pendiente")).length;
  const arco = $("#medidorArco"), num = $("#medidorN"), label = $("#medidorLabel");
  const pct = { v: 0 };
  const pintar = () => {
    num.textContent = Math.round(pct.v);
    arco.style.strokeDashoffset = LARGO * (1 - pct.v / 100);
  };
  const confirmado = store.get("rsvp")?.asiste === "si";
  marcarConfirmado(confirmado);
  const final = confirmado ? "Todo listo" : "Solo faltas tú";

  if (reduce) {
    items.forEach((it) => it.classList.add("activo"));
    pct.v = confirmado ? 100 : Math.round(listos / n * 100); pintar();
    label.textContent = final;
    return;
  }

  gsap.set(items, { opacity: .35, x: -10 });
  let ultimo = -1;
  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: { trigger: "#checklist", start: "top top", end: "+=" + n * 45 + "%", pin: true, scrub: .6, anticipatePin: 1 }
  });
  items.forEach((it, i) => {
    const t = i;
    tl.to(it, { opacity: 1, x: 0, duration: .5 }, t)
      .call(() => {
        const adelante = tl.scrollTrigger.direction > 0;
        items.forEach((o, k) => o.classList.toggle("activo", adelante ? k <= i : k < i));
        if (adelante && ultimo < i) { ultimo = i; bip(it.classList.contains("pendiente") ? 880 : 1568); }
        if (!adelante) ultimo = i - 1;
      }, null, t + .45);
    if (!it.classList.contains("pendiente") || confirmado) tl.to(pct, { v: (i + 1) / n * 100, duration: .7, onUpdate: pintar }, t + .2);
  });
  tl.call(() => { label.textContent = tl.scrollTrigger.direction > 0 ? final : "Revisando"; }, null, n - .5)
    .to({}, { duration: .8 });
}
