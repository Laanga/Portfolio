// All user-facing copy, in Spanish and English. Both objects must keep the same shape:
// arrays are read by position (projects, work, education, arts).

const NEURAL_URL = "https://neural.one";

const projectLinks = {
  dakar: "/proyectos/dakar/",
  deltazero: "/proyectos/deltazero",
  kata: "https://katalibrary.vercel.app/",
};

// Spanish translations
export const es = {
  meta: {
    loading: "Cargando portfolio",
    switchLabel: "EN",
    switchAriaLabel: "Cambiar idioma a inglés",
  },

  profile: {
    role: "AI Product Engineer",
    location: "Madrid, España",
    availability: "Abierto a nuevas oportunidades",
    cvPath: "/CV-Alvaro-Langa.pdf",
  },

  bio: [
    ["Me gusta llevar una idea a algo que la gente usa de verdad, y hacerlo rápido."],
    [
      "Ahora estoy en ",
      { text: "Neural.ONE", url: NEURAL_URL },
      ", construyendo webs y formatos interactivos para marcas. Trabajo con agentes de IA en todo el proceso: ellos escriben mucho código; yo decido qué se construye y cuándo está bien hecho.",
    ],
  ],

  links: {
    github: "GitHub",
    x: "X",
    email: "Escríbeme",
    cv: "Descargar CV",
  },

  sections: {
    projects: "Proyectos",
    projectsNote: "Lo último que he construido",
    work: "Experiencia",
    education: "Formación",
  },

  projects: [
    {
      id: "dakar",
      name: "Historia del Dakar",
      detail: "Documental interactivo sobre 50 años de rally",
      note: "El texto y las fotos avanzan juntos al hacer scroll, en 3 idiomas.",
      url: projectLinks.dakar,
    },
    {
      id: "deltazero",
      name: "DeltaZero",
      detail: "Telemetría y estrategia de Fórmula 1",
      note: "Telemetría de hasta 5 pilotos a la vez, con mapa del circuito.",
      url: projectLinks.deltazero,
    },
    {
      id: "kata",
      name: "Kata (型)",
      detail: "Biblioteca de libros, juegos, películas y series",
      note: "Todo lo que leo, juego y veo en un mismo sitio.",
      url: projectLinks.kata,
    },
  ],

  work: [
    {
      id: "neural",
      name: "Neural.ONE",
      detail: "Desarrollador de Software",
      right: "2025 – hoy",
      url: NEURAL_URL,
      logo: "/images/work/neural.png",
      note: "≈5 h/semana ahorradas automatizando el trafficking · −60 % de errores en banners rich media",
    },
  ],

  education: [
    {
      id: "daw",
      name: "Grado Superior en DAW",
      detail: "IES Gaspar Melchor de Jovellanos",
      right: "2023 – 2025",
      initials: "IES",
    },
    {
      id: "langs",
      name: "Idiomas",
      detail: "Español nativo · Inglés B2",
      right: "",
      initials: "Aa",
    },
  ],

  contact: {
    title: "¿Hablamos?",
    text: "Abierto a nuevas oportunidades en equipos de producto, también en remoto.",
  },

  // Engravings that take turns in the blue panel, in the order of `arts` in MythCycle
  arts: [
    { alt: "Grabado de Ícaro cayendo del cielo, de Hendrick Goltzius (1588)", caption: "Ícaro · Goltzius, 1588" },
    { alt: "Grabado de Dédalo ajustando las alas a Ícaro", caption: "Dédalo e Ícaro" },
    { alt: "Cabeza del Apolo de Belvedere", caption: "Apolo de Belvedere" },
  ],
  athena: "Grabado de Atenea junto al Partenón, sobre las nubes",
};

// English translations
export const en: typeof es = {
  meta: {
    loading: "Loading portfolio",
    switchLabel: "ES",
    switchAriaLabel: "Switch language to Spanish",
  },

  profile: {
    role: "AI Product Engineer",
    location: "Madrid, Spain",
    availability: "Open to new opportunities",
    cvPath: "/CV-Alvaro-Langa-EN.pdf",
  },

  bio: [
    ["I like turning an idea into something people actually use, and doing it fast."],
    [
      "I'm currently at ",
      { text: "Neural.ONE", url: NEURAL_URL },
      ", building websites and interactive formats for brands. I work with AI agents across the whole process: they write a lot of the code; I decide what gets built and when it's done right.",
    ],
  ],

  links: {
    github: "GitHub",
    x: "X",
    email: "Email me",
    cv: "Download CV",
  },

  sections: {
    projects: "Projects",
    projectsNote: "The latest things I've built",
    work: "Work",
    education: "Education",
  },

  projects: [
    {
      id: "dakar",
      name: "Historia del Dakar",
      detail: "Interactive documentary on 50 years of rally",
      note: "Text and photos move together as you scroll, in 3 languages.",
      url: projectLinks.dakar,
    },
    {
      id: "deltazero",
      name: "DeltaZero",
      detail: "Formula 1 telemetry and strategy",
      note: "Telemetry for up to 5 drivers at once, with a circuit map.",
      url: projectLinks.deltazero,
    },
    {
      id: "kata",
      name: "Kata (型)",
      detail: "Library for books, games, movies and series",
      note: "Everything I read, play and watch in one place.",
      url: projectLinks.kata,
    },
  ],

  work: [
    {
      id: "neural",
      name: "Neural.ONE",
      detail: "Software Developer",
      right: "2025 – now",
      url: NEURAL_URL,
      logo: "/images/work/neural.png",
      note: "≈5 h/week saved by automating ad trafficking · −60% errors in rich media banners",
    },
  ],

  education: [
    {
      id: "daw",
      name: "Web Application Development",
      detail: "IES Gaspar Melchor de Jovellanos",
      right: "2023 – 2025",
      initials: "IES",
    },
    {
      id: "langs",
      name: "Languages",
      detail: "Native Spanish · English B2",
      right: "",
      initials: "Aa",
    },
  ],

  contact: {
    title: "Let's talk?",
    text: "Open to new opportunities in product teams, remote included.",
  },

  arts: [
    { alt: "Engraving of Icarus falling from the sky, by Hendrick Goltzius (1588)", caption: "Icarus · Goltzius, 1588" },
    { alt: "Engraving of Daedalus fitting wings to Icarus", caption: "Daedalus and Icarus" },
    { alt: "Head of the Apollo Belvedere", caption: "Apollo Belvedere" },
  ],
  athena: "Engraving of Athena beside the Parthenon, above the clouds",
};

export type TranslationKeys = typeof es;
export type Language = "es" | "en";
export type BioPart = TranslationKeys["bio"][number][number];
export type Row = (TranslationKeys["work"][number] | TranslationKeys["education"][number]) & {
  url?: string;
  logo?: string;
  initials?: string;
  note?: string;
};
