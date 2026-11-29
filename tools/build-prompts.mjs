// tools/build-prompts.mjs: gera o PROMPTS.md a partir do demos.js (npm run prompts)
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const ROOT = resolve(import.meta.dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "demos.js"), "utf8"), ctx);
vm.runInNewContext(readFileSync(join(ROOT, "prompt.js"), "utf8"), ctx);
const { DEMOS, buildPrompt, RAW } = ctx.window;

let md = `<div align="center">

# 🤖 Prompts

Copia o prompt do componente, cola na sua IA (Claude, ChatGPT, Cursor, Copilot…) e pronto.<br>
Ela lê o código daqui e encaixa no seu projeto.

<sub>Copy the prompt, paste it into your AI and you're done. It reads the code from here and fits it into your project.</sub>

</div>

<br>

> [!TIP]
> Sua IA não abre link? Cola o arquivo \`demos/<id>/index.html\` junto com o prompt.<br>
> Your AI can't open links? Paste the \`demos/<id>/index.html\` file along with the prompt.

<br>

## 📦 Vários de uma vez · Several at once

\`\`\`text
Adiciona estes componentes no meu projeto: <IDS>.
O código de cada um fica em ${RAW}<id>/index.html
Lê os arquivos, adapta pro meu framework e meu jeito de fazer CSS, mantém animação e acessibilidade,
tira a troca de idioma (T() e ?lang=) e me fala quais arquivos criou ou mudou.
\`\`\`

IDs: ${DEMOS.map((d) => "`" + d.id + "`").join(" · ")}

<br>
`;

for (const d of DEMOS) {
  md += `
## ${d.title}

${d.pt.summary}<br>
<sub>${d.en.summary}</sub>

<details>
<summary>&nbsp;<b>🇧🇷 Português</b></summary>
<br>

\`\`\`text
${buildPrompt(d, "pt")}
\`\`\`

</details>

<details>
<summary>&nbsp;<b>🇺🇸 English</b></summary>
<br>

\`\`\`text
${buildPrompt(d, "en")}
\`\`\`

</details>

<br>
`;
}

writeFileSync(join(ROOT, "PROMPTS.md"), md);
console.log(`PROMPTS.md: ${DEMOS.length} componentes`);

// ---- README: lista de componentes, número no badge e na descrição da galeria ----
const { CATEGORIES } = ctx.window;
const EMOJI = { Controls: "🎛️", Overlays: "🪟", Visual: "✨", Gestures: "👆", Feedback: "✅", Inputs: "📝", Loaders: "⏳" };

function componentList(lang) {
  const head = lang === "pt" ? "| Componente | O que faz |" : "| Component | What it does |";
  return CATEGORIES.map((cat) => {
    const items = DEMOS.filter((d) => d.category === cat);
    if (!items.length) return "";
    const rows = items.map((d) => `| [\`${d.id}\`](demos/${d.id}/index.html) | ${d[lang].summary} |`).join("\n");
    return `<details>\n<summary>&nbsp;<b>${EMOJI[cat] || "•"} ${cat}</b> <sub>(${items.length})</sub></summary>\n<br>\n\n${head}\n|:--|:--|\n${rows}\n\n</details>\n`;
  }).filter(Boolean).join("\n");
}

// o trecho gerado fica entre os marcadores <!-- components:start --> e <!-- components:end -->
for (const [file, lang] of [["README.md", "pt"], ["README.en.md", "en"]]) {
  const path = join(ROOT, file);
  let text = readFileSync(path, "utf8");
  const start = "<!-- components:start -->", end = "<!-- components:end -->";
  const a = text.indexOf(start), b = text.indexOf(end);
  if (a < 0 || b < 0) { console.error(`${file}: faltam os marcadores ${start} / ${end}`); process.exit(1); }
  text = text.slice(0, a + start.length) + "\n" + componentList(lang) + text.slice(b);
  text = text.replace(/(COMPONENTES|COMPONENTS)-\d+/, `$1-${DEMOS.length}`);
  writeFileSync(path, text);
}
const indexPath = join(ROOT, "index.html");
writeFileSync(indexPath, readFileSync(indexPath, "utf8").replace(/\b\d+ (componentes de UI|animated UI components)/g, `${DEMOS.length} $1`));
console.log(`README: ${CATEGORIES.length} categorias`);
