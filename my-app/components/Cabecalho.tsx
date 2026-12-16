import Link from "next/link";
import type { Content } from "@/content/types";
import { Logo } from "./Logo";

export function Cabecalho({ c }: { c: Content }) {
  const { cabecalho } = c;
  return (
    <header className="faixa flex items-center gap-[clamp(14px,2vw,28px)] py-3.5">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-margem focus:z-10 focus:bg-papel focus:px-3 focus:py-2"
      >
        {cabecalho.pular}
      </a>
      <Link
        href={c.lang === "en" ? "/en" : "/"}
        aria-label={cabecalho.logo}
        className="mr-auto flex min-h-11 items-center gap-3 font-medium no-underline"
      >
        <Logo className="size-8" />
        <span className="hidden largo:inline">{cabecalho.nome}</span>
      </Link>
      <nav aria-label={cabecalho.nav} className="flex gap-[clamp(14px,2vw,28px)]">
        <a href="#projetos" className="inline-flex min-h-11 items-center">
          {cabecalho.projetos}
        </a>
        <a href={c.curriculoHref} download className="inline-flex min-h-11 items-center">
          {cabecalho.curriculo}
        </a>
        <Link
          href={cabecalho.idiomaHref}
          hrefLang={cabecalho.idiomaLang}
          lang={cabecalho.idiomaLang}
          className="inline-flex min-h-11 items-center"
        >
          {cabecalho.idioma}
        </Link>
      </nav>
    </header>
  );
}
