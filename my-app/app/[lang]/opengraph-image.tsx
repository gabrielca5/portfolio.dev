import { ImageResponse } from "next/og";
import { Logo } from "@/components/Logo";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "pt" }, { lang: "en" }];
}

// next/og não lê as variáveis do CSS: estes valores repetem --color-prancha, --color-verde e --color-tinta de globals.css.
const cores = { prancha: "#ffffff", verde: "#00b884", tinta: "#0e0e0c" };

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
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          background: cores.prancha,
          color: cores.tinta,
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: -100,
            top: -80,
            width: 690,
            height: 790,
            color: cores.verde,
          }}
        >
          <Logo width={690} height={790} />
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 760,
            fontSize: 104,
            lineHeight: 0.98,
            letterSpacing: "-0.045em",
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
