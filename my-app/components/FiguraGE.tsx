import type { Content } from "@/content/types";

// Lados 380 e 107,5: razão √(200/16) ≈ 3,5, então a área é proporcional ao tamanho do modelo.
export function FiguraGE({ ge }: { ge: Content["ge"] }) {
  return (
    <div className="aspect-[8/7] bg-prancha largo:aspect-[8/5]">
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label={ge.descricao}
        className="block size-full fill-tinta [&_.k]:text-[36px] largo:[&_.k]:text-[22px] [&_.t]:text-[76px] largo:[&_.t]:text-[64px]"
      >
        <path d="M40 60H376L420 104V440H40Z" className="fill-fundo" />
        <path d="M470 332.5H565L577.5 345V440H470Z" className="fill-verde" />
        <text className="t" x="62" y="132" letterSpacing="-1.6" fontWeight="500">
          {ge.grande.tamanho}
        </text>
        <text className="k" x="64" y="176">
          {ge.grande.kappa}
        </text>
        <text className="t" x="470" y="262" letterSpacing="-1.6" fontWeight="500">
          {ge.pequeno.tamanho}
        </text>
        <text className="k" x="472" y="306">
          {ge.pequeno.kappa}
        </text>
      </svg>
    </div>
  );
}
