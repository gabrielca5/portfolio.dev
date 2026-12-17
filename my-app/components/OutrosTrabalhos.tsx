import type { Content } from "@/content/types";

export function OutrosTrabalhos({ outros }: { outros: Content["outros"] }) {
  return (
    <section className="py-vao">
      <h2 className="text-h2">{outros.h2}</h2>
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
