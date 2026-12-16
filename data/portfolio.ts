// Fuente de datos del portafolio. Mantenerlo en sincronía con registro-2026.md.

import stackLogos from "./stack-logos.json";

export const GITHUB_USER: string = "serranooaaron";

// Mientras GITHUB_USER sea el marcador, la página no muestra enlaces rotos.
export const HAS_LINKS = GITHUB_USER !== "USUARIO";

export type Project = {
  slug: string;
  name: string;
  date: string; // YYYY-MM
  summary: string;
  // Trabajos en grupo: quién hizo qué, en una línea. Los nombres de
  // compañeros van solo si aceptaron aparecer.
  context?: string;
  highlights: string[]; // tres como máximo: lo demás va en el README del repo
  stack: string[];
  image: string; // captura real en public/proyectos, con datos de prueba
  imageAlt: string;
  repo?: string;
  demo?: string;
  featured: boolean;
};

// Proyectos de alumnos que acompañé como docente: el código es de ellos.
// Para sumar uno alcanza con slug, name, date, subject, repo y published.
// Descripción, lenguaje, estrellas y última actualización se leen del repo en vivo.
export type Mentorship = {
  slug: string;
  name: string;
  date: string; // YYYY-MM
  subject: string; // materia en la que se desarrolló
  school?: string;
  repo?: string; // URL del repo de los alumnos en GitHub
  demo?: string;
  // Solo se muestra con published: true. Ponerlo recién cuando los alumnos
  // (y la escuela, si corresponde) dieron permiso para publicarlo.
  published: boolean;
  role?: string; // por defecto "Profesor mentor"
  summary?: string; // si falta, se usa la descripción del repo
  contribution?: string[]; // mi aporte como docente
  stack?: string[];
  authors?: string[]; // nombres solo si los alumnos aceptaron aparecer
};

export type TimelineItem = {
  date: string; // YYYY-MM
  title: string;
  detail: string;
};

export type TeachingPosition = {
  title: string;
  period?: string; // por ejemplo "mar 2023 – actualidad"; si falta no se muestra
};

export type EducationItem = {
  title: string;
  institution?: string;
  period: string;
  current?: boolean;
};

export const profile = {
  name: "Aaron Serrano",
  role: "Data Analyst · Data Scientist · Docente IT",
  // Roles a los que apunto: se destacan en el hero.
  roles: ["Data Analyst", "Data Scientist", "Docente IT"],
  // Títulos que giran alrededor de la foto.
  orbit: ["Data Science", "Data Analyst", "Machine Learning"],
  pitch:
    "Técnico Superior en Análisis de Sistemas y estudiante avanzado de Ciencia de Datos. Combino ingeniería de software rigurosa con pensamiento analítico: entiendo los datos, sé modelarlos y tomo decisiones técnicas con criterio.",
  // Archivo en public/. Con null se muestran las iniciales.
  photo: "/foto.png" as string | null,
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    linkedin: "https://www.linkedin.com/in/serranooaaron/",
  },
};

// Datos de contacto públicos. Los campos vacíos no se muestran.
export const contact = {
  email: "aaronsebastianserrano@gmail.com",
  phone: "+54 11 4163-2769",
  // Formato internacional de WhatsApp para celulares de Argentina: 54 9 + área + número.
  whatsapp: "5491141632769",
  location: "CABA, Buenos Aires, Argentina",
  linkedin: HAS_LINKS ? profile.links.linkedin : "",
  github: HAS_LINKS ? profile.links.github : "",
};

export const projects: Project[] = [
  {
    slug: "biblioteca-digital",
    name: "Biblioteca Digital",
    date: "2026-11",
    summary:
      "Aplicación web de biblioteca: catálogo, préstamos, reservas y reseñas de libros, con panel para administrar libros, préstamos y usuarios.",
    highlights: [
      "Préstamos con vencimiento, lista de espera y reseñas de lectores",
      "Roles con JWT, límite de intentos y cabeceras de seguridad",
      "78 tests de integración y API documentada con Swagger",
    ],
    stack: ["Node.js", "Express", "Handlebars", "MongoDB", "JWT", "Mocha", "Docker"],
    image: "/proyectos/biblioteca-digital.webp",
    imageAlt: "Página de inicio de Biblioteca Digital, con un estante de libros y los datos del catálogo",
    repo: `https://github.com/${GITHUB_USER}/biblioteca-digital`,
    demo: "https://biblioteca-digital-veah.onrender.com/",
    featured: true,
  },
  {
    slug: "tienda-gamer",
    name: "Tienda Gamer",
    date: "2026-11",
    summary:
      "E-commerce de periféricos gamer: catálogo con filtros, carrito, checkout con orden de compra y panel de administración.",
    highlights: [
      "Checkout con stock atómico: la última unidad no se vende dos veces",
      "Cuentas con JWT, límite de intentos y un carrito que solo opera su dueño",
      "Panel con subida de imágenes y 104 tests automáticos de la API",
    ],
    stack: ["Node.js", "Express", "Handlebars", "MongoDB", "JWT", "Mocha"],
    image: "/proyectos/tienda-gamer.webp",
    imageAlt: "Página de inicio de Tienda Gamer, con un micrófono destacado y el acceso al catálogo",
    repo: `https://github.com/${GITHUB_USER}/tienda-gamer`,
    demo: "https://tienda-gamer-fij2.onrender.com/",
    featured: true,
  },
  {
    slug: "sistema-experto-fitness",
    name: "Asistente Experto en Entrenamiento y Nutrición",
    date: "2026-12",
    summary:
      "Sistema experto que arma un plan de entrenamiento y alimentación a partir del perfil de la persona y explica por qué toma cada decisión.",
    context:
      "Trabajo en grupo para Análisis de Datos II (UNICABA, 2026). Partí del repositorio que armó un compañero y lo amplié: reglas nuevas, rutina semanal, PDF, sueño y estrés, pruebas y CI.",
    highlights: [
      "Motor de 41 reglas con encadenamiento hacia adelante y una traza que explica cada decisión",
      "Rutina semanal que reemplaza ejercicios por lesión de lumbar, hombro, rodilla o muñeca, y pautas para celiaquía, dieta vegetariana o vegana e intolerancia a la lactosa",
      "Ajuste por sueño y estrés, plan descargable en PDF y 71 pruebas en CI con Python 3.14 y 3.15",
    ],
    stack: ["Python", "experta", "Streamlit", "Pandas", "ReportLab", "GitHub Actions"],
    image: "/proyectos/sistema-experto-fitness.webp",
    imageAlt:
      "Asistente Experto con el perfil cargado en la barra lateral y el plan generado: calorías, macronutrientes y esquema de entrenamiento",
    repo: `https://github.com/${GITHUB_USER}/sistema-experto-fitness`,
    demo: "https://se-fitness.streamlit.app",
    featured: true,
  },
];

export const mentorships: Mentorship[] = [
  // Plantilla para el próximo proyecto (copiar, completar y poner published: true):
  // {
  //   slug: "nombre-corto",
  //   name: "Nombre del proyecto",
  //   date: "2026-11",
  //   subject: "Prácticas Profesionalizantes",
  //   repo: "https://github.com/usuario/repo",
  //   published: false,
  // },
];

export const timeline: TimelineItem[] = [
  { date: "2026-04", title: "Backend e-commerce", detail: "Express, MongoDB y Handlebars" },
  { date: "2026-08", title: "Biblioteca Digital API", detail: "API testeada y documentada con Swagger" },
  { date: "2026-11", title: "Tienda Gamer y Biblioteca Digital", detail: "Front completo, usuarios con JWT y correcciones de seguridad" },
];

export const education: EducationItem[] = [
  { title: "Licenciatura en Ciencias de Datos", institution: "UNICABA", period: "2025 – actualidad", current: true },
  { title: "Técnico Superior Analista en Sistemas", institution: "IFTS N°4", period: "2024" },
  { title: "Técnico en Computación", institution: "E.T. N°37 D.E. 11 - Hogar Naval Stella Maris", period: "2021" },
];

export const teaching = {
  summary:
    "Docente de nivel técnico secundario, con foco en la inserción laboral de mis estudiantes. Enseñar me formó como profesional: desarrollé criterio para explicar, liderar y acompañar procesos complejos.",
  employer: "GCBA",
  level: "Secundario técnico en Computación",
  // Del más reciente al más antiguo, como en LinkedIn.
  positions: [
    { title: "Profesor de Prácticas Profesionalizantes", period: "2026 – actualidad" },
    { title: "Profesor de Programación Orientada a Objetos", period: "2024 – actualidad" },
    { title: "Ayudante Técnico de Trabajos Prácticos", period: "2022 – 2025" },
    { title: "Profesor de Desarrollo de Sistemas", period: "2022 – 2023" },
  ] as TeachingPosition[],
};

// Tecnología → logo en public/stack. Las que no tienen logo muestran sus iniciales.
export const logos: Record<string, string> = stackLogos;

export const skills: Record<string, string[]> = {
  Lenguajes: ["Java 21", "JavaScript", "Python", "C#", "C++", "PHP"],
  "Backend y frameworks": ["Spring Boot", "Node.js", "Express", "FastAPI", "Django", "Laravel", "React"],
  "Ciencia de Datos y ML": ["Pandas", "NumPy", "Jupyter", "Machine Learning", "Estadística"],
  "Bases de datos": ["PostgreSQL", "MySQL", "SQLite", "MongoDB"],
  "DevOps y calidad": ["Docker", "Git", "Swagger", "Mocha", "Chai", "Supertest"],
};
