import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import zh from './locales/zh.json';
import en from './locales/en.json';

const resources = {
  zh: { translation: zh },
  en: { translation: en },
};

const fallbackLng = 'zh';
const locales = Localization.getLocales();
const deviceLanguage = locales[0]?.languageCode ?? fallbackLng;
const supportedLanguages = ['zh', 'en'];
const defaultLng = supportedLanguages.includes(deviceLanguage) ? deviceLanguage : fallbackLng;

i18n.use(initReactI18next).init({
  resources,
  lng: defaultLng,
  fallbackLng,
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
  react: {
    useSuspense: false,
  },
});

export const changeLanguage = async (lang: 'zh' | 'en') => {
  await i18n.changeLanguage(lang);
};

export const getCurrentLanguage = (): 'zh' | 'en' => {
  return i18n.language as 'zh' | 'en';
};

export default i18n;
