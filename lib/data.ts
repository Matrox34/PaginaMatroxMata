export type Service = {
  title: string;
  description: string;
  features: string[];
  from: string;
  icon: string;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    title: 'Páginas Web',
    description:
      'Sitios modernos, rápidos y responsivos que convierten visitantes en clientes.',
    features: [
      'Landing pages y sitios corporativos',
      'Tiendas online con pagos',
      'Optimización SEO y velocidad',
      'Mantenimiento y soporte',
    ],
    from: 'Desde $150 USD',
    icon: 'Globe',
  },
  {
    title: 'Redes e Infraestructura TI',
    description:
      'Diseño, cableado e instalación de redes para hogares y empresas.',
    features: [
      'Cableado estructurado Cat6 / fibra',
      'Configuración de routers y switches',
      'WiFi de cobertura total',
      'Servidores y backup en la nube',
    ],
    from: 'Desde $80 USD',
    icon: 'Network',
  },
  {
    title: 'Cámaras de Seguridad',
    description:
      'Vigilancia HD con acceso desde tu celular, las 24 horas del día.',
    features: [
      'Cámaras IP 4K con visión nocturna',
      'Visualización remota desde el móvil',
      'Grabación en la nube o NVR',
      'Mantenimiento preventivo',
    ],
    from: 'Desde $60 USD por cámara',
    icon: 'Cctv',
  },
  {
    title: 'Imagen Digital y Marketing',
    description:
      'Identidad visual y redes sociales que hacen crecer tu marca.',
    features: [
      'Branding: logo y manual de marca',
      'Gestión de redes sociales',
      'Creativos, video y pauta publicitaria',
      'Analítica y reportes mensuales',
    ],
    from: 'Desde $100 USD / mes',
    icon: 'Megaphone',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Tienda Virtual Aurora',
    category: 'Web',
    description:
      'E-commerce con pasarela de pagos, catálogo dinámico y panel de administración. +140% en ventas online el primer trimestre.',
    image:
      'https://images.pexels.com/photos/159299/graphic-design-studio-tracfone-programming-html-159299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Next.js', 'E-commerce', 'SEO'],
  },
  {
    title: 'Red Corporativa Nexus',
    category: 'Redes',
    description:
      'Cableado estructurado y WiFi de alta densidad para oficina de 40 puestos con redundancia y monitoreo remoto.',
    image:
      'https://images.pexels.com/photos/4682189/pexels-photo-4682189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Cat6', 'Switching', 'WiFi 6'],
  },
  {
    title: 'Vigilancia Torre Norte',
    category: 'Cámaras',
    description:
      'Sistema de 16 cámaras 4K con grabación en la nube y acceso remoto para cadena de comercios.',
    image:
      'https://images.pexels.com/photos/20783671/pexels-photo-20783671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['CCTV IP', 'NVR', 'Acceso remoto'],
  },
  {
    title: 'Campaña Digital Kaffa',
    category: 'Marketing',
    description:
      'Rebranding completo y gestión de redes para cafetería local: +28k de alcance orgánico en 90 días.',
    image:
      'https://images.pexels.com/photos/12199411/pexels-photo-12199411.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Branding', 'Redes sociales', 'Contenido'],
  },
  {
    title: 'Portal Inmobiliario CasaNova',
    category: 'Web',
    description:
      'Plataforma de publicación de propiedades con buscador avanzado, galerías y formulario de visitas.',
    image:
      'https://images.pexels.com/photos/9858906/pexels-photo-9858906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Next.js', 'Buscador', 'UX'],
  },
  {
    title: 'Data Center Sala privilege',
    category: 'Redes',
    description:
      'Migración de servidor local a sala técnica con UPS, climatización y respaldo automático diario.',
    image:
      'https://images.pexels.com/photos/4864249/pexels-photo-4864249.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Servidores', 'Backup', 'UPS'],
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Escuchamos',
    description:
      'Analizamos tu necesidad y definimos juntos el alcance del proyecto.',
  },
  {
    title: 'Diseñamos',
    description:
      'Proponemos la solución ideal con tiempos y costos claros desde el inicio.',
  },
  {
    title: 'Construimos',
    description:
      'Desarrollamos con entregas visibles y comunicación constante.',
  },
  {
    title: 'Lanzamos',
    description:
      'Puesta en marcha, capacitación y soporte continuo post-entrega.',
  },
];

export const FAQS = [
  {
    q: '¿Cuánto tarda una página web?',
    a: 'Una landing page profesional está lista en 1 a 2 semanas. Un sitio completo o tienda online toma entre 3 y 5 semanas según el alcance.',
  },
  {
    q: '¿Puedo pagar en cuotas?',
    a: 'Sí. Trabajamos con 50% para iniciar y 50% al entregar. En proyectos grandes manejamos planes de 2 a 4 pagos.',
  },
  {
    q: '¿Las cámaras se pueden ver desde el celular?',
    a: 'Todos los sistemas que instalamos incluyen visualización remota gratis desde tu teléfono, sin mensualidades obligatorias.',
  },
  {
    q: '¿Dan soporte después de entregar?',
    a: 'Todo proyecto incluye 30 días de soporte gratuito. Luego ofrecemos planes de mantenimiento desde $25 USD al mes.',
  },
];

export const SERVICE_OPTIONS = [
  'Página Web',
  'Redes / Infraestructura TI',
  'Cámaras de Seguridad',
  'Marketing Digital',
  'Otro',
];
