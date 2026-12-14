/* O topo: "o Baralho". O recrutador escolhe por onde começar, como quem joga uma mão de cartas.
   Medidas e cores: DESIGN.md e styles/tokens.css. */
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { CARD_ART, CARD_KEYS } from "./cardArt";
import type { CardKey } from "./cardArt";
import LangToggle from "./LangToggle";
import "./hero.css";

const CARD_W = 230; // largura da carta cheia (--card-w); a altura é 322
const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const;
const DEAL_STEP = 0.09; // 90ms entre uma carta e a seguinte
const EASE_TEXT = [0.2, 0.7, 0.2, 1] as const;

const HREF: Record<CardKey, string> = {
  crm: "#projeto-crm",
  bot: "#projeto-bot",
  chess: "#projeto-chess",
  lps: "#projeto-lps",
  ic: "#pesquisa-ic",
  llm: "#pesquisa-llm",
};

type Card = { key: CardKey; name: string; phrase: string; techs: string[]; action: string; href: string };

function CardFace({ card }: { card: Card }) {
  return (
    <span className="card__face">
      <span className="card__name">{card.name}</span>
      <svg className="card__art" viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {CARD_ART[card.key]}
      </svg>
      <span className="card__techs">{card.techs.join(", ")}</span>
      <span className="card__sheet" aria-hidden="true" />
    </span>
  );
}

export default function Hero() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const box = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  // com movimento reduzido as cartas já nascem postas e a primeira já está jogada
  const [played, setPlayed] = useState<CardKey | null>(reduced ? "crm" : null);
  const [hover, setHover] = useState<CardKey | null>(null);
  const [dealt, setDealt] = useState(reduced);
  const touched = useRef(false);
  const dragged = useRef(false);
  const projectLink = useRef<HTMLAnchorElement>(null);

  const cards: Card[] = CARD_KEYS.map((key) => {
    const techs = {
      crm: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "WhatsApp API"],
      bot: ["Node.js", "WhatsApp API", "Webhooks"],
      chess: ["React", "Node.js", "PostgreSQL", "bbpPairings"],
      lps: ["React", "SEO", "Performance"],
      ic: ["RAG", "LLMs", t("hero.graphs")],
      llm: ["RAG", "LLMs", "Python", "FastAPI"],
    }[key];
    return {
      key,
      name: t(`hero.cards.${key}.name`),
      phrase: t(`hero.cards.${key}.phrase`),
      techs,
      action: t(key === "ic" ? "hero.action_research" : "hero.action"),
      href: HREF[key],
    };
  });
  const current = cards.find((c) => c.key === played);

  useEffect(() => {
    const measure = () => setSize({ w: box.current!.offsetWidth, h: box.current!.offsetHeight });
    measure();
    window.addEventListener("resize", measure);
    if (reduced) return () => window.removeEventListener("resize", measure);
    // dá as cartas e joga a primeira, para mostrar como funciona
    const a = window.setTimeout(() => setDealt(true), 120);
    const b = window.setTimeout(() => {
      if (!touched.current) setPlayed("crm");
    }, 1700);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [reduced]);

  const play = (key: CardKey) => {
    touched.current = true;
    // a carta que já está na mesa faz o mesmo que o botão ao lado dela
    if (key === played) projectLink.current?.click();
    else setPlayed(key);
  };

  const tilt = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || reduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))}`);
    el.style.setProperty("--my", `${Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))}`);
  };
  const untilt = (e: ReactPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", "0.5");
    e.currentTarget.style.setProperty("--my", "0.5");
  };

  const phone = size.w < 800;
  const table = phone
    ? { x: size.w / 2, y: size.h * 0.365, scale: Math.min(0.9, size.h / 1000) }
    : { x: size.w * 0.5, y: size.h * 0.375, scale: Math.min(1.5, size.h / 655) };
  const hand = phone
    ? { scale: 0.46, step: Math.min(62, (size.w - 90) / 5), y: size.h - 128, turn: 4, arc: 2.5 }
    : { scale: Math.min(0.82, size.h / 1080), step: Math.min(150, size.w / 9.4), y: size.h - 74, turn: 4.5, arc: 6 };
  const playedIndex = CARD_KEYS.indexOf(played as CardKey);

  const tableStyle = {
    "--accent": played ? `var(--card-${played}-glow)` : "var(--accent-default)",
    "--glow-bg": played ? `var(--card-${played}-light)` : "var(--table-glow-idle)",
  } as CSSProperties;

  return (
    <section className="table" id="top" ref={box} style={tableStyle}>
      <div className="table__glow" style={{ left: table.x, top: table.y }} aria-hidden="true" />
      {/* a moldura fica parada e suaviza o traço atrás da frase; só o desenho gira */}
      <div className="table__ring" style={{ left: table.x, top: table.y }} aria-hidden="true">
        <svg
          className="table__circle"
          viewBox="-300 -300 600 600"
          style={{ rotate: `${playedIndex * 60}deg` }}
        >
          <g fill="none" stroke="currentColor">
            <circle r="290" strokeWidth="2" />
            <circle r="262" strokeWidth="2" />
            <circle r="178" strokeWidth="1.5" />
            {Array.from({ length: 72 }, (_, i) => (
              <path key={i} d={`M0 -290 V${i % 6 ? -276 : -262}`} strokeWidth="2" transform={`rotate(${i * 5})`} />
            ))}
            <path d="M0 -262 L226.900 131 L-226.900 131Z M0 262 L226.900 -131 L-226.900 -131Z" strokeWidth="2" />
          </g>
          {CARD_KEYS.map((key, i) => (
            <circle
              key={key}
              r="13"
              cx={262 * Math.sin((i * Math.PI) / 3)}
              cy={-262 * Math.cos((i * Math.PI) / 3)}
              style={{ fill: `var(--card-${key}-glow)` }}
            />
          ))}
        </svg>
      </div>

      <header className="table__title">
        <h1>João Arthur</h1>
        <p>{t("hero.role")}</p>
      </header>
      <nav className="table__links" aria-label="Principal">
        <a href={t("about.cv_file")} download>
          {t("about.cv")}
        </a>
        <a href="#contato">{t("hero.contact")}</a>
        <LangToggle />
      </nav>

      {played && !reduced && (
        <div className="table__burst" key={played} style={{ left: table.x, top: table.y }} aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} style={{ "--a": `${i * 13.85}deg`, "--d": `${230 + ((i * 47) % 150)}px`, "--t": `${5 + (i % 4) * 3}px` } as CSSProperties} />
          ))}
        </div>
      )}

      <div className="table__info" aria-live="polite">
        {current ? (
          <motion.div
            key={current.key}
            initial={reduced ? false : { opacity: 0, x: phone ? 0 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: EASE_TEXT }}
          >
            <h2 className="table__read">{current.name}</h2>
            <p>{current.phrase}</p>
            <a ref={projectLink} className="btn" href={current.href}>
              {current.action}
            </a>
          </motion.div>
        ) : (
          dealt && touched.current && <p>{t("hero.hint")}</p>
        )}
      </div>

      {size.w > 0 &&
        cards.map((card, i) => {
          const active = played === card.key;
          // a mão se fecha quando uma carta sai
          const inHand = cards.filter((q) => q.key !== played);
          const d = active ? 0 : inHand.indexOf(card) - (inHand.length - 1) / 2;
          const lifted = hover === card.key && !active;
          const target = !dealt
            ? { x: size.w + 160, y: size.h * 0.2, rotate: 50, scale: hand.scale }
            : active
              ? { x: table.x, y: table.y, rotate: 0, scale: table.scale }
              : {
                  x: size.w / 2 + d * hand.step,
                  y: hand.y + d * d * hand.arc - (lifted ? (phone ? 24 : 84) : 0),
                  rotate: lifted ? 0 : d * hand.turn,
                  scale: hand.scale * (lifted ? 1.12 : 1),
                };
          return (
            <motion.button
              key={card.key}
              className={`card ${active ? "is-played" : ""}`}
              style={{ zIndex: active ? 20 : lifted ? 15 : i + 1, marginLeft: -CARD_W / 2, "--frame": `var(--card-${card.key}-frame)` } as CSSProperties}
              aria-label={active ? `${card.action}: ${card.name}` : card.name}
              initial={false}
              animate={target}
              transition={reduced ? { duration: 0 } : { ...SPRING, delay: dealt && !touched.current && !played && !hover ? i * DEAL_STEP : 0 }}
              onPointerMove={tilt}
              onPointerLeave={(e) => {
                untilt(e);
                setHover(null);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHover(card.key);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setHover(card.key);
              }}
              onBlur={() => setHover(null)}
              onClick={() => {
                if (!dragged.current) play(card.key);
              }}
              onPointerDown={() => {
                dragged.current = false;
              }}
            >
              {/* o arrasto fica num elemento de dentro: ao soltar, ele volta ao zero da própria carta, não da tela */}
              <motion.span
                className="card__drag"
                drag={!phone}
                dragSnapToOrigin
                dragElastic={0.9}
                onDragStart={() => {
                  dragged.current = true;
                  touched.current = true;
                }}
                onDragEnd={(_, info) => {
                  window.setTimeout(() => {
                    dragged.current = false; // depois do clique que o próprio arrasto gera
                  }, 60);
                  if (!active && info.offset.y < -110) setPlayed(card.key);
                  if (active && info.offset.y > 110) setPlayed(null);
                }}
              >
                <span className="card__body">
                  <CardFace card={card} />
                </span>
              </motion.span>
            </motion.button>
          );
        })}
    </section>
  );
}
