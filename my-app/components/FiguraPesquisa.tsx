import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import { EmCena } from "./EmCena";
import { Escriba } from "./Robos";

export function FiguraPesquisa({ pesquisa }: { pesquisa: Content["pesquisa"] }) {
  const { etapas, legenda } = pesquisa;
  return (
    <EmCena className="relative">
      <div className="absolute right-0 bottom-0 w-[clamp(84px,25%,104px)] largo:static largo:ml-auto largo:w-[18.5%]">
        <Escriba />
      </div>
      <ol className="etapas">
        {etapas.map((etapa, i) => (
          <li
            key={etapa.texto}
            className={etapa.pronto ? undefined : "andamento"}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="nome">{etapa.texto}</span>
            <span className="estado">
              {etapa.pronto ? legenda.pronto : legenda.andamento}
            </span>
          </li>
        ))}
      </ol>
    </EmCena>
  );
}
