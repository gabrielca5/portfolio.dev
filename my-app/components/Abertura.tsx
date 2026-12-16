import type { Content } from "@/content/types";

export function Abertura({ abertura }: { abertura: Content["abertura"] }) {
  return (
    <div className="abertura corte grid gap-[clamp(24px,3.6vw,48px)] bg-verde px-[clamp(20px,4vw,56px)] pt-[clamp(28px,4.6vw,64px)] pb-[clamp(24px,3.4vw,44px)]">
      <h1 className="max-w-[17ch] text-h1">{abertura.h1}</h1>
      <div className="grid items-end gap-x-12 gap-y-5 text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.42] largo:grid-cols-[1.25fr_1fr]">
        <p className="max-w-[46ch]">{abertura.texto}</p>
        <p className="max-w-[46ch] font-bold">{abertura.procura}</p>
      </div>
    </div>
  );
}
