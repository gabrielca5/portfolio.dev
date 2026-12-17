"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { Content } from "@/content/types";
import { movimentoReduzido, useEmCena } from "./EmCena";

const ESPERA = 1800;

/** O ouvinte volta sozinho para a sede uma vez. Os botões assumem o controle. */
export function FiguraSasf({
  figura,
  robo,
}: {
  figura: Content["sasf"]["figura"];
  robo: ReactNode;
}) {
  const [ref, emCena] = useEmCena<HTMLDivElement>();
  const [momento, setMomento] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!emCena || manual || movimentoReduzido()) return;
    const volta = setTimeout(() => setMomento(1), ESPERA);
    return () => clearTimeout(volta);
  }, [emCena, manual]);

  return (
    <div ref={ref} className={emCena ? "em-cena" : undefined}>
      <div className="visita bloco" data-momento={momento} aria-hidden="true">
        <svg viewBox="0 0 52 44" className="wifi" fill="none" strokeWidth="6">
          <path
            stroke="var(--color-papel)"
            d="M4 16Q26 -4 48 16M13 26Q26 14 39 26"
          />
          <path fill="var(--color-papel)" d="M21 32H31V42H21Z" />
          <path className="wifi-corte" stroke="var(--color-tinta)" d="M6 42L46 2" />
        </svg>
        <div className="andarilho">{robo}</div>
        <div className="ficha">
          <p className="font-medium leading-tight">{figura.ficha}</p>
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
      <div className="momentos">
        {figura.momentos.map(({ titulo }, i) => (
          <button
            key={titulo}
            type="button"
            aria-pressed={i === momento}
            onClick={() => {
              setManual(true);
              setMomento(i);
            }}
          >
            {titulo}
          </button>
        ))}
      </div>
      <p
        key={momento}
        aria-live={manual ? "polite" : "off"}
        className="explicacao mt-3 min-h-[3em]"
      >
        {figura.momentos[momento].texto}
      </p>
      <noscript>
        <p>{figura.momentos[1].texto}</p>
      </noscript>
    </div>
  );
}
