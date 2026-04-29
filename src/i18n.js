import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation resources directly
import enTranslations from '../public/assets/i18n/translations/en.json';
import arTranslations from '../public/assets/i18n/translations/ar.json';
import esTranslations from '../public/assets/i18n/translations/es.json';
import frTranslations from '../public/assets/i18n/translations/fr.json';

// Get initial language from localStorage (same key as Redux uses)
const getInitialLanguage = () => {
    const item = window.localStorage.getItem('language');
    return item ? JSON.parse(item) : 'en';
};

const defLanguage = getInitialLanguage();

// Default resources for fallback - use specific files if available, otherwise English
const defaultResources = {
  en: {
    translations: enTranslations
  },
  ar: {
    translations: arTranslations // Use Arabic file if available
  },
  es: {
    translations: esTranslations // Use Spanish file if available
  },
  fr: {
    translations: frTranslations // Use French file if available
  }
};

// Function to create resources from backend languages
const createResourcesFromBackendLanguages = (backendLanguages) => {
  const resources = {};
  
  // Map of available translation files
  const translationMap = {
    'en': enTranslations,
    'ar': arTranslations,
    'es': esTranslations,
    'fr': frTranslations
  };
  
  backendLanguages.forEach(lang => {
    // Use specific language file if available, otherwise fall back to English
    const translations = translationMap[lang.code] || enTranslations;
    resources[lang.code] = {
      translations: translations
    };
  });
  
  return resources;
};

i18n
    .use(initReactI18next)
    .use(LanguageDetector)
    .init({
        lng: defLanguage,
        resources: defaultResources,
        fallbackLng: defLanguage,
        supportedLngs: ['en', 'ar', 'es', 'fr'],
        
        debug: import.meta.env.DEV,
        ns: ['translations'],
        defaultNS: 'translations',
        keySeparator: '.',
        interpolation: {
            escapeValue: false,
            formatSeparator: ','
        },
        react: {
            useSuspense: false,
        },
        detection: {
            order: [
                'localStorage', 
                'navigator', 
                'htmlTag',
                'path',
                'subdomain'
            ],
            lookupLocalStorage: 'i18nextLng',
            lookupFromPathIndex: 0,
            caches: ['localStorage'],
            excludeCacheFor: ['cimode'],
            checkWhitelist: true,
        },
    })


i18n.on('languageChanged', (lang) => {
    const html = document.querySelector('html');
    if (html) {
        html.setAttribute('lang', lang);
        // Set direction for RTL languages
        const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
        const direction = rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
        html.setAttribute('dir', direction);
    }
});

// Function to update i18n resources with backend languages
export const updateI18nResources = (backendLanguages) => {
    const newResources = createResourcesFromBackendLanguages(backendLanguages);
    const supportedLngs = backendLanguages.map(lang => lang.code);
    
    // Update i18n resources
    Object.keys(newResources).forEach(lng => {
        i18n.addResourceBundle(lng, 'translations', newResources[lng].translations, true, true);
    });
    
    // Update supported languages
    i18n.options.supportedLngs = supportedLngs;
    
    return newResources;
};

// Function to sync i18n with Redux store
export const syncLanguageWithRedux = (store) => {
    const { language, backEndLanguage } = store.getState().AuthReducer;
    
    // Update resources if backend languages are available
    if (backEndLanguage && backEndLanguage.length > 0) {
        updateI18nResources(backEndLanguage);
    }
    
    // Change language if needed
    if (language && language !== i18n.language) {
        i18n.changeLanguage(language);
    }
};

export default i18n