import { Abertura } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  return (
    <>
      <Cabecalho c={c} />
      <main id="conteudo" className="px-margem">
        <Abertura c={c} />
      </main>
    </>
  );
}
