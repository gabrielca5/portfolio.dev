import type { Content } from "@/content/types";
import { EmCena } from "./EmCena";

// Lados 330 e 93,3: razão √(200/16) ≈ 3,5, então a área é proporcional ao tamanho do modelo.
export function FiguraGE({ ge }: { ge: Content["ge"] }) {
  return (
    <EmCena className="overflow-hidden">
      <svg
        viewBox="0 0 640 330"
        role="img"
        aria-label={ge.descricao}
        className="robo [&_.kappa]:text-[25px] [&_.tamanho]:text-[56px] [&_.tamanho]:font-medium [&_.tamanho]:tracking-[-1.6px]"
      >
        <path d="M0 0H286L330 44V330H0Z" className="fill-tinta" />
        <g className="cansado">
          <path
            fill="none"
            stroke="var(--color-papel)"
            strokeWidth="7"
            d="M62 78H118M172 78H228"
          />
          <path
            className="claro"
            d="M66 82H114A24 24 0 0 1 66 82ZM176 82H224A24 24 0 0 1 176 82Z"
          />
          <path
            className="corpo"
            d="M82 82H104A11 11 0 0 1 82 82ZM192 82H214A11 11 0 0 1 192 82Z"
          />
          <path
            fill="none"
            stroke="var(--color-papel)"
            strokeWidth="7"
            d="M122 138Q145 124 168 138"
          />
        </g>
        <path className="claro suor" d="M268 70L278 90A11 11 0 1 1 258 90Z" />
        <g className="ge-menor">
          <path d="M362 236.7H443L455.3 249V330H362Z" className="destaque" />
          <path
            fill="none"
            stroke="var(--color-tinta)"
            strokeWidth="6"
            d="M376 276Q385 262 394 276M416 276Q425 262 434 276"
          />
          <path
            className="corpo"
            d="M382 290H428Q426 312 405 312Q384 312 382 290Z"
          />
        </g>
        <g className="fill-papel">
          <text className="tamanho" x="24" y="250">
            {ge.grande.tamanho}
          </text>
          <text className="kappa" x="26" y="296">
            {ge.grande.kappa}
          </text>
        </g>
        <g className="ge-rotulo fill-tinta">
          <text className="tamanho" x="360" y="160">
            {ge.pequeno.tamanho}
          </text>
          <text className="kappa" x="362" y="204">
            {ge.pequeno.kappa}
          </text>
        </g>
      </svg>
    </EmCena>
  );
}
