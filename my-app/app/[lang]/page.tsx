import { en } from "@/content/en";
import { pt } from "@/content/pt";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const c = lang === "en" ? en : pt;
  return (
    <main className="px-margem">
      <h1 className="text-h1">{c.abertura.h1}</h1>
    </main>
  );
}
