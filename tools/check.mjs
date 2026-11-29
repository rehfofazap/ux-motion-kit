// tools/check.mjs: confere se a lista do demos.js bate com as pastas (npm test)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const ROOT = resolve(import.meta.dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "demos.js"), "utf8"), ctx);
const { DEMOS, CATEGORIES } = ctx.window;

const errors = [];
const ids = new Set();
for (const d of DEMOS) {
  if (ids.has(d.id)) errors.push(`${d.id}: id repetido`);
  ids.add(d.id);
  if (!d.title) errors.push(`${d.id}: falta o title`);
  if (!CATEGORIES.includes(d.category)) errors.push(`${d.id}: categoria inválida "${d.category}"`);
  if (!existsSync(join(ROOT, "demos", d.id, "index.html"))) errors.push(`${d.id}: falta demos/${d.id}/index.html`);
  if (![1, 2, 3].includes(d.level)) errors.push(`${d.id}: level tem que ser 1, 2 ou 3`);
  for (const lang of ["pt", "en"])
    for (const field of ["summary", "steps"])
      if (!d[lang]?.[field]?.length) errors.push(`${d.id}: falta ${lang}.${field}`);
}
// pasta que não está na lista (as que começam com _ são modelos)
for (const dir of readdirSync(join(ROOT, "demos")))
  if (!dir.startsWith("_") && !ids.has(dir)) errors.push(`demos/${dir}: não está no demos.js`);

if (errors.length) { console.error("✗ " + errors.join("\n✗ ")); process.exit(1); }
console.log(`✓ ${DEMOS.length} componentes OK`);
