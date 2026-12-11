// Genera las imágenes Open Graph (1200x630) para cada idioma.
// Uso: node scripts/generate-og-images.mjs (volver a ejecutar si cambian textos o favicon)
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
// Node 24 ignora los tipos de TypeScript: los textos salen de la fuente de verdad
import { ui } from '../src/i18n/ui.ts';
import config from '../astro.config.mjs';

const publicDir = new URL('../public/', import.meta.url);
const WIDTH = 1200;
const HEIGHT = 630;
const ACCENT = '#0f766e';
const ICON_SIZE = 128;
const ICON_POS = 84; // distancia del ícono al borde superior e izquierdo

// Dominio sin "https://", tomado de la config para no repetirlo
const host = new URL(config.site).host;

// Evita que un "&" o "<" en los textos rompa el SVG (el & va primero)
function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Fondo, marco blanco para el ícono y textos; el ícono se pega después
function buildSvg(name, role) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <rect width="100%" height="100%" fill="${ACCENT}" />
  <rect x="80" y="80" width="136" height="136" rx="32" fill="#fff" />
  <g fill="#fff" font-family="Segoe UI, Arial, sans-serif">
    <text x="80" y="370" font-size="80" font-weight="700">${escapeXml(name)}</text>
    <text x="80" y="450" font-size="44">${escapeXml(role)}</text>
    <text x="80" y="550" font-size="30">${escapeXml(host)}</text>
  </g>
</svg>`;
}

// Mismo cálculo de densidad que en generate-icons.mjs (viewBox de 64)
const faviconSvg = await readFile(new URL('favicon.svg', publicDir));
const iconPng = await sharp(faviconSvg, { density: (72 * ICON_SIZE) / 64 })
  .resize(ICON_SIZE, ICON_SIZE)
  .png()
  .toBuffer();

// Object.keys(ui) recorre todos los idiomas: si se agrega uno, se genera solo
for (const lang of Object.keys(ui)) {
  // meta.title tiene el formato "Nombre | Rol"
  const [name, role] = ui[lang]['meta.title'].split(' | ');
  if (!role) {
    throw new Error(`meta.title (${lang}) debe tener el formato "Nombre | Rol"`);
  }

  const png = await sharp(Buffer.from(buildSvg(name, role)))
    .composite([{ input: iconPng, left: ICON_POS, top: ICON_POS }])
    .png()
    .toBuffer();

  await writeFile(new URL(`og-${lang}.png`, publicDir), png);
  console.log(`Generada public/og-${lang}.png`);
}
