/* A carta aberta: a mesma carta jogada no topo, grande e deitada, com a prova do projeto no lugar da ilustração.
   Peça única de Projetos e Pesquisa. Medidas e cores: DESIGN.md e styles/tokens.css. */
import type { CSSProperties, ReactNode } from "react";
import type { CardKey } from "./cardArt";
import "./opencard.css";

type Props = {
  id: string; // o id vai no marcador; o nome da carta é `${id}-nome`
  card: CardKey;
  index: number; // posição na pilha da seção
  name: string;
  phrase: string;
  facts: string[];
  techs: string[];
  action?: { href: string; label: string };
  children: ReactNode; // a janela
};

export default function OpenCard({ id, card, index, name, phrase, facts, techs, action, children }: Props) {
  const style = {
    "--i": index,
    "--frame": `var(--card-${card}-frame)`,
    "--accent": `var(--card-${card}-glow)`,
  } as CSSProperties;
  return (
    <>
      {/* o id fica num marcador sem altura, no fluxo normal: a carta pode estar grudada e mentir sobre a posição */}
      <span className="open-anchor" id={id} style={{ "--i": index } as CSSProperties} aria-hidden="true" />
      <article className="open-card" aria-labelledby={`${id}-nome`} style={style}>
        <header className="open-card__head">
          <h3 className="open-card__name" id={`${id}-nome`}>
            {name}
          </h3>
          <p className="open-card__phrase">{phrase}</p>
        </header>
        {children}
        <ul className="open-card__facts">
          {facts.map((f, n) => (
            <li key={n}>{f}</li>
          ))}
        </ul>
        <footer className="open-card__foot">
          {action && (
            <a className="btn" href={action.href} target="_blank" rel="noreferrer">
              {action.label}
            </a>
          )}
          <p className="open-card__techs">{techs.join(", ")}</p>
        </footer>
      </article>
    </>
  );
}
