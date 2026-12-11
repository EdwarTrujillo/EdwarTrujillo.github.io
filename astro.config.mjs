// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Un solo lugar para el idioma por defecto: lo usan i18n y el sitemap
const defaultLocale = 'es';

// https://astro.build/config
export default defineConfig({
  // URL final del sitio: Astro la usa para generar enlaces absolutos y SEO
  site: 'https://edwartrujillo.github.io',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale,
    // español en "/" sin prefijo, inglés en "/en/"
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Genera sitemap-index.xml y sitemap-0.xml durante el build
    sitemap({
      // Enlaza cada URL con su versión en el otro idioma (hreflang)
      i18n: {
        defaultLocale,
        // Mismos códigos que los <link hreflang> de BaseLayout
        locales: { es: 'es', en: 'en' },
      },
    }),
  ],
});
