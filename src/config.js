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
    // Código del "vuelo" que aparece en el plan de vuelo
    vuelo: "FQ-1912"
  },

  // Música: vacío = villancico sintetizado ("Jingle Bells", dominio público). Para un MP3: "/audio/archivo.mp3"
  musica: { archivo: "", volumen: 0.5 },

  // 01 · Checklist de despegue (cada tramo del scroll marca uno)
  checklist: [
    { item: "Un año entero en el campo", estado: "Completado" },
    { item: "Productores que confiaron en nosotros", estado: "Gracias" },
    { item: "Vuelos de pulverización con drones", estado: "Al día" },
    // CONFIRMAR los aliados
    { item: "Aliados que volaron con nosotros", estado: "Sparytec · DJI Agriculture" },
    { item: "Mesa, música y brindis", estado: "Preparados" },
    { item: "Tu lugar en la mesa", estado: "Falta tu confirmación", pendiente: true }
  ],

  // Pie de página. CONFIRMAR o dejar la lista vacía para ocultarlo.
  aliados: ["Sparytec", "DJI Agriculture"],

  // Sin ?id= en el enlace se usa este mensaje
  mensajeGeneral: "Este año cuidamos cada hectárea con precisión, pero lo que de verdad nos hizo llegar lejos fue el equipo. Antes de cerrar el 2026 queremos aterrizar todos en la misma mesa y celebrar a lo grande.",
  misionGeneral: "Trae tu mejor anécdota del campo de este año. La contaremos en el brindis.",

  /* Invitados — enlace personal: ?id=<id>
     LOS NOMBRES SON DE EJEMPLO: reemplazar por el equipo real. */
  invitados: [
    { id: "gabriela-suarez", nombre: "Gabriela Suárez",
      mensaje: "Gabriela, tu forma de resolver lo imposible hizo que este año despegara. Esta noche queremos tenerte cerca, celebrar sin apuro y decirte gracias en persona.",
      mision: "Trae la canción que más sonó en tu camioneta este año. La pondremos en la pista." },
    { id: "rodrigo-flores", nombre: "Rodrigo Flores",
      mensaje: "Rodrigo, cada campaña que salió bien tiene algo tuyo. Queremos cerrar el 2026 contigo, con la mesa llena y el corazón tranquilo.",
      mision: "Prepara un brindis de diez segundos. Ni uno más: lo vamos a cronometrar." },
    { id: "mariana-justiniano", nombre: "Mariana Justiniano",
      mensaje: "Mariana, tu energía se contagia en la oficina y en el campo. Esta cena es para agradecerte todo lo que sumaste a este equipo.",
      mision: "Elige quién se sienta a tu lado. Te guardamos la silla." },
    { id: "javier-montano", nombre: "Javier Montaño",
      mensaje: "Javier, hubo días largos y vuelos difíciles, y siempre estuviste. Queremos celebrar contigo el año que construimos entre todos.",
      mision: "Ven con tu mejor historia de campo. Tienes un minuto frente a la mesa." },
    { id: "paola-rivero", nombre: "Paola Rivero",
      mensaje: "Paola, gracias por el detalle, la paciencia y la sonrisa. Esta noche la mesa está pensada para que te sientas en casa.",
      mision: "Piensa en un deseo para el 2027. Lo guardaremos en la cápsula del equipo." },
    { id: "fernando-arteaga", nombre: "Fernando Arteaga",
      mensaje: "Fernando, el equipo vuela más alto cuando tú estás. Queremos que esta noche sea tan buena como el trabajo que hiciste este año.",
      mision: "Ven con apetito. La primera porción tiene tu nombre." }
  ]
};
