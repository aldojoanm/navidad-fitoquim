import { defineConfig } from "vite";

/* WhatsApp necesita la imagen de vista previa con dirección completa (https://…).
   En Netlify y Vercel la dirección del sitio se toma sola al compilar;
   en otro hosting, definir SITIO_URL=https://tu-dominio antes de "npm run build". */
const sitio = (
  process.env.SITIO_URL ||
    "https://navidad-fitoquim.publicomagencia.com"   // CONFIRMAR: dominio de la invitación
).replace(/\/$/, "");

export default defineConfig({
  plugins: [{
    name: "sitio-absoluto",
    transformIndexHtml: (html) => html.replaceAll("%SITIO%", sitio)
  }]
});
