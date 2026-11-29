// tools/conferir.mjs: confere se a lista do demos.js bate com as pastas (npm test)
// checks that the demos.js list matches the folders (npm test)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const RAIZ = resolve(import.meta.dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(RAIZ, "demos.js"), "utf8"), ctx);
const { DEMOS, CATEGORIAS } = ctx.window;

const erros = [];
const ids = new Set();
for (const d of DEMOS) {
  if (ids.has(d.id)) erros.push(`${d.id}: id repetido / duplicate id`);
  ids.add(d.id);
  if (!d.titulo) erros.push(`${d.id}: falta / missing titulo`);
  if (!CATEGORIAS.includes(d.categoria)) erros.push(`${d.id}: categoria inválida / invalid category "${d.categoria}"`);
  if (!existsSync(join(RAIZ, "demos", d.id, "index.html"))) erros.push(`${d.id}: falta / missing demos/${d.id}/index.html`);
  if (![1, 2, 3].includes(d.nivel)) erros.push(`${d.id}: nivel tem que ser 1, 2 ou 3 / nivel must be 1, 2 or 3`);
  for (const l of ["pt", "en"])
    for (const campo of ["resumo", "como"])
      if (!d[l]?.[campo]?.length) erros.push(`${d.id}: falta / missing ${l}.${campo}`);
}
for (const p of readdirSync(join(RAIZ, "demos")))
  if (!p.startsWith("_") && !ids.has(p)) erros.push(`demos/${p}: não está no demos.js / not in demos.js`);

if (erros.length) { console.error("✗ " + erros.join("\n✗ ")); process.exit(1); }
console.log(`✓ ${DEMOS.length} componentes OK`);
