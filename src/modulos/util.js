import { C } from "../config.js";

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const params = new URLSearchParams(location.search);
export const DEMO = params.get("demo") === "1";
export const ENDPOINT = DEMO ? "" : (C.evento.rsvpEndpoint || "");

/* Invitado del enlace ?id=<id> (también acepta ?i=) */
const id = (params.get("id") || params.get("i") || "").trim().toLowerCase();
export const INV = C.invitados.find((p) => p.id.toLowerCase() === id) || null;
if (INV) {
  INV.primerNombre = INV.nombre.trim().split(/\s+/)[0];
  INV.numero = C.invitados.indexOf(INV) + 1;
}

export const INICIO = new Date(C.evento.inicio);
export const FIN = new Date(C.evento.fin);

/* localStorage seguro, separado por invitado */
const pref = "fito-nav26-" + (INV ? INV.id : "general") + "-";
export const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(pref + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(pref + k, JSON.stringify(v)); } catch {} }
};

let toastT;
export function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("ver");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("ver"), 3600);
}

export function vibrar(p) { try { navigator.vibrate && navigator.vibrate(p); } catch {} }

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
