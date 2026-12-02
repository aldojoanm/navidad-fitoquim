# Cena de Navidad 2026 · Fitoquim · invitación digital "Plan de vuelo"

Página para celular con la identidad de Fitoquim (azul, cian y celeste de la marca, logotipo en blanco y
tipografía Saira ancha). Hilo conductor: la pulverización con drones. El dron despega, su ruta de vuelo
dibuja un árbol de Navidad sobre el campo y la invitación se recorre como un plan de vuelo.
Todo con scroll y parallax (GSAP ScrollTrigger con escenas fijadas, MotionPath, DrawSVG, SplitText y Draggable).

## Correrla

```
npm install
npm run dev
```

Abrir `http://localhost:5173/?id=gabriela-suarez&demo=1`.

- `?id=<id>`: invitación personal (los id están en `src/config.js`). Sin `id` se muestra la versión general.
- `&demo=1`: modo prueba. La confirmación no se envía a ningún servidor.

## Recorrido

1. Portada: el dron espera en la pista con un regalo colgando. «Iniciar vuelo» hace la cuenta 3·2·1,
   suenan los motores, despega y las tres franjas de la marca barren la pantalla.
2. Hero (fijado): al bajar, el dron recorre el campo en pasadas de ida y vuelta; su rastro dibuja un árbol
   de Navidad, se encienden las luces y la estrella. «Un año de alto rendimiento merece una noche a la altura».
3. 01 · Checklist de despegue (fijado): cada tramo marca un ítem y el indicador sube. Falta solo el invitado
   (al confirmar, queda al 100 %).
4. 02 · Torre de control: el mensaje personal llega como transmisión de radio, letra por letra.
5. 03 · Tu plan de vuelo (fijado): tarjeta de embarque con el nombre; gira y muestra la misión. También se toca.
6. 04 · Coordenadas: radar, fecha, hora, lugar, cuenta "T – menos", mapa y calendario.
7. 05 · Confirma tu despegue: se envía deslizando el dron hasta el final.
8. Pie: el dron llega con el regalo, aliados y saludo.

## Música

Sin archivo, suena "Jingle Bells" (dominio público) sintetizado en el navegador. Para usar un MP3,
ponerlo en `public/audio/` y escribir la ruta en `src/config.js` → `musica.archivo`.

## Ícono y vista previa de WhatsApp

- Ícono: `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png` (la F con una estrella).
- Vista previa: `public/og-navidad.jpg` (1200 × 630, sin nombres de invitados).
- WhatsApp necesita la dirección completa: se arma con el dominio de `vite.config.js`
  (**CONFIRMAR**: hoy dice https://navidad-fitoquim.publicomagencia.com) o con `SITIO_URL=https://otro npm run build`.

## Editar contenido

Todo está en `src/config.js`. **Por confirmar:** fecha, hora, lugar y enlace del mapa, aliados
(Sparytec y DJI Agriculture) y los nombres de los invitados, que son de ejemplo.

## Confirmaciones

`evento.rsvpEndpoint` recibe un POST JSON con: `id, nombre, asiste ("si"/"no"), acompanantes, mensaje, enviadoEl`.
Vacío = la respuesta solo queda guardada en el celular del invitado.

## Publicar

```
npm run build
```

Subir la carpeta `dist/` a cualquier hosting estático.
