"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { movimentoReduzido, useEmCena } from "./EmCena";

const ESPERA = 900;
const COMPASSO = 850;
const REACAO = 800;
const RODADAS = 2;

// Ângulo da batuta, em graus, ao chamar cada agente.
const BATUTA = [-28, 14, -40, 20, -12];

/** O orquestrador chama os agentes em ordem. Tocar em um agente chama só aquele. */
export function Regencia({
  maestro,
  agentes,
  textos,
}: {
  maestro: ReactNode;
  agentes: { rotulo: string; desenho: ReactNode }[];
  textos: { orquestrador: string; agentes: string; recomecar: string };
}) {
  const [ref, emCena] = useEmCena<HTMLDivElement>();
  const [vez, setVez] = useState<number | null>(null);
  const compasso = useRef<ReturnType<typeof setInterval>>(undefined);
  const descanso = useRef<ReturnType<typeof setTimeout>>(undefined);

  function chamar(i: number) {
    clearTimeout(descanso.current);
    setVez(null);
    // Um quadro sem ninguém na vez, para a reação recomeçar se for o mesmo agente.
    requestAnimationFrame(() => setVez(i));
    descanso.current = setTimeout(() => setVez(null), REACAO);
  }

  function reger() {
    clearInterval(compasso.current);
    let batida = 0;
    chamar(0);
    compasso.current = setInterval(() => {
      batida += 1;
      if (batida >= agentes.length * RODADAS) clearInterval(compasso.current);
      else chamar(batida % agentes.length);
    }, COMPASSO);
  }

  const regerAoEntrar = useRef(reger);

  useEffect(() => {
    if (!emCena || movimentoReduzido()) return;
    const inicio = setTimeout(() => regerAoEntrar.current(), ESPERA);
    return () => clearTimeout(inicio);
  }, [emCena]);

  useEffect(
    () => () => {
      clearInterval(compasso.current);
      clearTimeout(descanso.current);
    },
    [],
  );

  const angulo = vez === null ? {} : { "--batuta": `${BATUTA[vez]}deg` };

  return (
    <div
      ref={ref}
      className={`regencia ${emCena ? "em-cena" : ""}`}
      style={angulo as CSSProperties}
    >
      <div className="palco">
        <button
          type="button"
          aria-label={textos.recomecar}
          onClick={reger}
          className="cursor-pointer pl-5"
        >
          {maestro}
        </button>
        <p className="pb-[18px]">{textos.orquestrador}</p>
        <div className="luzes" aria-hidden="true">
          {agentes.map((agente, i) => (
            <span key={agente.rotulo} className={i === vez ? "acesa" : undefined} />
          ))}
        </div>
      </div>
      <div className="turma">
        {agentes.map((agente, i) => (
          <button
            key={agente.rotulo}
            type="button"
            aria-label={agente.rotulo}
            onClick={() => {
              clearInterval(compasso.current);
              chamar(i);
            }}
            className={`cursor-pointer px-[clamp(3px,0.8vw,10px)] pt-1.5 pb-2.5 ${i === vez ? "vez" : ""}`}
            style={{ "--i": i } as CSSProperties}
          >
            {agente.desenho}
          </button>
        ))}
      </div>
      <p className="bg-verde px-5 pt-1.5 pb-[18px]">{textos.agentes}</p>
    </div>
  );
}
