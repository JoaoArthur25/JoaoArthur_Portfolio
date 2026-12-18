/* Uma ilustração por carta; cada cena diz o que o projeto faz. As cores internas são da arte. */
import type { ReactNode } from "react";

export type CardKey = "crm" | "bot" | "chess" | "lps" | "ic" | "llm";
export const CARD_KEYS: CardKey[] = ["crm", "bot", "chess", "lps", "ic", "llm"];

const range = (n: number, f: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(i));

export const CARD_ART: Record<CardKey, ReactNode> = {
  // um grande arquivo-templo: os casos guardados em gavetas, a balança no alto
  crm: (
    <>
      <rect width="200" height="170" fill="#ffb054" />
      <circle cx="100" cy="74" r="62" fill="#ffd07a" />
      <circle cx="100" cy="74" r="42" fill="#ffe9ad" />
      <path d="M0 132 Q50 108 100 126 T200 118 V170 H0Z" fill="#d9572b" />
      <path d="M40 74 L100 36 L160 74Z" fill="#7a2030" />
      <path d="M40 74 L100 36 L100 74Z" fill="#a5303a" />
      <rect x="46" y="74" width="108" height="72" fill="#f8e6c8" />
      <rect x="100" y="74" width="54" height="72" fill="#e2c193" />
      {range(3, (l) => range(4, (c) => (
        <g key={`${l}${c}`}>
          <rect x={51 + c * 25.5} y={79 + l * 17} width="21" height="13" fill={(l + c) % 3 ? "#b8552f" : "#7a2030"} />
          <rect x={58 + c * 25.5} y={85 + l * 17} width="7" height="2.4" fill="#ffd07a" />
        </g>
      )))}
      <path d="M88 146 V136 a12 12 0 0 1 24 0 V146Z" fill="#4a1426" />
      <path d="M30 146 H170 V153 H30Z M22 153 H178 V161 H22Z" fill="#f8e6c8" />
      <path d="M100 36 V12 M78 18 H122" stroke="#4a1426" strokeWidth="3" />
      <path d="M69 31 L78 18 L87 31 a9 6 0 0 1 -18 0Z M113 31 L122 18 L131 31 a9 6 0 0 1 -18 0Z" fill="#4a1426" />
    </>
  ),
  // um corvo mensageiro com a carta no bico, à noite, sobre as casas
  bot: (
    <>
      <rect width="200" height="170" fill="#0e7c74" />
      <circle cx="140" cy="54" r="38" fill="#f6f1c9" />
      <circle cx="128" cy="46" r="6" fill="#dfd9a6" /><circle cx="150" cy="66" r="9" fill="#dfd9a6" />
      <path d="M0 64 H44 M18 76 H72 M150 100 H200 M128 110 H170" stroke="#4fb8a4" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 148 L22 128 L44 148 V136 L66 118 L88 138 V146 L112 128 L136 148 V138 L160 120 L184 140 L200 130 V170 H0Z" fill="#06403f" />
      {[[18, 150], [62, 138], [108, 148], [156, 140], [170, 152]].map(([x, y]) => <rect key={x} x={x} y={y} width="7" height="9" fill="#ffd25f" />)}
      <path d="M34 92 Q62 74 96 82 Q112 66 130 72 L144 80 L128 86 Q118 106 86 106 Q60 108 34 92Z" fill="#14202f" />
      <path d="M62 88 Q54 40 18 22 Q24 58 40 90Z" fill="#22344a" />
      <path d="M78 86 Q84 38 62 12 Q48 52 56 90Z" fill="#14202f" />
      <path d="M144 80 L128 86 L130 78Z" fill="#ffd25f" />
      <circle cx="122" cy="78" r="2.6" fill="#ffd25f" />
      <g transform="rotate(9 152 94)"><rect x="136" y="82" width="34" height="23" fill="#fff" /><path d="M136 82 L153 96 L170 82" fill="none" stroke="#0e7c74" strokeWidth="2.4" /><circle cx="153" cy="97" r="4" fill="#e8552d" /></g>
    </>
  ),
  // a torre no tabuleiro que some no horizonte, com os dois lados frente a frente
  chess: (
    <>
      <rect width="200" height="170" fill="#4d7cff" />
      <path d="M0 0 H200 V66 L100 92 L0 66Z" fill="#7aa2ff" />
      <path d="M0 0 H200 V30 L100 60 L0 30Z" fill="#a9c4ff" />
      <path d="M0 170 L64 92 H136 L200 170Z" fill="#f2ecff" />
      {range(4, (l) => range(6, (c) => {
        if ((l + c) % 2) return null;
        const y = [92, 103, 120, 143, 170];
        const x = (yy: number, k: number) => { const t = (yy - 92) / 78; const e = 64 - 64 * t; return e + ((200 - 2 * e) * k) / 6; };
        return <path key={`${l}${c}`} fill="#2437a8" d={`M${x(y[l], c)} ${y[l]} L${x(y[l], c + 1)} ${y[l]} L${x(y[l + 1], c + 1)} ${y[l + 1]} L${x(y[l + 1], c)} ${y[l + 1]}Z`} />;
      }))}
      <path d="M0 92 H64 L0 170Z M200 92 H136 L200 170Z" fill="#17226e" />
      <path d="M70 34 H82 V42 H92 V34 H108 V42 H118 V34 H130 V58 H122 L126 118 H134 V130 H66 V118 H74 L78 58 H70Z" fill="#fff" />
      <path d="M104 42 H108 V34 H108 V42 H118 V34 H130 V58 H122 L126 118 H134 V130 H104Z" fill="#c9cdf5" />
      <path d="M70 58 H130 V63 H78Z" fill="#9ba3e0" />
      <path d="M93 92 a7 9 0 0 1 14 0 V108 H93Z" fill="#2437a8" />
      <path d="M22 132 a8 8 0 1 1 12 0 L38 152 H18Z M166 132 a8 8 0 1 1 12 0 L182 152 H162Z" fill="#ffd25f" />
    </>
  ),
  // um farol: a página que faz a pessoa chegar até o escritório
  lps: (
    <>
      <rect width="200" height="170" fill="#12365e" />
      <path d="M112 42 L0 6 V74Z" fill="#ffe27a" opacity="0.9" /><path d="M112 42 L200 18 V62Z" fill="#ffe27a" opacity="0.55" />
      <circle cx="112" cy="42" r="22" fill="#fff3bd" />
      <path d="M0 122 Q20 112 40 122 T80 122 T120 122 T160 122 T200 122 V170 H0Z" fill="#1f86b5" />
      <path d="M0 140 Q20 130 40 140 T80 140 T120 140 T160 140 T200 140 V170 H0Z" fill="#39b2cf" />
      <path d="M78 132 Q112 100 160 132 L172 148 H66Z" fill="#0a2038" />
      <path d="M100 54 H124 L132 124 H92Z" fill="#fff" />
      <path d="M98.200 70 H125.800 L127.800 88 H96.200Z M94 106 H130 L132 124 H92Z" fill="#f0503c" />
      <path d="M114 54 H124 L132 124 H118Z" fill="#12365e" opacity="0.22" />
      <rect x="95" y="50" width="34" height="5" fill="#0a2038" /><rect x="102" y="33" width="20" height="17" fill="none" stroke="#0a2038" strokeWidth="3" />
      <path d="M98 33 L112 20 L126 33Z" fill="#f0503c" />
      <path d="M16 134 H56 L48 147 H25Z" fill="#f0503c" /><path d="M36 131 V100 L56 128Z M33 131 V108 L18 128Z" fill="#fff" />
    </>
  ),
  // árvore do conhecimento: os frutos são nós de um grafo e a raiz é a fonte
  ic: (
    <>
      <rect width="200" height="170" fill="#5a2bb8" />
      <circle cx="100" cy="66" r="78" fill="#7440d8" /><circle cx="100" cy="66" r="52" fill="#9160ee" />
      <path d="M0 134 Q100 112 200 134 V170 H0Z" fill="#23104f" />
      <path d="M92 136 Q96 100 94 80 H106 Q104 100 108 136Z" fill="#23104f" />
      <path d="M100 98 L58 70 M100 90 L144 62 M100 84 L84 38 M100 84 L122 28 M58 70 L40 44 M58 70 L84 38 M84 38 L122 28 M122 28 L144 62 M144 62 L168 40 M58 70 L34 88 M144 62 L166 84 M100 84 L100 58 M100 58 L84 38 M100 58 L122 28 M100 58 L144 62" stroke="#d9c6ff" strokeWidth="2.6" fill="none" />
      {([[58, 70, 8], [144, 62, 9], [84, 38, 9], [122, 28, 7], [40, 44, 6], [168, 40, 6], [34, 88, 5], [166, 84, 5], [100, 58, 10]] as const).map(([x, y, t], i) => (
        <circle key={i} cx={x} cy={y} r={t} fill={["#ff7a59", "#ffd25f", "#5be0c8"][i % 3]} />
      ))}
      <path d="M94 136 Q84 150 60 154 M106 136 Q118 150 142 154 M100 136 V162" stroke="#5be0c8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="58" cy="154" r="4" fill="#5be0c8" /><circle cx="144" cy="154" r="4" fill="#5be0c8" /><circle cx="100" cy="163" r="4" fill="#5be0c8" />
    </>
  ),
  // um guardião com dois núcleos: se um apaga, o outro assume
  llm: (
    <>
      <rect width="200" height="170" fill="#0f5c4a" />
      <path d="M0 0 H200 V96 Q100 130 0 96Z" fill="#17836a" />
      <path d="M22 0 L52 110 M178 0 L148 110" stroke="#27a585" strokeWidth="12" />
      <path d="M0 146 H200 V170 H0Z" fill="#072c26" />
      <path d="M62 66 L100 50 L138 66 L148 128 L128 146 H72 L52 128Z" fill="#8c98a8" />
      <path d="M100 50 L138 66 L148 128 L128 146 H100Z" fill="#647084" />
      <path d="M78 24 H122 L128 50 L112 62 H88 L72 50Z" fill="#aab5c2" /><path d="M100 24 H122 L128 50 L112 62 H100Z" fill="#7d899b" />
      <path d="M82 40 H95 V46 H82Z M105 40 H118 V46 H105Z" fill="#ffd25f" />
      <path d="M50 70 L28 84 L24 128 L42 134 L52 104Z" fill="#8c98a8" /><path d="M150 70 L172 84 L176 128 L158 134 L148 104Z" fill="#647084" />
      <circle cx="82" cy="98" r="16" fill="#072c26" /><circle cx="82" cy="98" r="11" fill="#ff7a3d" /><circle cx="82" cy="98" r="5" fill="#ffe9ad" />
      <circle cx="118" cy="98" r="16" fill="#072c26" /><circle cx="118" cy="98" r="11" fill="#4fd8ff" /><circle cx="118" cy="98" r="5" fill="#e8fbff" />
      <path d="M96 122 H104 M82 114 V122 H96 M118 114 V122 H104" stroke="#ffd25f" strokeWidth="3" fill="none" />
    </>
  ),
};

