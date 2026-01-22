import { useTranslation } from "react-i18next";

export default function LangSwitch() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("de") ? "de" : "en";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={lang === "en" ? "font-bold underline" : "opacity-70 hover:opacity-100"}
        onClick={() => i18n.changeLanguage("en")}
      >
        EN
      </button>
      <span className="opacity-40">/</span>
      <button
        type="button"
        className={lang === "de" ? "font-bold underline" : "opacity-70 hover:opacity-100"}
        onClick={() => i18n.changeLanguage("de")}
      >
        DE
      </button>
    </div>
  );
}
