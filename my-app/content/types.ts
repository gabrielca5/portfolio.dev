export type Projeto = {
  h2: string;
  texto: string;
  detalhe: string;
};

type Cliente = {
  cliente: string;
  titulo: string;
  texto: string;
  detalhe: string;
};

export type Content = {
  lang: "pt-BR" | "en";
  meta: { title: string; description: string };
  cabecalho: {
    nome: string;
    logo: string;
    pular: string;
    nav: string;
    projetos: string;
    curriculo: string;
    idioma: string;
    idiomaLang: "pt-BR" | "en";
    idiomaHref: string;
  };
  curriculoHref: string;
  abertura: { h1: string; texto: string; procura: string };
  vivo: Projeto & {
    figura: {
      orquestrador: string;
      agentes: string;
      rag: string;
      recomecar: string;
      chamar: Record<
        "curioso" | "rabugento" | "animado" | "sonolento" | "ansioso",
        string
      >;
    };
  };
  pesquisa: Projeto & {
    etapas: { texto: string; pronto: boolean }[];
    legenda: { pronto: string; andamento: string };
  };
  ge: Projeto & {
    descricao: string;
    grande: { tamanho: string; kappa: string };
    pequeno: { tamanho: string; kappa: string };
  };
  delivery: Projeto & {
    link: { texto: string; href: string };
    etapas: { titulo: string; texto: string }[];
  };
  outros: {
    h2: string;
    rotuloCliente: string;
    clientes: [Cliente, Cliente];
    itens: { titulo: string; texto: string; detalhe: string }[];
  };
  rodape: {
    email: string;
    nav: string;
    curriculo: string;
    links: { texto: string; href: string }[];
  };
  naoEncontrada: { h1: string; texto: string; link: string };
};
