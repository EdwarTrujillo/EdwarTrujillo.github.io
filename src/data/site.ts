// Datos públicos del sitio: no van en .env porque se publican igual
export const site = {
  name: 'Edwar Trujillo',
  githubUrl: 'https://github.com/EdwarTrujillo',
  linkedinUrl: 'https://www.linkedin.com/in/edwartrujillo',
  // Formato internacional solo con dígitos: wa.me no acepta "+" ni espacios
  whatsappNumber: '573135207632',
  email: 'trujilloortizedwarfernando@gmail.com',
} as const;

// Un solo lugar arma el enlace (lo usan Hero y Contact).
// encodeURIComponent evita que espacios, tildes o "?" rompan la URL
export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
