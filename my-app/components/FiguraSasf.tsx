"use client";

import type { CSSProperties, ReactNode } from "react";
import type { Content } from "@/content/types";
import { useAvanco } from "./EmCena";
import { Momentos } from "./Momentos";

/** O ouvinte sai da sede, grava a visita em uma casa sem wifi e volta para a ficha. */
export function FiguraSasf({
  figura,
  robo,
}: {
  figura: Content["sasf"]["figura"];
  robo: ReactNode;
}) {
  const { ref, emCena, atual, manual, escolher } = useAvanco<HTMLDivElement>(
    figura.momentos.length,
    4200,
  );

  return (
    <div ref={ref} className={emCena ? "em-cena" : undefined}>
      <div className="visita bloco" data-momento={atual} aria-hidden="true">
        <div className="mundo">
          <div className="lugar">
            <svg viewBox="0 0 560 200" className="vizinhas">
              <path d="M300 200V96H330V70H350V96H420V200ZM440 200V50H470V30H484V50H560V200Z" />
            </svg>
            <svg viewBox="0 0 200 176" className="casa">
              <path fill="var(--color-tinta)" d="M146 8H166V50H146Z" />
              <path fill="var(--color-papel)" d="M18 78H182V176H18Z" />
              <path fill="var(--color-tinta)" d="M0 84L80 4H120L200 84Z" />
              <path fill="var(--color-tinta)" d="M124 108H162V176H124Z" />
              <path fill="var(--color-verde)" d="M146 140H154V148H146Z" />
              <path fill="var(--color-tinta)" d="M36 102H98V150H36Z" />
              <clipPath id="janela">
                <path d="M36 102H98V150H36Z" />
              </clipPath>
              <g clipPath="url(#janela)">
                <g className="morador">
                  <path fill="var(--color-papel)" d="M46 116H80L88 124V150H46Z" />
                  <path fill="var(--color-tinta)" d="M54 126H60V134H54ZM72 126H78V134H72Z" />
                  <path fill="var(--color-tinta)" d="M58 140H74V145H58Z" />
                </g>
              </g>
            </svg>
          </div>
          <div className="lugar">
            <div className="ficha">
              <p className="leading-tight font-medium">{figura.ficha}</p>
              {figura.campos.map((campo, i) => (
                <p key={campo} className="campo-ficha">
                  {campo}
                  <span
                    className="linha"
                    style={{ "--i": i, width: `${92 - i * 16}%` } as CSSProperties}
                  />
                </p>
              ))}
            </div>
          </div>
        </div>
        <svg viewBox="0 0 52 44" className="wifi" fill="none" strokeWidth="6">
          <path
            stroke="var(--color-papel)"
            d="M4 16Q26 -4 48 16M13 26Q26 14 39 26"
          />
          <path fill="var(--color-papel)" d="M21 32H31V42H21Z" />
          <path className="wifi-corte" stroke="var(--color-tinta)" d="M6 42L46 2" />
        </svg>
        <div className="andarilho">{robo}</div>
      </div>
      <Momentos
        momentos={figura.momentos}
        atual={atual}
        manual={manual}
        escolher={escolher}
      />
    </div>
  );
}
