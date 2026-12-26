import locales from './locales.json' with { type: 'json' };

export const captionLanguages = Object.values(locales);

function selectLocale(languages) {
  for (const language of languages) {
    const [base, ...subtags] = language.toLowerCase().split('-');
    if (base === 'zh') {
      return subtags.some(tag => ['hant', 'tw', 'hk', 'mo'].includes(tag)) ? 'zh-TW' : 'zh-CN';
    }
    if (Object.hasOwn(locales, base)) return base;
  }
  return 'en';
}

export const localeCode = selectLocale([
  ...(navigator.languages ?? []), navigator.language ?? '', document.documentElement.lang,
]);
export const locale = locales[localeCode];

export function t(key, values = {}) {
  return locale.messages[key].replace(/\{(\w+)\}/g, (_, field) => String(values[field] ?? ''));
}
