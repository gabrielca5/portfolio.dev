import type { Content } from "@/content/types";

export function Rodape({ c }: { c: Content }) {
  const { rodape } = c;
  return (
    <footer className="corte bg-tinta py-[clamp(28px,4vw,52px)] text-papel [&_:focus-visible]:outline-papel">
      <div className="faixa flex flex-wrap items-center gap-x-7 gap-y-3.5">
        <a
          href={`mailto:${rodape.email}`}
          className="mr-auto inline-flex min-h-11 items-center text-[clamp(1.15rem,2.4vw,1.8rem)] tracking-[-0.02em]"
        >
          {rodape.email}
        </a>
        <nav aria-label={rodape.nav} className="flex flex-wrap gap-x-7">
          <a href={c.curriculoHref} download className="inline-flex min-h-11 items-center">
            {rodape.curriculo}
          </a>
          {rodape.links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center">
              {link.texto}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
