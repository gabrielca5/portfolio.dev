import { Abertura } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { FiguraDelivery } from "@/components/FiguraDelivery";
import { FiguraGE } from "@/components/FiguraGE";
import { FiguraPesquisa } from "@/components/FiguraPesquisa";
import { FiguraVivo } from "@/components/FiguraVivo";
import { OutrosTrabalhos } from "@/components/OutrosTrabalhos";
import { Projeto } from "@/components/Projeto";
import { Entregador } from "@/components/Robos";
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
      <main id="conteudo" className="faixa">
        <Abertura abertura={c.abertura} />
        <Projeto id="projetos" p={c.vivo}>
          <FiguraVivo figura={c.vivo.figura} />
        </Projeto>
        <Projeto p={c.pesquisa}>
          <FiguraPesquisa pesquisa={c.pesquisa} />
        </Projeto>
        <Projeto p={c.ge}>
          <FiguraGE ge={c.ge} />
        </Projeto>
        <Projeto p={c.delivery} link={c.delivery.link}>
          <FiguraDelivery etapas={c.delivery.etapas} entregador={<Entregador />} />
        </Projeto>
        <OutrosTrabalhos outros={c.outros} />
      </main>
      <Rodape c={c} />
    </>
  );
}
