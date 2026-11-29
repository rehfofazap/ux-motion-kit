# UI Momentos

[Português](README.md) · English

Animated UI components, ready to copy. A button you hold to confirm, a switch that spreads color, stars that throw sparks, that kind of thing.

Each one is a single HTML file. Open it and it works.

## See them

Download the repo and open `index.html` in your browser. Done.

If you want a server (then the "View code" button works too):

```bash
npm start
```

and open http://127.0.0.1:5173

## What's in it

- `interruptor-liquido`: switch where the color spreads
- `segure-confirmar`: button that only confirms if you hold it
- `grade-magnetica`: dots that run away from the mouse
- `deslizar-confirmar`: drag to the end to confirm
- `botao-copiar`: copies and shows a check
- `avaliacao-estrelas`: 1 to 5 rating with sparks
- `carregador-ondas`: loader you can tweak and copy as HTML

They all live in `demos/<name>/index.html`. Folder names are in Portuguese, the gallery shows them in English.

## Using it with AI

There's a ready prompt for each component in [PROMPTS.md](PROMPTS.md). Copy it, paste it into Claude, ChatGPT, Cursor or whatever you use, and the AI pulls the code from here and fits it into your project (React, Vue, plain HTML, doesn't matter).

Example:

```text
I want to add the "Copy Button" component to my project.

Original code: https://raw.githubusercontent.com/rehfofazap/ui-momentos/main/demos/botao-copiar/index.html

1. Read that whole file.
2. Adapt it to my project: same framework, same styling approach and same file layout I already use.
3. Keep the behavior, the animation and the accessibility (keyboard, aria, prefers-reduced-motion).
4. Remove the language switching (the T() function and ?lang=) and keep the texts in English.
5. Tell me which files you created or changed.
```

You can also do it from the gallery: open a component and click **Copy prompt**.

## Copy by hand

Open the component's `index.html` and copy three parts: the `<style>`, the markup inside `<body>` and the `<script>`. The comments in the code explain what each part does.

## Add a component

1. Copy `demos/_modelo` under a new name.
2. Build your component in there.
3. Add it to the list in `demos.js`.
4. Run `npm test` to check nothing is missing and `npm run prompts` to update PROMPTS.md.

## License

MIT. Use it however you like.

The idea came from [ui-moments](https://github.com/guanmo-ai/ui-moments). The code here was written from scratch.
