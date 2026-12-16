import type { Content } from "@/content/types";
import { Logo } from "./Logo";

export function Abertura({ c }: { c: Content }) {
  return (
    <div className="relative flex flex-col gap-5 overflow-hidden bg-prancha p-[clamp(20px,3.4vw,52px)] pb-[min(96vw,580px)] largo:min-h-[min(78svh,760px)] largo:justify-between largo:gap-12 largo:pb-[clamp(20px,3.4vw,52px)]">
      <Logo className="absolute right-[max(-15%,-84px)] bottom-[max(-17vw,-90px)] w-[min(96%,560px)] text-verde largo:top-[-12%] largo:right-[-9%] largo:bottom-auto largo:h-[124%] largo:w-auto" />
      <h1 className="relative max-w-[11ch] text-h1">{c.abertura.h1}</h1>
      <p className="relative max-w-[30ch] text-[clamp(1.0625rem,1.5vw,1.3rem)] leading-[1.4] largo:max-w-[34ch]">
        {c.abertura.apoio}
      </p>
    </div>
  );
}
