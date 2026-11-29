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
## ${d.titulo}

${d.pt.resumo}<br>
<sub>${d.en.resumo}</sub>

<details>
<summary>&nbsp;<b>🇧🇷 Português</b></summary>
<br>

\`\`\`text
${promptIntegrar(d, "pt")}
\`\`\`

</details>

<details>
<summary>&nbsp;<b>🇺🇸 English</b></summary>
<br>

\`\`\`text
${promptIntegrar(d, "en")}
\`\`\`

</details>

<br>
`;
}

writeFileSync(join(RAIZ, "PROMPTS.md"), md);
console.log(`PROMPTS.md: ${DEMOS.length} componentes`);
