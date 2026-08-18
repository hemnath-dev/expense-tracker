import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from './locales/en/common.json';
import taCommon from './locales/ta/common.json';
import hiCommon from './locales/hi/common.json';

const savedLanguage = localStorage.getItem('expense-tracker-lang') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: enCommon },
      ta: { common: taCommon },
      hi: { common: hiCommon },
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false, // React already safe from xss
    },
  });

export default i18n;
