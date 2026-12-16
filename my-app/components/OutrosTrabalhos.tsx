import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import { EmCena } from "./EmCena";
import { Ouvinte, Saude } from "./Robos";

// Na ordem dos clientes em content/.
const BLOCOS = [
  { cor: "bg-verde", robo: <Ouvinte /> },
  { cor: "bg-tinta text-papel", robo: <Saude /> },
];

export function OutrosTrabalhos({ outros }: { outros: Content["outros"] }) {
  return (
    <section className="py-vao">
      <h2 className="text-h2">{outros.h2}</h2>
      <EmCena className="mt-[clamp(20px,2.4vw,32px)] grid gap-x-5 gap-y-8 largo:grid-cols-2">
        {outros.clientes.map((item, i) => (
          <article key={item.cliente}>
            <p
              className={`cliente relative flex min-h-[clamp(150px,17vw,216px)] flex-col justify-between px-5 py-[18px] [clip-path:polygon(0_0,calc(100%-36px)_0,100%_36px,100%_100%,0_100%)] ${BLOCOS[i].cor}`}
              style={{ "--i": i } as CSSProperties}
            >
              <span>{outros.rotuloCliente}</span>
              <strong className="max-w-[13ch] text-[clamp(1.7rem,3.3vw,2.75rem)] leading-[1.02] font-medium tracking-[-0.035em]">
                {item.cliente}
              </strong>
              <span className="absolute right-[7%] bottom-0 w-[clamp(84px,11vw,136px)]">
                {BLOCOS[i].robo}
              </span>
            </p>
            <h3 className="mt-4 text-h3">{item.titulo}</h3>
            <p className="mt-[0.6em]">{item.texto}</p>
            <p className="mt-[0.6em] text-detalhe text-apoio">{item.detalhe}</p>
          </article>
        ))}
      </EmCena>
      {outros.itens.map((item) => (
        <article
          key={item.titulo}
          className="mt-7 grid gap-x-coluna gap-y-1 border-t border-linha pt-5 largo:grid-cols-[5fr_7fr]"
        >
          <h3 className="text-h3">{item.titulo}</h3>
          <div>
            <p>{item.texto}</p>
            <p className="mt-[0.6em] text-detalhe text-apoio">{item.detalhe}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
