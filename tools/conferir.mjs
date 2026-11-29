// tools/conferir.mjs — confere se o catálogo e as pastas batem / checks that catalog and folders match
// PT: `npm test`. Falha se faltar pasta, texto em PT/EN ou categoria válida.
// EN: `npm test`. Fails if a folder, a PT/EN text or a valid category is missing.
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
  if (!CATEGORIAS[d.categoria]) erros.push(`${d.id}: categoria inválida / invalid category "${d.categoria}"`);
  if (!existsSync(join(RAIZ, "demos", d.id, "index.html"))) erros.push(`${d.id}: falta / missing demos/${d.id}/index.html`);
  if (![1, 2, 3].includes(d.nivel)) erros.push(`${d.id}: nivel deve ser 1, 2 ou 3 / nivel must be 1, 2 or 3`);
  for (const l of ["pt", "en"])
    for (const campo of ["titulo", "resumo", "como", "prompt"])
      if (!d[l]?.[campo]?.length) erros.push(`${d.id}: falta / missing ${l}.${campo}`);
}
// pastas sem cadastro / folders not registered
for (const p of readdirSync(join(RAIZ, "demos")))
  if (!p.startsWith("_") && !ids.has(p)) erros.push(`demos/${p}: não está em demos.js / not in demos.js`);

if (erros.length) { console.error("✗ " + erros.join("\n✗ ")); process.exit(1); }
console.log(`✓ ${DEMOS.length} demos OK (PT + EN)`);
