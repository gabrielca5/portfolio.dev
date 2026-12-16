import Link from "next/link";
import { en } from "@/content/en";
import { Ansioso } from "@/components/Robos";
import { pt } from "@/content/pt";
import { fonte } from "./fonte";
import "./globals.css";

export const metadata = { title: pt.naoEncontrada.h1 };

export default function GlobalNotFound() {
  return (
    <html lang={pt.lang} className={fonte.variable}>
      <body>
        <main className="faixa grid items-center gap-x-coluna gap-y-8 py-vao largo:min-h-svh largo:grid-cols-[5fr_7fr]">
          <div className="corte bg-verde px-[18%] pt-10 pb-6">
            <Ansioso className="ansioso assustado mx-auto max-w-[220px]" />
          </div>
          <div>
            <h1 className="text-h1">{pt.naoEncontrada.h1}</h1>
            <p className="mt-4">{pt.naoEncontrada.texto}</p>
            <Link href="/" className="mt-2 inline-flex min-h-11 items-center">
              {pt.naoEncontrada.link}
            </Link>
            <div lang={en.lang} className="mt-10">
              <p className="text-h2">{en.naoEncontrada.h1}</p>
              <p className="mt-4">{en.naoEncontrada.texto}</p>
              <Link href="/en" className="mt-2 inline-flex min-h-11 items-center">
                {en.naoEncontrada.link}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
