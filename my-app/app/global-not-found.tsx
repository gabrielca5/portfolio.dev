import Link from "next/link";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { fonte } from "./fonte";
import "./globals.css";

export const metadata = { title: pt.naoEncontrada.h1 };

export default function GlobalNotFound() {
  return (
    <html lang={pt.lang} className={fonte.variable}>
      <body>
        <main className="px-margem py-vao">
          <h1 className="text-h2">{pt.naoEncontrada.h1}</h1>
          <p className="mt-4">{pt.naoEncontrada.texto}</p>
          <Link href="/" className="mt-2 inline-flex min-h-11 items-center">
            {pt.naoEncontrada.link}
          </Link>
          <div lang={en.lang} className="mt-16">
            <p className="text-h2">{en.naoEncontrada.h1}</p>
            <p className="mt-4">{en.naoEncontrada.texto}</p>
            <Link href="/en" className="mt-2 inline-flex min-h-11 items-center">
              {en.naoEncontrada.link}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
