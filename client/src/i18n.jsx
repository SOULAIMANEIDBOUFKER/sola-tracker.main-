import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import de from "./locales/de.json";

const STORAGE_KEY = "app_lang";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      de: { translation: de },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "de"],
    interpolation: { escapeValue: false },

    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: STORAGE_KEY,
      caches: ["localStorage"],
    },

    returnNull: false,
    returnEmptyString: false,
    saveMissing: true,
    missingKeyHandler(lngs, ns, key) {
      // Vite
      const isDev = typeof import.meta !== "undefined" && import.meta.env?.DEV;
      if (isDev) console.warn(`[i18n missing] ${key} -> ${lngs?.join(", ")}`);
    },
  });

export default i18n;
