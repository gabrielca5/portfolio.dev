import type { Content } from "./types";

export const pt: Content = {
  lang: "pt-BR",
  meta: {
    title: "Gabriel Aguiar: IA explicável, dados e backend",
    description:
      "Estudante de Ciência da Computação no Insper. Pesquisa risco renal com dados do ELSA-Brasil e procura estágio remoto ou híbrido para 2027.",
  },
  cabecalho: {
    logo: "Gabriel Aguiar, início",
    pular: "Pular para o conteúdo",
    nav: "Principal",
    projetos: "Projetos",
    curriculo: "Currículo",
    idioma: "English",
    idiomaLang: "en",
    idiomaHref: "/en",
  },
  curriculoHref: "/resumes/gabriel-aguiar-curriculo.pdf",
  abertura: {
    h1: "Gabriel Aguiar pesquisa IA explicável no Insper.",
    apoio:
      "Curso Ciência da Computação, com formatura em 2028. Procuro estágio remoto ou híbrido para 2027, em dados, IA ou backend.",
  },
  pesquisa: {
    h2: "Desde setembro de 2026, pesquiso risco renal em diabéticos.",
    titulo: "Risco renal explicável",
    ano: "desde 2026",
    textos: [
      "Iniciação tecnológica com bolsa PIBITI. O alvo é a microalbuminúria, sinal precoce de doença renal, em dados do ELSA-Brasil. SHAP e LIME indicam quais marcadores pesaram em cada previsão.",
      "O pipeline lê os dicionários de dados, valida o esquema com pandera e roda na onda 1 do estudo.",
    ],
    detalhe: "Insper e USP. Python, pandera, SHAP, LIME",
    etapas: [
      { texto: "Dicionário de dados", pronto: true },
      { texto: "Validação de esquema", pronto: true },
      { texto: "Recorte de diabéticos", pronto: true },
      { texto: "Modelos ensemble", pronto: false },
      { texto: "Explicação com SHAP e LIME", pronto: false },
    ],
    legenda: { pronto: "Pronto", andamento: "Em andamento" },
  },
  ge: {
    h2: "Numa sprint do Insper com a GE, treinei um classificador de mamografias de 16 MB.",
    titulo: "Densidade mamária",
    ano: "2026",
    textos: [
      "Sprint do Insper com a GE. Usei transfer learning em uma EfficientNet-B0 para classificar densidade mamária em mamografias.",
      "O meu modelo tem cerca de um doze avos do tamanho de outro da equipe e fica 0,035 abaixo em kappa quadrático.",
    ],
    detalhe: "Python, EfficientNet-B0, DVC",
    descricao:
      "Comparação de tamanho entre dois modelos. O de Gabriel tem cerca de 16 MB e kappa 0,80. O outro modelo da equipe tem cerca de 200 MB e kappa 0,835.",
    grande: { tamanho: "~200 MB", kappa: "kappa 0,835" },
    pequeno: { tamanho: "~16 MB", kappa: "kappa 0,80" },
  },
  delivery: {
    h2: "Em equipe, fiz um app de delivery com quatro serviços de back-end.",
    titulo: "Plataforma de delivery",
    ano: "2026",
    textos: [
      "Os serviços se comunicam por HTTP e RabbitMQ. Fui o principal contribuidor do serviço de pedidos e lojas.",
      "O build falha se a cobertura de testes ficar abaixo de 80%. O deploy na EC2 é automático.",
    ],
    detalhe: "Java, Spring Boot, PostgreSQL, RabbitMQ, Docker.",
    link: {
      texto: "Ver código no GitHub",
      href: "https://github.com/Projeto-de-Software-Delivery",
    },
    etapas: [
      {
        titulo: "Pedido criado",
        texto: "A loja recebe um aviso e o pedido aguarda confirmação.",
      },
      {
        titulo: "Loja confirma",
        texto: "O estoque é baixado e o cliente sabe que o preparo começou.",
      },
      {
        titulo: "Entregador definido",
        texto:
          "O sistema atribui um entregador disponível e avisa o cliente e a loja.",
      },
      {
        titulo: "Saiu para entrega",
        texto: "A loja confere o código de retirada e o cliente é avisado.",
      },
      {
        titulo: "Entregue",
        texto:
          "O entregador valida o PIN, o cliente confirma e o entregador fica livre.",
      },
    ],
  },
  outros: {
    h2: "Outros trabalhos",
    itens: [
      {
        titulo: "Agentes de IA na Vivo",
        texto:
          "Estágio de férias. Prototipei dois fluxos de agentes para avaliar demandas de um comitê interno: um orquestrador de 5 agentes e um agente RAG.",
        detalhe: "2026. Python, RAG, Streamlit, Azure",
      },
      {
        titulo: "Prontuário digital para 1.013 famílias",
        texto:
          "Backend e CI/CD de uma plataforma com transcrição de áudio para o SASF Chico Mendes, em Heliópolis.",
        detalhe: "2026. Spring Boot, FastAPI, Next.js, AWS",
      },
      {
        titulo: "Dados de mais de 4.000 hospitais",
        texto:
          "Tratamento e integração de microdados mensais para um dashboard da Confederação Nacional de Saúde.",
        detalhe: "2025. Python, MySQL, React",
      },
      {
        titulo: "Compilador de Go para x86",
        texto:
          "Escrito em Go, lê um subconjunto da linguagem e gera assembly NASM. Nota 10 na disciplina.",
        detalhe: "2026. Go, NASM",
      },
    ],
  },
  rodape: {
    h2: "Contato",
    email: "gabrielca5@al.insper.edu.br",
    nav: "Links e currículo",
    curriculo: "Baixar currículo em PDF",
    links: [
      { texto: "GitHub", href: "https://github.com/gabrielca5" },
      { texto: "LinkedIn", href: "https://linkedin.com/in/gabrielaguiar" },
    ],
  },
  naoEncontrada: {
    h1: "Página não encontrada",
    texto: "Este endereço não existe ou mudou.",
    link: "Ir para a página inicial",
  },
};
