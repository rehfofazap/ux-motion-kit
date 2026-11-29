<div align="center">

<img src="docs/icone.svg" width="96" alt="UX Motion Kit" />

# UX Motion Kit

Componentes de UI com animação, prontos pra copiar ou mandar pra sua IA.<br>
Switch, loader, swipe, rating e mais, cada um num arquivo HTML só. Vem com a skill **UI/UX Pro Max** junto.

<br>

[![Stars](https://img.shields.io/github/stars/rehfofazap/ux-motion-kit?style=for-the-badge&color=FEE75C&label=STARS)](https://github.com/rehfofazap/ux-motion-kit/stargazers)
&nbsp;
[![Componentes](https://img.shields.io/badge/COMPONENTES-7-7c5cff?style=for-the-badge)](#-componentes)
&nbsp;
[![IA](https://img.shields.io/badge/PRONTO_PRA_IA-PROMPTS-22d3ee?style=for-the-badge)](PROMPTS.md)
&nbsp;
[![Licença](https://img.shields.io/badge/LICEN%C3%87A-MIT-a3acbd?style=for-the-badge)](LICENSE)

<br>

### [🤖 Prompts pra IA](PROMPTS.md) &nbsp;•&nbsp; [🎨 Skill UI/UX Pro Max](#-skill-uiux-pro-max) &nbsp;•&nbsp; [🇺🇸 English](README.en.md)

<sub>HTML, CSS e JS puro • Sem build • Sem dependência • Teclado e leitor de tela</sub>

<br><br>

<img src="docs/galeria.png" width="860" alt="Galeria do UX Motion Kit" />

</div>

<br>

## 📌 O que é

Uma galeria de componentes de interface com animação. Cada um fica num arquivo só, então dá pra abrir, copiar e colar no seu projeto, ou mandar o prompt pra IA fazer isso por você.

- 📄 **Um arquivo por componente**: `demos/<id>/index.html`, abriu e funciona
- 🤖 **Prompt pronto pra IA**: a IA lê o código daqui e adapta pro seu framework
- 🎨 **Skill UI/UX Pro Max inclusa**: estilos, paletas, fontes e regras de UX pra sua IA
- ♿ **Acessível**: teclado, `aria` e `prefers-reduced-motion` em todos
- 🇧🇷 **PT e EN**: a galeria e os componentes trocam de idioma num botão

<br>

## 🧩 Componentes

<details>
<summary>&nbsp;<b>🎛️ Controls</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`liquid-switch`](demos/liquid-switch/index.html) | Switch em que a cor se espalha como tinta e o knob estica |
| [`hold-to-confirm`](demos/hold-to-confirm/index.html) | Botão que só confirma se você segurar até a barra encher |

</details>

<details>
<summary>&nbsp;<b>✨ Visual</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`magnetic-grid`](demos/magnetic-grid/index.html) | Grid de pontos que foge e cresce perto do mouse |

</details>

<details>
<summary>&nbsp;<b>👆 Gestures</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`swipe-to-confirm`](demos/swipe-to-confirm/index.html) | Arrasta até o fim pra confirmar. Soltou antes, volta tipo mola |

</details>

<details>
<summary>&nbsp;<b>✅ Feedback</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`copy-button`](demos/copy-button/index.html) | Copia o texto, o ícone vira check e sobe um tooltip |

</details>

<details>
<summary>&nbsp;<b>📝 Inputs</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`star-rating`](demos/star-rating/index.html) | Nota de 1 a 5 com preview no hover e faísca ao escolher |

</details>

<details>
<summary>&nbsp;<b>⏳ Loaders</b></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`wave-loader`](demos/wave-loader/index.html) | Barras em onda. Ajusta quantidade, velocidade e cor e copia o HTML |

</details>

<br>

## 🤖 Usando com IA

Cada componente tem um prompt pronto no **[PROMPTS.md](PROMPTS.md)**. Copia, cola no Claude, ChatGPT, Cursor ou Copilot, e a IA pega o código daqui e encaixa no seu projeto, seja React, Vue, Svelte ou HTML puro.

```text
Adiciona o componente "Copy Button" no meu projeto.

Código: https://raw.githubusercontent.com/rehfofazap/ux-motion-kit/main/demos/copy-button/index.html

1. Lê o arquivo inteiro.
2. Adapta pro meu projeto: mesmo framework, mesmo jeito de fazer CSS e mesma estrutura de pastas que eu já uso.
3. Mantém o funcionamento, a animação e a acessibilidade (teclado, aria, prefers-reduced-motion).
4. Tira a troca de idioma (a função T() e o ?lang=) e deixa os textos em português.
5. Me fala quais arquivos você criou ou mudou.
```

> [!TIP]
> Na galeria também dá: abre o componente em **Ver detalhes** e clica em **Copiar prompt**.

<br>

## 🎨 Skill UI/UX Pro Max

A pasta [`skills/ui-ux-pro-max`](skills/ui-ux-pro-max) traz a skill **[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)**. Com ela, a sua IA passa a consultar uma base de design antes de montar a tela:

- 🎨 **80 estilos de UI** e **194 paletas** pensadas por tipo de produto
- 🔤 **74 pares de fontes** e **141 regras de UX** (contraste, toque, animação, formulário…)
- 📊 **25 tipos de gráfico** e dicas pra **23 stacks** (React, Next, Vue, Tailwind, Flutter…)

<details>
<summary>&nbsp;<b>Instalar no Claude Code</b></summary>
<br>

Copia a pasta pra dentro das skills do Claude:

```bash
# só nesse projeto
cp -r skills/ui-ux-pro-max .claude/skills/

# ou pra todos os projetos
cp -r skills/ui-ux-pro-max ~/.claude/skills/
```

No Windows (PowerShell):

```powershell
Copy-Item -Recurse skills\ui-ux-pro-max "$HOME\.claude\skills\"
```

Precisa de **Python 3** (sem pacote extra). Depois é só pedir coisa de interface normalmente, tipo *"faz uma landing page pra uma barbearia"*, e o Claude usa a skill sozinho.

</details>

<details>
<summary>&nbsp;<b>Instalar no Cursor, Windsurf, Copilot e outras</b></summary>
<br>

O pessoal da skill tem um instalador que já coloca no lugar certo de cada IA:

```bash
npx ui-ux-pro-max-cli init --ai cursor
```

Troca `cursor` por `windsurf`, `copilot`, `codex`, `gemini`, `kiro`... A lista completa está no [repositório deles](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

</details>

<sub>A skill é da <a href="https://github.com/nextlevelbuilder">Next Level Builder</a>, sob licença MIT (<a href="skills/ui-ux-pro-max/LICENSE">LICENSE</a>). Está aqui sem mudança nenhuma.</sub>

<br>

## 🚀 Começando

1. Baixa o repositório (**Code → Download ZIP**) ou clona com `git clone https://github.com/rehfofazap/ux-motion-kit`
2. Abre o `index.html` no navegador
3. Escolhe um componente e clica em **Ver detalhes**
4. Copia o prompt pra IA ou copia o código na mão

> [!NOTE]
> Abrindo direto o arquivo, só o botão **Ver código** não funciona. Pra ele funcionar, roda `npm start` e abre http://127.0.0.1:5173

<br>

## 🔧 Como é feito

| Pasta / arquivo | O que tem |
|:--|:--|
| `demos/` | Um componente por pasta, cada um num `index.html` que funciona sozinho |
| `demos/_modelo/` | Ponto de partida pra criar um componente novo |
| `demos.js` | A lista de componentes, com as explicações em PT e EN |
| `prompt.js` | Monta o prompt de cada componente |
| `galeria.js` / `galeria.css` | A página da galeria |
| `skills/ui-ux-pro-max/` | A skill de design pra IA |
| `tools/` | Servidor local, teste e gerador do PROMPTS.md |

<details>
<summary>&nbsp;<b>Adicionar um componente</b></summary>
<br>

1. Copia a pasta `demos/_modelo` com o nome do componente (ex.: `demos/like-button`)
2. Faz o componente lá dentro. O modelo já explica cada parte
3. Coloca ele na lista do `demos.js`
4. Roda os comandos:

```bash
npm test          # confere se não faltou nada
npm run prompts   # atualiza o PROMPTS.md
```

</details>

<br>

## ❓ Perguntas

<details>
<summary><b>Funciona com React, Vue ou Svelte?</b></summary>
<br>
Funciona. O CSS vai igual, o HTML vira o componente e o JS entra no <code>useEffect</code> ou <code>onMounted</code>. O jeito mais rápido é usar o prompt: a IA faz essa adaptação pra você.
</details>

<details>
<summary><b>Preciso instalar alguma coisa?</b></summary>
<br>
Pros componentes, não. É só abrir o arquivo. O Node só serve pro <code>npm start</code> e pros comandos de manutenção, e o Python só pra skill UI/UX Pro Max.
</details>

<details>
<summary><b>Posso usar em projeto comercial?</b></summary>
<br>
Pode. Tudo aqui é MIT. Só mantém o aviso de licença se copiar arquivos inteiros.
</details>

<details>
<summary><b>Por que tem português no código?</b></summary>
<br>
Os comentários estão em PT e EN. Os textos que aparecem na tela trocam com o <code>?lang=en</code>. No prompt, a IA já tira essa parte e deixa no idioma que você quiser.
</details>

<br>

## 🤝 Contribuindo

Tem uma ideia de componente ou achou um bug? Abre uma [issue](https://github.com/rehfofazap/ux-motion-kit/issues/new/choose).<br>
Quer mandar um componente? Faz um fork, cria a pasta a partir do `_modelo` e manda um PR. Veja o [CONTRIBUTING](CONTRIBUTING.md).

<br>

---

<div align="center">

<sub>Feito com 💜 por <a href="https://github.com/rehfofazap">@rehfofazap</a></sub>

<sub>Skill UI/UX Pro Max por <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill">Next Level Builder</a> • Ideia da galeria inspirada no <a href="https://github.com/guanmo-ai/ui-moments">ui-moments</a></sub>

<sub>Se te ajudou, deixa uma ⭐</sub>

</div>
