export type Lang = 'en' | 'id';

export const LANG_COOKIE = 'digilab-lang';

/**
 * Picks the starting language: a saved choice wins; otherwise visitors whose browser
 * prefers Indonesian get ID and everyone else gets EN.
 */
export function resolveLang(cookieValue: string | undefined, acceptLanguage: string | null): Lang {
  if (cookieValue === 'en' || cookieValue === 'id') return cookieValue;
  const primary = (acceptLanguage ?? '').split(',')[0]?.trim().toLowerCase() ?? '';
  return primary.startsWith('id') || primary.startsWith('in') ? 'id' : 'en';
}
