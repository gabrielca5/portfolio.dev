"use client";

import { useState } from "react";
import type { Content } from "@/content/types";

export function FiguraDelivery({
  etapas,
}: {
  etapas: Content["delivery"]["etapas"];
}) {
  const [atual, setAtual] = useState(0);
  return (
    <div className="flex min-h-[min(74vw,480px)] flex-col justify-between gap-[18px] bg-prancha p-[clamp(18px,2.6vw,38px)] largo:aspect-[8/5] largo:min-h-auto">
      <ol className="grid gap-[2px]">
        {etapas.map((etapa, i) => (
          <li key={etapa.titulo}>
            <button
              type="button"
              aria-current={i === atual ? "step" : undefined}
              onClick={() => setAtual(i)}
              className="block w-full cursor-pointer py-2 text-left text-[clamp(1.2rem,2.9vw,2.6rem)] leading-[1.16] font-medium tracking-[-0.03em] text-inativo aria-[current=step]:text-tinta largo:py-[3px]"
            >
              {etapa.titulo}
            </button>
          </li>
        ))}
      </ol>
      <div
        aria-live="polite"
        className="grid min-h-[7.2em] grid-cols-[18px_1fr] min-[360px]:min-h-[5.6em] gap-3 border-t border-linha pt-3.5"
      >
        <span
          aria-hidden="true"
          className="mt-1 size-[18px] bg-verde [clip-path:polygon(0_0,60%_0,100%_40%,100%_100%,0_100%)]"
        />
        <p>{etapas[atual].texto}</p>
      </div>
      <noscript>
        <ol className="grid gap-2 border-t border-linha pt-3.5">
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
