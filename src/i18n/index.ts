import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "./locales/en/common.json";
import enPortfolio from "./locales/en/portfolio.json";
import idCommon from "./locales/id/common.json";
import idPortfolio from "./locales/id/portfolio.json";

const storageKey = "gabril-portfolio:language";
function initialLanguage() {
  try {
    return localStorage.getItem(storageKey) === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
  document.title = i18n.t("title");
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Session-only switching still works when browser storage is disabled.
  }
});

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon, portfolio: enPortfolio },
    id: { common: idCommon, portfolio: idPortfolio },
  },
  lng: initialLanguage(),
  supportedLngs: ["en", "id"],
  fallbackLng: "en",
  defaultNS: "common",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});
