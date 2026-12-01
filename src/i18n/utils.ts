import { ui, defaultLang, type UiKey } from './ui';

// Idiomas válidos derivados del diccionario: 'es' | 'en'
export type Lang = keyof typeof ui;

// Lee el idioma del primer segmento de la URL: /en/... -> 'en', / -> 'es'
export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/');
  // hasOwn y no "in": "in" también acepta claves heredadas como "toString"
  if (Object.hasOwn(ui, segment)) return segment as Lang;
  return defaultLang;
}

// Devuelve t(key) para un idioma; solo acepta claves que existen en ui.ts
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key];
  };
}
