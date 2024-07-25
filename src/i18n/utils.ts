import { translations } from "./translations";

const defaultLang = "en";

export function useTranslations(lang: keyof typeof translations) {
  return function t(key: keyof (typeof translations)[typeof defaultLang]) {
    return (
      translations[lang as typeof defaultLang][key] ||
      translations[defaultLang][key]
    );
  };
}
