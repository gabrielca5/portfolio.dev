import type { Content } from "./types";

export const pt: Content = {
  lang: "pt-BR",
  meta: {
    title: "Gabriel Aguiar: agentes, dados e backend",
    description:
      "Estudante de Ciência da Computação no Insper. Prototipou agentes de IA na Vivo, pesquisa IA explicável e procura estágio em 2027.",
  },
  cabecalho: {
    nome: "Gabriel Aguiar",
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
    h1: "Gabriel Aguiar trabalha com agentes, dados e backend.",
    texto:
      "Curso Ciência da Computação no Insper e pesquiso IA explicável para detectar risco renal. Nas férias de 2026, prototipei agentes de IA na Vivo.",
    procura: "Procuro estágio em 2027. Me formo em 2028.",
  },
  vivo: {
    h2: "Na Vivo, prototipei agentes que avaliam demandas de um comitê interno.",
    texto:
      "O fluxo era quase todo manual, da triagem aos requisitos. Fiz dois protótipos: um orquestrador com cinco agentes especializados e um agente RAG que consulta a documentação técnica.",
    detalhe: "Estágio de férias, 2026. Python, RAG, Streamlit, Azure",
    figura: {
      orquestrador: "Orquestrador",
      agentes: "5 agentes especializados",
      rag: "Agente RAG, que responde com a documentação técnica",
      recomecar: "Começar de novo",
      chamar: {
        curioso: "Chamar o agente curioso",
        rabugento: "Chamar o agente rabugento",
        animado: "Chamar o agente animado",
        sonolento: "Chamar o agente sonolento",
        ansioso: "Chamar o agente ansioso",
      },
    },
  },
  cnsaude: {
    h2: "Transformamos 100 GB por mês de dados do SUS em um painel para a Confederação Nacional de Saúde.",
    texto:
      "A CNSaúde representa hospitais, clínicas e laboratórios, e precisava de números para embasar decisões. Eles existiam, mas em arquivos públicos enormes e sem padrão. Em equipe, reunimos mais de 4.000 hospitais em um só lugar. Escrevi a primeira versão da base e boa parte da API.",
    detalhe: "Sprint do Insper, 2025. Python, pandas, Flask, MySQL, Next.js",
    capitulos: [
      {
        titulo: "Arquivos",
        texto:
          "Todo mês chegavam cerca de 100 GB, com tudo misturado: hospital, posto, farmácia e consultório.",
      },
      {
        titulo: "Limpeza",
        texto:
          "Ficaram só os hospitais, e cada campo passou a ter um nome só. Sobraram 4 GB por mês.",
      },
      {
        titulo: "Painel",
        texto:
          "A CNSaúde podia filtrar por estado, comparar hospitais e simular novos leitos e contratações.",
      },
    ],
    volume: { antes: "100 GB", depois: "4 GB", porMes: "por mês" },
    hospital: "Hospital",
    descartados: ["Posto", "Farmácia", "Consultório", "Laboratório", "Ambulatório"],
    campos: [
      { nomes: ["CO_UNIDADE", "CNES"], campo: "Hospital" },
      { nomes: ["QT_EXIST", "QTD_EXISTENTE"], campo: "Leitos" },
      { nomes: ["CBO", "CO_ATIVIDADE"], campo: "Profissão" },
    ],
    painel: {
      hospitais: ["Hospital A", "Hospital B"],
      indicadores: ["Leitos", "Equipe", "Cobertura SUS"],
    },
  },
  sasf: {
    h2: "No SASF Chico Mendes, a visita sem wifi vira áudio, e o áudio vira ficha.",
    texto:
      "A equipe acompanha 1.013 famílias em Heliópolis e faz entrevistas fora da sede, sem internet. Cuidei da base do backend, do deploy e da integração do cadastro das famílias.",
    detalhe:
      "Sprint do Insper, em equipe, 2026. Spring Boot, FastAPI, Whisper, GPT-4o, React, AWS",
    figura: {
      momentos: [
        {
          titulo: "Na visita",
          texto: "O colaborador vai até a casa da família. Sem wifi, grava a entrevista em áudio.",
        },
        {
          titulo: "Na sede",
          texto: "O áudio é transcrito e organizado para completar a ficha.",
        },
      ],
      ficha: "Ficha da família",
      campos: ["Resumo", "Demandas", "Encaminhamentos"],
    },
  },
  pesquisa: {
    h2: "Pesquiso como prever risco renal em diabéticos e explicar cada resultado em texto.",
    texto:
      "Modelos ensemble estimam a microalbuminúria, sinal precoce de doença renal, com dados do ELSA-Brasil. SHAP e LIME mostram quais marcadores pesaram na previsão, e um LLM transforma essa explicação em relatório clínico. Estou nessa última etapa.",
    detalhe:
      "Insper e USP, bolsa PIBITI, desde 2026. Python, pandera, SHAP, LIME, LLM",
    etapas: [
      { texto: "Dados do ELSA-Brasil", pronto: true },
      { texto: "Recorte de diabéticos", pronto: true },
      { texto: "Modelos ensemble", pronto: true },
      { texto: "SHAP e LIME", pronto: true },
      { texto: "Relatório com LLM", pronto: false },
    ],
    legenda: { pronto: "Pronto", andamento: "Em andamento" },
  },
  ge: {
    h2: "Numa sprint com a GE, treinei um classificador de mamografias de 16 MB.",
    texto:
      "É uma EfficientNet-B0 que classifica densidade mamária. Tem cerca de um doze avos do tamanho de outro modelo da equipe e fica 0,035 abaixo em kappa quadrático.",
    detalhe: "Sprint do Insper, 2026. Python, EfficientNet-B0, DVC",
    descricao:
      "Comparação de tamanho entre dois modelos. O de Gabriel tem cerca de 16 MB e kappa 0,80. O outro modelo da equipe tem cerca de 200 MB e kappa 0,835.",
    grande: { tamanho: "~200 MB", kappa: "kappa 0,835" },
    pequeno: { tamanho: "~16 MB", kappa: "kappa 0,80" },
  },
  delivery: {
    h2: "Em equipe, fiz um app de delivery com quatro serviços de back-end.",
    texto:
      "Fui o principal contribuidor do serviço de pedidos e lojas. Os serviços conversam por HTTP e RabbitMQ, e o build falha se a cobertura de testes cair abaixo de 80%.",
    detalhe: "2026. Java, Spring Boot, PostgreSQL, RabbitMQ, Docker",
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
        titulo: "Leitor de faturas bancárias",
        texto:
          "Protótipo de faculdade, hoje parado. Extrai os dados de faturas em PDF de vários bancos e junta tudo em um único painel.",
        detalhe: "Python, LangChain, Flask",
      },
      {
        titulo: "Compilador de Go para x86",
        texto:
          "Escrito em Go, lê um subconjunto da linguagem e gera assembly NASM. Nota 10 no projeto.",
        detalhe: "2026. Go, NASM",
      },
    ],
  },
  rodape: {
    email: "gabrielaguiar01@gmail.com",
    nav: "Links e currículo",
    curriculo: "Currículo em PDF",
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
