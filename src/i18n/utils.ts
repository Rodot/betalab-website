import { translations } from "./translations";
import { translationsLists } from "./translations-lists";

const defaultLang = "en";

export function useTranslations(lang: keyof typeof translations) {
  return function t(key: keyof (typeof translations)[typeof defaultLang]) {
    return translations?.[lang]?.[key] || translations?.[defaultLang]?.[key];
  };
}

export function useTranslationsList(lang: keyof typeof translationsLists) {
  return function t(key: keyof (typeof translationsLists)[typeof defaultLang]) {
    return (
      translationsLists?.[lang]?.[key] ||
      translationsLists?.[defaultLang]?.[key]
    );
  };
}
