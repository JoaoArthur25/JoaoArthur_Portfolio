/* A seção Pesquisa e IA: duas cartas abertas (OpenCard), cada uma com uma janela que se mexe de verdade.
   ic: grafo de conhecimento que acende o caminho e mostra a fonte; llm: dois núcleos, se um cai o outro responde.
   Medidas e cores: DESIGN.md e styles/tokens.css. */
import { useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import OpenCard from "./OpenCard";
import "./research.css";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das cartas do topo

type NodeId = "chess" | "bbp" | "pg" | "node" | "crm" | "wa" | "bot";

// posição de cada nó, em % da caixa do grafo
const NODES: { id: NodeId; x: number; y: number }[] = [
  { id: "chess", x: 30, y: 8 },
  { id: "bbp", x: 80, y: 8 },
  { id: "pg", x: 80, y: 36 },
  { id: "node", x: 18, y: 50 },
  { id: "crm", x: 54, y: 60 },
  { id: "wa", x: 78, y: 80 },
  { id: "bot", x: 28, y: 90 },
];
const EDGES: [NodeId, NodeId][] = [
  ["chess", "bbp"],
  ["chess", "pg"],
  ["chess", "node"],
  ["crm", "pg"],
  ["crm", "node"],
  ["crm", "wa"],
  ["bot", "wa"],
  ["bot", "node"],
];
const at = (id: NodeId) => NODES.find((n) => n.id === id)!;

// o que cada pergunta acende: nós, trechos (na ordem em que se desenham) e cartas da fonte
const QUESTIONS: { nodes: NodeId[]; edges: [NodeId, NodeId][]; sources: ("crm" | "chess")[] }[] = [
  { nodes: ["chess", "crm", "pg"], edges: [["chess", "pg"], ["crm", "pg"]], sources: ["crm", "chess"] },
  { nodes: ["chess", "bbp"], edges: [["chess", "bbp"]], sources: ["chess"] },
  { nodes: [], edges: [], sources: [] },
];

/* ic: o recrutador escolhe uma pergunta; o caminho acende no grafo e a resposta vem com a fonte. */
function IcWindow() {
  const { t } = useTranslation();
  const [q, setQ] = useState(0);
  const lit = QUESTIONS[q];

  const nodeName = (id: NodeId) =>
    ({ chess: "Chess Admin", bbp: "bbpPairings", pg: "PostgreSQL", node: "Node.js", crm: t("hero.cards.crm.name"), wa: "WhatsApp API", bot: t("hero.cards.bot.name") })[id];

  // a resposta de uma pergunta; `ghost` só reserva a altura (sem links)
  const answer = (i: number, ghost: boolean) => (
    <>
      <p className="answer__text">{t(`research.ic.a${i + 1}`)}</p>
      <p className="answer__source">
        {QUESTIONS[i].sources.length === 0 ? (
          t("research.ic.no_source")
        ) : (
          <>
            <span>{t("research.ic.source")}</span>
            {QUESTIONS[i].sources.map((k) =>
              ghost ? (
                <span key={k}>{t(`hero.cards.${k}.name`)}</span>
              ) : (
                <a key={k} href={`#projeto-${k}`}>
                  {t(`hero.cards.${k}.name`)}
                </a>
              ),
            )}
          </>
        )}
      </p>
    </>
  );

  return (
    <div className="window window--ic">
      <div className="ask" role="group" aria-label={t("research.ic.ask")}>
        {QUESTIONS.map((_, i) => (
          <button key={i} type="button" className="ask__q" aria-pressed={q === i} onClick={() => setQ(i)}>
            {t(`research.ic.q${i + 1}`)}
          </button>
        ))}
      </div>

      <div className="graph">
        <svg className="graph__lines" aria-hidden="true">
          {EDGES.map(([a, b]) => {
            const [p, r] = [at(a), at(b)];
            const k = lit.edges.findIndex(([x, y]) => x === a && y === b);
            const xy = { x1: `${p.x}%`, y1: `${p.y}%`, x2: `${r.x}%`, y2: `${r.y}%` };
            return (
              <g key={`${a}-${b}`} data-edge={`${a}-${b}`}>
                <line className="graph__line" {...xy} />
                <line className={`graph__lit ${k >= 0 ? "is-lit" : ""}`} {...xy} pathLength={1} style={{ "--k": Math.max(k, 0) } as CSSProperties} />
              </g>
            );
          })}
        </svg>
        {NODES.map((n) => (
          <span
            key={n.id}
            className={`node ${lit.nodes.includes(n.id) ? "is-lit" : ""}`}
            data-node={n.id}
            style={{ "--x": `${n.x}%`, "--y": `${n.y}%` } as CSSProperties}
          >
            {nodeName(n.id)}
          </span>
        ))}
      </div>

      {/* a altura é a da maior resposta: trocar de pergunta não mexe no tamanho da janela nem no grafo */}
      <div className="answer">
        <div className="answer__live" aria-live="polite">
          <div key={q} className="answer__in">
            {answer(q, false)}
          </div>
        </div>
        {QUESTIONS.map((_, i) => (
          <div key={i} className="answer__ghost" aria-hidden="true">
            {answer(i, true)}
          </div>
        ))}
      </div>

      <p className="window__note">{t("research.ic.note")}</p>
    </div>
  );
}

const CORES = ["local", "remote"] as const;

/* llm: dois núcleos. Derrubar o que responde passa a pergunta para o outro; nunca ficam os dois fora. */
function LlmWindow() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const [answering, setAnswering] = useState(0);
  const [down, setDown] = useState([false, false]);
  const [note, setNote] = useState("");

  const state = (c: number) => (down[c] ? "down" : answering === c ? "on" : "standby");

  const toggle = (c: number) => {
    const other = 1 - c;
    if (down[c]) {
      setDown(down.map((d, k) => (k === c ? false : d))); // volta ao ar, de prontidão; quem responde não muda
      return;
    }
    setDown(down.map((_, k) => k === c)); // derruba este; o outro volta ao ar, se estava fora
    if (answering !== other) {
      setAnswering(other);
      setNote(`${t(`research.llm.${CORES[other]}`)}: ${t("research.llm.on")}`);
    }
  };

  return (
    <div className="window window--llm">
      <div className="cores">
        <motion.span
          layout="position"
          transition={reduced ? { duration: 0 } : SPRING}
          className="cores__call"
          style={{ "--col": answering } as CSSProperties}
        >
          {t("research.llm.call")}
        </motion.span>
        {CORES.map((name, c) => (
          <button key={name} type="button" className="core" data-state={state(c)} style={{ gridColumn: c + 1 }} onClick={() => toggle(c)}>
            <span className="core__name">{t(`research.llm.${name}`)}</span>
            <span className="core__state">{t(`research.llm.${state(c)}`)}</span>
          </button>
        ))}
      </div>
      <p className="window__note">{t("research.llm.note")}</p>
      <p className="sr-only" aria-live="polite">
        {note}
      </p>
    </div>
  );
}

export default function Research() {
  const { t } = useTranslation();
  const cards = [
    { key: "ic", techs: ["RAG", "LLMs", t("research.tag_kg")], window: <IcWindow /> },
    { key: "llm", techs: ["RAG", "LLMs", "Python", "FastAPI"], window: <LlmWindow /> },
  ] as const;

  return (
    <section className="deck" id="pesquisa">
      <div className="deck__inner">
        <h2 className="heading">{t("research.title")}</h2>
        <div className="deck__list">
          {cards.map((c, i) => (
            <OpenCard
              key={c.key}
              id={`pesquisa-${c.key}`}
              card={c.key}
              index={i}
              name={t(`research.${c.key}.name`)}
              phrase={t(`research.${c.key}.phrase`)}
              facts={[1, 2, 3].map((n) => t(`research.${c.key}.f${n}`))}
              techs={[...c.techs]}
            >
              {c.window}
            </OpenCard>
          ))}
        </div>
      </div>
    </section>
  );
}
