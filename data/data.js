// ============================================================================
//  VIORELS MOTORS V2 — data/data.js
//  Fuente única de verdad para todo el contenido de la landing page.
//  Precios en Bolivianos (Bs). Imágenes vía Unsplash.
// ============================================================================

// ─── INFORMACIÓN DEL NEGOCIO ─────────────────────────────────────────────────
export const businessInfo = {
  name: "Viorels Motors",
  tagline: "Ingeniería de Alto Rendimiento",
  slogan: "Tu vehículo. Nuestra obsesión.",
  phone: "+591 76543210",
  whatsapp: "59177691413",
  email: "contacto@viorelsmotors.com.bo",
  address: "Av. Cristóbal de Mendoza 3ra anillo, Santa Cruz de la Sierra, Bolivia",
  schedule: "Lun–Sáb 8:00 AM – 7:00 PM",
  instagram: "https://instagram.com/viorelsmotors",
  facebook: "https://facebook.com/viorelsmotors",
  mapsUrl: "https://maps.app.goo.gl/k2Pow1o92LGy4QbC9",
};

// ─── ESTADÍSTICAS PARA EL HUD / DASHBOARD ───────────────────────────────────
export const hudStats = [
  {
    id: "vehicles",
    label: "Vehículos Atendidos",
    value: 4800,
    suffix: "+",
    icon: "car",
    ringColor: "#e53e3e",
    description: "Desde nuestra apertura en 2015",
  },
  {
    id: "satisfaction",
    label: "Satisfacción del Cliente",
    value: 98,
    suffix: "%",
    icon: "star",
    ringColor: "#FF6B00",
    description: "Basado en 1,240 reseñas verificadas",
  },
  {
    id: "technicians",
    label: "Técnicos Certificados",
    value: 12,
    suffix: "",
    icon: "wrench",
    ringColor: "#e53e3e",
    description: "ASE & fabricante autorizados",
  },
  {
    id: "brands",
    label: "Marcas Especializadas",
    value: 30,
    suffix: "+",
    icon: "shield",
    ringColor: "#FF6B00",
    description: "Japonesas, europeas y americanas",
  },
  {
    id: "years",
    label: "Años de Experiencia",
    value: 9,
    suffix: "",
    icon: "award",
    ringColor: "#e53e3e",
    description: "Taller fundado en 2015",
  },
  {
    id: "warranty",
    label: "Garantía en Trabajos",
    value: 12,
    suffix: " meses",
    icon: "clock",
    ringColor: "#FF6B00",
    description: "En mano de obra y repuestos",
  },
];

// ─── SERVICIOS PRINCIPALES ───────────────────────────────────────────────────
export const services = [
  {
    id: "motor",
    slug: "reparacion-motor",
    title: "Reparación de Motor",
    shortDesc: "Diagnóstico profundo y reconstrucción completa de motores a gasolina y diésel.",
    fullDesc:
      "Nuestro equipo de técnicos certificados realiza diagnósticos computarizados de última generación para identificar fallas en tu motor. Desde ajuste de válvulas y cambio de juntas hasta reconstrucción total del bloque motor, trabajamos con repuestos OEM para garantizar el máximo rendimiento y durabilidad de tu vehículo. Utilizamos equipos de escáner automotriz de 5ª generación.",
    icon: "engine",
    area: "Mecánica General",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
    duration: "1–5 días",
    warranty: "12 meses",
    keywords: ["motor", "taquea", "golpetea", "no arranca", "pierde fuerza", "humo negro", "humo blanco", "humo azul"],
    tags: ["motor", "reparación", "reconstrucción", "bloque", "válvulas", "juntas"],
    highlights: [
      "Escáner computarizado incluido",
      "Repuestos OEM garantizados",
      "Prueba de ruta post-reparación",
      "Garantía 12 meses en mano de obra",
    ],
  },
  {
    id: "frenos",
    slug: "sistema-frenos",
    title: "Sistema de Frenos",
    shortDesc: "Cambio de pastillas, discos, tambores y calibración ABS.",
    fullDesc:
      "La seguridad es nuestra prioridad número uno. Revisamos y serviciamos todo el sistema de frenado: pastillas de freno de alta fricción, discos perforados o sólidos, cilindros de rueda, líquido de frenos y el sistema ABS. Realizamos prueba de frenada en dinamómetro para verificar el equilibrio entre ejes.",
    icon: "brake",
    area: "Frenos y Seguridad",
    image:
      "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&q=80",
    duration: "2–8 horas",
    warranty: "6 meses",
    keywords: ["pastillas", "discos", "chirría", "rechinamiento", "trompa", "frena mal", "pedal largo", "ABS"],
    tags: ["frenos", "pastillas", "discos", "ABS", "frena", "chirría", "frenado"],
    highlights: [
      "Diagnóstico de desgaste digitalizado",
      "Pastillas de alto rendimiento",
      "Calibración ABS incluida",
      "Test de frenada en dinamómetro",
    ],
  },
  {
    id: "suspension",
    slug: "suspension-direccion",
    title: "Suspensión y Dirección",
    shortDesc: "Amortiguadores, resortes, rotulas y alineación computarizada.",
    fullDesc:
      "Una suspensión en mal estado arruina la comodidad y pone en riesgo la seguridad. Revisamos amortiguadores, resortes, rótulas, bujes, brazos de control y cremallera de dirección. Contamos con banco de alineación 3D y balanceo dinámico para asegurar que tu vehículo ruede recto y suave.",
    icon: "suspension",
    area: "Suspensión y Dirección",
    image:
      "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&q=80",
    duration: "4–12 horas",
    warranty: "6 meses",
    keywords: ["bota", "rebota", "ruido en baches", "vibra", "tambalea", "amortiguadores", "alineación", "rótulas"],
    tags: [
      "suspensión",
      "amortiguadores",
      "alineación",
      "balanceo",
      "rótulas",
      "vibración",
      "oscila",
      "deriva",
    ],
    highlights: [
      "Alineación 3D computarizada",
      "Balanceo dinámico de ruedas",
      "Inspección completa de tren delantero",
      "Reporte técnico digital",
    ],
  },
  {
    id: "transmision",
    slug: "transmision-caja",
    title: "Transmisión y Caja",
    shortDesc: "Mantenimiento y reparación de cajas manuales y automáticas.",
    fullDesc:
      "La transmisión es el corazón mecánico de tu vehículo. Serviciamos y reparamos cajas de cambios manuales y automáticas, diferencial, embrague (clutch) y convertidor de par. Realizamos análisis de aceite de transmisión y cambios con fluido ATF original especificado por el fabricante.",
    icon: "gearbox",
    area: "Transmisión",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
    duration: "1–4 días",
    warranty: "12 meses",
    keywords: ["no mete cambios", "patina", "traquea", "patinaje", "caja", "clutch", "embrague", "golpea al cambiar"],
    tags: [
      "transmisión",
      "caja",
      "cambios",
      "automática",
      "manual",
      "embrague",
      "clutch",
      "patina",
      "no cambia",
      "traquea",
    ],
    highlights: [
      "Cambio de fluido ATF original",
      "Reconstrucción de caja automática",
      "Ajuste de embrague certificado",
      "Diagnóstico de convertidor de par",
    ],
  },
  {
    id: "preventivo",
    slug: "mantenimiento-preventivo",
    title: "Mantenimiento Preventivo",
    shortDesc: "Cambio de aceite, filtros, bujías y revisión general de 50 puntos.",
    fullDesc:
      "Prevenir es más económico que reparar. Nuestro servicio de mantenimiento preventivo incluye cambio de aceite de motor (sintético, semisintético o mineral), filtros de aire, combustible y aceite, bujías, revisión de cintas y mangueras, fluidos y una inspección visual de 50 puntos. Informe completo en PDF al finalizar.",
    icon: "maintenance",
    area: "Mantenimiento",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=800&q=80",
    duration: "2–4 horas",
    warranty: "3 meses",
    keywords: ["mantenimiento", "filtro", "revisión", "50 puntos", "service", "aceite", "cambio de aceite", "chequeo"],
    tags: [
      "mantenimiento",
      "aceite",
      "cambio de aceite",
      "filtros",
      "bujías",
      "revisión",
      "preventivo",
      "service",
      "chequeo",
    ],
    highlights: [
      "Aceite sintético Mobil 1 / Castrol",
      "Inspección de 50 puntos incluida",
      "Reporte digital en PDF",
      "Recordatorio de próximo service",
    ],
  },
  {
    id: "inyeccion",
    slug: "sistema-inyeccion-combustible",
    title: "Sistema de Inyección y Combustible",
    shortDesc: "Diagnóstico y reparación de inyectores, bomba y riel de combustible.",
    fullDesc:
      "Cuando la mezcla aire-combustible falla, el motor pierde fuerza, gasta más y puede detonarse. En Viorels Motors realizamos limpieza ultrasónica y calibración de inyectores, pruebas de bomba de combustible, presión de riel, reguladores, sensores MAF/MAP y cuerpo de aceleración. Entregamos reporte técnico con valores de inyección antes y después del servicio.",
    icon: "electric",
    area: "Inyección y Combustible",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?w=800&q=80",
    duration: "3–8 horas",
    warranty: "6 meses",
    keywords: ["jalones", "falla", "no acelera bien", "consume mucho", "chispa", "inyectores", "bomba de combustible", "ralentí"],
    tags: [
      "inyección",
      "inyectores",
      "bomba de combustible",
      "consumo alto",
      "jalonea",
      "pérdida de potencia",
      "humo negro",
      "ralentí inestable",
    ],
    highlights: [
      "Limpieza y calibración de inyectores por ultrasonido",
      "Prueba de presión de bomba y riel de combustible",
      "Diagnóstico de sensores de mezcla",
      "Ajuste de ralentí y respuesta de aceleración",
    ],
  },
];

// ─── PROBLEMAS MECÁNICOS PARA BÚSQUEDA SEMÁNTICA ────────────────────────────
// Cada problema mapea a un servicio y tiene palabras clave asociadas.
export const mechanicalProblems = [
  {
    id: "problema_aceite",
    symptom: "Mi carro está consumiendo o perdiendo aceite",
    relatedServiceId: "motor",
    keywords: [
      // Base
      "aceite", "pierde aceite", "consume aceite", "humo azul", "humo negro",
      "humo blanco", "fuga de aceite", "mancha aceite", "nivel bajo",
      "gotea aceite", "olor a quemado", "huele a aceite", "aceite negro",
      "cambio de aceite", "filtro", "revisión", "service", "mantenimiento",
      // ARG
      "aceite negro como petroleo", "tirando aceite", "service atrasado", "deja manchas",
      // CHI
      "botando aceite", "deja charco", "le falta aceite",
      // BOL-SCZ
      "no le han hecho service hace rato", "gotea por abajo", "deja mancha",
      // BOL-LPZ
      "botando aceite pues", "aceite negro nomas", "pierde por abajo", "mancha en el piso",
      // BRA
      "perdendo oleo", "oleo preto", "consumindo oleo", "revisao atrasada",
      "manchando oleo", "nivel baixo de oleo", "troca de oleo",
    ],
    urgency: "alta",
    advice:
      "Una pérdida de aceite puede indicar juntas desgastadas o problemas en el bloque. Te recomendamos traerlo pronto para evitar daños mayores.",
  },
  {
    id: "problema_frenos_chirrido",
    symptom: "Los frenos hacen ruido o chirrían al frenar",
    relatedServiceId: "frenos",
    keywords: [
      // Base
      "chirría", "chirrido", "ruido al frenar", "frena mal", "no frena bien",
      "se va de lado al frenar", "pedal largo", "pedal duro", "vibra al frenar",
      "pedal al piso", "frenos", "pastillas", "discos", "rechinamiento",
      "trompa", "rechina", "suena al frenar", "frena chueco", "se hala",
      "se jala", "se va al lado", "pisa y nada", "no agarra", "frenada larga",
      "freno de mano flojo", "freno de mano no agarra", "se escapa", "se corre", "no para",
      // ARG
      "frena para el campo", "no frena ni en bajada", "chirria feo",
      // CHI
      "frenos chuecos", "pisa el freno y nada", "tacos quemados",
      // BOL-SCZ
      "se chirria los frenos", "no agarra el freno", "se patina al frenar",
      "frenos limones", "se le va el carro", "frenazo y nada",
      // BOL-LPZ
      "chirria horrible", "no frena bien pues", "frenos malogrados", "se va al costado",
      // BRA
      "freia mal", "barulho no freio", "rangendo", "disco gasto",
      "pastilha acabou", "freio mole", "nao trava",
    ],
    urgency: "alta",
    advice:
      "El ruido al frenar generalmente indica pastillas desgastadas o discos rayados. Es urgente revisarlo por tu seguridad.",
  },
  {
    id: "problema_suspension_vibra",
    symptom: "El carro vibra o bambolea al manejar",
    relatedServiceId: "suspension",
    keywords: [
      // Base
      "vibra", "vibración", "tiembla", "bambolea", "sacude", "ruido en baches",
      "golpea al pasar baches", "oscila", "se mueve mucho", "inestable",
      "bota", "rebota", "tambalea", "salta mucho", "golpea abajo",
      "traquea", "volante vibra", "tiembla el volante", "ruido al doblar",
      "cruje", "hace crac", "amortiguadores malos",
      // ARG
      "rebota como pogo", "va a desarmar", "direccion blanda",
      "trueno al doblar", "suena horrible en los pozos", "direccion floja",
      // CHI
      "botando en los hoyos", "suspension mala", "truena al doblar",
      "vibra el manubrio", "chuequeando", "golpe abajo", "direccion floja",
      // BOL-SCZ
      "golpea en los baches", "suena feo abajo", "rebota harto",
      "traquea horrible", "el volante vibra", "esta botando",
      "hace ruido cuando doblo", "suspension mala",
      // BOL-LPZ
      "golpea nomas en los huecos", "rebota bastante", "ruido abajo pues",
      "el timon vibra", "esta flojo", "suena cuando agarro curva", "cruje feo",
      // BRA
      "batendo no fundo", "barulho na suspensao", "volante vibrando",
      "estalos ao virar", "amortecedor ruim", "chacoalhando",
      "rangendo na lombada", "batidas no assoalho",
    ],
    urgency: "media",
    advice:
      "Las vibraciones al manejar suelen ser amortiguadores desgastados o problemas en la suspensión delantera.",
  },
  {
    id: "problema_alineacion",
    symptom: "El carro se va solo hacia un lado",
    relatedServiceId: "suspension",
    keywords: [
      "se va de lado", "jala a la derecha", "jala a la izquierda", "deriva",
      "no va recto", "volante chueco", "desviación", "se desvía",
      "se corre", "se hala", "se jala al lado",
    ],
    urgency: "media",
    advice:
      "Un vehículo que se desvía suele necesitar alineación y posiblemente revisión de rótulas o bujes.",
  },
  {
    id: "problema_bateria",
    symptom: "El carro no arranca o la batería se descarga",
    relatedServiceId: "electrico",
    keywords: [
      // Base
      "no arranca", "no enciende", "batería muerta", "se descarga",
      "hace clic", "motor no gira", "arranque lento", "deja tirado",
      "cortocircuito", "fusible", "luces no prenden", "chispa", "no hay luz",
      "se apaga", "alarma loca", "no carga", "alternador", "se queda sin bateria",
      "no funciona la radio", "vidrios no suben", "trabas no funcionan",
      // ARG
      "se quedo en banda la bateria", "cable pelado", "salto el fusible",
      "bateria no aguanta nada", "alternador en el horno", "no carga ni un pomo",
      // CHI
      "bateria muerta", "se le fueron los fusibles", "tiene corto",
      "no encienden las luces", "fallando la electricidad", "se quedo tieso",
      // BOL-SCZ
      "se murio la bateria", "no prende la luz", "tiene corto",
      "se quemo el fusible", "alternador no carga", "no funciona el baja vidrios",
      "la alarma suena sola",
      // BOL-LPZ
      "bateria muerta pues", "no enciende nada", "tiene corto nomas",
      "se quemo el fusible", "no carga la bateria", "luces parpadean",
      // BRA
      "bateria morta", "curto circuito", "fusivel queimado",
      "alternador com defeito", "nao carrega", "luz piscando",
      "vidro eletrico nao funciona", "alarme disparando",
    ],
    urgency: "alta",
    advice:
      "Un arranque fallido puede ser la batería, el alternador o el motor de arranque. Diagnóstico eléctrico necesario.",
  },
  {
    id: "problema_check_engine",
    symptom: "Se encendió la luz Check Engine / testigo",
    relatedServiceId: "electrico",
    keywords: [
      "check engine", "testigo", "luz amarilla", "luz roja", "tablero",
      "indicador", "código de falla", "OBD", "sensor", "falla",
      "cortocircuito", "fusible", "luz del motor", "se prendio la luz",
    ],
    urgency: "media",
    advice:
      "La luz Check Engine puede indicar desde un sensor de oxígeno hasta fallas en el motor. Necesita diagnóstico OBD2.",
  },
  {
    id: "problema_ac_no_enfria",
    symptom: "El aire acondicionado no enfría",
    relatedServiceId: "ac",
    keywords: [
      // Base
      "no enfría", "no fría", "AC no funciona", "aire caliente", "clima",
      "calor en el carro", "A/C", "aire acondicionado dañado",
      "no refrigera", "gas", "compresor", "olor raro", "huele feo el aire",
      "olor a quemado", "solo sopla aire caliente", "hace ruido el AC", "gotea adentro",
      // ARG
      "aire no enfria nada", "tirando aire caliente", "le falta gas",
      "compresor hace ruido", "huele raro", "el aire no anda", "perdio gas",
      // CHI
      "solo tira calor", "falta gas refrigerante", "botando agua adentro", "huele a quemado",
      // BOL-SCZ
      "el AC no enfria", "solo sale aire caliente", "le falta gas",
      "compresor hace ruido", "gotea agua adentro", "huele raro el AC",
      // BOL-LPZ
      "aire no enfria pues", "sale caliente nomas", "le falta gas al AC",
      "compresor suena", "gotea adentro del carro",
      // BRA
      "ar nao resfria", "so sai ar quente", "falta gas",
      "compressor com barulho", "cheiro estranho no ar",
      "gotejando dentro do carro", "ar condicionado quebrado",
    ],
    urgency: "media",
    advice:
      "La falta de frío suele ser recarga de gas o compresor desgastado. Especialmente importante en Santa Cruz.",
  },
  {
    id: "problema_transmision",
    symptom: "La caja de cambios patina o no cambia bien",
    relatedServiceId: "transmision",
    keywords: [
      // Base
      "patina", "no cambia", "caja dañada", "le cuesta meter marcha",
      "golpea al cambiar", "traquea", "reversa no entra", "clutch",
      "embrague", "no mueve", "no mete cambios", "patinaje", "caja",
      "se sale de cambio", "resbala", "clutch duro", "clutch flojo",
      "se demora en cambiar", "no entra marcha",
      // ARG
      "no entra la primera", "embrague en el piso", "patina la caja",
      "salta de cambio", "caja hace ruido", "caja para el tacho", "clutch no agarra",
      // CHI
      "cambio duro", "se sale solo de marcha", "embrague al piso", "no agarra el embrague",
      // BOL-SCZ
      "el cloch esta duro", "patina harto", "traquea la caja",
      "se sale de marcha", "el cloch no agarra", "caja hace ruido feo",
      // BOL-LPZ
      "no entra el cambio pues", "cloch al piso", "patina nomas",
      "la caja traquea", "se sale de marcha", "el cloch esta mal",
      // BRA
      "nao entra marcha", "embreagem patinando", "caixa fazendo barulho",
      "nao agarra", "embreagem dura", "sai de marcha",
      "cambio automatico escorregando",
    ],
    urgency: "alta",
    advice:
      "Los problemas en la transmisión son costosos si se ignoran. Trae tu vehículo para diagnóstico antes de que empeore.",
  },
  {
    id: "problema_recalentamiento",
    symptom: "El carro se recalienta o sube la temperatura",
    relatedServiceId: "motor",
    keywords: [
      // Base
      "se recalienta", "temperatura alta", "sube la temperatura",
      "agua hirviendo", "radiador", "ventilador", "termostato", "vapores",
      "se calienta", "se calienta rapido", "echa humo",
      // BOL-SCZ
      "se calienta rapido", "echa humaso",
      // BRA
      "esquenta demais",
    ],
    urgency: "crítica",
    advice:
      "¡Urgente! Un motor recalentado puede sufrir daño irreversible. Detén el vehículo y llámanos de inmediato.",
  },
  {
    id: "problema_ruido_motor",
    symptom: "El motor hace ruidos extraños al acelerar",
    relatedServiceId: "motor",
    keywords: [
      // Base
      "ruido en el motor", "golpeteo", "cascabelea", "traqueteo",
      "ruido al acelerar", "ronca", "resopla", "vibra el motor",
      "taquea", "pierde fuerza", "se apaga solo", "se cala",
      "da tirones", "jalonea", "tarda en arrancar", "le cuesta encender",
      // ARG
      "gargariza", "ruido de lata", "no tiene potencia", "le falta pegada",
      "no tira", "se mata solo", "se muere en semaforo", "anda a los pedos",
      // CHI
      "tosiendo", "le falta fuerza", "se apaga en los hoyos",
      "traquetea feo", "se muere en los tacos", "motor manoso",
      // BOL-SCZ
      "taquea el motor", "no jala bien", "se apaga en la luz",
      "no tiene fuerza", "demora en prender",
      // BOL-LPZ
      "motor golpea pues", "no arranca a veces", "se calienta nomas",
      "echa humito", "esta fallando", "no tiene jalada", "se apaga en los semaforos",
      // BRA
      "bate na ignicao", "nao pega", "fumaca preta", "fumaca branca",
      "consumindo muito", "falta de potencia", "morre no sinal",
      "perdendo forca", "engasgando",
    ],
    urgency: "alta",
    advice:
      "Los ruidos en el motor son señales de alerta importantes. Un diagnóstico temprano puede ahorrarte mucho dinero.",
  },
  {
    id: "problema_mantenimiento_general",
    symptom: "Necesito un mantenimiento general o revisión de mi carro",
    relatedServiceId: "preventivo",
    keywords: [
      "mantenimiento", "service", "revisión general", "cambio de aceite",
      "chequeo", "inspección", "preventivo", "lista la llanta",
      "filtro", "revisión", "50 puntos", "bujías", "cintas", "mangueras",
    ],
    urgency: "baja",
    advice:
      "El mantenimiento preventivo es la mejor inversión para tu vehículo. Reserva tu cita hoy.",
  },
  {
    id: "problema_inyeccion",
    symptom: "Mi carro jalonea, consume mucho combustible o pierde potencia",
    relatedServiceId: "inyeccion",
    keywords: [
      // Base
      "jalonea", "tironea", "consume mucho", "gasta gasolina", "humo negro",
      "falla al acelerar", "pierde potencia", "inyector", "inyeccion",
      "bomba de combustible", "ralenti inestable",
      "jalones", "no acelera bien", "chispa", "bujías",
      "bomba de gasolina", "inyectores sucios", "falla en frio",
      "se tropieza",
      // ARG
      "jalonea horrible", "no acelera ni en bajada", "chupa nafta como camion",
      "falla en los semaforos", "bujias muertas", "arranca y se muere",
      // CHI
      "jaloneando", "no acelera", "consume demasiado", "falla al darle gas",
      "se tropieza al acelerar", "bujias malas", "fallando la inyeccion",
      // BOL-SCZ
      "jalonea harto", "no jala al acelerar", "consume demasiado combustible",
      "falla en frio", "bujias malas", "arranca y se apaga",
      // BOL-LPZ
      "jalonea pues", "no acelera bien nomas", "consume mucho",
      "falla al acelerar", "bujias malogradas", "se apaga al arrancar",
      // BRA
      "engasgando", "nao acelera", "consumindo muito combustivel",
      "falhando na injecao", "velas ruins", "bomba de combustivel",
      "morre ao acelerar", "tropecando",
    ],
    urgency: "media",
    advice:
      "Los fallos de inyección afectan consumo, potencia y vida útil del motor. Es recomendable diagnóstico técnico y limpieza/calibración cuanto antes.",
  },
];



// ─── TESTIMONIOS DE CLIENTES ─────────────────────────────────────────────────
export const testimonials = [
  {
    name: "Arely Escobar",
    role: "Local Guide · 110 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "MECÁNICA GENERAL",
    rating: 5,
    text: "Atención personalizada y de calidad humana. Que Dios bendiga ese taller, muy técnico el trabajo, excelente para viajar seguro en tu auto.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
  },
  {
    name: "Guillermo Viorel Carrasco",
    role: "Local Guide · 22 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "MANTENIMIENTO PREVENTIVO",
    rating: 5,
    text: "Excelente servicio. No solo profesionalismo en el personal técnico, sino también un trato cordial y agradable en un ambiente confortable. Muy recomendado.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80"
  },
  {
    name: "Andrey Donatto",
    role: "Local Guide · 79 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "MECÁNICA GENERAL",
    rating: 5,
    text: "Ordenado, limpio y muy buena atención.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
  },
  {
    name: "Cinder Serrano",
    role: "Local Guide · 27 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "MECÁNICA GENERAL",
    rating: 5,
    text: "El mejor lugar para dejar tu vehículo.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  },
  {
    name: "Daniel Puga",
    role: "Local Guide · 58 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "DIAGNÓSTICO DE MOTOR",
    rating: 5,
    text: "Excelente servicio. Recomendado.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
  },
  {
    name: "Karen Pari",
    role: "13 reseñas",
    vehicle: "",
    location: "Santa Cruz",
    service: "MECÁNICA GENERAL",
    rating: 5,
    text: "Buen servicio.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
  },
  {
    name: "Rodrigo Justiniano",
    role: "Mecánico independiente",
    vehicle: "Mitsubishi L200",
    location: "Plan 3000, Santa Cruz",
    service: "TRANSMISIÓN Y CAJA",
    rating: 5,
    text: "Puej, la chalinga de mi L200 estaba patinando horrible. La llevé a Viorels y quedó buenanga, no se escucha ni un ruido. 10/10 los recomiendo.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
  },
  {
    name: "Valeria Romero",
    role: "Médica",
    vehicle: "Hyundai Tucson 2022",
    location: "Norte, Santa Cruz",
    service: "MANTENIMIENTO PREVENTIVO",
    rating: 5,
    text: "10/10. Rápido, prolijo y te explican todo.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
  },
  {
    name: "Roberto Suárez",
    role: "Importador",
    vehicle: "Flota Toyota Hilux",
    location: "Plan 3000, Santa Cruz",
    service: "MANTENIMIENTO PREVENTIVO",
    rating: 5,
    text: "Tengo una flota de 8 camionetas y Viorels se encarga de todo. El reporte digital al final de cada service es increíblemente detallado. Profesionalismo total.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80"
  },
  {
    name: "Pamela Vaca",
    role: "Estudiante",
    vehicle: "Suzuki Swift 2019",
    location: "Equipetrol, Santa Cruz",
    service: "SISTEMA DE FRENOS",
    rating: 5,
    text: "Buenísimo el taller, los frenos de mi Suzuki chirriaban horrible y quedaron perfectos. Rápido y sin cobrarme de más. Vuelvo seguro.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
  },
  {
    name: "Jorge Pedraza",
    role: "Chofer",
    vehicle: "Toyota Corolla 2018",
    location: "UV, Santa Cruz",
    service: "SUSPENSIÓN Y DIRECCIÓN",
    rating: 5,
    text: "Puej buenango el trabajo, el carro botaba horrible en los huecos y ahora no se siente nada. Los pibes saben lo que hacen.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
  },
  {
    name: "Carlos Méndez",
    role: "Empresario",
    vehicle: "Toyota Land Cruiser 200",
    location: "Equipetrol, Santa Cruz",
    service: "REPARACIÓN DE MOTOR",
    rating: 5,
    text: "Llevé mi Land Cruiser por un problema que varios talleres no pudieron solucionar. En Viorels lo diagnosticaron en 2 horas y en 3 días estaba como nuevo.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  }
];

// ─── GALERÍA ANTES Y DESPUÉS ─────────────────────────────────────────────────
export const galleryItems = [
  {
    id: 1,
    title: "Overhaul de Motor Turbo",
    before: "/images/vw-antes.jpg",
    after: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    service: "Overhaul de Motor",
    description: "Motor desarmado por baja compresión y consumo de aceite. Reconstrucción completa con tolerancias OEM.",
  },
  {
    id: 2,
    title: "Reparación de Transmisión Automática",
    before: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
    after: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
    service: "Transmisión y Caja",
    description: "Caja automática con patinamiento y golpes entre marchas. Reacondicionamiento integral y calibración.",
  },
  {
    id: 3,
    title: "Frenos y Suspensión de Alto Desempeño",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    after: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80",
    service: "Frenos y Suspensión",
    description: "Amortiguador roto, discos fatigados y vibración frontal. Sustitución completa y puesta a punto dinámica.",
  },
];

// ─── HORARIOS DISPONIBLES PARA CALENDARIO ───────────────────────────────────
export const availableTimeSlots = [
  { id: "t1", time: "08:00", label: "8:00 AM", available: true },
  { id: "t2", time: "08:30", label: "8:30 AM", available: true },
  { id: "t3", time: "09:00", label: "9:00 AM", available: false },
  { id: "t4", time: "09:30", label: "9:30 AM", available: true },
  { id: "t5", time: "10:00", label: "10:00 AM", available: true },
  { id: "t6", time: "10:30", label: "10:30 AM", available: false },
  { id: "t7", time: "11:00", label: "11:00 AM", available: true },
  { id: "t8", time: "11:30", label: "11:30 AM", available: true },
  { id: "t9", time: "14:00", label: "2:00 PM", available: true },
  { id: "t10", time: "14:30", label: "2:30 PM", available: true },
  { id: "t11", time: "15:00", label: "3:00 PM", available: false },
  { id: "t12", time: "15:30", label: "3:30 PM", available: true },
  { id: "t13", time: "16:00", label: "4:00 PM", available: true },
  { id: "t14", time: "16:30", label: "4:30 PM", available: true },
  { id: "t15", time: "17:00", label: "5:00 PM", available: false },
  { id: "t16", time: "17:30", label: "5:30 PM", available: true },
];

// ─── LINKS DE NAVEGACIÓN ──────────────────────────────────────────────────────
export const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Galería", href: "#galeria" },
  { label: "Simulador", href: "#simulador" },
  { label: "Citas", href: "#calendario" },
];

// ─── SOBRE NOSOTROS ──────────────────────────────────────────────────────────
export const aboutUs = {
  title: "Sobre Nosotros",
  subtitle: "Más que un taller, tu aliado mecánico",
  description:
    "En Viorels Motors nos dedicamos a brindar un servicio automotriz de excelencia en Santa Cruz de la Sierra. Combinamos experiencia técnica con tecnología de diagnóstico de última generación para que tu vehículo reciba la atención que merece. Nuestro compromiso es simple: transparencia, calidad y resultados que hablan por sí solos.",
  values: [
    {
      title: "Transparencia Total",
      description: "Te explicamos cada paso del diagnóstico y reparación. Sin sorpresas, sin costos ocultos.",
      icon: "shield",
    },
    {
      title: "Tecnología de Punta",
      description: "Equipos de diagnóstico computarizado de 5ª generación para detectar cualquier falla con precisión.",
      icon: "cpu",
    },
    {
      title: "Garantía Real",
      description: "Respaldamos cada trabajo con garantía escrita en mano de obra y repuestos.",
      icon: "badge",
    },
  ],
  stats: [
    { value: 4800, suffix: "+", label: "Vehículos Atendidos" },
    { value: 98, suffix: "%", label: "Clientes Satisfechos" },
    { value: 9, suffix: "", label: "Años de Experiencia" },
    { value: 30, suffix: "+", label: "Marcas Especializadas" },
  ],
};

// ─── MARCAS QUE ATENDEMOS ────────────────────────────────────────────────────
export const supportedBrands = [
  "Toyota", "Honda", "Nissan", "Mitsubishi", "Hyundai",
  "Kia", "BMW", "Mercedes-Benz", "Volkswagen", "Ford",
  "Chevrolet", "Suzuki", "Mazda", "Subaru", "Jeep",
];