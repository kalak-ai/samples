import { describe, expect, it } from 'vitest';
import { i18n } from '../../src/i18n.js';
import ar from '../../src/locales/ar.json';
import de from '../../src/locales/de.json';
import en from '../../src/locales/en.json';

const keys = (o, prefix = '') =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));

describe('the translations', () => {
  it('are in English, German and Arabic', () => {
    expect(Object.keys(i18n.global.messages.value).sort()).toEqual(['ar', 'de', 'en']);
  });

  it('have a message with a placeholder', () => {
    expect(en.basket.count).toBe('You have {count} items');
    i18n.global.locale.value = 'en';
    expect(i18n.global.t('basket.count', { count: 3 })).toBe('You have 3 items');
    i18n.global.locale.value = 'de';
    expect(i18n.global.t('basket.count', { count: 3 })).toBe('Sie haben 3 Artikel');
  });

  it('miss exactly one key in Arabic, and none in German', () => {
    expect(keys(en).filter((k) => !keys(ar).includes(k))).toEqual(['hero.cta']);
    expect(keys(en).filter((k) => !keys(de).includes(k))).toEqual([]);
  });

  it('fall back to English for the key missing in Arabic', () => {
    i18n.global.locale.value = 'ar';
    expect(i18n.global.t('hero.cta')).toBe(en.hero.cta);
  });
});
