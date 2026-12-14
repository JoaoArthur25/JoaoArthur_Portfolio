/* A seção Stack: um jogo de paciência. Quatro colunas de cartas (uma por área), cada uma com a carta aberta mostrando
   os projetos que usam a tecnologia. Só uma carta na mesa inteira fica puxada. Medidas e cores: DESIGN.md e styles/tokens.css. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import type { CardKey } from "./cardArt";
import "./techband.css";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das outras cartas
const DEAL_STEP = 0.09; // 90ms entre uma carta e a seguinte, só na entrada
const BODY = 144; // corpo da carta aberta (--tech-body)
const PEEK = 12; // quanto a carta fechada entra por baixo da seguinte (--tech-peek)
const PULL_TURN = 2; // graus da carta puxada (--tech-pull-turn)

type Area = "interface" | "ops" | "server" | "ai";
// name nulo: o nome vem da tradução (grafos de conhecimento)
type Tech = { id: string; name: string | null; uses: CardKey[] };

// as colunas na ordem do HTML; só os projetos que o site já mostra
const COLUMNS: { area: Area; techs: Tech[] }[] = [
  {
    area: "interface",
    techs: [
      { id: "tailwind", name: "Tailwind CSS", uses: [] },
      { id: "styled", name: "styled-components", uses: [] },
      { id: "typescript", name: "TypeScript", uses: ["crm"] },
      { id: "react", name: "React", uses: ["crm", "chess", "lps"] },
    ],
  },
  {
    area: "ops",
    techs: [
      { id: "b2", name: "Backups B2", uses: [] },
      { id: "netlify", name: "Netlify", uses: [] },
      { id: "actions", name: "GitHub Actions", uses: [] },
      { id: "git", name: "Git", uses: [] },
      { id: "docker", name: "Docker", uses: [] },
    ],
  },
  {
    area: "server",
    techs: [
      { id: "java", name: "Java", uses: [] },
      { id: "nest", name: "NestJS", uses: [] },
      { id: "prisma", name: "Prisma", uses: ["crm"] },
      { id: "fastapi", name: "FastAPI", uses: ["llm"] },
      { id: "python", name: "Python", uses: ["llm"] },
      { id: "node", name: "Node.js", uses: ["crm", "bot", "chess"] },
      { id: "postgres", name: "PostgreSQL", uses: ["crm", "chess"] },
    ],
  },
  {
    area: "ai",
    techs: [
      { id: "kg", name: null, uses: ["ic"] },
      { id: "llms", name: "LLMs", uses: ["ic", "llm"] },
      { id: "rag", name: "RAG", uses: ["ic", "llm"] },
    ],
  },
];
// dois embrulhos: [interface, operação] e [servidor, IA]; a partir de 1280px somem e viram quatro colunas
const PILES = [COLUMNS.slice(0, 2), COLUMNS.slice(2)];
const LAST = COLUMNS.map((c) => c.techs.length - 1);
const PULLED_AT_START = { col: 2, row: 6 }; // PostgreSQL

// destino do link de cada projeto
const HREF: Record<CardKey, string> = {
  crm: "#projeto-crm",
  bot: "#projeto-bot",
  chess: "#projeto-chess",
  lps: "#projeto-lps",
  ic: "#pesquisa-ic",
  llm: "#pesquisa-llm",
};

// símbolo de cada área: cheio e geométrico, na cor do texto
const SYMBOL: Record<Area, ReactNode> = {
  // janela de navegador: moldura grossa, barra com três pontos
  interface: <path fillRule="evenodd" d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1.2 4.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM4.5 11.5v7h15v-7z" />,
  // âncora
  ops: (
    <>
      <path fillRule="evenodd" d="M12 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
      <path d="M11 8h2v11h-2zM7 10h10v2H7z" />
      <path d="M3 13h3a6 6 0 0 0 12 0h3a9 9 0 0 1-18 0z" />
    </>
  ),
  // cilindro de banco de dados: três discos empilhados
  server: <path d="M3 4a9 2 0 0 1 18 0v2a9 2 0 0 1-18 0zM3 11a9 2 0 0 1 18 0v2a9 2 0 0 1-18 0zM3 18a9 2 0 0 1 18 0v2a9 2 0 0 1-18 0z" />,
  // três nós ligados
  ai: (
    <>
      <path d="M12 5 5 18h14z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="5" r="3.5" />
      <circle cx="5" cy="18" r="3.5" />
      <circle cx="19" cy="18" r="3.5" />
    </>
  ),
};
const Mark = ({ area, className }: { area: Area; className: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    {SYMBOL[area]}
  </svg>
);

export default function TechBand() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const grid = useRef<HTMLDivElement>(null);
  // as medidas que dependem da tela trocam em 800px, medidas antes de pintar
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 800px)").matches);
  const [open, setOpen] = useState(LAST); // uma aberta por coluna, no começo a última
  const [pulled, setPulled] = useState(PULLED_AT_START);
  const [touched, setTouched] = useState(false);
  const [dealing, setDealing] = useState(true); // o atraso de 90ms só vale até a entrada acabar
  // as cartas descem quando a seção entra na tela pela primeira vez; se a pessoa clicar antes, vale o clique
  const seen = useInView(grid, { once: true, amount: 0.3 });
  const entered = reduced || seen || touched;

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 800px)");
    const measure = () => setWide(mq.matches);
    measure();
    mq.addEventListener("change", measure);
    return () => mq.removeEventListener("change", measure);
  }, []);

  useEffect(() => {
    if (!seen) return;
    const id = setTimeout(() => setDealing(false), 1500);
    return () => clearTimeout(id);
  }, [seen]);

  const band = wide ? 56 : 44;
  const pullX = wide ? 12 : 8;

  const pull = (col: number, row: number) => {
    if (pulled.col === col && pulled.row === row) return; // a puxada fica como está
    setTouched(true);
    setDealing(false); // clicou: vale o clique, sem atraso
    setOpen((o) => o.map((r, c) => (c === col ? row : r)));
    setPulled({ col, row });
  };

  return (
    <section className="deck" id="stack">
      <div className="deck__inner tech">
        <h2 className="heading">{t("tech.title")}</h2>
        <p className="tech__hint">{t("tech.hint")}</p>

        <div className="tech__grid" ref={grid}>
          {PILES.map((pile, p) => (
            <div className="tech__pile" key={p}>
              {pile.map((column) => {
                const col = COLUMNS.indexOf(column);
                const n = column.techs.length;
                const o = open[col];
                return (
                  <div
                    className="tech__area"
                    key={column.area}
                    style={{ "--tech-frame": `var(--tech-${column.area}-frame)`, "--tech-strong": `var(--tech-${column.area}-strong)` } as CSSProperties}
                  >
                    <h3 className="tech__name" id={`tech-area-${column.area}`}>
                      <Mark area={column.area} className="tech__symbol" />
                      {t(`tech.${column.area}`)}
                    </h3>
                    {/* altura fixa: n faixas mais um corpo, aberta qualquer carta */}
                    <ul className="tech__cards" aria-labelledby={`tech-area-${column.area}`} style={{ height: n * band + BODY }}>
                      {column.techs.map((tech, row) => {
                        const isOpen = row === o;
                        const isPulled = pulled.col === col && pulled.row === row;
                        const label = tech.name ?? t("tech.kg");
                        // as seguintes à aberta descem o corpo; antes de entrar, todas ficam no alto da coluna
                        const y = !entered ? 0 : row <= o ? row * band : row * band + BODY;
                        const height = isOpen ? band + BODY : row === n - 1 ? band : band + PEEK;
                        return (
                          <motion.li
                            key={tech.id}
                            className={`tech-card ${isOpen ? "is-open" : ""} ${isPulled ? "is-pulled" : ""}`}
                            style={{ zIndex: isPulled ? 100 : row + 1 }}
                            initial={false}
                            animate={{ y, height, x: isPulled ? pullX : 0, rotate: isPulled ? PULL_TURN : 0 }}
                            transition={reduced ? { duration: 0 } : { ...SPRING, delay: dealing ? row * DEAL_STEP : 0 }}
                          >
                            <button
                              type="button"
                              className="tech-btn"
                              aria-expanded={isOpen}
                              aria-controls={`tech-body-${tech.id}`}
                              aria-disabled={isPulled || undefined}
                              onClick={() => pull(col, row)}
                            >
                              {label}
                            </button>
                            {/* corpo fechado fica oculto (sem foco nem leitura) depois da mola */}
                            <div className="tech-card__body" id={`tech-body-${tech.id}`}>
                              {tech.uses.length ? (
                                tech.uses.map((k) => (
                                  <a key={k} className="tech-card__link" href={HREF[k]}>
                                    {t(`hero.cards.${k}.name`)}
                                  </a>
                                ))
                              ) : (
                                <Mark area={column.area} className="tech-card__big" />
                              )}
                            </div>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
