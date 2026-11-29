// tools/gerar-prompts.mjs: gera o PROMPTS.md a partir do demos.js (npm run prompts)
// generates PROMPTS.md from demos.js (npm run prompts)
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const RAIZ = resolve(import.meta.dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(RAIZ, "demos.js"), "utf8"), ctx);
vm.runInNewContext(readFileSync(join(RAIZ, "prompt.js"), "utf8"), ctx);
const { DEMOS, promptIntegrar, RAW } = ctx.window;

let md = `# Prompts pra IA · AI prompts

Copie o prompt do componente que você quer e cole no seu assistente (Claude, ChatGPT, Cursor, Copilot…).
A IA lê o código direto do GitHub e adapta pro seu projeto.

Copy the prompt for the component you want and paste it into your assistant (Claude, ChatGPT, Cursor, Copilot…).
The AI reads the code straight from GitHub and adapts it to your project.

> Se a sua IA não abre links, cole o arquivo \`demos/<nome>/index.html\` junto com o prompt.
> If your AI can't open links, paste the \`demos/<name>/index.html\` file along with the prompt.

## Vários de uma vez · Several at once

\`\`\`text
Quero adicionar estes componentes no meu projeto: <NOMES>.
O código de cada um está em ${RAW}<nome>/index.html
Leia os arquivos, adapte pro meu framework e meu jeito de fazer CSS, mantenha animação e acessibilidade,
tire a troca de idioma (T() e ?lang=) e me diga quais arquivos criou ou mudou.
\`\`\`

Nomes / names: ${DEMOS.map((d) => "`" + d.id + "`").join(", ")}

---
`;

for (const d of DEMOS) {
  md += `
## ${d.pt.titulo} · ${d.en.titulo}

${d.pt.resumo}

<details><summary>Português</summary>

\`\`\`text
${promptIntegrar(d, "pt")}
\`\`\`
</details>

<details><summary>English</summary>

\`\`\`text
${promptIntegrar(d, "en")}
\`\`\`
</details>
`;
}

writeFileSync(join(RAIZ, "PROMPTS.md"), md);
console.log(`PROMPTS.md: ${DEMOS.length} demos`);
