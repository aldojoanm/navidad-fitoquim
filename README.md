# Cena de Navidad 2026 · Fitoquim · invitación digital "Fórmula Navidad"

Página para celular con la identidad de Fitoquim (azul, cian y celeste de la marca, logotipo en blanco y
tipografía Roboto). Hilo conductor: los agroquímicos. La invitación es un producto: un bidón
que se abre, una molécula con forma de árbol de Navidad y una etiqueta con todos los datos.
Todo con scroll (GSAP ScrollTrigger con escena fijada, DrawSVG y SplitText).

## Correrla

```
npm install
npm run dev
```

Abrir `http://localhost:5173/?id=gabriela-suarez&demo=1`.

- `?id=<id>`: invitación personal (los id están en `src/config.js`). Sin `id` se muestra la versión general.
- `&demo=1`: modo prueba. La confirmación no se envía a ningún servidor.

## Recorrido

1. Portada: un bidón de Fitoquim con la etiqueta "Fórmula Navidad · Para: <nombre>". «Abrir invitación» (o tocar el bidón)
   desenrosca la tapa, el bidón se inclina, cae el chorro y tres olas con los colores de la marca llenan la pantalla.
2. Hero (fijado): al bajar, las gotas caen y se vuelven esferas de adorno con el símbolo de un nutriente
   (N, P, K, Ca, Mg, S, Zn, Fe, Cu, B). Los enlaces se dibujan como guirnalda, un anillo aromático hace de
   maceta y la estrella corona la molécula. «Nuestra mejor fórmula: el equipo».
3. La etiqueta (una sola tarjeta; la banda lateral con los colores de la marca avanza con la lectura):
   - Cabecera: producto, "uso exclusivo de" con el nombre del invitado, lote, contenido neto.
   - Composición garantizada: barras que se llenan y porcentajes de broma.
   - Recomendación del técnico: el mensaje personal; las palabras se encienden al leer.
   - Modo de uso: fecha, hora, lugar, dosis, "período de carencia" (cuenta regresiva), mapa y calendario.
   - Precauciones: pictogramas con humor.
   - Instrucción especial: la misión del invitado, en una raspadita (o con «Mostrar sin raspar»).
   - Autorización de uso: la confirmación. Al enviar cae un sello "CONFIRMADO".
4. Pie (claro): una guirnalda de esferas-átomo que se mece, "Felices fiestas" y la barra con el logo.

## Música

Sin archivo, suena "Jingle Bells" (dominio público) sintetizado en el navegador. Para usar un MP3,
ponerlo en `public/audio/` y escribir la ruta en `src/config.js` → `musica.archivo`.

## Ícono y vista previa de WhatsApp

- Ícono: `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png` (la F con una estrella).
- Vista previa: `public/og-navidad.jpg` (1200 × 630, la molécula-árbol, sin nombres de invitados).
- WhatsApp necesita la dirección completa: se arma con el dominio de `vite.config.js`
  (**CONFIRMAR**: hoy dice https://navidad-fitoquim.publicomagencia.com) o con `SITIO_URL=https://otro npm run build`.

## Editar contenido

Todo está en `src/config.js`: producto, composición, precauciones, mensajes y misiones.
**Por confirmar:** fecha, hora, lugar y enlace del mapa
y los nombres de los invitados, que son de ejemplo.

## Confirmaciones

`evento.rsvpEndpoint` recibe un POST JSON con: `id, nombre, asiste ("si"/"no"), acompanantes, mensaje, enviadoEl`.
Vacío = la respuesta solo queda guardada en el celular del invitado.

## Publicar

```
npm run build
```

Subir la carpeta `dist/` a cualquier hosting estático.
