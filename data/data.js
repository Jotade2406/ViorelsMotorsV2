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
  whatsapp: "59176543210",
  email: "contacto@viorelsmotors.com.bo",
  address: "Av. Cristóbal de Mendoza 3ra anillo, Santa Cruz de la Sierra, Bolivia",
  schedule: "Lun–Sáb 8:00 AM – 7:00 PM",
  instagram: "https://instagram.com/viorelsmotors",
  facebook: "https://facebook.com/viorelsmotors",
  mapsUrl: "https://maps.google.com/?q=Santa+Cruz+de+la+Sierra+Bolivia",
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
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=900&q=85&fit=crop",
    priceRange: { min: 800, max: 8500 },
    duration: "1–5 días",
    warranty: "12 meses",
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
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&fit=crop",
    priceRange: { min: 350, max: 2800 },
    duration: "2–8 horas",
    warranty: "6 meses",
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
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900&q=85&fit=crop",
    priceRange: { min: 200, max: 3200 },
    duration: "4–12 horas",
    warranty: "6 meses",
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
    id: "electrico",
    slug: "sistema-electrico",
    title: "Sistema Eléctrico",
    shortDesc: "Diagnóstico OBD2, alternadores, arranques y cableado.",
    fullDesc:
      "Los sistemas eléctricos modernos son complejos. Nuestros técnicos especializados en electrónica automotriz resuelven fallas en módulos ECU, sensores, arneses de cableado, alternadores, arranques, baterías y sistemas de iluminación. Trabajamos con equipos de diagnóstico Bosch y Autel de última generación.",
    icon: "electric",
    image:
      "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900&q=85&fit=crop",
    priceRange: { min: 150, max: 4500 },
    duration: "2–6 horas",
    warranty: "6 meses",
    tags: [
      "eléctrico",
      "batería",
      "alternador",
      "arranque",
      "luces",
      "falla",
      "ECU",
      "OBD",
      "sensor",
      "testigo",
      "luz check",
    ],
    highlights: [
      "Scanner OBD2 de 5ª generación",
      "Programación de módulos ECU",
      "Diagnóstico eléctrico completo",
      "Arneses a medida si necesario",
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
    image:
      "https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?w=900&q=85&fit=crop",
    priceRange: { min: 400, max: 6000 },
    duration: "1–4 días",
    warranty: "12 meses",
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
    id: "ac",
    slug: "aire-acondicionado",
    title: "Aire Acondicionado",
    shortDesc: "Carga de gas refrigerante, reparación de compresores y evaporadores.",
    fullDesc:
      "En el calor de Santa Cruz, el A/C no es lujo, es necesidad. Revisamos y reparamos compresores, condensadores, evaporadores, válvulas de expansión y realizamos recarga de gas refrigerante R-134a o R-1234yf según el año de tu vehículo. Contamos con máquina de recuperación y reciclaje de refrigerante.",
    icon: "ac",
    image:
      "https://images.unsplash.com/photo-1597766360637-1e62e2e3e434?w=900&q=85&fit=crop",
    priceRange: { min: 200, max: 2500 },
    duration: "2–6 horas",
    warranty: "6 meses",
    tags: [
      "aire acondicionado",
      "AC",
      "A/C",
      "clima",
      "frío",
      "calor",
      "compreso",
      "gas",
      "refrigerante",
      "no enfría",
    ],
    highlights: [
      "Recarga de gas R-134a y R-1234yf",
      "Detección de fugas por UV",
      "Limpieza de filtro de cabina",
      "Test de presión del sistema",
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
    image:
      "https://images.unsplash.com/photo-1597766360635-137de7cd0bc5?w=900&q=85&fit=crop",
    priceRange: { min: 180, max: 650 },
    duration: "2–4 horas",
    warranty: "3 meses",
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
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900&q=85&fit=crop",
    priceRange: { min: 250, max: 3800 },
    duration: "3–8 horas",
    warranty: "6 meses",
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
      "aceite", "pierde aceite", "consume aceite", "humo azul", "humo negro",
      "humo blanco", "fuga de aceite", "mancha aceite", "nivel bajo",
    ],
    urgency: "alta",
    priceEstimate: { min: 400, max: 3500 },
    advice:
      "Una pérdida de aceite puede indicar juntas desgastadas o problemas en el bloque. Te recomendamos traerlo pronto para evitar daños mayores.",
  },
  {
    id: "problema_frenos_chirrido",
    symptom: "Los frenos hacen ruido o chirrían al frenar",
    relatedServiceId: "frenos",
    keywords: [
      "chirría", "chirrido", "ruido al frenar", "frena mal", "no frena bien",
      "se va de lado al frenar", "pedal largo", "pedal duro", "vibra al frenar",
      "pedal al piso", "frenos",
    ],
    urgency: "alta",
    priceEstimate: { min: 350, max: 1200 },
    advice:
      "El ruido al frenar generalmente indica pastillas desgastadas o discos rayados. Es urgente revisarlo por tu seguridad.",
  },
  {
    id: "problema_suspension_vibra",
    symptom: "El carro vibra o bambolea al manejar",
    relatedServiceId: "suspension",
    keywords: [
      "vibra", "vibración", "tiembla", "bambolea", "sacude", "ruido en baches",
      "golpea al pasar baches", "oscila", "se mueve mucho", "inestable",
    ],
    urgency: "media",
    priceEstimate: { min: 200, max: 1800 },
    advice:
      "Las vibraciones al manejar suelen ser amortiguadores desgastados o problemas en la suspensión delantera.",
  },
  {
    id: "problema_alineacion",
    symptom: "El carro se va solo hacia un lado",
    relatedServiceId: "suspension",
    keywords: [
      "se va de lado", "jala a la derecha", "jala a la izquierda", "deriva",
      "no va recto", "volante chueco", "desviación",
    ],
    urgency: "media",
    priceEstimate: { min: 150, max: 600 },
    advice:
      "Un vehículo que se desvía suele necesitar alineación y posiblemente revisión de rótulas o bujes.",
  },
  {
    id: "problema_bateria",
    symptom: "El carro no arranca o la batería se descarga",
    relatedServiceId: "electrico",
    keywords: [
      "no arranca", "no enciende", "batería muerta", "se descarga",
      "hace clic", "motor no gira", "arranque lento", "deja tirado",
    ],
    urgency: "alta",
    priceEstimate: { min: 150, max: 800 },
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
    ],
    urgency: "media",
    priceEstimate: { min: 150, max: 2500 },
    advice:
      "La luz Check Engine puede indicar desde un sensor de oxígeno hasta fallas en el motor. Necesita diagnóstico OBD2.",
  },
  {
    id: "problema_ac_no_enfria",
    symptom: "El aire acondicionado no enfría",
    relatedServiceId: "ac",
    keywords: [
      "no enfría", "no fría", "AC no funciona", "aire caliente", "clima",
      "calor en el carro", "A/C", "aire acondicionado dañado",
    ],
    urgency: "media",
    priceEstimate: { min: 200, max: 1500 },
    advice:
      "La falta de frío suele ser recarga de gas o compresor desgastado. Especialmente importante en Santa Cruz.",
  },
  {
    id: "problema_transmision",
    symptom: "La caja de cambios patina o no cambia bien",
    relatedServiceId: "transmision",
    keywords: [
      "patina", "no cambia", "caja dañada", "le cuesta meter marcha",
      "golpea al cambiar", "traquea", "reversa no entra", "clutch",
      "embrague", "no mueve",
    ],
    urgency: "alta",
    priceEstimate: { min: 400, max: 5000 },
    advice:
      "Los problemas en la transmisión son costosos si se ignoran. Trae tu vehículo para diagnóstico antes de que empeore.",
  },
  {
    id: "problema_recalentamiento",
    symptom: "El carro se recalienta o sube la temperatura",
    relatedServiceId: "motor",
    keywords: [
      "se recalienta", "temperatura alta", "sube la temperatura",
      "agua hirviendo", "radiador", "ventilador", "termostato", "vapores",
    ],
    urgency: "crítica",
    priceEstimate: { min: 300, max: 3000 },
    advice:
      "¡Urgente! Un motor recalentado puede sufrir daño irreversible. Detén el vehículo y llámanos de inmediato.",
  },
  {
    id: "problema_ruido_motor",
    symptom: "El motor hace ruidos extraños al acelerar",
    relatedServiceId: "motor",
    keywords: [
      "ruido en el motor", "golpeteo", "cascabelea", "traqueteo",
      "ruido al acelerar", "ronca", "resopla", "vibra el motor",
    ],
    urgency: "alta",
    priceEstimate: { min: 500, max: 6000 },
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
    ],
    urgency: "baja",
    priceEstimate: { min: 180, max: 650 },
    advice:
      "El mantenimiento preventivo es la mejor inversión para tu vehículo. Reserva tu cita hoy.",
  },
  {
    id: "problema_inyeccion",
    symptom: "Mi carro jalonea, consume mucho combustible o pierde potencia",
    relatedServiceId: "inyeccion",
    keywords: [
      "jalonea", "tironea", "consume mucho", "gasta gasolina", "humo negro",
      "falla al acelerar", "pierde potencia", "inyector", "inyeccion",
      "bomba de combustible", "ralenti inestable",
    ],
    urgency: "media",
    priceEstimate: { min: 250, max: 3500 },
    advice:
      "Los fallos de inyección afectan consumo, potencia y vida útil del motor. Es recomendable diagnóstico técnico y limpieza/calibración cuanto antes.",
  },
];

// ─── TESTIMONIOS DE CLIENTES ─────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: "Carlos Méndez",
    role: "Empresario",
    location: "Equipetrol, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "Llevé mi Toyota Land Cruiser por un problema de motor que varios talleres no pudieron solucionar. En Viorels lo diagnosticaron en 2 horas y en 3 días estaba como nuevo. Servicio de primer nivel.",
    service: "Reparación de Motor",
    vehicle: "Toyota Land Cruiser 200",
    date: "Marzo 2025",
  },
  {
    id: 2,
    name: "María Fernanda Ortiz",
    role: "Médica",
    location: "Norte, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "El aire acondicionado de mi Tucson dejó de enfriar en pleno verano cruceño. Llamé a Viorels y ese mismo día me dieron cita. Recarga de gas y revisión del compresor en pocas horas. Excelente atención.",
    service: "Aire Acondicionado",
    vehicle: "Hyundai Tucson 2022",
    date: "Enero 2025",
  },
  {
    id: 3,
    name: "Roberto Suárez",
    role: "Importador",
    location: "Plan 3000, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "Tengo una flota de 8 camionetas y Viorels se encarga de todo el mantenimiento preventivo. El reporte digital que dan al final de cada service es increíblemente detallado. Profesionalismo total.",
    service: "Mantenimiento Preventivo",
    vehicle: "Flota Toyota Hilux",
    date: "Febrero 2025",
  },
  {
    id: 4,
    name: "Valeria Castro",
    role: "Diseñadora",
    location: "Urbarí, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "Mi Civic tenía un ruido horrible al frenar. Lo llevé un jueves y el viernes ya estaba listo. Cambiaron pastillas y discos, el precio fue justo y el trabajo impecable. Ya recomendé el taller a todos mis amigos.",
    service: "Sistema de Frenos",
    vehicle: "Honda Civic 2020",
    date: "Abril 2025",
  },
  {
    id: 5,
    name: "Jorge Antelo",
    role: "Arquitecto",
    location: "Las Palmas, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "Mi BMW Serie 3 encendió el Check Engine y tres lugares me dijeron que no sabían trabajar con europeos. Viorels tiene el equipo específico para BMW. Fue un sensor de oxígeno, lo resolvieron sin problema.",
    service: "Sistema Eléctrico",
    vehicle: "BMW Serie 3 2021",
    date: "Marzo 2025",
  },
  {
    id: 6,
    name: "Claudia Peña",
    role: "Gerente Comercial",
    location: "Radial 26, Santa Cruz",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80&fit=crop&crop=faces",
    rating: 5,
    text: "Mi camioneta presentaba tirones, humo oscuro y consumo elevado. En Viorels hicieron diagnóstico de inyección, limpiaron y calibraron inyectores, y dejaron el motor parejo otra vez. La respuesta al acelerar cambió por completo.",
    service: "Sistema de Inyección y Combustible",
    vehicle: "Toyota RAV4 2023",
    date: "Mayo 2025",
  },
];

// ─── GALERÍA ANTES Y DESPUÉS ─────────────────────────────────────────────────
export const galleryItems = [
  {
    id: 1,
    title: "Overhaul de Motor Turbo",
    before: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=85&fit=crop",
    after: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=900&q=85&fit=crop",
    service: "Overhaul de Motor",
    description: "Motor desarmado por baja compresión y consumo de aceite. Reconstrucción completa con tolerancias OEM.",
  },
  {
    id: 2,
    title: "Reparación de Transmisión Automática",
    before: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900&q=85&fit=crop",
    after: "https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?w=900&q=85&fit=crop",
    service: "Transmisión y Caja",
    description: "Caja automática con patinamiento y golpes entre marchas. Reacondicionamiento integral y calibración.",
  },
  {
    id: 3,
    title: "Frenos y Suspensión de Alto Desempeño",
    before: "https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?w=900&q=85&fit=crop",
    after: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900&q=85&fit=crop",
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