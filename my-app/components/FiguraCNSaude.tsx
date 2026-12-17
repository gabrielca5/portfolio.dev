"use client";

import type { CSSProperties, ReactNode } from "react";
import type { Content } from "@/content/types";
import { useAvanco } from "./EmCena";
import { Momentos } from "./Momentos";

// Alturas só ilustrativas: a figura não mostra dados reais de hospitais.
const BARRAS = [
  [88, 56],
  [64, 78],
  [42, 92],
];

const ordem = (i: number) => ({ "--i": i }) as CSSProperties;

export function FiguraCNSaude({
  cnsaude,
  robo,
}: {
  cnsaude: Content["cnsaude"];
  robo: ReactNode;
}) {
  const { capitulos, volume, hospital, descartados, campos, painel } = cnsaude;
  const { ref, emCena, atual, manual, escolher } = useAvanco<HTMLDivElement>(
    capitulos.length,
    3600,
  );
  const pilha = [...descartados, hospital, ...descartados, hospital];

  return (
    <div ref={ref} className={emCena ? "em-cena" : undefined}>
      <div className="historia bloco" data-cena={atual} aria-hidden="true">
        <div className="cena">
          <p className="volume">
            {volume.antes} <span>{volume.porMes}</span>
          </p>
          <div className="pilha">
            {pilha.map((tipo, i) => (
              <span
                key={i}
                className={tipo === hospital ? "tipo fica" : "tipo"}
                style={ordem(i)}
              >
                {tipo}
              </span>
            ))}
          </div>
        </div>

        <div className="cena">
          <p className="volume text-verde">
            {volume.depois} <span>{volume.porMes}</span>
          </p>
          {campos.map(({ nomes, campo }, i) => (
            <div key={campo} className="campo" style={ordem(i)}>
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
              <strong>{campo}</strong>
            </div>
          ))}
        </div>

        <div className="cena">
          <p className="comparados">
            {painel.hospitais.map((nome) => (
              <span key={nome}>{nome}</span>
            ))}
          </p>
          <div className="grafico">
            {painel.indicadores.map((nome, i) => (
              <div key={nome} style={ordem(i)}>
                <span className="par">
                  {BARRAS[i].map((altura, j) => (
                    <span key={j} style={{ height: `${altura}%` }} />
                  ))}
                </span>
                {nome}
              </div>
            ))}
          </div>
        </div>

        <div className="narrador">{robo}</div>
      </div>
      <Momentos
        momentos={capitulos}
        atual={atual}
        manual={manual}
        escolher={escolher}
      />
    </div>
  );
}
