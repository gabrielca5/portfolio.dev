import type { ReactNode } from "react";
import type { Projeto as Dados } from "@/content/types";

export function Projeto({
  id,
  p,
  invertido = false,
  link,
  children,
}: {
  id?: string;
  p: Dados;
  invertido?: boolean;
  link?: { texto: string; href: string };
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-vao">
      <h2 className="max-w-[21ch] text-h2">{p.h2}</h2>
      <div className="mt-[clamp(24px,3.4vw,52px)] grid grid-cols-12 items-end gap-[clamp(20px,2.4vw,36px)]">
        <div
          className={`col-span-full min-w-0 ${invertido ? "largo:order-2 largo:col-[5/13]" : "largo:col-[1/9]"}`}
        >
          {children}
        </div>
        <div className={`col-span-full ${invertido ? "largo:col-[1/5]" : "largo:col-[9/13]"}`}>
          <h3 className="font-bold">
            {p.titulo} <span className="font-normal text-apoio">{p.ano}</span>
          </h3>
          {p.textos.map((texto) => (
            <p key={texto} className="mt-[0.6em] max-w-[44ch]">
              {texto}
            </p>
          ))}
          <p className="mt-[0.6em] max-w-[44ch] text-detalhe text-apoio">
            {p.detalhe}
            {link && (
              <>
                {" "}
                <a href={link.href}>{link.texto}</a>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
