import type { ReactNode } from "react";
import type { Projeto as Dados } from "@/content/types";

export function Projeto({
  id,
  p,
  link,
  children,
}: {
  id?: string;
  p: Dados;
  link?: { texto: string; href: string };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid items-center gap-x-coluna gap-y-6 border-b border-linha py-vao largo:grid-cols-[5fr_7fr]"
    >
      <div>
        <h2 className="text-h2">{p.h2}</h2>
        <p className="mt-[0.8em] max-w-[46ch]">{p.texto}</p>
        <p className="mt-[0.8em] max-w-[46ch] text-detalhe text-apoio">{p.detalhe}</p>
        {link && (
          <a
            href={link.href}
            className="inline-flex min-h-11 items-center text-detalhe text-apoio"
          >
            {link.texto}
          </a>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
