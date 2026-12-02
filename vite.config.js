import { defineConfig } from "vite";

/* WhatsApp necesita la imagen de vista previa con dirección completa (https://…).
   Dominio de la invitación (apunta al sitio de Netlify);
   para otro dominio, definir SITIO_URL=https://tu-dominio antes de "npm run build". */
const sitio = (
  process.env.SITIO_URL ||
    "https://navidad-fitoquim.publicomagencia.com"
).replace(/\/$/, "");

export default defineConfig({
  plugins: [{
    name: "sitio-absoluto",
    transformIndexHtml: (html) => html.replaceAll("%SITIO%", sitio)
  }]
});
