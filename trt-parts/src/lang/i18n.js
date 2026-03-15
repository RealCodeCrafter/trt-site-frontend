import i18n from "i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "rus",
    debug: false,
    supportedLngs: ["rus", "eng"],
    load: "languageOnly",
    backend: {
      loadPath: (lngs) => {
        // Map 'en' language code to 'eng' folder
        const lng = lngs[0];
        const mappedLng = lng === "en" || lng?.startsWith("en-") ? "eng" : lng;
        return `/locales/${mappedLng}/translation.json`;
      },
    },
    detection: {
      // Normalize detected language codes
      convertDetectedLanguage: (lng) => {
        if (lng === "en" || lng?.startsWith("en-")) {
          return "eng";
        }
        return lng === "ru" || lng?.startsWith("ru-") ? "rus" : lng;
      },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;