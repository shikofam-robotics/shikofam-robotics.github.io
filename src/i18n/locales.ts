export const locales = ['en', 'ru'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

/** A piece of text in every locale. */
export type L = Record<Lang, string>;
export const l = (en: string, ru: string): L => ({ en, ru });

/** Path of the landing page for a locale: '/' for English, '/ru/' for Russian. */
export const homePath = (lang: Lang) => (lang === defaultLang ? '/' : `/${lang}/`);

export const localeMeta: Record<Lang, { label: string; og: string; ogImage: string }> = {
  en: { label: 'English', og: 'en_US', ogImage: '/og.png' },
  ru: { label: 'Русский', og: 'ru_RU', ogImage: '/og-ru.png' },
};
