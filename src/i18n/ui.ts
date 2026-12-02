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
  'services.title': '¿En qué te puedo ayudar?',
  'services.includes': 'Incluye',
  'services.idealFor': 'Ideal para:',
  'services.web.title': 'Páginas web y landing pages',
  'services.web.problem':
    'Tus clientes te buscan en internet y no te encuentran, o solo te ven en redes sociales.',
  'services.web.include1': 'Diseño que se ve bien en celular',
  'services.web.include2': 'Botón directo a tu WhatsApp',
  'services.web.include3': 'Configuración básica para aparecer en Google',
  'services.web.include4': 'Publicación en internet con tu dominio',
  'services.web.ideal':
    'Restaurantes, tiendas, consultorios y emprendimientos que quieren más clientes.',
  'services.systems.title': 'Sistemas web a la medida',
  'services.systems.problem':
    'Manejas tu negocio con hojas de Excel, cuadernos o mensajes sueltos, y la información se pierde.',
  'services.systems.include1': 'Módulos según tu negocio: inventario, citas, clientes, ventas',
  'services.systems.include2': 'Acceso con usuario y contraseña por roles',
  'services.systems.include3': 'Base de datos segura con tu información',
  'services.systems.include4': 'Reportes para tomar decisiones',
  'services.systems.ideal': 'Negocios que están creciendo y necesitan orden en sus procesos.',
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
  'services.title': 'How I can help',
  'services.includes': "What's included",
  'services.idealFor': 'Ideal for:',
  'services.web.title': 'Websites & landing pages',
  'services.web.problem':
    "Customers look for you online and can't find you, or only see you on social media.",
  'services.web.include1': 'Design that looks great on phones',
  'services.web.include2': 'A direct button to your WhatsApp',
  'services.web.include3': 'Basic setup to show up on Google',
  'services.web.include4': 'Publishing online with your domain',
  'services.web.ideal':
    'Restaurants, shops, clinics and small businesses that want more customers.',
  'services.systems.title': 'Custom web systems',
  'services.systems.problem':
    'You run your business on spreadsheets, notebooks or scattered messages, and information gets lost.',
  'services.systems.include1':
    'Modules for your business: inventory, appointments, customers, sales',
  'services.systems.include2': 'Login with username, password and roles',
  'services.systems.include3': 'A secure database for your information',
  'services.systems.include4': 'Reports to help you make decisions',
  'services.systems.ideal': 'Growing businesses that need to organize their processes.',
  'meta.title': 'Edwar Trujillo | Web development for businesses',
  'meta.description':
    'Websites and custom systems for businesses that want to sell more and stay organized.',
};

export const ui = { es, en } as const;
