import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Gabriel Aguiar: explainable AI, data and backend",
    description:
      "Computer Science student at Insper. Researches kidney risk with ELSA-Brasil data and is looking for a remote or hybrid internship in 2027.",
  },
  cabecalho: {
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
    h1: "Gabriel Aguiar researches explainable AI at Insper.",
    apoio:
      "I'm a Computer Science student graduating in 2028. I'm looking for a remote or hybrid internship in 2027, in data, AI or backend.",
  },
  pesquisa: {
    h2: "Since September 2026, I have been researching kidney risk in diabetic patients.",
    titulo: "Explainable kidney risk",
    ano: "since 2026",
    textos: [
      "Undergraduate research with a PIBITI scholarship. The target is microalbuminuria, an early sign of kidney disease, in ELSA-Brasil data. SHAP and LIME show which markers weighed on each prediction.",
      "The pipeline reads the data dictionaries, validates the schema with pandera and runs on wave 1 of the study.",
    ],
    detalhe: "Insper and USP. Python, pandera, SHAP, LIME",
    etapas: [
      { texto: "Data dictionary", pronto: true },
      { texto: "Schema validation", pronto: true },
      { texto: "Diabetic subset", pronto: true },
      { texto: "Ensemble models", pronto: false },
      { texto: "SHAP and LIME explanations", pronto: false },
    ],
    legenda: { pronto: "Done", andamento: "In progress" },
  },
  ge: {
    h2: "In an Insper sprint with GE, I trained a 16 MB mammogram classifier.",
    titulo: "Breast density",
    ano: "2026",
    textos: [
      "An Insper sprint with GE. I used transfer learning on an EfficientNet-B0 to classify breast density in mammograms.",
      "My model is about one twelfth the size of another one from the team and scores 0.035 lower in quadratic kappa.",
    ],
    detalhe: "Python, EfficientNet-B0, DVC",
    descricao:
      "Size comparison between two models. Gabriel's is about 16 MB with a kappa of 0.80. The other team model is about 200 MB with a kappa of 0.835.",
    grande: { tamanho: "~200 MB", kappa: "kappa 0.835" },
    pequeno: { tamanho: "~16 MB", kappa: "kappa 0.80" },
  },
  delivery: {
    h2: "With a team, I built a delivery app with four backend services.",
    titulo: "Delivery platform",
    ano: "2026",
    textos: [
      "The services communicate over HTTP and RabbitMQ. I was the lead contributor to the orders and stores service.",
      "The build fails if test coverage is below 80%. Deployment to EC2 is automated.",
    ],
    detalhe: "Java, Spring Boot, PostgreSQL, RabbitMQ, Docker.",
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
    itens: [
      {
        titulo: "AI agents at Vivo",
        texto:
          "Short-term internship. I prototyped two agent workflows to evaluate requests for an internal committee: an orchestrator for 5 agents and a RAG agent.",
        detalhe: "2026. Python, RAG, Streamlit, Azure",
      },
      {
        titulo: "Digital records for 1,013 families",
        texto:
          "Backend and CI/CD for a platform with audio transcription for SASF Chico Mendes, in Heliópolis, São Paulo.",
        detalhe: "2026. Spring Boot, FastAPI, Next.js, AWS",
      },
      {
        titulo: "Data from over 4,000 hospitals",
        texto:
          "Cleaning and integration of monthly data for a dashboard for Brazil's National Health Confederation.",
        detalhe: "2025. Python, MySQL, React",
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
    h2: "Contact",
    email: "gabrielca5@al.insper.edu.br",
    nav: "Links and résumé",
    curriculo: "Download résumé (PDF)",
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
