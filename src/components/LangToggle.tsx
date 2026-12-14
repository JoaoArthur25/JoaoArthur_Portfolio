import { useTranslation } from "react-i18next";
import "./langtoggle.css";

/** Um botão só, com o nome do OUTRO idioma. Usado no topo e no menu. */
export default function LangToggle() {
  const { i18n } = useTranslation();
  const isEn = (i18n.resolvedLanguage ?? "pt").startsWith("en");
  const other = isEn
    ? { code: "pt", lang: "pt-BR", label: "Português" }
    : { code: "en", lang: "en", label: "English" };

  return (
    <button type="button" className="lang-toggle" lang={other.lang} onClick={() => i18n.changeLanguage(other.code)}>
      {other.label}
    </button>
  );
}
