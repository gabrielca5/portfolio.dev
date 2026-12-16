"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Avisa uma única vez quando 30% do elemento aparece na tela. */
export function useEmCena<T extends Element>() {
  const ref = useRef<T>(null);
  const [emCena, setEmCena] = useState(false);

  useEffect(() => {
    const alvo = ref.current;
    if (!alvo) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setEmCena(true);
        observador.disconnect();
      },
      { threshold: 0.3 },
    );
    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);

  return [ref, emCena] as const;
}

export function movimentoReduzido() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function EmCena({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [ref, emCena] = useEmCena<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} ${emCena ? "em-cena" : ""}`}>
      {children}
    </div>
  );
}
