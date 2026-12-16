import type { MetadataRoute } from "next";

const languages = {
  "pt-BR": "https://gaguiar.dev/",
  en: "https://gaguiar.dev/en",
  "x-default": "https://gaguiar.dev/",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://gaguiar.dev/", alternates: { languages } },
    { url: "https://gaguiar.dev/en", alternates: { languages } },
  ];
}
