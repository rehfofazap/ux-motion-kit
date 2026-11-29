# UI Momentos

Português · [English](README.en.md)

Componentes de interface com animação, prontos pra copiar. Botão que você segura pra confirmar, switch que espalha cor, estrelas que soltam faísca, esse tipo de coisa.

Cada um é um arquivo HTML só. Abriu, funciona.

## Ver

Baixa o repositório e abre o `index.html` no navegador. Pronto.

Se quiser rodar com servidor (aí o botão "Ver código" também funciona):

```bash
npm start
```

e abre http://127.0.0.1:5173

## O que tem

- `interruptor-liquido`: switch em que a cor se espalha
- `segure-confirmar`: botão que só confirma se você segurar
- `grade-magnetica`: pontos que fogem do mouse
- `deslizar-confirmar`: arrasta até o fim pra confirmar
- `botao-copiar`: copia e mostra um check
- `avaliacao-estrelas`: nota de 1 a 5 com faísca
- `carregador-ondas`: loader que você ajusta e copia o HTML

Todos ficam em `demos/<nome>/index.html`.

## Usando com IA

Tem um prompt pronto pra cada componente no [PROMPTS.md](PROMPTS.md). Copia, cola no Claude, ChatGPT, Cursor ou o que você usar, e a IA pega o código daqui e encaixa no seu projeto (React, Vue, HTML puro, tanto faz).

Exemplo:

```text
Quero adicionar o componente "Botão Copiar" no meu projeto.

Código original: https://raw.githubusercontent.com/rehfofazap/ui-momentos/main/demos/botao-copiar/index.html

1. Leia esse arquivo inteiro.
2. Adapte pro meu projeto: mesmo framework, mesmo jeito de fazer CSS e mesma organização de pastas que eu já uso.
3. Mantenha o funcionamento, a animação e a acessibilidade (teclado, aria, prefers-reduced-motion).
4. Tire a troca de idioma (a função T() e o ?lang=) e deixe os textos em português.
5. Me diga quais arquivos você criou ou mudou.
```

Na galeria também dá: abre o componente e clica em **Copiar prompt**.

## Copiar na mão

Abre o `index.html` do componente e copia três partes: o `<style>`, o HTML de dentro do `<body>` e o `<script>`. Os comentários no código explicam o que cada parte faz.

## Adicionar um componente

1. Copia a pasta `demos/_modelo` com outro nome.
2. Faz o componente lá dentro.
3. Coloca ele na lista do `demos.js`.
4. Roda `npm test` pra ver se não faltou nada e `npm run prompts` pra atualizar o PROMPTS.md.

## Licença

MIT. Usa como quiser.

A ideia veio do [ui-moments](https://github.com/guanmo-ai/ui-moments). O código daqui foi feito do zero.
