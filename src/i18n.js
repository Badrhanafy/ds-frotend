import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslations from '../src/locals/en.json';
import frTranslations from '../src/locals/fr.json';
import arTranslations from '../src/locals/ar.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      fr: { translation: frTranslations },
      ar: { translation: arTranslations }
    },
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already protects against XSS
    },
    react: {
      useSuspense: false // If you want to use Suspense
    }
  });

export default i18n;