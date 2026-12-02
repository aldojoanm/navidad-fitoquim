/* ==========================================================================
   CONTENIDO DE LA INVITACIÓN · FITOQUIM — editá solo este archivo
   ========================================================================== */

export const C = {
  evento: {
    titulo: "Cena de Navidad",
    anio: "2026",
    organizador: "Fitoquim",
    // CONFIRMAR fecha, hora y lugar. Zona horaria de Bolivia (-04:00).
    inicio: "2026-12-19T19:00:00-04:00",
    fin: "2026-12-19T23:59:00-04:00",
    diaSemana: "Sábado",
    fechaCorta: "19 de diciembre",
    hora: "19:00",
    lugar: "Oficinas de Fitoquim",
    direccion: "Santa Cruz de la Sierra",
    // CONFIRMAR: enlace de Google Maps del lugar
    mapa: "https://www.google.com/maps/search/?api=1&query=Fitoquim+Santa+Cruz+de+la+Sierra",
    // URL que recibe las confirmaciones por POST (JSON). Vacía = se guardan solo en el celular.
    rsvpEndpoint: "",
    maxAcompanantes: 1,
    // Lote que aparece en la etiqueta
    lote: "NAV-2026"
  },

  // Música: vacío = villancico sintetizado ("Jingle Bells", dominio público). Para un MP3: "/audio/archivo.mp3"
  musica: { archivo: "", volumen: 0.5 },

  // Producto de la etiqueta
  producto: { nombre: "Fórmula Navidad", sub: "Concentrado de celebración · 26 EC" },

  // Composición (las barras se llenan con el scroll). Los porcentajes son de broma: no tienen por qué sumar 100.
  composicion: [
    { item: "Equipo Fitoquim", valor: 100 },
    { item: "Gratitud por el año", valor: 90 },
    { item: "Buena comida", valor: 75 },
    { item: "Música y baile", valor: 60 },
    { item: "Brindis", valor: 45 },
    { item: "Ganas de irse temprano", valor: 0 }
  ],

  // Precauciones (con humor)
  precauciones: [
    { icono: "risa", titulo: "Puede causar risas prolongadas", texto: "Efecto comprobado en todo el equipo." },
    { icono: "plato", titulo: "Mantener lejos de la dieta", texto: "Al menos por esta noche." },
    { icono: "copa", titulo: "Agitar antes del brindis", texto: "Y levantar la copa bien alto." },
    { icono: "reloj", titulo: "No aplicar con prisa", texto: "La noche se disfruta sin mirar la hora." }
  ],

  // Aliados (aplicación con drones). CONFIRMAR o dejar la lista vacía para ocultarlo.
  aliados: ["Sparytec", "DJI Agriculture"],

  // Sin ?id= en el enlace se usa este mensaje
  mensajeGeneral: "Este año cuidamos miles de hectáreas con la fórmula correcta, pero el ingrediente que hizo la diferencia fue el equipo. Antes de cerrar el 2026 queremos reunirnos en una misma mesa y celebrar a lo grande.",
  misionGeneral: "Trae tu mejor anécdota del campo de este año. La contaremos en el brindis.",

  /* Invitados — enlace personal: ?id=<id>
     LOS NOMBRES SON DE EJEMPLO: reemplazar por el equipo real. */
  invitados: [
    { id: "gabriela-suarez", nombre: "Gabriela Suárez",
      mensaje: "Gabriela, tu forma de resolver lo imposible hizo que este año rindiera el doble. Esta noche queremos tenerte cerca, celebrar sin apuro y decirte gracias en persona.",
      mision: "Trae la canción que más sonó en tu camioneta este año. La pondremos en la pista." },
    { id: "rodrigo-flores", nombre: "Rodrigo Flores",
      mensaje: "Rodrigo, cada campaña que salió bien tiene algo tuyo. Queremos cerrar el 2026 contigo, con la mesa llena y el corazón tranquilo.",
      mision: "Prepara un brindis de diez segundos. Ni uno más: lo vamos a cronometrar." },
    { id: "mariana-justiniano", nombre: "Mariana Justiniano",
      mensaje: "Mariana, tu energía se contagia en la oficina y en el campo. Esta cena es para agradecerte todo lo que sumaste a este equipo.",
      mision: "Elige quién se sienta a tu lado. Te guardamos la silla." },
    { id: "javier-montano", nombre: "Javier Montaño",
      mensaje: "Javier, hubo días largos y campañas difíciles, y siempre estuviste. Queremos celebrar contigo el año que construimos entre todos.",
      mision: "Ven con tu mejor historia de campo. Tienes un minuto frente a la mesa." },
    { id: "paola-rivero", nombre: "Paola Rivero",
      mensaje: "Paola, gracias por el detalle, la paciencia y la sonrisa. Esta noche la mesa está pensada para que te sientas en casa.",
      mision: "Piensa en un deseo para el 2027. Lo guardaremos en la cápsula del equipo." },
    { id: "fernando-arteaga", nombre: "Fernando Arteaga",
      mensaje: "Fernando, el equipo rinde más cuando tú estás. Queremos que esta noche sea tan buena como el trabajo que hiciste este año.",
      mision: "Ven con apetito. La primera porción tiene tu nombre." }
  ]
};
