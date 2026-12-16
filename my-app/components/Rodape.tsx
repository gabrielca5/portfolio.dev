import type { Content } from "@/content/types";

export function Rodape({ c }: { c: Content }) {
  const { rodape } = c;
  return (
    <footer className="corte mt-vao bg-tinta px-margem pt-[clamp(28px,5vw,76px)] pb-7 text-prancha [&_:focus-visible]:outline-prancha">
      <h2 className="max-w-[16ch] text-h2">{rodape.h2}</h2>
      <a
        href={`mailto:${rodape.email}`}
        className="mt-7 inline-block text-[clamp(1.05rem,2.6vw,2rem)] tracking-[-0.02em] wrap-anywhere"
      >
        {rodape.email}
      </a>
      <nav aria-label={rodape.nav} className="mt-12 flex flex-wrap gap-x-7 gap-y-2">
        <a href={c.curriculoHref} download className="inline-flex min-h-11 items-center">
          {rodape.curriculo}
        </a>
        {rodape.links.map((link) => (
          <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center">
            {link.texto}
          </a>
        ))}
      </nav>
    </footer>
  );
}
