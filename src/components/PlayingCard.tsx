/* A face da carta, peça única do topo (Hero) e de Serviços: nome, ilustração e tecnologias.
   O arrasto, a posição e a mola ficam com quem usa. Medidas e cores: DESIGN.md e styles/tokens.css. */
import type { PointerEvent as ReactPointerEvent } from "react";
import { useTranslation } from "react-i18next";
import { CARD_ART } from "./cardArt";
import type { CardKey } from "./cardArt";
import "./playingcard.css";

export const CARD_W = 230; // largura da carta cheia (--card-w); a altura é 322

// a luz da folha holográfica e a inclinação seguem o cursor (--mx, --my, de 0 a 1)
export const tilt = (e: ReactPointerEvent<HTMLElement>, reduced: boolean) => {
  if (e.pointerType === "touch" || reduced) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))}`);
  el.style.setProperty("--my", `${Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))}`);
};
export const untilt = (e: ReactPointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--mx", "0.5");
  e.currentTarget.style.setProperty("--my", "0.5");
};

export default function PlayingCard({ card }: { card: CardKey }) {
  const { t } = useTranslation();
  const techs = {
    crm: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "WhatsApp API"],
    bot: ["Node.js", "WhatsApp API", "Webhooks"],
    chess: ["React", "Node.js", "PostgreSQL", "bbpPairings"],
    lps: ["React", "SEO", "Performance"],
    ic: ["RAG", "LLMs", t("hero.graphs")],
    llm: ["RAG", "LLMs", "Python", "FastAPI"],
  }[card];
  return (
    <span className="card__face">
      <span className="card__name">{t(`hero.cards.${card}.name`)}</span>
      <svg className="card__art" viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {CARD_ART[card]}
      </svg>
      <span className="card__techs">{techs.join(", ")}</span>
      <span className="card__sheet" aria-hidden="true" />
    </span>
  );
}
