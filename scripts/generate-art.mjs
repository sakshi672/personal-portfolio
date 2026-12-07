import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

async function loadTypeScript(relativePath) {
  const source = await readFile(join(process.cwd(), relativePath), "utf8");
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  new Function("exports", compiled)(exports);
  return exports;
}

const wordmarkModule = await loadTypeScript("src/art/wordmarks.ts");
const posterModule = await loadTypeScript("src/art/posters.ts");
const wordmarkDirectory = join(process.cwd(), "public/art/wordmarks");
const posterDirectory = join(process.cwd(), "public/art/posters");
await Promise.all([mkdir(wordmarkDirectory, { recursive: true }), mkdir(posterDirectory, { recursive: true })]);
await Promise.all([
  ...wordmarkModule.wordmarks.map(item => writeFile(join(wordmarkDirectory, `${item.slug}.svg`), wordmarkModule.wordmarkSvg(item), "utf8")),
  ...posterModule.posters.map(item => writeFile(join(posterDirectory, `${item.slug}.svg`), posterModule.posterSvg(item), "utf8"))
]);
console.log(`Generated ${wordmarkModule.wordmarks.length} wordmarks and ${posterModule.posters.length} posters.`);
