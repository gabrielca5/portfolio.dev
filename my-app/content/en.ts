import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Gabriel Aguiar: agents, data and backend",
    description:
      "Computer Science student at Insper. Prototyped AI agents at Vivo, researches explainable AI and is looking for an internship in 2027.",
  },
  cabecalho: {
    nome: "Gabriel Aguiar",
    logo: "Gabriel Aguiar, home",
    pular: "Skip to content",
    nav: "Main",
    projetos: "Projects",
    curriculo: "Résumé",
    idioma: "Português",
    idiomaLang: "pt-BR",
    idiomaHref: "/",
  },
  curriculoHref: "/resumes/gabriel-aguiar-resume.pdf",
  abertura: {
    h1: "Gabriel Aguiar works with agents, data and backend.",
    texto:
      "I study Computer Science at Insper and research explainable AI to detect kidney risk. In mid-2026, I prototyped AI agents at Vivo.",
    procura: "Looking for an internship in 2027. Graduating in 2028.",
  },
  vivo: {
    h2: "At Vivo, I prototyped agents that evaluate requests for an internal committee.",
    texto:
      "The workflow was almost entirely manual, from triage to requirements. I built two prototypes: an orchestrator with five specialized agents and a RAG agent that searches the technical documentation.",
    detalhe: "Short-term internship, 2026. Python, RAG, Streamlit, Azure",
    figura: {
      orquestrador: "Orchestrator",
      agentes: "5 specialized agents",
      rag: "RAG agent, which answers from the technical documentation",
      recomecar: "Start over",
      chamar: {
        curioso: "Call the curious agent",
        rabugento: "Call the grumpy agent",
        animado: "Call the cheerful agent",
        sonolento: "Call the sleepy agent",
        ansioso: "Call the anxious agent",
      },
    },
  },
  pesquisa: {
    h2: "I research how to predict kidney risk in diabetic patients and explain each result in writing.",
    texto:
      "Ensemble models estimate microalbuminuria, an early sign of kidney disease, using ELSA-Brasil data. SHAP and LIME show which markers weighed on the prediction, and an LLM turns that explanation into a clinical report. I'm now working on this last step.",
    detalhe:
      "Insper and USP, PIBITI scholarship, since 2026. Python, pandera, SHAP, LIME, LLM",
    etapas: [
      { texto: "ELSA-Brasil data", pronto: true },
      { texto: "Diabetic subset", pronto: true },
      { texto: "Ensemble models", pronto: true },
      { texto: "SHAP and LIME", pronto: true },
      { texto: "LLM report", pronto: false },
    ],
    legenda: { pronto: "Done", andamento: "In progress" },
  },
  ge: {
    h2: "In a sprint with GE, I trained a 16 MB mammogram classifier.",
    texto:
      "It's an EfficientNet-B0 that classifies breast density. It is about one twelfth the size of another model from the team and scores 0.035 lower in quadratic kappa.",
    detalhe: "Insper sprint, 2026. Python, EfficientNet-B0, DVC",
    descricao:
      "Size comparison between two models. Gabriel's is about 16 MB with a kappa of 0.80. The other team model is about 200 MB with a kappa of 0.835.",
    grande: { tamanho: "~200 MB", kappa: "kappa 0.835" },
    pequeno: { tamanho: "~16 MB", kappa: "kappa 0.80" },
  },
  delivery: {
    h2: "With a team, I built a delivery app with four backend services.",
    texto:
      "I was the lead contributor to the orders and stores service. The services communicate over HTTP and RabbitMQ, and the build fails if test coverage drops below 80%.",
    detalhe: "2026. Java, Spring Boot, PostgreSQL, RabbitMQ, Docker",
    link: {
      texto: "View code on GitHub",
      href: "https://github.com/Projeto-de-Software-Delivery",
    },
    etapas: [
      {
        titulo: "Order placed",
        texto:
          "The store gets an alert and the order waits for confirmation.",
      },
      {
        titulo: "Store confirms",
        texto:
          "Stock is updated and the customer knows preparation has started.",
      },
      {
        titulo: "Courier assigned",
        texto:
          "The system assigns an available courier and tells the customer and the store.",
      },
      {
        titulo: "Out for delivery",
        texto:
          "The store checks the pickup code and the customer is notified.",
      },
      {
        titulo: "Delivered",
        texto:
          "The courier validates the PIN, the customer confirms and the courier is free again.",
      },
    ],
  },
  outros: {
    h2: "Other work",
    rotuloCliente: "Client",
    clientes: [
      {
        cliente: "SASF Chico Mendes",
        titulo: "Digital records for 1,013 families",
        texto:
          "Backend and CI/CD for a platform with audio transcription for social services in Heliópolis, São Paulo.",
        detalhe: "2026. Spring Boot, FastAPI, Next.js, AWS",
      },
      {
        cliente: "National Health Confederation",
        titulo: "Data from over 4,000 hospitals",
        texto: "Cleaning and integration of monthly data for a dashboard.",
        detalhe: "2025. Python, MySQL, React",
      },
    ],
    itens: [
      {
        titulo: "Bank statement reader",
        texto:
          "A college prototype, currently on hold. It extracts data from PDF statements from several banks into a single dashboard.",
        detalhe: "Python, LangChain, Flask",
      },
      {
        titulo: "Go to x86 compiler",
        texto:
          "Written in Go, it reads a subset of the language and generates NASM assembly. Graded 10 out of 10.",
        detalhe: "2026. Go, NASM",
      },
    ],
  },
  rodape: {
    email: "gabrielaguiar01@gmail.com",
    nav: "Links and résumé",
    curriculo: "Résumé (PDF)",
    links: [
      { texto: "GitHub", href: "https://github.com/gabrielca5" },
      { texto: "LinkedIn", href: "https://linkedin.com/in/gabrielaguiar" },
    ],
  },
  naoEncontrada: {
    h1: "Page not found",
    texto: "This address doesn't exist or has changed.",
    link: "Go to the home page",
  },
};
