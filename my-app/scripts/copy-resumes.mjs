import { copyFileSync, existsSync, mkdirSync } from "node:fs";

// Copia só os PDFs: resumes/ pode ter fontes .tex que não devem ser publicadas.
const pdfs = ["gabriel-aguiar-curriculo.pdf", "gabriel-aguiar-resume.pdf"];

for (const pdf of pdfs) {
  if (!existsSync(`../resumes/${pdf}`)) {
    console.error(`Currículo ausente: resumes/${pdf}. O build precisa dos dois PDFs.`);
    process.exit(1);
  }
}

mkdirSync("public/resumes", { recursive: true });
for (const pdf of pdfs) copyFileSync(`../resumes/${pdf}`, `public/resumes/${pdf}`);
