/** Botões e legenda das figuras contadas em partes. */
export function Momentos({
  momentos,
  atual,
  manual,
  escolher,
}: {
  momentos: { titulo: string; texto: string }[];
  atual: number;
  manual: boolean;
  escolher: (i: number) => void;
}) {
  return (
    <>
      <div className="momentos">
        {momentos.map(({ titulo }, i) => (
          <button
            key={titulo}
            type="button"
            aria-pressed={i === atual}
            onClick={() => escolher(i)}
          >
            {titulo}
          </button>
        ))}
      </div>
      {/* Todas as legendas ocupam o mesmo lugar, para a altura não mudar. */}
      <div className="legendas" aria-live={manual ? "polite" : "off"}>
        {momentos.map(({ titulo, texto }, i) => (
          <p key={titulo} className={i === atual ? "explicacao" : "invisible"}>
            {texto}
          </p>
        ))}
      </div>
      <noscript>
        {momentos.slice(1).map(({ titulo, texto }) => (
          <p key={titulo} className="mt-2">
            {texto}
          </p>
        ))}
      </noscript>
    </>
  );
}
