/* O Rodapé: um cartão-postal. A pessoa escolhe o assunto na cartela; o selo escolhido salta para o postal, é carimbado,
   a mensagem se escreve e o botão e o link abrem o WhatsApp ou o e-mail com ela pronta, no idioma da página.
   Medidas e cores: DESIGN.md e styles/tokens.css (--post-*, --stamp-*). */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { CARD_ART } from "./cardArt";
import "./footer.css";

const SPRING = { type: "spring", stiffness: 170, damping: 21 } as const; // a mesma mola das outras cartas
const TYPE_STEP = 22; // ms por letra (--post-type-step)
const TYPE_DELAY = 450; // ms antes da primeira letra (--post-type-delay)
const STAMP = { dur: 0.25, delay: 0.2, from: 1.4, turn: -12 } as const; // --stamp-dur, --stamp-delay, --stamp-from, --stamp-turn

const NOME = "João Arthur Lima da Silva";
const TELEFONE = "+55 47 98929-3394";
const EMAIL = "jarthurlsilva25@gmail.com";
const WHATSAPP = "https://wa.me/5547989293394";

type Cor = "crm" | "lps" | "ic";
// a cor é a moldura do selo e do postal; os textos vêm de contact.subject.<chave>
const ASSUNTOS: { key: "job" | "system" | "research"; cor: Cor }[] = [
  { key: "job", cor: "crm" },
  { key: "system", cor: "lps" },
  { key: "research", cor: "ic" },
];
type Assunto = (typeof ASSUNTOS)[number];

// naipe crm (o mesmo de About.tsx), viewBox 24
const NAIPE_CRM = "M12 1.5 21.5 7v10L12 22.5 2.5 17V7z";

// a arte do selo: o J com o hexágono (vaga) ou a ilustração da carta (os outros dois)
function ArteSelo({ cor }: { cor: Cor }) {
  if (cor === "crm") {
    return (
      <span className="contact-crm" aria-hidden="true">
        <span className="contact-crm__j">J</span>
        <svg className="contact-crm__suit" viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d={NAIPE_CRM} />
        </svg>
      </span>
    );
  }
  return (
    <svg viewBox="40 0 120 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {CARD_ART[cor]}
    </svg>
  );
}

// layoutId: o mesmo selo muda de lugar (cartela <-> postal) com a mola
function Selo({ a, reduced }: { a: Assunto; reduced: boolean }) {
  return (
    <motion.span layoutId={`selo-${a.key}`} className="contact-seal" transition={reduced ? { duration: 0 } : SPRING}>
      <ArteSelo cor={a.cor} />
    </motion.span>
  );
}

// o círculo do topo (Hero), sem a bolinha de cada carta e sem texto: aro duplo, traços e estrela de seis pontas
function Carimbo({ reduced }: { reduced: boolean }) {
  const t = reduced ? { duration: 0 } : { duration: STAMP.dur, ease: "linear" as const };
  return (
    <motion.svg
      className="contact-stamp"
      viewBox="-300 -300 600 600"
      aria-hidden="true"
      focusable="false"
      initial={reduced ? false : { opacity: 0, scale: STAMP.from, rotate: STAMP.turn }}
      animate={{ opacity: 1, scale: 1, rotate: STAMP.turn }}
      exit={{ opacity: 0, transition: t }}
      transition={reduced ? t : { ...t, delay: STAMP.delay }}
    >
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <circle r="290" strokeWidth="14" />
        <circle r="258" strokeWidth="10" />
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} d={`M0 -226 V${i % 3 ? -200 : -182}`} strokeWidth="10" transform={`rotate(${i * 10})`} />
        ))}
        <path d="M0 -150 L129.900 75 L-129.900 75Z M0 150 L129.900 -75 L-129.900 -75Z" strokeWidth="12" />
      </g>
    </motion.svg>
  );
}

// a mensagem se escreve: a parte ainda não escrita fica invisível, mas ocupa o lugar (a quebra de linha não muda).
// O trecho vem da interpolação; é sublinhado onde cair na frase.
function Digitada({ texto, trecho, n }: { texto: string; trecho: string; n: number }) {
  const i = texto.indexOf(trecho);
  const partes =
    i < 0
      ? [{ t: texto, u: false }]
      : [
          { t: texto.slice(0, i), u: false },
          { t: trecho, u: true },
          { t: texto.slice(i + trecho.length), u: false },
        ];
  let resto = n;
  return (
    <>
      {partes.map((p, k) => {
        const v = p.t.slice(0, Math.max(0, resto));
        const h = p.t.slice(v.length);
        resto -= p.t.length;
        return (
          <span key={k} className={p.u ? "contact-under" : undefined}>
            {v}
            <span className="contact-hid">{h}</span>
          </span>
        );
      })}
    </>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const reduced = !!useReducedMotion();
  const [sel, setSel] = useState(0);
  const [n, setN] = useState(Infinity); // quantas letras já foram escritas
  const ultimo = useRef(0);
  const atual = ASSUNTOS[sel];

  const rotulo = (a: Assunto) => t(`contact.subject.${a.key}.label`);
  const trecho = (a: Assunto) => t(`contact.subject.${a.key}.part`);
  const mensagem = (a: Assunto) => t("contact.message", { trecho: trecho(a) });
  const texto = mensagem(atual);
  const hrefZap = `${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const hrefEmail = `mailto:${EMAIL}?subject=${encodeURIComponent(rotulo(atual))}&body=${encodeURIComponent(texto)}`;

  // (antes da pintura, para a mensagem nova não piscar inteira) trocar de assunto reescreve a mensagem; trocar de idioma ou usar movimento reduzido mostra tudo na hora
  useLayoutEffect(() => {
    if (ultimo.current === sel || reduced) {
      ultimo.current = sel;
      setN(Infinity);
      return;
    }
    ultimo.current = sel;
    setN(0);
    const total = texto.length;
    let i = 0;
    let iv = 0;
    const ini = window.setTimeout(() => {
      iv = window.setInterval(() => {
        i += 1;
        setN(i);
        if (i >= total) window.clearInterval(iv);
      }, TYPE_STEP);
    }, TYPE_DELAY);
    return () => {
      window.clearTimeout(ini);
      window.clearInterval(iv);
    };
  }, [sel, reduced, texto]);

  return (
    <footer className="deck contact" id="contato">
      <div className="deck__inner">
        <h2 className="heading">{t("contact.title")}</h2>
        <div className="contact-grid">
          <div className="contact-sheet" role="group" aria-label={t("contact.group")}>
            {ASSUNTOS.map((a, i) => (
              <button key={a.key} type="button" className="contact-sheet__btn" aria-pressed={i === sel} onClick={() => setSel(i)}>
                <span className={`contact-slot contact-slot--small ${i === sel ? "is-empty" : ""}`}>{i !== sel && <Selo a={a} reduced={reduced} />}</span>
                <span className="contact-sheet__label">{rotulo(a)}</span>
              </button>
            ))}
          </div>

          <div className="contact-post" style={{ "--frame": `var(--card-${atual.cor}-frame)`, "--accent": `var(--card-${atual.cor}-glow)` } as CSSProperties}>
            <div className="contact-post__msg">
              <div className="contact-msgbox" aria-hidden="true">
                {ASSUNTOS.map((a, i) => (
                  <p key={a.key} className={`contact-msg ${i === sel ? "is-on" : ""}`}>
                    <Digitada texto={mensagem(a)} trecho={trecho(a)} n={i === sel ? n : Infinity} />
                  </p>
                ))}
              </div>
              <span className="contact-sr" aria-live="polite">
                {texto}
              </span>
              <div className="contact-actions">
                <a className="btn" href={hrefZap} target="_blank" rel="noopener noreferrer">
                  {t("contact.whatsapp")}
                </a>
                <a className="contact-link" href={hrefEmail}>
                  {t("contact.email")}
                </a>
              </div>
            </div>

            <div className="contact-post__side">
              <div className="contact-slot contact-slot--big">
                <Selo key={atual.key} a={atual} reduced={reduced} />
                <AnimatePresence mode="wait">
                  <Carimbo key={atual.key} reduced={reduced} />
                </AnimatePresence>
              </div>
              <address className="contact-addr">
                {[NOME, t("contact.city"), TELEFONE, EMAIL].map((l) => (
                  <span key={l} className="contact-addr__line">
                    {l}
                  </span>
                ))}
              </address>
            </div>
          </div>
        </div>
        <p className="contact-sign">
          © {new Date().getFullYear()} {NOME}. {t("contact.rights")}
        </p>
      </div>
    </footer>
  );
}
