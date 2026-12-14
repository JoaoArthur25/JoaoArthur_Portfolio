import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  pt: {
    translation: {
      nav: {
        projects: "Projetos",
        research: "Pesquisa",
        services: "Serviços",
        about: "Sobre",
        contact: "Contato",
      },
      hero: {
        role: "Desenvolvedor full stack e pesquisador em IA",
        contact: "Falar comigo",
        hint: "Jogue uma carta.",
        action: "Ver projeto",
        action_research: "Ver pesquisa",
        graphs: "Grafos",
        cards: {
          crm: { name: "CRM Jurídico", phrase: "Feito sozinho, do banco ao deploy. Em produção desde agosto de 2026." },
          bot: { name: "Bot de WhatsApp", phrase: "Faz a triagem e passa a conversa para uma pessoa." },
          chess: { name: "Chess Admin", phrase: "Torneios de xadrez no sistema suíço, rodada a rodada." },
          lps: { name: "Landing pages", phrase: "Páginas de captação para escritórios de advocacia." },
          ic: { name: "Pesquisa em IA", phrase: "Grafos de conhecimento e RAG que mostra a fonte, na UDESC." },
          llm: { name: "Serviço de IA", phrase: "LLM local e remoto: se um cai, o outro assume." },
        },
      },
      projects: {
        title: "Projetos",
        crm: {
          name: "CRM Jurídico",
          phrase: "Clientes, casos e WhatsApp do escritório em um sistema só.",
          f1: "Em produção desde agosto de 2026, com cliente real",
          f2: "WhatsApp na API oficial da Meta, dentro do próprio sistema",
          f3: "Deploy contínuo e backup diário automatizado",
          stage1: "Leads",
          stage2: "Em atendimento",
          stage3: "Fechado",
          tag_andrade: "WhatsApp",
          tag_costa: "site",
          tag_nunes: "revisional",
          tag_martins: "contrato ✓",
          hint_drag: "Dados de exemplo. Arraste um lead.",
          hint_tap: "Dados de exemplo. Toque em um lead.",
        },
        chess: {
          name: "Chess Admin",
          phrase: "Um torneio suíço inteiro, da inscrição à classificação.",
          f1: "Emparceiramento pelo motor bbpPairings",
          f2: "Classificação atualizada rodada a rodada",
          f3: "Código aberto, licença MIT",
          action: "Ver código",
          alt: "Classificação ao vivo de um torneio no Chess Admin",
        },
        bot: {
          name: "Bot de WhatsApp",
          phrase: "Responde no WhatsApp do escritório mesmo fora do horário.",
          f1: "Faz a triagem de quem chega",
          f2: "Passa a conversa para uma pessoa, no mesmo número",
          f3: "WhatsApp Cloud API oficial",
          msg1: "Olá! Preciso falar sobre meu processo.",
          msg2: "Oi! Sou o assistente do escritório. Me conta rapidinho qual é o assunto?",
          msg3: "Uma pessoa continua a conversa às 8h.",
          note: "Conversa de exemplo.",
        },
        lps: {
          name: "Landing pages para advocacia",
          phrase: "Páginas que levam a visita direto para o WhatsApp.",
          f1: "Direito bancário e superendividamento",
          f2: "SEO e carregamento rápido",
          f3: "No ar, gerando contato todos os dias",
          action: "Visitar site",
          alt: "Página inicial do escritório Silvana Sampaio Advocacia",
        },
      },
      research: {
        eyebrow: "Na universidade e fora dela",
        title: "Pesquisa e IA",
        ic: {
          name: "Iniciação científica: grafo de conhecimento e RAG",
          badge: "UDESC · grupo BDES · 2026–2027",
          desc: "Pesquisa em grafo de conhecimento e RAG autocorretivo para respostas explicáveis: o sistema mostra de onde tirou cada resposta e reconhece quando não sabe. Participo de um artigo em preparação sobre o pipeline de RAG do grupo.",
        },
        llm: {
          name: "Serviço de IA com LLM local e remoto",
          badge: "projeto pessoal",
          desc: "Serviço em Python/FastAPI que integra LLM local e remoto com fallback automático, faz RAG sobre uma base própria com embeddings e mede o custo de cada chamada.",
        },
        tag_kg: "grafos de conhecimento",
      },
      services: {
        eyebrow: "O que eu faço",
        title: "Serviços",
        s1: {
          name: "Sistemas sob medida",
          desc: "Aplicações web completas — CRMs, painéis administrativos, plataformas internas — do banco de dados ao deploy.",
        },
        s2: {
          name: "Landing pages de alta conversão",
          desc: "Design responsivo, SEO e mensagem clara para transformar visita em contato no WhatsApp.",
        },
        s3: {
          name: "Automação de WhatsApp",
          desc: "Bots e integrações na API oficial da Meta: atendimento 24 horas sem perder o toque humano.",
        },
        s4: {
          name: "Integrações e APIs",
          desc: "Conecto seu sistema a serviços externos: pagamentos, mensageria e APIs REST de terceiros.",
        },
      },
      tech: {
        title: "Stack",
        interface: "interface",
        server: "servidor",
        ops: "operação",
        ai: "IA",
        kg: "grafos de conhecimento",
      },
      about: {
        eyebrow: "Quem faz",
        title: "Sobre mim",
        p1: "Sou João Arthur Lima da Silva, desenvolvedor full stack e estudante de Ciência da Computação na UDESC, em Joinville/SC. Meu trabalho começa onde o template termina: entendo a rotina do seu negócio e construo o sistema que ela pede, e fico por perto depois do deploy, porque software de verdade é o que continua funcionando na segunda-feira.",
        p2: "Hoje mantenho sistemas em produção para escritórios de advocacia e sou bolsista de iniciação científica em IA. Antes disso, fui gerente de projetos na Konvex Jr., empresa júnior de computação da UDESC, onde vencemos o Hackathon Reuni e o Problem Solving do CONCEJ. Em tudo, a mesma régua: código que eu teria orgulho de herdar.",
        cv: "Baixar currículo",
        cv_file: "/curriculo-joao-arthur-pt.pdf",
        recruiters: "Para recrutadores",
        recruiters_text: "Buscando estágio em desenvolvimento de software ou engenharia de IA a partir de janeiro de 2027.",
        citizenship: "Cidadania brasileira e portuguesa: posso trabalhar na União Europeia sem visto.",
      },
      contact: {
        eyebrow: "Contato",
        title: "Vamos tirar seu projeto do papel?",
        lead: "Me chama no WhatsApp ou manda um e-mail. Respondo rápido — atendimento é o meu produto.",
        whatsapp: "Chamar no WhatsApp",
        email: "Enviar e-mail",
        rights: "Feito à mão, sem template.",
      },
    },
  },
  en: {
    translation: {
      nav: {
        projects: "Projects",
        research: "Research",
        services: "Services",
        about: "About",
        contact: "Contact",
      },
      hero: {
        role: "Full-stack developer and AI researcher",
        contact: "Get in touch",
        hint: "Play a card.",
        action: "See project",
        action_research: "See research",
        graphs: "Graphs",
        cards: {
          crm: { name: "Legal CRM", phrase: "Built alone, from database to deployment. In production since August 2026." },
          bot: { name: "WhatsApp Bot", phrase: "Handles triage, then hands the conversation to a person." },
          chess: { name: "Chess Admin", phrase: "Swiss-system chess tournaments, round by round." },
          lps: { name: "Landing pages", phrase: "Lead-generation pages for law firms." },
          ic: { name: "AI Research", phrase: "Knowledge graphs and RAG that shows its sources, at UDESC." },
          llm: { name: "AI Service", phrase: "Local and remote LLMs: if one fails, the other takes over." },
        },
      },
      projects: {
        title: "Projects",
        crm: {
          name: "Legal CRM",
          phrase: "The firm's clients, cases and WhatsApp in one system.",
          f1: "In production since August 2026, with a real client",
          f2: "WhatsApp on Meta's official API, inside the system itself",
          f3: "Continuous deployment and automated daily backups",
          stage1: "Leads",
          stage2: "In progress",
          stage3: "Closed",
          tag_andrade: "WhatsApp",
          tag_costa: "website",
          tag_nunes: "loan review",
          tag_martins: "contract ✓",
          hint_drag: "Sample data. Drag a lead.",
          hint_tap: "Sample data. Tap a lead.",
        },
        chess: {
          name: "Chess Admin",
          phrase: "A whole Swiss tournament, from registration to standings.",
          f1: "Pairings by the bbpPairings engine",
          f2: "Standings updated round by round",
          f3: "Open source, MIT license",
          action: "See code",
          alt: "Live tournament standings in Chess Admin",
        },
        bot: {
          name: "WhatsApp Bot",
          phrase: "Answers the firm's WhatsApp, even after hours.",
          f1: "Triages whoever gets in touch",
          f2: "Hands the conversation to a person, on the same number",
          f3: "Official WhatsApp Cloud API",
          msg1: "Hi! I need to talk about my case.",
          msg2: "Hi! I'm the firm's assistant. Can you tell me briefly what it's about?",
          msg3: "A person picks up the conversation at 8 a.m.",
          note: "Sample conversation.",
        },
        lps: {
          name: "Landing pages for law firms",
          phrase: "Pages that take visitors straight to WhatsApp.",
          f1: "Banking law and debt relief",
          f2: "SEO and fast loading",
          f3: "Live, generating contacts every day",
          action: "Visit site",
          alt: "Home page of the Silvana Sampaio Advocacia law firm",
        },
      },
      research: {
        eyebrow: "In and out of university",
        title: "Research & AI",
        ic: {
          name: "Undergraduate research: knowledge graphs and RAG",
          badge: "UDESC · BDES group · 2026–2027",
          desc: "Research on knowledge graphs and self-corrective RAG for explainable answers: the system shows where each answer came from and recognizes when it doesn't know. I'm contributing to a paper in preparation on the group's RAG pipeline.",
        },
        llm: {
          name: "AI service with local and remote LLMs",
          badge: "personal project",
          desc: "Python/FastAPI service that integrates local and remote LLMs with automatic fallback, runs RAG over a custom knowledge base with embeddings and tracks the cost of every call.",
        },
        tag_kg: "knowledge graphs",
      },
      services: {
        eyebrow: "What I do",
        title: "Services",
        s1: {
          name: "Custom systems",
          desc: "Complete web applications — CRMs, admin panels, internal platforms — from database to deployment.",
        },
        s2: {
          name: "High-conversion landing pages",
          desc: "Responsive design, SEO and a clear message to turn visits into WhatsApp conversations.",
        },
        s3: {
          name: "WhatsApp automation",
          desc: "Bots and integrations on Meta's official API: round-the-clock service without losing the human touch.",
        },
        s4: {
          name: "Integrations & APIs",
          desc: "I connect your system to external services: payments, messaging and third-party REST APIs.",
        },
      },
      tech: {
        title: "Stack",
        interface: "interface",
        server: "server",
        ops: "operations",
        ai: "AI",
        kg: "knowledge graphs",
      },
      about: {
        eyebrow: "The person behind it",
        title: "About me",
        p1: "I'm João Arthur Lima da Silva, a full-stack developer and Computer Science student at UDESC in Joinville, Brazil. My work starts where templates end: I learn how your business runs and build the system it calls for, and I stay close after deployment, because real software is the kind that still works on Monday.",
        p2: "Today I maintain production systems for law firms and hold an undergraduate research fellowship in AI. Before that, I was a project manager at Konvex Jr., UDESC's computing junior enterprise, where we won the Reuni Hackathon and the CONCEJ Problem Solving challenge. Same bar everywhere: code I'd be proud to inherit.",
        cv: "Download résumé",
        cv_file: "/resume-joao-arthur-en.pdf",
        recruiters: "For recruiters",
        recruiters_text: "Looking for a software development or AI engineering internship starting January 2027.",
        citizenship: "Brazilian and Portuguese citizen: authorized to work in the EU, no visa sponsorship needed.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Shall we get your project off the ground?",
        lead: "Message me on WhatsApp or send an email. I reply fast — service is my product.",
        whatsapp: "Message on WhatsApp",
        email: "Send email",
        rights: "Handmade, no templates.",
      },
    },
  },
};

// <html lang> acompanha o idioma, inclusive na carga
const setHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.startsWith("en") ? "en" : "pt-BR";
};
i18n.on("languageChanged", setHtmlLang);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
    resources,
    fallbackLng: "pt",
    interpolation: { escapeValue: false },
  });

export default i18n;
