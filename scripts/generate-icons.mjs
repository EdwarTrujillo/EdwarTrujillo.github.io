// Genera favicon.ico y apple-touch-icon.png a partir de public/favicon.svg.
// Uso: node scripts/generate-icons.mjs (volver a ejecutar si cambia el SVG)
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Rutas relativas a este archivo, no a la carpeta desde donde se ejecuta
const publicDir = new URL('../public/', import.meta.url);
const SVG_SIZE = 64; // tamaño del viewBox de favicon.svg

const svg = await readFile(new URL('favicon.svg', publicDir), 'utf8');

// Rasteriza el SVG directo al tamaño final (sin agrandar un bitmap pequeño)
function renderPng(svgText, size) {
  // 72 dpi = 1 unidad del viewBox por pixel; se escala la densidad
  const density = (72 * size) / SVG_SIZE;
  return sharp(Buffer.from(svgText), { density }).resize(size, size).png().toBuffer();
}

// Un .ico moderno puede contener un PNG: solo le falta una cabecera de 22 bytes
function pngToIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reservado, siempre 0
  header.writeUInt16LE(1, 2); // tipo 1 = ícono
  header.writeUInt16LE(1, 4); // cantidad de imágenes
  header.writeUInt8(size, 6); // ancho
  header.writeUInt8(size, 7); // alto
  header.writeUInt8(0, 8); // sin paleta de colores
  header.writeUInt8(0, 9); // reservado
  header.writeUInt16LE(1, 10); // planos de color
  header.writeUInt16LE(32, 12); // bits por pixel (RGBA)
  header.writeUInt32LE(png.length, 14); // tamaño del PNG
  header.writeUInt32LE(22, 18); // el PNG empieza justo después de la cabecera
  return Buffer.concat([header, png]);
}

// iOS redondea las esquinas y pinta de negro lo transparente: fondo cuadrado
const squareSvg = svg.replace(' rx="14"', '');
if (squareSvg === svg) {
  throw new Error('No se encontró rx="14" en favicon.svg: revisar el script');
}

await writeFile(new URL('apple-touch-icon.png', publicDir), await renderPng(squareSvg, 180));
await writeFile(new URL('favicon.ico', publicDir), pngToIco(await renderPng(svg, 32), 32));

console.log('Íconos generados en public/');
