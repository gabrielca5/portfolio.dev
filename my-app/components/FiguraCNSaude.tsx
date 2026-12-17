import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import { EmCena } from "./EmCena";
import { Saude } from "./Robos";

export function FiguraCNSaude({ cnsaude }: { cnsaude: Content["cnsaude"] }) {
  return (
    <EmCena className="bloco grid grid-cols-[1fr_clamp(76px,20%,136px)] items-end gap-x-4 bg-tinta px-[22px] pt-4 text-papel">
      <table className="colunas">
        <caption className="sr-only">{cnsaude.legenda}</caption>
        <thead>
          <tr>
            <th scope="col">
              <strong>{cnsaude.antes.valor}</strong> {cnsaude.antes.texto}
            </th>
            <th scope="col" className="chegada">
              <strong>{cnsaude.depois.valor}</strong> {cnsaude.depois.texto}
            </th>
          </tr>
        </thead>
        <tbody>
          {cnsaude.campos.map(({ nomes, campo }, i) => (
            <tr key={campo} style={{ "--i": i } as CSSProperties}>
              <td>
                <span className="nomes">
                  {nomes.map((nome, j) => (
                    <span
                      key={nome}
                      className="nome-bruto"
                      style={{ "--j": j } as CSSProperties}
                    >
                      {nome}
                    </span>
                  ))}
                </span>
              </td>
              <td className="campo">{campo}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Saude />
    </EmCena>
  );
}
