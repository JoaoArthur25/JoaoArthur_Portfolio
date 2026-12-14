/* A seção Projetos: cada projeto é uma CARTA ABERTA, a mesma carta jogada no topo, grande e deitada,
   com a prova do projeto no lugar da ilustração. No computador as cartas se empilham ao rolar.
   Medidas e cores: DESIGN.md e styles/tokens.css. */
import { Fragment, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import chessShot from "../assets/chessadmin.png";
import lpsShot from "../assets/silvana-site.jpg";
import "./projects.css";

type Key = "crm" | "chess" | "bot" | "lps";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das cartas do topo
const EASE_TEXT = [0.2, 0.7, 0.2, 1] as const;
const BUBBLE_DUR = 0.45; // --dur-bubble
const BUBBLE_STEP = 0.14; // --bubble-step

const CASES: { key: Key; techs: string[]; link?: string }[] = [
  { key: "crm", techs: ["React", "TypeScript", "Node.js/Express", "Prisma", "PostgreSQL", "WhatsApp Cloud API"] },
  { key: "chess", techs: ["React", "Node.js", "PostgreSQL", "bbpPairings"], link: "https://github.com/JoaoArthur25/chess_admin" },
  { key: "bot", techs: ["Node.js", "Cloud API", "Webhooks"] },
  { key: "lps", techs: ["React", "SEO", "Performance"], link: "https://silvanasampaio.com.br" },
];

// o arrasto só existe a partir de 800px, o mesmo ponto de quebra da grade
const WIDE = "(min-width: 800px)";
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);

const LEADS = [
  { id: "andrade", name: "M. Andrade", start: 0 },
  { id: "costa", name: "J. Costa", start: 0 },
  { id: "nunes", name: "R. Nunes", start: 1 },
  { id: "martins", name: "L. Martins", start: 2 },
] as const;
const STAGES = [0, 1, 2];

/* CRM: funil de três etapas. Arrastar move; clicar, tocar ou Enter leva para a etapa seguinte. */
function CrmWindow() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const wide = useWide();
  const [stages, setStages] = useState<number[]>(LEADS.map((l) => l.start));
  const [note, setNote] = useState("");
  const [dragging, setDragging] = useState<number | null>(null);
  const funnel = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  const stageName = (s: number) => t(`projects.crm.stage${s + 1}`);

  const moveTo = (i: number, to: number) => {
    if (to === stages[i]) return;
    setStages(stages.map((s, k) => (k === i ? to : s)));
    setNote(`${LEADS[i].name}: ${stageName(to)}`);
  };

  // em que etapa o ponteiro soltou o lead; null = fora das etapas (o lead volta)
  const stageAt = (x: number, y: number) => {
    const box = funnel.current;
    if (!box) return null;
    const r = box.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    const titles = [...box.querySelectorAll<HTMLElement>("[data-title]")].map((e) => e.getBoundingClientRect());
    const rows = titles[1].top > titles[0].top + 4; // etapas em linhas (janela estreita) ou em colunas
    let at = 0;
    titles.forEach((tr, s) => {
      if (rows ? y >= tr.top : x >= tr.left) at = s;
    });
    return at;
  };

  return (
    <div className="window window--crm">
      <div className="funnel" ref={funnel}>
        {STAGES.map((s) => (
          <p key={s} className="funnel__title" data-title style={{ "--stage": s } as CSSProperties}>
            {stageName(s)}
          </p>
        ))}
        {LEADS.map((lead, i) => (
          <motion.div
            key={lead.id}
            layout="position"
            transition={reduced ? { duration: 0 } : SPRING}
            className={`lead ${stages[i] === 2 ? "lead--done" : ""} ${dragging === i ? "is-dragging" : ""}`}
            style={{ "--stage": stages[i] } as CSSProperties}
          >
            <button
              type="button"
              className="lead__btn"
              aria-label={`${lead.name}: ${stageName(stages[i])}`}
              onPointerDown={() => {
                dragged.current = false;
              }}
              onClick={() => {
                if (!dragged.current) moveTo(i, (stages[i] + 1) % STAGES.length);
              }}
            >
              {/* o arrasto fica num elemento de dentro: ao soltar, ele volta ao zero do próprio lead (como no topo) */}
              <motion.span
                className="lead__drag"
                drag={wide}
                dragSnapToOrigin
                dragElastic={0.9}
                onDragStart={() => {
                  dragged.current = true;
                  setDragging(i);
                }}
                onDragEnd={(e, info) => {
                  window.setTimeout(() => {
                    dragged.current = false; // depois do clique que o próprio arrasto gera
                  }, 60);
                  setDragging(null);
                  const p = "changedTouches" in e ? e.changedTouches[0] : e;
                  const at = stageAt(p.clientX ?? info.point.x - window.scrollX, p.clientY ?? info.point.y - window.scrollY);
                  if (at !== null) moveTo(i, at);
                }}
              >
                <span className="lead__name">{lead.name}</span>
                <span className="lead__tag">{t(`projects.crm.tag_${lead.id}`)}</span>
              </motion.span>
            </button>
          </motion.div>
        ))}
      </div>
      <p className="window__note">{t(wide ? "projects.crm.hint_drag" : "projects.crm.hint_tap")}</p>
      <p className="sr-only" aria-live="polite">
        {note}
      </p>
    </div>
  );
}

/* Bot: a conversa de exemplo entra em sequência, uma vez só; com movimento reduzido já aparece inteira. */
function BotWindow() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const enter = (i: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: BUBBLE_DUR, delay: i * BUBBLE_STEP, ease: EASE_TEXT },
  });
  return (
    <div className="window window--bot">
      <div className="chat">
        <motion.div className="chat__bubble chat__bubble--in" {...enter(0)}>
          <p>{t("projects.bot.msg1")}</p>
          <span className="chat__time">22:47</span>
        </motion.div>
        <motion.div className="chat__bubble chat__bubble--bot" {...enter(1)}>
          <p>{t("projects.bot.msg2")}</p>
          <span className="chat__time">22:47</span>
        </motion.div>
        <motion.p className="chat__handoff" {...enter(2)}>
          {t("projects.bot.msg3")}
        </motion.p>
      </div>
      <p className="window__note">{t("projects.bot.note")}</p>
    </div>
  );
}

function ShotWindow({ src, alt, kind }: { src: string; alt: string; kind: "chess" | "lps" }) {
  return (
    <div className={`window window--shot window--${kind}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

export default function Projects() {
  const { t } = useTranslation();

  const windows: Record<Key, ReactNode> = {
    crm: <CrmWindow />,
    chess: <ShotWindow kind="chess" src={chessShot} alt={t("projects.chess.alt")} />,
    bot: <BotWindow />,
    lps: <ShotWindow kind="lps" src={lpsShot} alt={t("projects.lps.alt")} />,
  };

  return (
    <section className="projects" id="projetos">
      <div className="projects__inner">
        <h2 className="heading">{t("projects.title")}</h2>
        <div className="projects__list">
          {CASES.map((c, i) => {
            const index = { "--i": i } as CSSProperties;
            const style = {
              "--i": i,
              "--frame": `var(--card-${c.key}-frame)`,
              "--accent": `var(--card-${c.key}-glow)`,
            } as CSSProperties;
            return (
              <Fragment key={c.key}>
                {/* o id fica num marcador sem altura, no fluxo normal: a carta pode estar grudada e mentir sobre a posição */}
                <span className="open-anchor" id={`projeto-${c.key}`} style={index} aria-hidden="true" />
                <article className="open-card" aria-labelledby={`projeto-nome-${c.key}`} style={style}>
                  <header className="open-card__head">
                    <h3 className="open-card__name" id={`projeto-nome-${c.key}`}>
                      {t(`projects.${c.key}.name`)}
                    </h3>
                    <p className="open-card__phrase">{t(`projects.${c.key}.phrase`)}</p>
                  </header>
                  {windows[c.key]}
                  <ul className="open-card__facts">
                    {[1, 2, 3].map((n) => (
                      <li key={n}>{t(`projects.${c.key}.f${n}`)}</li>
                    ))}
                  </ul>
                  <footer className="open-card__foot">
                    {c.link && (
                      <a className="btn" href={c.link} target="_blank" rel="noreferrer">
                        {t(`projects.${c.key}.action`)}
                      </a>
                    )}
                    <p className="open-card__techs">{c.techs.join(", ")}</p>
                  </footer>
                </article>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
