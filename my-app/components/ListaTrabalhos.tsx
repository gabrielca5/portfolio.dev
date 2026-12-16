import type { Content } from "@/content/types";

export function ListaTrabalhos({ outros }: { outros: Content["outros"] }) {
  return (
    <section className="mt-vao">
      <h2 className="max-w-[21ch] text-h2">{outros.h2}</h2>
      <ul className="mt-[clamp(24px,3vw,44px)] border-t border-tinta">
        {outros.itens.map((item) => (
          <li
            key={item.titulo}
            className="grid items-baseline gap-1.5 border-b border-linha py-[22px] largo:grid-cols-[4fr_5fr_3fr] largo:gap-[clamp(12px,2.4vw,36px)]"
          >
            <h3 className="text-lista">{item.titulo}</h3>
            <p className="max-w-[52ch]">{item.texto}</p>
            <p className="text-detalhe text-apoio">{item.detalhe}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
