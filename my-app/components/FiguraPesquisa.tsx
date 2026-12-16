import type { Content } from "@/content/types";

function Quadrado({ cheio }: { cheio: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute left-0 size-[0.68em] border-2 border-tinta ${cheio ? "bg-tinta" : ""}`}
    />
  );
}

export function FiguraPesquisa({ p }: { p: Content["pesquisa"] }) {
  return (
    <div className="corte flex min-h-[min(74vw,480px)] flex-col justify-between gap-7 bg-verde p-[clamp(20px,3vw,44px)] largo:aspect-[8/5] largo:min-h-0">
      <ul className="grid max-w-[calc(100%-var(--spacing-corte))] gap-[0.28em] text-[clamp(1.3rem,3.3vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em]">
        {p.etapas.map((etapa) => (
          <li key={etapa.texto} className="relative pl-[1.15em] [&>span]:top-[0.2em]">
            <Quadrado cheio={etapa.pronto} />
            {etapa.texto}
            <span className="sr-only">
              {", "}
              {etapa.pronto ? p.legenda.pronto : p.legenda.andamento}
            </span>
          </li>
        ))}
      </ul>
      <p aria-hidden="true" className="flex gap-6">
        <span className="relative pl-[1.3em] [&>span]:top-[0.42em]">
          <Quadrado cheio />
          {p.legenda.pronto}
        </span>
        <span className="relative pl-[1.3em] [&>span]:top-[0.42em]">
          <Quadrado cheio={false} />
          {p.legenda.andamento}
        </span>
      </p>
    </div>
  );
}
