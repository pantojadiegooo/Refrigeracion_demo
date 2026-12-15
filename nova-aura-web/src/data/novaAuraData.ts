export type ProjectCategory = 'Todos' | 'Residencial' | 'Comercial' | 'Ductería';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  includes: string;
  turnaround: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  serviceType: string;
  location: string;
  capacity: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  dateLabel: string;
  rating: 5;
  serviceContext: string;
  text: string;
}

export const NOVA_AURA_COMPANY = {
  brand: 'Nova Aura',
  tagline: 'Refrigeración y Aire Acondicionado',
  address:
    'Ignacio Allende #33, Col. Paraje Zacatepec, Alcaldía Iztapalapa, C.P. 09560, Ciudad de México, CDMX',
  shortLocation: 'Iztapalapa · Ciudad de México',
  schedule: 'Lunes a viernes · Desde las 9:00 a.m. · Atención en CDMX y Área Metropolitana',
  phoneDisplay: '+52 56 6210 0600',
  phoneHref: 'tel:+525662100600',
  email: 'contacto@novaaura.mx',
  emailHref: 'mailto:contacto@novaaura.mx',
  whatsappUrl:
    'https://wa.me/525662100600?text=Hola%20Nova%20Aura%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20climatizaci%C3%B3n%20y%20refrigeraci%C3%B3n.',
  facebookUrl: 'https://www.facebook.com/share/1bpuKXMcJZ',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nova+Aura+Refrigeraci%C3%B3n+y+Aire+Acondicionado+Ignacio+Allende+33+Paraje+Zacatepec+Iztapalapa+CDMX',
  googleRating: 4.8,
  googleReviewCount: 74,
  heroImage: '/src/assets/images/hero_nova_aura_home_1797362639141.jpg',
  aboutImage: '/src/assets/images/quienes_somos_mantenimiento_1797362638055.jpg',
  proposalCredit: 'Propuesta privada de Grupo Castillo',
  photoCredit:
    'Fotografías de archivo editorial y referencia visual inspiradas en los perfiles oficiales de Nova Aura en Google Maps y Facebook',
} as const;

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'instalacion-ac',
    number: '01',
    title: 'Instalación de Aire Acondicionado',
    category: 'Climatización',
    summary:
      'Montaje arquitectónico y limpio de equipos minisplit, inverter y multi-split con cálculo de carga térmica, vacío de precisión y pruebas de hermeticidad.',
    includes: 'Soportería, tubería aislada, prueba de vacío y puesta en marcha',
    turnaround: 'Instalación en 1 jornada',
  },
  {
    id: 'mantenimiento-preventivo',
    number: '02',
    title: 'Mantenimiento Preventivo y Correctivo',
    category: 'Mantenimiento',
    summary:
      'Servicio integral de limpieza profunda de serpentines, turbinas, drenajes y verificación electrónica para mantener un enfriamiento constante y bajo consumo eléctrico.',
    includes: 'Lavado a presión controlada, lectura de gas y calibración',
    turnaround: 'Programación el mismo día',
  },
  {
    id: 'reparacion-refrigeracion',
    number: '03',
    title: 'Reparación de Equipos de Refrigeración',
    category: 'Refrigeración',
    summary:
      'Diagnóstico técnico exacto para refrigeradores residenciales y comerciales: corrección de fugas, reemplazo de sensores térmicos, tarjetas y compresores.',
    includes: 'Diagnóstico en sitio, detección de fugas y refacciones',
    turnaround: 'Diagnóstico ágil',
  },
  {
    id: 'fabricacion-ductos',
    number: '04',
    title: 'Fabricación e Instalación de Ductos',
    category: 'Ductería',
    summary:
      'Diseño, fabricación e instalación de ductería térmica en lámina galvanizada y difusores lineales para distribuir aire uniforme en oficinas y residencias.',
    includes: 'Diseño de flujo, aislamiento térmico y rejillas arquitectónicas',
    turnaround: 'Proyecto a medida',
  },
  {
    id: 'sistemas-extraccion',
    number: '05',
    title: 'Sistemas de Extracción y Ventilación',
    category: 'Ventilación',
    summary:
      'Soluciones silenciosas de inyección y extracción de aire limpio para cocinas comerciales, talleres, clínicas y espacios cerrados de alto tránsito.',
    includes: 'Extractores centrífugos, campanas y balanceo de caudal',
    turnaround: 'Proyecto a medida',
  },
  {
    id: 'servicio-emergencia',
    number: '06',
    title: 'Servicio Técnico de Emergencia',
    category: 'Atención prioritaria',
    summary:
      'Respuesta oportuna ante fallas críticas de temperatura en cámaras de conservación, vitrinas refrigeradas y climatización de oficinas o vivienda.',
    includes: 'Atención prioritaria en CDMX y diagnóstico inmediato',
    turnaround: 'Prioridad inmediata',
  },
];

export const PROJECTS_CATALOG: ProjectItem[] = [
  {
    id: 'residencial-terraza',
    title: 'Proyecto Residencial · Climatización Inverter en Terraza y Estancia',
    category: 'Residencial',
    serviceType: 'Instalación de Aire Acondicionado y Difusión Lineal',
    location: 'Zona Sur · Ciudad de México',
    capacity: '36,000 BTU/h · Inverter',
    summary:
      'Integración de difusores lineales ocultos en plafón blanco para mantener una temperatura serena entre la sala principal y la terraza acristalada sin alterar la limpieza arquitectónica del espacio.',
    highlights: [
      'Operación ultra silenciosa por debajo de 24 dB',
      'Control independiente por zona en estancia y terraza',
      'Drenaje oculto y aislamiento térmico anticondensación',
    ],
    image: '/src/assets/images/proyecto_residencial_terraza_1797362639723.jpg',
    imageAlt:
      'Terraza residencial moderna en tonos blanco y azul cielo con difusores lineales de aire acondicionado integrados en el techo',
  },
  {
    id: 'comercial-oficinas',
    title: 'Proyecto Comercial · Climatización Cassette para Oficinas Corporativas',
    category: 'Comercial',
    serviceType: 'Climatización Comercial y Mantenimiento Programado',
    location: 'Benito Juárez · Ciudad de México',
    capacity: '5 Toneladas · Flujo 360°',
    summary:
      'Suministro, instalación y balanceo térmico de equipos tipo cassette de cuatro vías con rejillas de retorno discretas para salas de juntas acristaladas y área abierta de trabajo.',
    highlights: [
      'Distribución homogénea sin corrientes directas sobre escritorios',
      'Plan trimestral de mantenimiento preventivo incluido',
      'Reducción estimada del 28% en consumo eléctrico mensual',
    ],
    image: '/src/assets/images/proyecto_comercial_oficinas_1797362640118.jpg',
    imageAlt:
      'Oficina corporativa luminosa en blanco y azul cielo equipada con aire acondicionado tipo cassette en techo',
  },
  {
    id: 'ducteria-galeria',
    title: 'Proyecto de Ductería · Red de Ventilación y Extracción en Espacio Abierto',
    category: 'Ductería',
    serviceType: 'Fabricación e Instalación de Ductos y Extracción',
    location: 'Iztapalapa · Ciudad de México',
    capacity: '4,200 CFM · Ducto Espiral',
    summary:
      'Fabricación a medida e instalación simétrica de ductería espiral y difusores de largo alcance para renovación constante de aire en nave de doble altura con acabados limpios en blanco mate.',
    highlights: [
      'Trazado simétrico con soportería tensada de alta rigidez',
      'Sellado hermético en uniones para cero pérdidas de presión',
      'Renovación continua de aire con bajo nivel acústico',
    ],
    image: '/src/assets/images/proyecto_ducteria_extraccion_1797362641589.jpg',
    imageAlt:
      'Sistema de ductería de ventilación y extracción en acabado blanco y acero azulado instalado en techo alto',
  },
  {
    id: 'refrigeracion-gourmet',
    title: 'Proyecto Comercial · Cadena de Frío y Vitrinas de Refrigeración',
    category: 'Comercial',
    serviceType: 'Refrigeración Comercial y Calibración de Sensores',
    location: 'Coyoacán · Ciudad de México',
    capacity: '2°C a 4°C · Precisión Digital',
    summary:
      'Acondicionamiento, calibración de sensores térmicos y mantenimiento integral para vitrinas verticales de conservación en boutique gastronómica, asegurando estabilidad térmica las 24 horas.',
    highlights: [
      'Estabilidad térmica precisa sin escarcha en puertas de vidrio',
      'Sustitución preventiva de empaques, filtros y sensores',
      'Respuesta garantizada ante contingencias de cadena de frío',
    ],
    image: '/src/assets/images/proyecto_refrigeracion_comercial_1797362641800.jpg',
    imageAlt:
      'Vitrinas verticales de refrigeración comercial en boutique minimalista blanca con iluminación fría azul cielo',
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Carlos Mendoza R.',
    initials: 'CM',
    dateLabel: 'Hace 2 semanas',
    rating: 5,
    serviceContext: 'Diagnóstico y reparación de refrigerador',
    text: 'Excelente precisión en el diagnóstico técnico. Detectaron una fuga y un sensor dañado en nuestro refrigerador que otros técnicos no habían encontrado. Entrega puntual y todo trabajando perfecto.',
  },
  {
    id: 'rev-2',
    author: 'Mariana Morales G.',
    initials: 'MM',
    dateLabel: 'Hace 1 mes',
    rating: 5,
    serviceContext: 'Instalación de minisplit inverter',
    text: 'Instalaron dos equipos inverter en nuestra casa con un acabado súper limpio, sin cables visibles y dejando todo impecable. Explicaron cómo cuidar los filtros para ahorrar luz.',
  },
  {
    id: 'rev-3',
    author: 'Roberto Sánchez V.',
    initials: 'RS',
    dateLabel: 'Hace 1 mes',
    rating: 5,
    serviceContext: 'Mantenimiento preventivo comercial',
    text: 'Es la tercera vez que contratamos a Nova Aura para los equipos de nuestra oficina y refrigeración. Son rápidos, honestos en el presupuesto y muy confiables en cada visita.',
  },
  {
    id: 'rev-4',
    author: 'Fernanda Castillo L.',
    initials: 'FC',
    dateLabel: 'Hace 2 meses',
    rating: 5,
    serviceContext: 'Reparación de fuga de agua y sensores',
    text: 'Atendieron el problema de fuga de agua y enfriamiento irregular el mismo día. Cambiaron la pieza exacta y comprobaron la temperatura antes de retirarse. Totalmente recomendados en Iztapalapa.',
  },
  {
    id: 'rev-5',
    author: 'Alejandro Navarro P.',
    initials: 'AN',
    dateLabel: 'Hace 3 meses',
    rating: 5,
    serviceContext: 'Fabricación de ductos y extracción',
    text: 'Nos apoyaron con la ductería y extracción de nuestro local. Cumplieron las medidas al milímetro, redujeron el ruido por completo y el ambiente se siente fresco todo el día.',
  },
  {
    id: 'rev-6',
    author: 'Lucía Herrera T.',
    initials: 'LH',
    dateLabel: 'Hace 3 meses',
    rating: 5,
    serviceContext: 'Mantenimiento de aire acondicionado',
    text: 'Servicio súper profesional y respetuoso. Limpiaron a fondo las unidades interiores y exteriores y el aire volvió a enfriar como nuevo desde el primer minuto.',
  },
];
