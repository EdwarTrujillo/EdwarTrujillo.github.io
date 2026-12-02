// Idiomas soportados (deben coincidir con astro.config.mjs)
export const languages = {
  es: 'Español',
  en: 'English',
} as const;

// Español es el idioma por defecto (sin prefijo en la URL).
// Mantener igual a defaultLocale en astro.config.mjs
export const defaultLang = 'es';

// Español es la fuente de verdad: sus claves definen el contrato
const es = {
  'nav.label': 'Navegación principal',
  'nav.skip': 'Saltar al contenido',
  'nav.services': 'Servicios',
  'nav.process': 'Cómo trabajo',
  'nav.projects': 'Proyectos',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',
  'hero.greeting': 'Hola, soy',
  'hero.title':
    'Creo páginas web y sistemas a la medida para negocios que quieren vender más y organizarse mejor.',
  'hero.subtitle': 'Estudiante de Ingeniería de Sistemas en Popayán, Colombia · Trabajo remoto',
  'hero.ctaProjects': 'Ver proyectos',
  'meta.title': 'Edwar Trujillo | Desarrollo web para negocios',
  'meta.description':
    'Páginas web y sistemas a la medida para negocios que quieren vender más y organizarse mejor.',
} as const;

// Lista de claves válidas, derivada automáticamente de "es"
export type UiKey = keyof typeof es;

// Record obliga a que "en" tenga exactamente las mismas claves que "es"
const en: Record<UiKey, string> = {
  'nav.label': 'Main navigation',
  'nav.skip': 'Skip to content',
  'nav.services': 'Services',
  'nav.process': 'How I work',
  'nav.projects': 'Projects',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'hero.greeting': "Hi, I'm",
  'hero.title':
    'I build websites and custom systems for businesses that want to sell more and stay organized.',
  'hero.subtitle': 'Systems Engineering student in Popayán, Colombia · Remote work',
  'hero.ctaProjects': 'See projects',
  'meta.title': 'Edwar Trujillo | Web development for businesses',
  'meta.description':
    'Websites and custom systems for businesses that want to sell more and stay organized.',
};

export const ui = { es, en } as const;
