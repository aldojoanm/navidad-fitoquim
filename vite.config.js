import { defineConfig } from "vite";

/* WhatsApp necesita la imagen de vista previa con dirección completa (https://…).
   No se usa la URL de Netlify: ahí figura un dominio propio que no existe;
   para otro dominio, definir SITIO_URL=https://tu-dominio antes de "npm run build". */
const sitio = (
  process.env.SITIO_URL ||
    "https://navidad-fitoquim.netlify.app"
).replace(/\/$/, "");

export default defineConfig({
  plugins: [{
    name: "sitio-absoluto",
    transformIndexHtml: (html) => html.replaceAll("%SITIO%", sitio)
  }]
});
