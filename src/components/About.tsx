/* A seção Sobre: uma carta de figura com a foto inteira, sempre de pé. Clicar, usar o teclado ou arrastar vira a carta
   como uma página: as duas faces têm a mesma foto, e a da frente manda na cor da moldura e no texto.
   Medidas e cores: DESIGN.md e styles/tokens.css. */
import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useTranslation } from "react-i18next";
import profile from "../assets/profile.jpg";
import "./about.css";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das outras cartas
const DRAG_TURN = 40; // px de arrasto que giram a carta (--figure-drag)
const FOLLOW = 0.35; // graus que a carta gira por px arrastado, enquanto o dedo está nela

type Naipe = "crm" | "chess";
// o lado 0 começa na frente; a cor da moldura e do botão é a da carta
const LADOS: { key: "seek" | "who"; cor: Naipe }[] = [
  { key: "who", cor: "chess" },
  { key: "seek", cor: "crm" },
];
const LINES = ["l1", "l2", "l3"] as const;

// naipes geométricos (viewBox 24), no espírito dos símbolos da Stack
const SUIT: Record<Naipe, string> = {
  crm: "M12 1.5 21.5 7v10L12 22.5 2.5 17V7z",
  chess: "M12 1 23 12 12 23 1 12z",
};

const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joaoarthur25/" },
  { label: "GitHub", href: "https://github.com/JoaoArthur25" },
  { label: "Instagram", href: "https://www.instagram.com/jarthur_lp/" },
];

// uma face: moldura, foto e aba do índice no canto; a de trás já nasce virada
function Face({ cor, back }: { cor: Naipe; back?: boolean }) {
  const style = { "--frame": `var(--card-${cor}-frame)` } as CSSProperties;
  return (
    <span className={`about-face ${back ? "is-back" : ""}`} style={style} aria-hidden="true">
      <span className="about-art">
        <img src={profile} alt="" width={800} height={800} loading="lazy" decoding="async" draggable={false} />
      </span>
      <span className="about-tab">
        <span className="about-tab__j">J</span>
        <svg className="about-tab__suit" viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d={SUIT[cor]} />
        </svg>
      </span>
    </span>
  );
}

export default function About() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const x = useMotionValue(0); // arrasto
  const base = useMotionValue(0); // giro assentado, em graus
  const rotateY = useTransform([x, base], ([a, b]: number[]) => b + (reduced ? 0 : a * FOLLOW)); // a carta acompanha o dedo
  const [turns, setTurns] = useState(0); // meias-voltas dadas; par = lado 0 na frente
  const dragged = useRef(false); // o arrasto que acabou de soltar não vira clique
  const side = Math.abs(turns) % 2;

  const flip = (dir: 1 | -1) => {
    const n = turns + dir;
    setTurns(n);
    if (reduced) base.set(n * 180);
    else animate(base, n * 180, SPRING);
  };

  return (
    <section className="deck about" id="sobre" style={{ "--accent": `var(--card-${LADOS[side].cor}-glow)` } as CSSProperties}>
      <div className="deck__inner">
        <h2 className="heading">{t("about.title")}</h2>
        <div className="about__grid">
          <div className="about__stage">
            <div className="about__lift">
              {/* o arrasto mora no botão, o elemento de dentro; a sombra fica em quem não vira */}
              <motion.button
                type="button"
                className="about-flip"
                style={{ x, rotateY }}
                aria-label={t("about.flip")}
                drag="x"
                dragSnapToOrigin
                dragMomentum={false}
                dragElastic={0.4}
                onDragStart={() => (dragged.current = true)}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > DRAG_TURN) flip(info.offset.x > 0 ? 1 : -1);
                  setTimeout(() => (dragged.current = false), 100);
                }}
                onClick={() => {
                  if (dragged.current) dragged.current = false;
                  else flip(1);
                }}
              >
                <Face cor={LADOS[0].cor} />
                <Face cor={LADOS[1].cor} back />
              </motion.button>
            </div>
            <p className="about__hint">{t("about.hint")}</p>
          </div>

          <div className="about__text">
            {/* os dois textos na mesma célula: trocar de lado não muda a altura; só o da frente é lido e recebe foco */}
            <div className="about__panels" aria-live="polite">
              {LADOS.map((l, i) => (
                <div key={l.key} className={`about__panel ${i === side ? "is-on" : ""}`} inert={i !== side} aria-hidden={i !== side}>
                  <h3 className="about__name">{t(`about.${l.key}.title`)}</h3>
                  <ul className="about__lines">
                    {LINES.map((n) => (
                      <li key={n}>{t(`about.${l.key}.${n}`)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="about__exits">
              <a className="btn" href={t("about.cv_file")} target="_blank" rel="noopener noreferrer">
                {t("about.cv")}
              </a>
              {LINKS.map((l) => (
                <a key={l.label} className="about__link" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
