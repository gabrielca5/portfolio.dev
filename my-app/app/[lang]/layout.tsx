import type { Metadata } from "next";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { fonte } from "../fonte";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "pt" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  return { title: c.meta.title, description: c.meta.description };
}

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  return (
    <html lang={c.lang} className={fonte.variable}>
      <body>{children}</body>
    </html>
  );
}
