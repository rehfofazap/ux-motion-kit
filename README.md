<div align="center">

<img src="docs/icon.svg" width="96" alt="UX Motion Kit" />

# UX Motion Kit

Componentes de UI com animação, prontos pra copiar ou mandar pra sua IA.<br>
Switch, loader, swipe, rating e mais, cada um num arquivo HTML só. Vem com a skill **UI/UX Pro Max** junto.

<br>

[![Stars](https://img.shields.io/github/stars/rehfofazap/ux-motion-kit?style=for-the-badge&color=FEE75C&label=STARS)](https://github.com/rehfofazap/ux-motion-kit/stargazers)
&nbsp;
[![Componentes](https://img.shields.io/badge/COMPONENTES-32-7c5cff?style=for-the-badge)](#-componentes)
&nbsp;
[![IA](https://img.shields.io/badge/PRONTO_PRA_IA-PROMPTS-22d3ee?style=for-the-badge)](PROMPTS.md)
&nbsp;
[![Licença](https://img.shields.io/badge/LICEN%C3%87A-MIT-a3acbd?style=for-the-badge)](LICENSE)

<br>

### [🌐 Ver ao vivo](https://rehfofazap.github.io/ux-motion-kit/) &nbsp;•&nbsp; [🤖 Prompts pra IA](PROMPTS.md) &nbsp;•&nbsp; [🎨 Skill UI/UX Pro Max](#-skill-uiux-pro-max) &nbsp;•&nbsp; [🇺🇸 English](README.en.md)

<sub>HTML, CSS e JS puro • Sem build • Sem dependência • Teclado e leitor de tela</sub>

<br><br>

<a href="https://rehfofazap.github.io/ux-motion-kit/"><img src="docs/gallery.png" width="860" alt="Galeria do UX Motion Kit" /></a>

<br><br>

<table>
<tr>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/liquid-switch/"><img src="docs/gifs/liquid-switch.gif" width="270" alt="Liquid Switch" /></a><br><sub><b>Liquid Switch</b></sub></td>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/swipe-cards/"><img src="docs/gifs/swipe-cards.gif" width="270" alt="Swipe Cards" /></a><br><sub><b>Swipe Cards</b></sub></td>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/magnetic-grid/"><img src="docs/gifs/magnetic-grid.gif" width="270" alt="Magnetic Grid" /></a><br><sub><b>Magnetic Grid</b></sub></td>
</tr>
<tr>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/heart-like/"><img src="docs/gifs/heart-like.gif" width="270" alt="Heart Like" /></a><br><sub><b>Heart Like</b></sub></td>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/hold-to-confirm/"><img src="docs/gifs/hold-to-confirm.gif" width="270" alt="Hold to Confirm" /></a><br><sub><b>Hold to Confirm</b></sub></td>
<td><a href="https://rehfofazap.github.io/ux-motion-kit/demos/swipe-to-confirm/"><img src="docs/gifs/swipe-to-confirm.gif" width="270" alt="Swipe to Confirm" /></a><br><sub><b>Swipe to Confirm</b></sub></td>
</tr>
</table>

<sub>Clica num GIF pra abrir o componente funcionando.</sub>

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

<!-- components:start -->
<details>
<summary>&nbsp;<b>🎛️ Controls</b> <sub>(5)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`liquid-switch`](demos/liquid-switch/index.html) | Switch em que a cor se espalha como tinta e o knob estica no caminho. |
| [`hold-to-confirm`](demos/hold-to-confirm/index.html) | Pra ação perigosa: só confirma se segurar o botão até a barra encher. |
| [`segmented-control`](demos/segmented-control/index.html) | Abas em formato de pílula: o fundo desliza até a opção escolhida. |
| [`theme-toggle`](demos/theme-toggle/index.html) | Botão de tema em que o sol vira lua, e a página toda troca de cor junto. |
| [`accordion`](demos/accordion/index.html) | Perguntas que abrem e fecham com altura animada, sem saber o tamanho do conteúdo. |

</details>

<details>
<summary>&nbsp;<b>🪟 Overlays</b> <sub>(5)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`modal-dialog`](demos/modal-dialog/index.html) | Janela de confirmação que entra crescendo, sai animada e balança se você clicar fora. |
| [`bottom-sheet`](demos/bottom-sheet/index.html) | Painel que sobe de baixo, segue o dedo e fecha se você puxar pra baixo ou jogar rápido. |
| [`tooltip`](demos/tooltip/index.html) | Tooltips que esperam um pouco no primeiro hover, mas pulam na hora de um botão pro outro. |
| [`dropdown-menu`](demos/dropdown-menu/index.html) | Menu de ações que abre crescendo a partir do botão, com teclado completo. |
| [`command-palette`](demos/command-palette/index.html) | Busca de comandos com Ctrl+K: filtra enquanto digita e o destaque desliza entre as opções. |

</details>

<details>
<summary>&nbsp;<b>✨ Visual</b> <sub>(6)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`magnetic-grid`](demos/magnetic-grid/index.html) | Grid de pontos que foge e cresce perto do cursor. |
| [`tilt-card`](demos/tilt-card/index.html) | Card 3D que inclina na direção do mouse, com um brilho que acompanha. |
| [`spotlight-card`](demos/spotlight-card/index.html) | Cards com uma luz na borda que segue o mouse e passa de um card pro outro. |
| [`text-scramble`](demos/text-scramble/index.html) | Título que embaralha as letras e vai revelando a próxima frase. |
| [`number-ticker`](demos/number-ticker/index.html) | Número em que cada dígito rola como um contador mecânico, da direita pra esquerda. |
| [`marquee`](demos/marquee/index.html) | Faixa de logos rodando sem parar, em duas linhas pra lados opostos. |

</details>

<details>
<summary>&nbsp;<b>👆 Gestures</b> <sub>(3)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`swipe-to-confirm`](demos/swipe-to-confirm/index.html) | Arrasta o handle até o fim pra confirmar. Soltou antes, ele volta tipo mola. |
| [`swipe-cards`](demos/swipe-cards/index.html) | Pilha de cards pra arrastar pro lado: direita curte, esquerda passa. |
| [`sortable-list`](demos/sortable-list/index.html) | Lista que reordena arrastando, com os outros itens abrindo espaço suave. |

</details>

<details>
<summary>&nbsp;<b>✅ Feedback</b> <sub>(4)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`copy-button`](demos/copy-button/index.html) | Copia o texto e mostra na hora que deu certo: o ícone vira check e sobe um tooltip. |
| [`heart-like`](demos/heart-like/index.html) | Botão de curtir com coração que pula, anel que abre, confete e contador que rola. |
| [`toast-stack`](demos/toast-stack/index.html) | Notificações empilhadas no canto que abrem em lista quando passa o mouse. |
| [`ripple-button`](demos/ripple-button/index.html) | Botão com onda que nasce exatamente onde você clicou. |

</details>

<details>
<summary>&nbsp;<b>📝 Inputs</b> <sub>(5)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`star-rating`](demos/star-rating/index.html) | Nota de 1 a 5 com preview no hover e faísca quando escolhe. |
| [`otp-input`](demos/otp-input/index.html) | Campo de código de 6 dígitos que pula sozinho, aceita colar e mostra se acertou. |
| [`floating-input`](demos/floating-input/index.html) | Input com label que sobe quando você foca, linha que cresce do meio e validação de e-mail. |
| [`password-strength`](demos/password-strength/index.html) | Campo de senha com barra de força, regras que ganham check e olho pra mostrar a senha. |
| [`quantity-stepper`](demos/quantity-stepper/index.html) | Botões de − e + com número que rola, segurar pra repetir e um tranco quando bate no limite. |

</details>

<details>
<summary>&nbsp;<b>⏳ Loaders</b> <sub>(4)</sub></summary>
<br>

| Componente | O que faz |
|:--|:--|
| [`wave-loader`](demos/wave-loader/index.html) | Barras subindo em onda. Dá pra mudar quantidade, velocidade e cor e copiar o HTML pronto. |
| [`skeleton-loader`](demos/skeleton-loader/index.html) | Esqueleto do card com brilho passando enquanto carrega, e depois o conteúdo entra. |
| [`progress-ring`](demos/progress-ring/index.html) | Anel de progresso com gradiente e número que conta junto. |
| [`typing-indicator`](demos/typing-indicator/index.html) | Os três pontinhos de "digitando…" num chat que vai trocando mensagens sozinho. |

</details>
<!-- components:end -->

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

Só quer ver? Abre **https://rehfofazap.github.io/ux-motion-kit/**, que funciona no PC e no celular, sem baixar nada.

Pra usar no seu projeto:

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
| `demos/_template/` | Ponto de partida pra criar um componente novo |
| `demos.js` | A lista de componentes, com as explicações em PT e EN |
| `prompt.js` | Monta o prompt de cada componente |
| `gallery.js` / `gallery.css` | A página da galeria |
| `skills/ui-ux-pro-max/` | A skill de design pra IA |
| `tools/` | Servidor local, teste e gerador do PROMPTS.md |

<details>
<summary>&nbsp;<b>Adicionar um componente</b></summary>
<br>

1. Copia a pasta `demos/_template` com o nome do componente (ex.: `demos/like-button`)
2. Faz o componente lá dentro. O modelo já explica cada parte
3. Coloca ele na lista do `demos.js`
4. Roda os comandos:

```bash
npm test          # confere se não faltou nada
npm run prompts   # atualiza o PROMPTS.md e a lista do README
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
<summary><b>O código está em que idioma?</b></summary>
<br>
O código (classes, variáveis, funções) está em inglês e os comentários em português. Os textos que aparecem na tela trocam com o <code>?lang=en</code>. No prompt, a IA já tira essa parte e deixa no idioma que você quiser.
</details>

<br>

## 🤝 Contribuindo

Tem uma ideia de componente ou achou um bug? Abre uma [issue](https://github.com/rehfofazap/ux-motion-kit/issues/new/choose).<br>
Quer mandar um componente? Faz um fork, cria a pasta a partir do `_template` e manda um PR. Veja o [CONTRIBUTING](CONTRIBUTING.md).

<br>

---

<div align="center">

<sub>Feito com 💜 por <a href="https://github.com/rehfofazap">@rehfofazap</a></sub>

<sub>Skill UI/UX Pro Max por <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill">Next Level Builder</a> • Ideia da galeria inspirada no <a href="https://github.com/guanmo-ai/ui-moments">ui-moments</a></sub>

<sub>Se te ajudou, deixa uma ⭐</sub>

</div>
