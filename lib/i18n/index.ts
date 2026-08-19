import { Locale, TranslationDictionary } from './types';
import { es } from './locales/es';
import { en } from './locales/en';
import { fr } from './locales/fr';

export const dictionaries: Record<Locale, TranslationDictionary> = {
  es,
  en,
  fr,
};

export function getDictionary(locale: Locale): TranslationDictionary {
  return dictionaries[locale] || dictionaries.es;
}

/**
 * Utility to resolve nested translation keys e.g. "navbar.buy" or "hero.categories.house"
 */
export function getNestedTranslation(
  dict: TranslationDictionary,
  path: string,
  params?: Record<string, string | number>
): string {
  const keys = path.split('.');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = dict;

  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return path; // Fallback to path key if missing
    }
  }

  if (typeof current === 'string') {
    if (params) {
      return Object.entries(params).reduce(
        (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
        current
      );
    }
    return current;
  }

  return path;
}
