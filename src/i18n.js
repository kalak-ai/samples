import { createI18n } from 'vue-i18n';
import ar from './locales/ar.json';
import de from './locales/de.json';
import en from './locales/en.json';

export const languages = ['en', 'de', 'ar'];

// The language comes from `?lang=` in the address, else from the browser, else English.
export function startingLanguage() {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (languages.includes(asked)) return asked;
  const browser = (navigator.language || 'en').slice(0, 2);
  return languages.includes(browser) ? browser : 'en';
}

export function applyDirection(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  missingWarn: false,
  fallbackWarn: false,
  messages: { en, de, ar },
});
