// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL final del sitio: Astro la usa para generar enlaces absolutos y SEO
  site: 'https://edwartrujillo.github.io',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    // español en "/" sin prefijo, inglés en "/en/"
    routing: { prefixDefaultLocale: false },
  },
});
