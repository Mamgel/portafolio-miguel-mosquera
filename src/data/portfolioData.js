// ============================================================
// DATOS CENTRALIZADOS DEL PORTAFOLIO
// Edita este archivo para actualizar contenido sin tocar componentes.
// Cualquier enlace en null se oculta automáticamente en la UI.
// ============================================================

export const personalInfo = {
  name: 'Miguel Ángel Mosquera',
  role: 'UX/UI Designer & Developer',
  location: 'Colombia',
  formation: 'Estudiante de último semestre de Ingeniería Multimedia',
  monogram: 'MA',
  email: 'miguelmosgonza@gmail.com', 
  linkedin: 'www.linkedin.com/in/miguel-ángel-mosquera-gonzález-473893257',
  github: 'https://github.com/Mamgel',
  cv: null, 
  profileImage: '/profile/Miguel.jpeg',
}

export const navigation = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
]

export const heroContent = {
  eyebrow: 'INGENIERÍA MULTIMEDIA · UX/UI · DEVELOPMENT',
  title: 'Diseño experiencias digitales y las convierto en productos funcionales.',
  subtitle:
    'Soy Miguel Ángel Mosquera, estudiante de Ingeniería Multimedia enfocado en UX/UI y desarrollo de experiencias digitales. Combino diseño, programación y pensamiento de producto para transformar problemas en soluciones interactivas.',
}

export const aboutContent = {
  paragraphs: [
    'Curso el último semestre de Ingeniería Multimedia y mi interés profesional está en el desarrollo de productos digitales que conectan diseño, tecnología y experiencia de usuario.',
    'Mi perfil combina conocimientos en UX/UI con desarrollo web, experiencias interactivas y producción multimedia. Me interesa especialmente participar en procesos donde pueda comprender un problema, diseñar una experiencia y contribuir directamente a su implementación técnica.',
    'Actualmente oriento mi desarrollo profesional hacia el área de desarrollo de software y productos digitales, fortaleciendo mis conocimientos en frontend, backend e integración de servicios.',
  ],
}

// ---------- Filtros de proyectos ----------
export const filterCategories = ['Todos', 'UX/UI', 'Desarrollo', 'UX/UI + Desarrollo', 'Experiencias Multimedia']

// ---------- Proceso de trabajo ----------
export const processSteps = [
  {
    step: '01',
    title: 'Comprender',
    description: 'Explorar el contexto y el problema real detrás de la solicitud, antes de diseñar nada.',
  },
  {
    step: '02',
    title: 'Definir',
    description: 'Delimitar el problema, el objetivo y las necesidades específicas del usuario.',
  },
  {
    step: '03',
    title: 'Diseñar',
    description: 'Estructurar flujos, arquitectura de información e interfaces centradas en el usuario.',
  },
  {
    step: '04',
    title: 'Prototipar',
    description: 'Construir prototipos navegables para validar decisiones antes de programar.',
  },
  {
    step: '05',
    title: 'Desarrollar',
    description: 'Implementar la solución con código, integrando servicios y lógica funcional.',
  },
  {
    step: '06',
    title: 'Evaluar',
    description: 'Revisar el resultado frente al problema original y frente al usuario.',
  },
  {
    step: '07',
    title: 'Iterar',
    description: 'Ajustar el diseño y el desarrollo con base en lo aprendido en cada ciclo.',
  },
]

// ---------- Habilidades ----------
export const skillsGroups = [
  {
    title: 'UX/UI Design',
    items: [
      'Investigación UX',
      'Entrevistas y encuestas',
      'Benchmarking',
      'Arquitectura de información',
      'User flows',
      'Wireframes',
      'Prototipado',
      'Diseño de interfaces',
      'Diseño responsive',
      'Diseño de experiencias interactivas',
      'Game UX',
    ],
  },
  {
    title: 'Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'JSON', 'APIs REST', 'Desarrollo web', 'Integración de servicios', 'Firebase', 'Unity'],
  },
  {
    title: 'Tools',
    items: ['Figma', 'Jira', 'Git', 'GitHub', 'CodeSandbox', 'Piskel'],
  },
  {
    title: 'Multimedia',
    items: ['Blender', 'Substance', 'Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Illustrator'],
  },
]

// ---------- Proyectos ----------
// featured: 1 = proyecto principal (Nivel 1) · 2 = proyecto complementario (Nivel 2)
export const projects = [
  {
    id: 'clasesopolis',
    title: 'Clasesópolis',
    year: '2026',
    type: 'Académico',
    category: 'UX/UI + Desarrollo',
    filterCategory: 'UX/UI + Desarrollo',
    tags: ['UX/UI', 'Development', 'Unity', 'Firebase', 'Scrum'],
    featured: 1,
    description:
      'Sistema multimedia interactivo, mínimo viable, dirigido a estudiantes con dificultades para comprender la Programación Orientada a Objetos. A través de una experiencia gamificada con narrativa y recursos visuales, el proyecto busca facilitar la comprensión de clases, objetos, atributos, métodos y relaciones entre ellos.',
    problem:
      'Los estudiantes de primeros semestres suelen tener dificultades para comprender los conceptos abstractos de la Programación Orientada a Objetos cuando se enseñan de forma exclusivamente teórica.',
    objective:
      'Mejorar la motivación y la comprensión de los conceptos de POO mediante una experiencia inmersiva, y proyectar el uso del sistema multimedia interactivo a futuro.',
    role: 'UX/UI Designer & Developer · Scrum Master',
    contribution: [
      'Lideré la gestión del equipo y aseguré el cumplimiento de los sprints como Scrum Master.',
      'Estructuré la experiencia de usuario y apoyé el diseño UX/UI del sistema.',
      'Programé la pantalla de inicio y el menú de ajustes.',
      'Implementé la cinemática introductoria del juego.',
      'Integré Unity con Google Firebase para el backend del proyecto.',
      'Implementé el registro seguro de usuarios mediante correo electrónico.',
      'Implementé el guardado en la nube del progreso de los jugadores.',
    ],
    teamNote: 'El equipo desarrolló en conjunto el sistema multimedia completo; los puntos anteriores corresponden a mi contribución individual.',
    team: ['Kevin Aristizábal', 'Daniel Cárdenas', 'Santiago Osorio', 'Juan José Gómez', 'Miguel Ángel Mosquera'],
    tools: ['Jira', 'Unity', 'Firebase', 'Figma'],
    result: 'Sistema multimedia mínimo viable, completamente funcional y estable, para la enseñanza de Programación Orientada a Objetos.',
    links: {
      repository: 'https://github.com/rrolface/Clasesopolis',
      demo: 'https://drive.google.com/file/d/1yErmDEqyU2eNAqLsSpcv_eDJ5du9Tr6i/view?usp=drive_link',
      video: 'https://uao-my.sharepoint.com/:v:/g/personal/miguel_a_mosquera_uao_edu_co/IQDSy3QbxDYJTqn0M6Gjxd_FAeUnZ2908AOfbPaIciOG9ps?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=OFebO6',
      demoFallback: 'Demo disponible bajo solicitud.',
      videoFallback: 'Video disponible bajo solicitud.',
    },
    images: [],
  },
  {
    id: 'ecodata-colombia',
    title: 'EcoData Colombia',
    year: '2024',
    type: 'Académico',
    category: 'UX/UI + Desarrollo Web + Data Visualization',
    filterCategory: 'Desarrollo',
    tags: ['UX/UI', 'Development', 'Data Visualization', 'JavaScript', 'JSON'],
    featured: 1,
    description:
      'Diseño y desarrollo de una página web para consultar y visualizar datos ambientales de Colombia, con foco en registros de precipitación y nivel de recursos hídricos. El proyecto procesa datos públicos y los convierte en visualizaciones claras y accesibles para investigadores, estudiantes y público general.',
    problem:
      'Cali se ubica en una región con altos niveles de precipitación, y las lluvias intensas y prolongadas generan desafíos para la gestión adecuada del agua. La información ambiental disponible no siempre es fácil de consultar ni de interpretar.',
    objective:
      'Proporcionar una visualización clara y accesible de datos ambientales de Colombia —precipitación, caudal y nivel de estaciones de monitoreo— facilitando su comprensión y análisis.',
    role: 'UX/UI Designer y Developer',
    contribution: [
      'Recopilé datos abiertos del portal datos.gov.co (precipitación, caudal y nivel de estaciones de monitoreo).',
      'Analicé y procesé la información, exportándola en formato JSON.',
      'Diseñé la interfaz de consulta y visualización.',
      'Desarrollé la página web e implementé la visualización de los datos.',
    ],
    teamNote: null,
    team: ['Miguel Ángel Mosquera'],
    tools: ['HTML5', 'CSS', 'JavaScript', 'CodeSandbox', 'JSON'],
    result: 'Página web funcional y accesible para consultar y visualizar información ambiental de Colombia.',
    links: {
      repository: 'https://codesandbox.io/p/sandbox/long-microservice-zrpr3t',
      demo: 'https://zrpr3t.csb.app/',
      video: null,
      videoFallback: 'Disponible mediante la demo en CodeSandbox.',
    },
    images: [],
  },
  {
    id: 'raeecopoints',
    title: 'RAEEcoPoints',
    year: '2025',
    type: 'Académico',
    category: 'UX/UI Design',
    filterCategory: 'UX/UI',
    tags: ['UX/UI', 'UX Research', 'Figma', 'Prototyping'],
    featured: 1,
    description:
      'Prototipo de aplicación móvil para la gestión de Residuos de Aparatos Eléctricos y Electrónicos (RAEE), orientado a facilitar su correcta disposición y promover la conciencia ambiental en la comunidad universitaria. El proceso partió de investigación con usuarios y benchmarking, y derivó en un prototipo de alta fidelidad.',
    problem: '¿De qué manera influyen, a nivel ambiental, social y de salud pública, los residuos de aparatos eléctricos y electrónicos en Colombia?',
    objective:
      'Facilitar que estudiantes y docentes localicen y utilicen puntos de reciclaje de RAEE, a partir de las necesidades identificadas en la investigación con usuarios.',
    role: 'UX/UI Designer',
    process: ['Investigación UX', 'Encuestas y entrevistas', 'Benchmarking', 'Definición de necesidades', 'Diseño UX/UI', 'Prototipo de alta fidelidad'],
    contribution: [
      'Definición de la paleta de color y la tipografía del producto.',
      'Definición de los elementos visuales del sistema de diseño.',
      'Diseño del flujo de las pantallas principales.',
      'Diseño de la pantalla de bienvenida, inicio y pantalla principal.',
    ],
    teamNote:
      'El equipo realizó en conjunto la investigación con encuestas, entrevistas y benchmarking; mi contribución individual se concentró en las decisiones visuales y el diseño de interfaz descritas arriba.',
    team: ['Camila Paz Ávila', 'Nicolas Rodríguez Carrillo', 'Isabella López Ibarra', 'Miguel Ángel Mosquera'],
    tools: ['Figma'],
    result: 'Prototipo de alta fidelidad desarrollado en Figma.',
    links: {
      repository: null,
      demo: 'https://figma.com/proto/wMAiF46Lv3oAok1mihWbeR/RAEEcoPoints?node-id=457-1360&t=WzzCRDhqkkvP2dWv-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=434%3A1502&show-proto-sidebar=1',
      demoLabel: 'Ver prototipo en Figma',
      video: null,
      videoFallback: 'Puede visualizarse a través del prototipo de Figma.',
    },
    images: [],
  },
  {
    id: 'amanecer-de-los-andes',
    title: 'Amanecer de los Andes',
    year: '2025',
    type: 'Académico',
    category: 'UX/UI + Game Development',
    filterCategory: 'UX/UI + Desarrollo',
    tags: ['UX/UI', 'Game Design', 'Unity', 'Pixel Art'],
    featured: 1,
    description:
      'Juego de aventura y plataformas 2D con estética pixel art inspirado en mitologías andinas. El jugador controla a Mika, una joven guardiana que debe recuperar las "Fibras del Sol" —artefactos que contienen la memoria de las especies y las tradiciones del valle— explorando comunidades, ecosistemas y ruinas, resolviendo puzles y enfrentando manifestaciones de la Niebla, una entidad que roba color y memoria al territorio.',
    problem: null,
    objective: 'Diseñar una experiencia de juego y personajes que transmitan la narrativa andina a través de mecánicas de exploración y puzles.',
    role: 'UX/UI Designer y Developer',
    contribution: ['Diseño general del juego.', 'Diseño de personajes.', 'Diseño de mecánicas de juego.'],
    teamNote: 'El equipo desarrolló el videojuego completo; mi contribución individual se concentró en el diseño del juego, los personajes y las mecánicas.',
    team: ['Cristian Mera', 'Esteban Suarez', 'Edwin Correa', 'Miguel Ángel Mosquera'],
    tools: ['Unity', 'Piskel'],
    result: 'Videojuego de aventura-plataforma 2D con estética pixel art inspirado en mitologías andinas, compuesto por dos niveles.',
    links: {
      repository: 'https://cristianmera25.github.io/WebGrupo5Videojuegos.github.io/index.html',
      repositoryFallback: 'Repositorio disponible próximamente.',
      demo: 'https://drive.google.com/drive/folders/1V4aSFvsUj5o4m4uofYSdF7KAooY0XbRv?usp=sharing',
      video: 'https://www.youtube.com/watch?v=pkonvk6PtPw',
    },
    images: [],
  },
  {
    id: 'noches-de-telarana',
    title: 'Noches de Telaraña',
    year: '2024',
    type: 'Académico',
    category: '3D Animation / Multimedia',
    filterCategory: 'Experiencias Multimedia',
    tags: ['3D Animation', 'Blender', 'Motion'],
    featured: 2,
    description: 'Animación corta en Blender del género comedia de terror, con un artrópodo como antagonista.',
    problem: null,
    objective: null,
    role: 'Animador 3D',
    contribution: ['Diseño de la animación.', 'Edición.', 'Animación 3D.'],
    teamNote: null,
    team: ['Miguel Ángel Mosquera'],
    tools: ['Blender', 'Substance', 'Premiere Pro'],
    result: 'Animación de 1 minuto y 10 segundos.',
    links: {
      repository: null,
      demo: null,
      video: 'https://youtu.be/0RIWnYDWkOM',
    },
    images: [],
  },
  {
    id: 'comercial-mcdonalds',
    title: "Comercial de McDonald's",
    year: '2023',
    type: 'Académico',
    category: 'Motion Graphics / Audiovisual',
    filterCategory: 'Experiencias Multimedia',
    tags: ['Motion Graphics', 'After Effects', 'Audiovisual'],
    featured: 2,
    description: 'Pieza audiovisual publicitaria desarrollada mediante composición, animación y motion graphics.',
    problem: null,
    objective: null,
    role: 'Editor de video y Motion Graphics',
    contribution: ['Diseño de la pieza.', 'Edición.', 'Animación y motion graphics.'],
    teamNote: null,
    team: ['Miguel Ángel Mosquera'],
    tools: ['Adobe Illustrator', 'Adobe After Effects', 'Adobe Premiere Pro'],
    result: 'Pieza audiovisual animada de 22 segundos.',
    links: {
      repository: null,
      demo: null,
      video: 'https://youtu.be/5tjg2ZZCpAs',
      videoFallback: 'Video disponible bajo solicitud.',
    },
    images: [],
  },
]
