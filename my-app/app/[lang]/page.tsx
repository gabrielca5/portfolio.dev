import { Abertura } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { FiguraDelivery } from "@/components/FiguraDelivery";
import { FiguraGE } from "@/components/FiguraGE";
import { FiguraPesquisa } from "@/components/FiguraPesquisa";
import { ListaTrabalhos } from "@/components/ListaTrabalhos";
import { Projeto } from "@/components/Projeto";
import { Rodape } from "@/components/Rodape";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  const pessoa = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gabriel Aguiar",
    url: "https://gaguiar.dev",
    sameAs: c.rodape.links.map((link) => link.href),
    affiliation: { "@type": "CollegeOrUniversity", name: "Insper" },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pessoa) }}
      />
      <Cabecalho c={c} />
      <main id="conteudo" className="px-margem">
        <Abertura c={c} />
        <Projeto id="projetos" p={c.pesquisa}>
          <FiguraPesquisa p={c.pesquisa} />
        </Projeto>
        <Projeto p={c.ge} invertido>
          <FiguraGE ge={c.ge} />
        </Projeto>
        <Projeto p={c.delivery} link={c.delivery.link}>
          <FiguraDelivery etapas={c.delivery.etapas} />
        </Projeto>
        <ListaTrabalhos outros={c.outros} />
      </main>
      <Rodape c={c} />
    </>
  );
}
