import type { Content } from "@/content/types";
import { EmCena } from "./EmCena";
import { Regencia } from "./Regencia";
import { Animado, Ansioso, Curioso, Leitor, Maestro, Rabugento, Sonolento } from "./Robos";

export function FiguraVivo({ figura }: { figura: Content["vivo"]["figura"] }) {
  const { chamar } = figura;
  return (
    <div className="text-[clamp(1.0625rem,1.8vw,1.4rem)] leading-[1.15] font-medium tracking-[-0.02em]">
      <Regencia
        maestro={<Maestro />}
        agentes={[
          { rotulo: chamar.curioso, desenho: <Curioso className="curioso" /> },
          { rotulo: chamar.rabugento, desenho: <Rabugento className="rabugento" /> },
          { rotulo: chamar.animado, desenho: <Animado className="animado" /> },
          { rotulo: chamar.sonolento, desenho: <Sonolento className="sonolento" /> },
          { rotulo: chamar.ansioso, desenho: <Ansioso className="ansioso" /> },
        ]}
        textos={figura}
      />
      <EmCena className="mt-5 grid grid-cols-[clamp(92px,20%,118px)_1fr] items-end gap-5">
        <Leitor />
        <p className="pb-3.5">{figura.rag}</p>
      </EmCena>
    </div>
  );
}
