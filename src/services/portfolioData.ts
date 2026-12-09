import type { Project, Skill, Experience } from '@/types/portfolio'

/* ══════════════════════════════════════════
   NAV (dynamic labels from i18n)
   ══════════════════════════════════════════ */
export const navKeys = [
  { key: 'nav.home', href: '/', code: '01' },
  { key: 'nav.work', href: '/work', code: '02' },
  { key: 'nav.research', href: '/research', code: '03' },
  { key: 'nav.identity', href: '/identity', code: '04' },
  { key: 'nav.connect', href: '/connect', code: '05' },
]

/* ══════════════════════════════════════════
   PROJECTS (bilingual descriptions)
   ══════════════════════════════════════════ */
export const projects: Project[] = [
  {
    id: 'vr-cognitive-assessment',
    title: 'Thakira — VR Cognitive Assessment System',
    category: 'XR Research · Springer Publication',
    tags: ['Unity', 'C#', 'Meta Quest 2', 'OpenAI', 'Virtual Reality', 'Cognitive Assessment', 'Interactive Avatar'],
    year: '2023',
    description: {
      en: 'Lead author of "Using Virtual Reality to Detect Memory Loss: An Exploratory Study" (Springer Nature, 17CCC). Thakira is a VR program for Meta Quest 2 set in a natural environment with flying invertebrates and an interactive character. It conducts the three-word recall test (R3P) through AI-simulated conversations powered by OpenAI, enabling early detection of verbal memory impairment.',
      es: 'Primera autora de "Using Virtual Reality to Detect Memory Loss: An Exploratory Study" (Springer Nature, 17CCC). Thakira es un programa VR para Meta Quest 2 ambientado en un entorno natural con animales invertebrados voladores y un personaje interactivo. Realiza el test de recuerdo de tres palabras (R3P) mediante conversaciones simuladas con IA de OpenAI, habilitando la detección temprana de deterioro de memoria verbal.',
    },
    status: 'completed',
    metrics: [
      { label: 'Publisher', value: 'Springer' },
      { label: 'Platform', value: 'Unity' },
      { label: 'Conference', value: '17CCC' },
    ],
    color: '#c06cff',
    image: '/ThakiraScene.jpeg',
    featured: true,
  },
  {
    id: 'valu-platform',
    title: 'VALU — Learning & Valuation Platform',
    category: 'Full-Stack Engineering',
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'TypeScript', 'SCRUM', 'REST APIs', 'Go'],
    year: '2025',
    description: {
      en: 'Core contributor to VALU at UBITS — implemented new features and resolved production issues both before and after a corporate acquisition. Contributed to system stability, technical adaptation, and continuous product evolution.',
      es: 'Contribución central a VALU en UBITS — implementó nuevas funcionalidades y resolvió incidentes en producción tanto antes como después de la adquisición corporativa. Contribuyó a la estabilidad del sistema, la adaptación técnica y la evolución continua del producto.',
    },
    status: 'completed',
    metrics: [
      { label: 'Platform', value: 'VALU' },
      { label: 'Pre & Post-acquisition', value: '✓' },
    ],
    color: '#00f0d4',
    image: '/VALU.png',
    featured: true,
  },
  {
    id: 'tul-web-mobile',
    title: 'TUL — Web & Mobile Engineering',
    category: 'Web · Mobile Engineering',
    tags: ['Flutter', 'Dart', 'Go', 'REST APIs', 'SCRUM', 'Performance', 'PostgreSQL', 'Docker'],
    year: '2025',
    description: {
      en: 'Developed features for web and mobile applications using Flutter (Dart) and Golang, improving performance and supporting scalable system growth. Contributed to code migrations and collaborated with product and design teams to deliver business-aligned solutions.',
      es: 'Desarrolló funcionalidades para aplicaciones web y móviles usando Flutter (Dart) y Golang, mejorando el rendimiento y apoyando el crecimiento escalable del sistema. Contribuyó a migraciones de código y colaboró con equipos de producto y diseño.',
    },
    status: 'completed',
    metrics: [
      { label: 'Stack', value: 'Go + Flutter' },
      { label: 'Scale', value: 'LATAM B2B' },
      { label: 'Migrations', value: '✓' },
    ],
    color: '#ffc850',
    image: '/TUL.png',
    featured: true,
  },
  {
    id: 'colivri-digital-twin',
    title: 'Colivri Digital Twin',
    category: 'XR · Degree Project',
    tags: ['Unity', 'C#', 'Vive Pro Eye', 'AR/VR/XR', 'Human-Robot Interfaces'],
    year: '2023',
    description: {
      en: 'Degree project with the Imagine research group at Universidad de los Andes: a Unity digital replica of the Colivri laboratory for experiments with VR, AR, simulators and human-robot interfaces, built in a team of nine.',
      es: 'Proyecto de grado con el grupo de investigación Imagine de la Universidad de los Andes: una réplica digital en Unity del laboratorio Colivri para experimentar con VR, AR, simuladores e interfaces humano-robot, construida en un equipo de nueve.',
    },
    status: 'completed',
    color: '#5fc4c0',
    image: '/ColivriDigitalTwin.jpeg',
    featured: false,
  },
  {
    id: 'mercadolibre',
    title: 'Mercado Libre — Systems Reliability',
    category: 'Backend · Infrastructure',
    tags: ['SQL Optimization', 'DB Migration', 'Messaging Systems', 'Java', 'Internal Tooling'],
    year: '2024 – 2025',
    description: {
      en: 'Software Intern at the largest e-commerce company in Latin America. Optimized SQL queries, ensured internal systems reliability, participated in database and messaging system migrations in production environments, and improved technical documentation.',
      es: 'Intern de Software en la empresa de e-commerce más grande de Latinoamérica. Optimizó queries SQL, aseguró la confiabilidad de sistemas internos, participó en migraciones de bases de datos y sistemas de mensajería en producción, y mejoró la documentación técnica.',
    },
    status: 'completed',
    color: '#9bbbff',
    featured: false,
  },
  {
    id: 'ml-libraries',
    title: 'ML Libraries — Image Processing & Data Analysis',
    category: 'Machine Learning · Tools',
    tags: ['Python', 'Computer Vision', 'Machine Learning', 'NLP', 'Data Processing'],
    year: '2023 – 2024',
    description: {
      en: 'Developed software libraries for image processing, data analysis, and text processing using machine learning tools in collaborative academic environments. Also participated in programming competitions focused on efficient and scalable solutions.',
      es: 'Desarrolló librerías de software para procesamiento de imágenes, análisis de datos y texto usando herramientas de machine learning en entornos académicos colaborativos. Participó en competencias de programación orientadas a soluciones eficientes y escalables.',
    },
    status: 'completed',
    color: '#7a9690',
    featured: false,
  },
]

/* ══════════════════════════════════════════
   SKILLS
   ══════════════════════════════════════════ */
export const skills: Skill[] = [
  { name: 'React / Next.js', level: 78, category: 'frontend' },
  { name: 'TypeScript / JavaScript', level: 80, category: 'frontend' },
  { name: 'HTML & CSS', level: 85, category: 'frontend' },

  { name: 'Flutter / Dart', level: 76, category: 'frontend' },

  { name: 'Golang', level: 70, category: 'backend' },
  { name: 'Node.js', level: 72, category: 'backend' },
  { name: 'Python', level: 74, category: 'backend' },
  { name: 'Java / C#', level: 65, category: 'backend' },

  { name: 'Product Design', level: 45, category: 'ux' },

  { name: 'XR / VR', level: 78, category: 'research' },
  { name: 'Computer Vision', level: 58, category: 'research' },
  { name: 'HCI Research', level: 52, category: 'research' },

  { name: 'PostgreSQL / Firebase', level: 72, category: 'tools' },
  { name: 'Docker / CI-CD', level: 60, category: 'tools' },
  { name: 'Git / Jira / Agile', level: 82, category: 'tools' },
]

/* ══════════════════════════════════════════
   EXPERIENCE — exact CV dates, bilingual
   ══════════════════════════════════════════ */
export const experience: Experience[] = [
  {
    company: 'Lummo',
    role: 'AI Engineer',
    period: 'Jan 2026 – Present',
    description: {
      en: 'Building the platform hospitals use to identify eligible patients for clinical trials, working across the stack. Integrating a large language model (Anthropic\'s Claude) into the core product, with patient data privacy and scalability as first-order constraints, and provisioning AWS infrastructure with Terraform.',
      es: 'Construyo la plataforma que usan los hospitales para identificar pacientes elegibles para ensayos clínicos, trabajando en todo el stack. Integro un modelo de lenguaje (Claude de Anthropic) en el producto, con la privacidad de los datos de pacientes y la escalabilidad como restricciones principales, y aprovisiono infraestructura en AWS con Terraform.',
    },
    tags: ['Next.js', 'TypeScript', 'Firebase', 'LLMs', 'Claude API', 'AWS', 'Terraform', 'Healthcare'],
  },
  {
    company: 'TUL',
    role: 'Software Engineer',
    period: 'Aug 2025 – Dec 2025',
    description: {
      en: 'Developed features for web and mobile applications using Flutter (Dart) and Golang, improving performance and supporting scalable system growth. Contributed to code migrations and collaborated with product and design teams to deliver business-aligned solutions.',
      es: 'Desarrolló funcionalidades para aplicaciones web y móviles con Flutter (Dart) y Golang, mejorando el rendimiento y apoyando la escalabilidad. Contribuyó a migraciones de código y colaboró con equipos de producto y diseño.',
    },
    tags: ['Flutter', 'Dart', 'Golang', 'REST APIs', 'Agile', 'Code Migration'],
  },
  {
    company: 'UBITS',
    role: 'Software Engineer — VALU Platform',
    period: 'Feb 2025 – Jun 2025',
    description: {
      en: 'Worked on the VALU platform, implementing new features and resolving production issues. Contributed to system stability and adaptation after acquisition, supporting continuous product evolution.',
      es: 'Trabajó en la plataforma VALU implementando nuevas funcionalidades y resolviendo incidentes en producción. Contribuyó a la estabilidad del sistema y su adaptación tras la adquisición, apoyando la evolución continua del producto.',
    },
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Production', 'Post-acquisition'],
  },
  {
    company: 'Mercado Libre',
    role: 'Software Intern',
    period: 'Aug 2024 – Feb 2025',
    description: {
      en: 'Optimized SQL queries and supported internal systems, ensuring reliability and efficient issue resolution. Participated in database and messaging migrations in production environments. Improved system understanding through clear technical documentation.',
      es: 'Optimizó queries SQL y dio soporte a sistemas internos, asegurando confiabilidad y resolución eficiente de incidentes. Participó en migraciones de bases de datos y sistemas de mensajería en producción. Mejoró la comprensión del sistema mediante documentación técnica clara.',
    },
    tags: ['SQL Optimization', 'Java', 'DB Migration', 'Messaging Systems', 'Technical Documentation'],
  },
  {
    company: 'Mitacs Globalink · University of British Columbia (Okanagan)',
    role: 'Research Intern',
    period: 'May 2024 – Jul 2024',
    description: {
      en: 'Built a VR system on Meta Quest Pro to support emotion recognition in children with autism: a first-person avatar that mirrors the user\'s gestures and reflects their emotions through real-time facial expression recognition (camera-to-server pipeline), plus multiplayer rooms with Photon Fusion 2. Kelowna, Canada.',
      es: 'Construyó un sistema VR en Meta Quest Pro para apoyar el reconocimiento de emociones en niños con autismo: un avatar en primera persona que imita los gestos del usuario y refleja sus emociones mediante reconocimiento de expresiones faciales en tiempo real (pipeline cámara-servidor), además de salas multijugador con Photon Fusion 2. Kelowna, Canadá.',
    },
    tags: ['Unity', 'C#', 'Meta Quest Pro', 'Emotion Recognition', 'Autism', 'Gesture Tracking', 'Photon Fusion 2'],
  },
  {
    company: 'Universidad de los Andes · Imagine research group',
    role: 'Degree Project — Colivri Digital Twin',
    period: 'Aug 2023 – Dec 2023',
    description: {
      en: 'Co-developed, in a team of nine, a Unity digital replica of the Colivri laboratory for experiments with VR, AR, simulators and human-robot interfaces.',
      es: 'Co-desarrolló, en un equipo de nueve, una réplica digital en Unity del laboratorio Colivri para experimentar con VR, AR, simuladores e interfaces humano-robot.',
    },
    tags: ['Unity', 'C#', 'Vive Pro Eye', 'AR/VR/XR', 'Digital Twin', 'Human-Robot Interfaces'],
  },
  {
    company: 'Universidad de los Andes',
    role: 'Undergraduate Researcher — advised by Prof. Pablo Figueroa',
    period: 'Jan 2023 – Jun 2023',
    description: {
      en: 'Developed Thakira, a VR tool for Meta Quest 2 in which an animated character administers the three-word recall test (R3P) by voice, using Whisper, GPT-3.5 and text-to-speech, with distractors of increasing complexity. Designed a validation study with 50 participants. Lead-author publication in Springer Nature, presented at the 17th Colombian Computing Conference (17CCC).',
      es: 'Desarrolló Thakira, una herramienta VR para Meta Quest 2 en la que un personaje animado aplica por voz el test de recuerdo de tres palabras (R3P), usando Whisper, GPT-3.5 y texto a voz, con distractores de complejidad creciente. Diseñó un estudio de validación con 50 participantes. Publicación como primera autora en Springer Nature, presentada en la 17CCC.',
    },
    tags: ['Unity', 'C#', 'Meta Quest 2', 'OpenAI', 'Virtual Reality', 'Cognitive Assessment', 'Springer'],
  },
  {
    company: 'Universidad de los Andes',
    role: 'Teaching Assistant — Data Structures & Algorithms',
    period: 'Jan 2023 – Jun 2023',
    description: {
      en: 'Supported Data Structures course, helping students solve complex problems and strengthen programming fundamentals at one of Latin America\'s top universities.',
      es: 'Apoyó el curso de Estructuras de Datos, ayudando a los estudiantes a resolver problemas complejos y fortalecer los fundamentos de programación en una de las mejores universidades de Latinoamérica.',
    },
    tags: ['Data Structures', 'Algorithms', 'Teaching', 'Java', 'Problem Solving'],
  },
  {
    company: 'Universidad de los Andes',
    role: 'Teaching Assistant — Introduction to Programming',
    period: 'Aug 2020 – Nov 2020',
    description: {
      en: 'Supported Introduction to Programming course, helping students solve complex problems and strengthen programming fundamentals.',
      es: 'Apoyó el curso de Introducción a la Programación, ayudando a los estudiantes a resolver problemas complejos y fortalecer los fundamentos de programación.',
    },
    tags: ['Programming Fundamentals', 'Teaching', 'Python', 'Student Support'],
  },
]

/* ══════════════════════════════════════════
   RESEARCH (bilingual)
   ══════════════════════════════════════════ */
export const researchTopics = [
  {
    id: 'springer-vr-memory',
    title: {
      en: '"Using VR to Detect Memory Loss" — Springer Nature',
      es: '"Using VR to Detect Memory Loss" — Springer Nature',
    },
    status: 'Published',
    statusColor: 'cyan' as const,
    abstract: {
      en: 'Software that leverages virtual reality (VR) and OpenAI services to assess and detect early cognitive impairments, especially in verbal memory. The Thakira program, created for the Meta Quest 2, presents a natural environment with flying invertebrate animals and an interactive character. Through AI-simulated conversations, the three-word recall test (R3P) is carried out. This approach could help identify verbal memory impairment in people with neurocognitive disorders and alert them to the need for early professional attention.',
      es: 'Software que utiliza realidad virtual (VR) y servicios de OpenAI para evaluar y detectar tempranamente deterioro cognitivo, especialmente en memoria verbal. El programa Thakira, creado para Meta Quest 2, presenta un entorno natural con animales invertebrados voladores y un personaje interactivo. Mediante conversaciones simuladas con IA, se realiza el test de recuerdo de tres palabras (R3P). Este enfoque puede ayudar a identificar deterioro de memoria verbal en personas con trastornos neurocognitivos.',
    },
    tags: ['Virtual Reality', 'Meta Quest 2', 'OpenAI', 'Cognitive Assessment', 'Verbal Memory', 'R3P Test', 'Springer Nature', '17CCC'],
    progress: 100,
  },
  {
    id: 'xr-emotional-avatars',
    title: {
      en: 'Real-Time Emotional Recognition in Immersive XR',
      es: 'Reconocimiento Emocional en Tiempo Real en XR',
    },
    status: 'Completed',
    statusColor: 'amber' as const,
    abstract: {
      en: 'Mitacs Globalink internship (2024): a real-time facial expression recognition pipeline integrated into a multiplayer VR environment, where avatars reflect the user\'s emotional state.',
      es: 'Pasantía Mitacs Globalink (2024): un pipeline de reconocimiento de expresiones faciales en tiempo real integrado en un entorno VR multijugador, donde los avatares reflejan el estado emocional del usuario.',
    },
    tags: ['Meta Quest Pro', 'Unity', 'Emotion Recognition', 'Real-time Systems', 'Avatar Interaction', 'Photon Fusion 2'],
    progress: 100,
  },
  {
    id: 'spatial-interfaces-hci',
    title: {
      en: 'Spatial Interfaces & New Interaction Paradigms',
      es: 'Interfaces Espaciales y Nuevos Paradigmas de Interacción',
    },
    status: 'Active',
    statusColor: 'purple' as const,
    abstract: {
      en: 'Exploration of interaction paradigms for mixed and spatial computing environments. Research on how gestural models and adaptive interfaces can reduce cognitive load and improve user efficiency in XR environments.',
      es: 'Exploración de paradigmas de interacción para entornos de computación mixta y espacial. Investigación sobre cómo los modelos gestuales e interfaces adaptativas pueden reducir la carga cognitiva y mejorar la eficiencia del usuario en entornos XR.',
    },
    tags: ['HCI', 'Spatial Computing', 'Mixed Reality', 'Gestural Interfaces', 'UX Research'],
    progress: 55,
  },
]

/* ══════════════════════════════════════════
   TECH STACK (marquee)
   ══════════════════════════════════════════ */
export const techStack = [
  'React', 'Next.js', 'TypeScript', 'Flutter', 'Dart',
  'Golang', 'Node.js', 'Python', 'Java', 'C#',
  'PostgreSQL', 'Firebase', 'MongoDB', 'Docker',
  'Unity', 'Meta Quest', 'Computer Vision',
  'LLMs', 'Claude API', 'OpenAI API', 'AWS', 'Terraform',
  'REST APIs', 'CI/CD', 'Agile', 'Springer Published',
]
