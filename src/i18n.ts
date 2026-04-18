import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar.json'
import en from './locales/en.json'
import fr from './locales/fr.json'

function applyDocumentLangDir(lng: string) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lng
  document.documentElement.dir = lng.startsWith('ar') ? 'rtl' : 'ltr'
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    ar: { translation: ar },
  },
  lng: typeof navigator !== 'undefined' ? navigator.language.split('-')[0] : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

applyDocumentLangDir(i18n.language)
i18n.on('languageChanged', applyDocumentLangDir)

export default i18n
