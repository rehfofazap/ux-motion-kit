# UI Momentos

**Português** · [English](README.en.md)

Uma galeria de micro-interações e movimento para a web. Cada demo vem **explicado passo a passo** em português e inglês, para você entender como funciona e não só copiar.

- **Sem build e sem dependências**: HTML, CSS e JavaScript puros.
- **Um arquivo por demo**: abra `demos/<nome>/index.html` direto no navegador e copie para o seu projeto.
- **Bilíngue**: a galeria e os demos trocam entre PT e EN com um botão.
- **Acessível**: teclado, leitor de tela e `prefers-reduced-motion` em todos.

> Inspirado no [ui-moments](https://github.com/guanmo-ai/ui-moments) (MIT). Os demos e o código daqui são próprios.

---

## Índice

1. [Como rodar](#como-rodar)
2. [O que tem na galeria](#o-que-tem-na-galeria)
3. [Como a pasta é organizada](#como-a-pasta-é-organizada)
4. [Como a galeria funciona](#como-a-galeria-funciona)
5. [Como adicionar um demo novo](#como-adicionar-um-demo-novo)
6. [Reaproveitar um demo no seu projeto](#reaproveitar-um-demo-no-seu-projeto)
7. [Regras de qualidade](#regras-de-qualidade)
8. [Glossário rápido](#glossário-rápido)
9. [Próximos passos](#próximos-passos)
10. [Licença](#licença)

---

## Como rodar

**Jeito mais rápido:** dê dois cliques no `index.html`. A galeria abre e os demos funcionam. Só o botão "Ver código" precisa de servidor.

**Com servidor local** (recomendado, precisa do [Node.js](https://nodejs.org) 20.11 ou mais novo):

```bash
npm start        # sobe em http://127.0.0.1:5173
npm test         # confere se o catálogo e as pastas batem
```

Não tem `npm install`, porque não há dependências.

## O que tem na galeria

| Categoria | Demo | O que ensina | Nível |
|---|---|---|---|
| Controles | **Interruptor Líquido** | `clip-path` animado, `role="switch"` | ●○○ |
| Controles | **Segure para Confirmar** | pointer events, `requestAnimationFrame` por tempo | ●●○ |
| Visual | **Grade Magnética** | `<canvas>`, interpolação, `devicePixelRatio` | ●●○ |
| Gestos e física | **Deslizar para Confirmar** | arrastar com `setPointerCapture`, volta com mola | ●●○ |
| Feedback de ação | **Botão Copiar** | Clipboard API com plano B, troca de ícone, `aria-live` | ●○○ |
| Formulários | **Avaliação com Estrelas** | radios de verdade estilizados, partículas | ●●○ |
| Carregadores | **Carregador de Ondas** | variáveis CSS, `animation-delay`, exportar HTML | ●○○ |

Ao clicar em **Ver detalhes** num card você vê:
- **Como funciona**: a explicação em passos.
- **Técnicas**: os conceitos usados.
- **Copiar prompt**: um texto pronto para pedir esse componente a uma IA.
- **Abrir sozinho**: o demo em tela cheia.
- **Ver código**: o arquivo completo.

## Como a pasta é organizada

```
ui-momentos/
├── index.html          ← página da galeria (estrutura)
├── galeria.css         ← visual da galeria
├── galeria.js          ← lógica: filtros, busca, idioma, detalhes
├── demos.js            ← CATÁLOGO: lista de demos com textos PT/EN
├── demos/
│   ├── _modelo/        ← ponto de partida para um demo novo
│   ├── interruptor-liquido/index.html
│   ├── segure-confirmar/index.html
│   └── …               ← um demo por pasta, um arquivo só
├── tools/
│   ├── servidor.mjs    ← servidor local sem dependências
│   └── conferir.mjs    ← teste: catálogo ↔ pastas ↔ textos PT/EN
├── package.json
├── LICENSE
├── README.md           ← você está aqui
└── README.en.md        ← versão em inglês
```

## Como a galeria funciona

```
demos.js ──► galeria.js ──► desenha um card por demo
                 │              └─ <iframe src="demos/<id>/index.html?lang=pt">
                 ├─ filtro por categoria e busca (ignora acento)
                 ├─ idioma salvo no localStorage ("uim.lang")
                 └─ detalhe (<dialog>) com textos de demos.js
```

1. **`demos.js`** só guarda dados: `window.CATEGORIAS` e `window.DEMOS`.
2. **`galeria.js`** lê esses dados e monta a página. Trocar idioma ou filtro só redesenha.
3. Cada demo roda **isolado num `<iframe>`**, então o CSS de um não quebra o outro.
4. O idioma vai para o demo pela URL (`?lang=en`). Dentro do demo, a função `T("texto pt", "text en")` escolhe o texto.

## Como adicionar um demo novo

1. **Copie** a pasta `demos/_modelo` para `demos/meu-demo`. Use letras minúsculas e hífens.
2. **Escreva** o demo no `index.html` novo. O modelo já vem com o palco padrão, a função `T()` e a regra de `prefers-reduced-motion`.
3. **Cadastre** em `demos.js`:

   ```js
   {
     id: "meu-demo",              // igual ao nome da pasta
     categoria: "feedback",       // controles | visual | gestos | feedback | formularios | carregadores
     tags: ["transition", "SVG"], // técnicas usadas
     nivel: 1,                    // 1 simples · 2 médio · 3 avançado
     pt: { titulo: "…", resumo: "…", como: ["passo 1", "passo 2"], prompt: "…" },
     en: { titulo: "…", resumo: "…", como: ["step 1", "step 2"], prompt: "…" },
   },
   ```

4. **Confira** com `npm test`. Ele avisa se faltou pasta, texto em algum idioma ou se a categoria não existe.
5. Para criar uma **categoria nova**, adicione uma chave em `window.CATEGORIAS` com `pt` e `en`.

## Reaproveitar um demo no seu projeto

Cada `demos/<id>/index.html` é independente:
- **Projeto HTML simples**: copie o `<style>`, o HTML do `<body>` e o `<script>`.
- **React/Vue/Svelte**: o CSS vai igual. Passe o HTML para o componente e coloque o JS dentro do efeito de montagem (`useEffect`, `onMounted`…), removendo os eventos ao desmontar.
- **Só um idioma**: troque `T("pt", "en")` pelo texto que você quer e apague as linhas do `EN`.
- **Pedir para uma IA**: use **Copiar prompt** no detalhe do demo e cole no seu assistente.

## Regras de qualidade

Todo demo deve:

- [ ] ser **um arquivo só**, sem bibliotecas externas;
- [ ] funcionar **abrindo o arquivo direto** (sem servidor);
- [ ] ter **textos em PT e EN** via `T()`;
- [ ] funcionar no **teclado** (foco visível com `:focus-visible`);
- [ ] ter **semântica**: `role`, `aria-*` ou elementos nativos (`button`, `input`);
- [ ] respeitar **`prefers-reduced-motion`**;
- [ ] animar de preferência **`transform` e `opacity`** (mais leves);
- [ ] ter **comentários em PT e EN** nas partes importantes.

## Glossário rápido

| Termo | O que é |
|---|---|
| `transform` / `opacity` | propriedades que o navegador anima na GPU, sem recalcular o layout. São as mais leves. |
| `clip-path` | recorta o elemento num formato (círculo, polígono). Dá para animar. |
| `requestAnimationFrame` | chama sua função antes de cada quadro da tela. É o jeito certo de animar com JS. |
| Pointer events | eventos únicos para mouse, toque e caneta (`pointerdown`, `pointermove`…). |
| `setPointerCapture` | faz o elemento continuar recebendo o arraste mesmo se o ponteiro sair dele. |
| Interpolação (lerp) | `x += (alvo - x) * 0.15`: chega perto do alvo aos poucos, o que dá movimento suave. |
| `cubic-bezier` | curva de aceleração. Valores acima de 1 passam do ponto e voltam, como uma mola. |
| `aria-live` | região que o leitor de tela lê em voz alta quando o texto muda. |
| `prefers-reduced-motion` | preferência do sistema de quem pediu menos animação. |

## Próximos passos

- Mais demos por categoria (meta: 5 em cada).
- Tema claro e escuro na galeria.
- Exportar cada demo também como componente React.
- Teste no navegador (Playwright) que abre cada demo e procura erros no console.
- Publicar no GitHub Pages. Como não tem build, é só ligar o Pages na branch.

## Licença

[MIT](LICENSE): pode usar, copiar e modificar, inclusive em projetos comerciais, mantendo o aviso de licença.
