export type Projeto = {
  h2: string;
  titulo: string;
  ano: string;
  textos: [string, string];
  detalhe: string;
};

export type Content = {
  lang: "pt-BR" | "en";
  meta: { title: string; description: string };
  cabecalho: {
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
  abertura: { h1: string; apoio: string };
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
    itens: { titulo: string; texto: string; detalhe: string }[];
  };
  rodape: {
    h2: string;
    email: string;
    nav: string;
    curriculo: string;
    links: { texto: string; href: string }[];
  };
  naoEncontrada: { h1: string; texto: string; link: string };
};
