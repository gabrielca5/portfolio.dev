import { ImageResponse } from "next/og";
import { Logo } from "@/components/Logo";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "pt" }, { lang: "en" }];
}

// next/og não lê as variáveis do CSS: estes valores repetem --color-verde e --color-tinta de globals.css.
const cores = { verde: "#00b884", tinta: "#0e0e0c" };

async function fonte() {
  // Sem user-agent, o Google Fonts entrega TTF, que o next/og aceita (woff2 não).
  const css = await (
    await fetch("https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500")
  ).text();
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  if (!url) throw new Error("Fonte Schibsted Grotesk não encontrada no Google Fonts.");
  return (await fetch(url)).arrayBuffer();
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: cores.verde,
          color: cores.tinta,
          padding: 72,
        }}
      >
        <Logo width={104} height={104} />
        <div
          style={{
            display: "flex",
            maxWidth: 1056,
            fontSize: 96,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            fontFamily: "Schibsted Grotesk",
          }}
        >
          {c.abertura.h1}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Schibsted Grotesk", data: await fonte(), weight: 500 }],
    },
  );
}
