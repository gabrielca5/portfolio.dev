"use client";

import { type CSSProperties, type ReactNode } from "react";
import type { Content } from "@/content/types";
import { useAvanco } from "./EmCena";

const INTERVALO = 1300;

/** O pedido avança sozinho uma vez. Tocar em uma etapa assume o controle. */
export function FiguraDelivery({
  etapas,
  entregador,
}: {
  etapas: Content["delivery"]["etapas"];
  entregador: ReactNode;
}) {
  const { ref, atual, manual, escolher } = useAvanco<HTMLDivElement>(
    etapas.length,
    INTERVALO,
  );

  return (
    <div ref={ref}>
      <div className="relative" style={{ "--etapa": atual } as CSSProperties}>
        <div className="percurso">
          <div key={atual} className="moto">
            {entregador}
          </div>
        </div>
        <ol className="passos">
          {etapas.map((etapa, i) => (
            <li key={etapa.titulo} className={i < atual ? "feito" : undefined}>
              <button
                type="button"
                aria-current={i === atual ? "step" : undefined}
                onClick={() => escolher(i)}
              >
                {etapa.titulo}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div
        aria-live={manual ? "polite" : "off"}
        className="mt-3.5 flex min-h-[calc(4.05em+40px)] items-center bg-tinta px-[22px] py-5 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.35] text-papel largo:min-h-[calc(2.7em+40px)]"
      >
        <p key={atual} className="explicacao">
          {etapas[atual].texto}
        </p>
      </div>
      <noscript>
        <ol className="mt-5 grid gap-2">
          {etapas.map((etapa) => (
            <li key={etapa.titulo}>
              <strong>{etapa.titulo}.</strong> {etapa.texto}
            </li>
          ))}
        </ol>
      </noscript>
    </div>
  );
}
