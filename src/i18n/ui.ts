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
  // Textos compartidos por varias secciones
  'common.newTab': '(se abre en una pestaña nueva)',
  'common.whatsappMessage':
    'Hola Edwar, vi tu portafolio y me gustaría hablar sobre un proyecto.',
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
  'hero.ctaWhatsapp': 'Escríbeme por WhatsApp',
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
  'process.title': 'Cómo trabajo',
  'process.intro': 'Un proceso claro, para que siempre sepas en qué va tu proyecto.',
  'process.step1.title': 'Conversamos',
  'process.step1.desc':
    'Me cuentas qué necesita tu negocio y resolvemos dudas por WhatsApp o videollamada.',
  'process.step2.title': 'Propuesta escrita',
  'process.step2.desc':
    'Te envío por escrito qué incluye el proyecto, el tiempo de entrega y el precio. Así los dos sabemos qué esperar.',
  'process.step3.title': 'Avances constantes',
  'process.step3.desc':
    'Te muestro avances dos veces por semana para que opines y ajustemos a tiempo.',
  'process.step4.title': 'Entrega',
  'process.step4.desc':
    'Recibes el enlace de tu sitio, instrucciones cortas para usarlo y todos los accesos.',
  'process.paymentLabel': 'Forma de pago:',
  'process.payment': '50% al iniciar y 50% al entregar.',
  'projects.title': 'Proyectos',
  'projects.intro': 'Proyectos que desarrollé en la universidad, solo y en equipo.',
  'projects.contribution': 'Mi aporte:',
  'projects.role': 'Rol:',
  'projects.team': 'Proyecto en equipo',
  'projects.solo': 'Proyecto individual',
  'projects.stack': 'Tecnologías',
  'projects.repo': 'Ver código',
  'projects.demo': 'Ver demo',
  'projects.video': 'Ver video',
  'about.title': 'Sobre mí',
  'about.bio1':
    'Soy estudiante de séptimo semestre de Ingeniería de Sistemas en Popayán, Colombia, y trabajo de forma remota con negocios de cualquier ciudad.',
  'about.bio2':
    'En la universidad he trabajado en equipos con Scrum como desarrollador, Scrum Master y Product Owner. Así aprendí a dividir el trabajo en etapas, mostrar avances seguido y escuchar lo que el cliente realmente necesita.',
  'about.photoAlt': 'Edwar Trujillo sonriendo, con camisa tipo polo blanca.',
  'about.skills': 'Habilidades',
  'about.group.web': 'Desarrollo web',
  'about.group.backend': 'Backend y bases de datos',
  'about.group.data': 'Datos e IA',
  'about.group.tools': 'Herramientas',
  'contact.title': 'Hablemos de tu proyecto',
  'contact.intro':
    'Cuéntame qué necesita tu negocio. La primera conversación es sin compromiso.',
  'contact.whatsapp': 'Escríbeme por WhatsApp',
  'contact.email': 'O escríbeme al correo:',
  'contact.github': 'Mira mi código en GitHub',
  'contact.linkedin': 'Conecta conmigo en LinkedIn',
  'footer.github': 'GitHub',
  'notFound.metaTitle': 'Página no encontrada | Edwar Trujillo',
  'notFound.title': 'Página no encontrada',
  'notFound.message': 'La página que buscas no existe o cambió de dirección.',
  'notFound.home': 'Ir al inicio',
  'meta.title': 'Edwar Trujillo | Desarrollo web para negocios',
  'meta.description':
    'Páginas web y sistemas a la medida para negocios que quieren vender más y organizarse mejor.',
  'meta.ogImageAlt':
    'Tarjeta de presentación de Edwar Trujillo: desarrollo web para negocios',
} as const;

// Lista de claves válidas, derivada automáticamente de "es"
export type UiKey = keyof typeof es;

// Record obliga a que "en" tenga exactamente las mismas claves que "es"
const en: Record<UiKey, string> = {
  'common.newTab': '(opens in a new tab)',
  'common.whatsappMessage':
    "Hi Edwar, I saw your portfolio and I'd like to talk about a project.",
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
  'hero.ctaWhatsapp': 'Message me on WhatsApp',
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
  'process.title': 'How I work',
  'process.intro': 'A clear process, so you always know where your project stands.',
  'process.step1.title': 'We talk',
  'process.step1.desc':
    'You tell me what your business needs and we answer questions over WhatsApp or a video call.',
  'process.step2.title': 'Written proposal',
  'process.step2.desc':
    'I send you in writing what the project includes, the timeline and the price, so we both know what to expect.',
  'process.step3.title': 'Regular updates',
  'process.step3.desc':
    'I show you progress twice a week so you can give feedback and we can adjust early.',
  'process.step4.title': 'Delivery',
  'process.step4.desc':
    'You get the link to your site, short instructions on how to use it and all the access details.',
  'process.paymentLabel': 'Payment:',
  'process.payment': '50% upfront and 50% on delivery.',
  'projects.title': 'Projects',
  'projects.intro': 'Projects I built at university, on my own and in teams.',
  'projects.contribution': 'My contribution:',
  'projects.role': 'Role:',
  'projects.team': 'Team project',
  'projects.solo': 'Solo project',
  'projects.stack': 'Tech stack',
  'projects.repo': 'View code',
  'projects.demo': 'Live demo',
  'projects.video': 'Watch video',
  'about.title': 'About me',
  'about.bio1':
    "I'm a 7th-semester Systems Engineering student in Popayán, Colombia, and I work remotely with businesses anywhere.",
  'about.bio2':
    "At university I've worked in Scrum teams as a developer, Scrum Master and Product Owner. That taught me to split work into stages, show progress often and listen to what the client really needs.",
  'about.photoAlt': 'Edwar Trujillo smiling, wearing a white polo shirt.',
  'about.skills': 'Skills',
  'about.group.web': 'Web development',
  'about.group.backend': 'Backend & databases',
  'about.group.data': 'Data & AI',
  'about.group.tools': 'Tools',
  'contact.title': "Let's talk about your project",
  'contact.intro':
    'Tell me what your business needs. The first conversation is free, with no commitment.',
  'contact.whatsapp': 'Message me on WhatsApp',
  'contact.email': 'Or email me at:',
  'contact.github': 'See my code on GitHub',
  'contact.linkedin': 'Connect with me on LinkedIn',
  'footer.github': 'GitHub',
  'notFound.metaTitle': 'Page not found | Edwar Trujillo',
  'notFound.title': 'Page not found',
  'notFound.message': "The page you're looking for doesn't exist or has moved.",
  'notFound.home': 'Go to the home page',
  'meta.title': 'Edwar Trujillo | Web development for businesses',
  'meta.description':
    'Websites and custom systems for businesses that want to sell more and stay organized.',
  'meta.ogImageAlt': "Edwar Trujillo's business card: web development for businesses",
};

export const ui = { es, en } as const;
