import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LangToggle from "./LangToggle";
import "./nav.css";

const NAV_HEIGHT = 68;

export default function Nav() {
  const { t } = useTranslation();
  // enquanto a mesa do topo está na tela, o menu não aparece e não recebe foco
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const top = document.getElementById("top");
    if (!top) return;
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), {
      rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`,
    });
    observer.observe(top);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav ${shown ? "nav--shown" : ""}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand">
          João Arthur
        </a>
        <nav className="nav__links" aria-label="Seções">
          <a href="#projetos">{t("nav.projects")}</a>
          <a href="#pesquisa">{t("nav.research")}</a>
          <a href="#servicos">{t("nav.services")}</a>
          <a href="#sobre">{t("nav.about")}</a>
          <a href="#contato">{t("nav.contact")}</a>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
