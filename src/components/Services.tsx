/* A seção Serviços: "a mão responde". Quatro serviços em letra grande; ao escolher um, as cartas dos projetos
   que o provam sobem da mão. Carta em cima abre o projeto; carta na mão escolhe o primeiro serviço que ela prova.
   Medidas e cores: DESIGN.md e styles/tokens.css. */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import type { CardKey } from "./cardArt";
import PlayingCard, { CARD_W, tilt, untilt } from "./PlayingCard";
import "./services.css";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das cartas do topo
const CARD_H = 322; // altura da carta cheia (--card-h)
const HAND_LIFT = 12; // quanto a carta da mão sobe com o mouse
const TURN = 4; // graus entre uma carta da mão e a seguinte

// as cartas, na ordem do HTML
const CARDS: CardKey[] = ["crm", "bot", "chess", "lps"];
// serviço -> cartas que sobem; a primeira dá a cor da linha
const SERVICES: { key: string; up: CardKey[] }[] = [
  { key: "s1", up: ["crm", "chess"] },
  { key: "s2", up: ["lps"] },
  { key: "s3", up: ["bot"] },
  { key: "s4", up: ["crm", "bot"] },
];

/* Medidas das cartas para uma coluna de largura w. As de cima ficam retas, lado a lado, na maior escala em que
   cabem duas; a mão fica abaixo, em 60% dessa escala, em leque. A altura serve ao pior caso (quatro na mão,
   com a rotação), então não muda ao trocar de serviço. */
function geometry(w: number, wide: boolean) {
  const gap = wide ? 24 : 12;
  const arc = wide ? 6 : 2.5;
  const scale = Math.min(1, (w - gap) / 2 / CARD_W);
  const hand = 0.6 * scale;
  const handY = CARD_H * scale + gap + (CARD_H * hand) / 2; // centro da carta do meio da mão
  const fan = (n: number) => {
    const m = (n - 1) / 2;
    const a = (m * TURN * Math.PI) / 180;
    const half = (hand * (CARD_W * Math.cos(a) + CARD_H * Math.sin(a))) / 2; // meia largura da carta da ponta, girada
    return {
      // passo de 80% da largura, mas sem a ponta passar da coluna
      step: m ? Math.min(0.8 * CARD_W * hand, (w / 2 - half) / m) : 0,
      bottom: handY + m * m * arc + (hand * (CARD_H * Math.cos(a) + CARD_W * Math.sin(a))) / 2,
    };
  };
  const height = Math.ceil(Math.max(fan(2).bottom, fan(3).bottom, fan(4).bottom));
  return { gap, arc, scale, hand, handY, fan, height };
}

export default function Services() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const group = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, wide: false });
  const [sel, setSel] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [hover, setHover] = useState<CardKey | null>(null);
  // as cartas sobem quando entram na tela pela primeira vez; se a pessoa escolher antes, vale a escolha
  const seen = useInView(group, { once: true, amount: 0.4 });
  const raised = reduced || seen || chosen;

  // largura da coluna das cartas, medida antes de pintar
  useLayoutEffect(() => {
    const el = group.current!;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      const wide = window.innerWidth >= 800;
      setBox((b) => (b.w === w && b.wide === wide ? b : { w, wide }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const choose = (i: number) => {
    setSel(i);
    setChosen(true);
  };

  const g = geometry(box.w, box.wide);
  const up = raised ? SERVICES[sel].up : [];
  const inHand = CARDS.filter((k) => !up.includes(k));
  const fan = g.fan(inHand.length);

  return (
    <section className="deck" id="servicos">
      <div className="deck__inner services">
        <h2 className="heading">{t("services.title")}</h2>
        <ul className="services__list">
          {SERVICES.map((s, i) => {
            const open = i === sel;
            return (
              <li key={s.key} className={`service ${open ? "is-open" : ""}`} style={{ "--glow": `var(--card-${s.up[0]}-glow)` } as CSSProperties}>
                <h3 className="service__name">
                  <button
                    type="button"
                    className="service__btn"
                    aria-expanded={open}
                    aria-controls={`servico-${s.key}`}
                    aria-disabled={open || undefined}
                    onClick={() => !open && choose(i)}
                  >
                    {t(`services.${s.key}.name`)}
                  </button>
                </h3>
                {/* a frase abre em altura (0fr -> 1fr); fechada fica oculta, sem leitura nem foco */}
                <div className="service__open">
                  <div className="service__clip">
                    <p className="service__phrase" id={`servico-${s.key}`}>
                      {t(`services.${s.key}.phrase`)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="services__note">{t("services.note")}</p>

        <div className="services__cards" role="group" aria-label={t("projects.title")} ref={group} style={g.height > 0 && box.w > 0 ? { height: g.height } : undefined}>
          {box.w > 0 &&
            CARDS.map((k) => {
              const name = t(`hero.cards.${k}.name`);
              const isUp = up.includes(k);
              let target;
              let z;
              if (isUp) {
                const d = up.indexOf(k) - (up.length - 1) / 2;
                target = { x: box.w / 2 + d * (CARD_W * g.scale + g.gap), y: (CARD_H * g.scale) / 2, rotate: 0, scale: g.scale };
                z = 10 + up.indexOf(k);
              } else {
                const d = inHand.indexOf(k) - (inHand.length - 1) / 2;
                const lifted = hover === k;
                target = { x: box.w / 2 + d * fan.step, y: g.handY + d * d * g.arc - (lifted ? HAND_LIFT : 0), rotate: d * TURN, scale: g.hand };
                z = lifted ? 5 : 1 + inHand.indexOf(k);
              }
              return (
                <motion.a
                  key={k}
                  className={`card ${isUp ? "is-played" : ""}`}
                  href={isUp ? `#projeto-${k}` : undefined}
                  aria-label={isUp ? `${t("hero.action")}: ${name}` : undefined}
                  aria-hidden={isUp ? undefined : true}
                  style={{ zIndex: z, marginLeft: -CARD_W / 2, "--frame": `var(--card-${k}-frame)` } as CSSProperties}
                  initial={false}
                  animate={target}
                  transition={reduced ? { duration: 0 } : SPRING}
                  onPointerMove={isUp ? (e) => tilt(e, reduced) : undefined}
                  onPointerEnter={(e) => {
                    if (!isUp && e.pointerType !== "touch") setHover(k);
                  }}
                  onPointerLeave={(e) => {
                    untilt(e);
                    setHover(null);
                  }}
                  onClick={isUp ? undefined : () => choose(SERVICES.findIndex((s) => s.up.includes(k)))}
                >
                  <span className="card__body">
                    <PlayingCard card={k} />
                  </span>
                </motion.a>
              );
            })}
        </div>
      </div>
    </section>
  );
}
