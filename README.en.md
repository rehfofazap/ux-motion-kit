# UI Momentos

[Português](README.md) · **English**

A gallery of micro-interactions and motion for the web. Every demo is **explained step by step** in Portuguese and English, so you learn how it works instead of only copying it.

- **No build, no dependencies**: plain HTML, CSS and JavaScript.
- **One file per demo**: open `demos/<name>/index.html` directly in the browser and copy it into your project.
- **Bilingual**: the gallery and the demos switch between PT and EN with one button.
- **Accessible**: keyboard, screen reader and `prefers-reduced-motion` support in all of them.

> Inspired by [ui-moments](https://github.com/guanmo-ai/ui-moments) (MIT). The demos and code here are original.

---

## Contents

1. [Running it](#running-it)
2. [What is in the gallery](#what-is-in-the-gallery)
3. [Folder layout](#folder-layout)
4. [How the gallery works](#how-the-gallery-works)
5. [Adding a new demo](#adding-a-new-demo)
6. [Reusing a demo in your project](#reusing-a-demo-in-your-project)
7. [Quality rules](#quality-rules)
8. [Quick glossary](#quick-glossary)
9. [Next steps](#next-steps)
10. [License](#license)

---

## Running it

**Fastest:** double-click `index.html`. The gallery opens and the demos work. Only the "View code" button needs a server.

**With a local server** (recommended, needs [Node.js](https://nodejs.org) 20.11 or newer):

```bash
npm start        # serves at http://127.0.0.1:5173
npm test         # checks that the catalog and folders match
```

There is no `npm install` step because there are no dependencies.

## What is in the gallery

| Category | Demo | What it teaches | Level |
|---|---|---|---|
| Controls | **Liquid Switch** | animated `clip-path`, `role="switch"` | ●○○ |
| Controls | **Hold to Confirm** | pointer events, time-based `requestAnimationFrame` | ●●○ |
| Visual | **Magnetic Grid** | `<canvas>`, interpolation, `devicePixelRatio` | ●●○ |
| Gestures & physics | **Swipe to Confirm** | dragging with `setPointerCapture`, spring back | ●●○ |
| Action feedback | **Copy Button** | Clipboard API with fallback, icon swap, `aria-live` | ●○○ |
| Form inputs | **Star Rating** | real radios, styled; particles | ●●○ |
| Loaders | **Wave Loader** | CSS variables, `animation-delay`, HTML export | ●○○ |

Clicking **View details** on a card shows:
- **How it works**: the step-by-step explanation.
- **Techniques**: the concepts used.
- **Copy prompt**: ready-made text to ask an AI for that component.
- **Open standalone**: the demo full screen.
- **View code**: the whole file.

## Folder layout

```
ui-momentos/
├── index.html          ← gallery page (structure)
├── galeria.css         ← gallery styles
├── galeria.js          ← logic: filters, search, language, details
├── demos.js            ← CATALOG: list of demos with PT/EN texts
├── demos/
│   ├── _modelo/        ← starting point for a new demo
│   ├── interruptor-liquido/index.html
│   ├── segure-confirmar/index.html
│   └── …               ← one demo per folder, a single file
├── tools/
│   ├── servidor.mjs    ← zero-dependency local server
│   └── conferir.mjs    ← test: catalog ↔ folders ↔ PT/EN texts
├── package.json
├── LICENSE
├── README.md           ← Portuguese version
└── README.en.md        ← you are here
```

File and folder names are in Portuguese (*galeria* = gallery, *demos* = demos, *modelo* = template, *servidor* = server, *conferir* = check).

## How the gallery works

```
demos.js ──► galeria.js ──► draws one card per demo
                 │              └─ <iframe src="demos/<id>/index.html?lang=en">
                 ├─ category filter and search (accent-insensitive)
                 ├─ language saved in localStorage ("uim.lang")
                 └─ detail view (<dialog>) with texts from demos.js
```

1. **`demos.js`** only holds data: `window.CATEGORIAS` and `window.DEMOS`.
2. **`galeria.js`** reads that data and builds the page. Changing the language or filter just redraws.
3. Each demo runs **isolated in an `<iframe>`**, so one demo's CSS cannot break another.
4. The language reaches the demo through the URL (`?lang=en`). Inside the demo, `T("texto pt", "text en")` picks the text.

## Adding a new demo

1. **Copy** `demos/_modelo` to `demos/my-demo`. Use lowercase and hyphens.
2. **Write** the demo in the new `index.html`. The template already has the standard stage, the `T()` helper and the `prefers-reduced-motion` rule.
3. **Register** it in `demos.js`:

   ```js
   {
     id: "my-demo",               // same as the folder name
     categoria: "feedback",       // controles | visual | gestos | feedback | formularios | carregadores
     tags: ["transition", "SVG"], // techniques used
     nivel: 1,                    // 1 easy · 2 medium · 3 advanced
     pt: { titulo: "…", resumo: "…", como: ["passo 1", "passo 2"], prompt: "…" },
     en: { titulo: "…", resumo: "…", como: ["step 1", "step 2"], prompt: "…" },
   },
   ```

   Field names are Portuguese: `titulo` = title, `resumo` = summary, `como` = how it works (steps), `nivel` = level.

4. **Check** with `npm test`. It tells you if a folder, a text in either language, or a valid category is missing.
5. For a **new category**, add a key to `window.CATEGORIAS` with `pt` and `en`.

## Reusing a demo in your project

Every `demos/<id>/index.html` is self-contained:
- **Plain HTML project**: copy the `<style>`, the `<body>` markup and the `<script>`.
- **React/Vue/Svelte**: the CSS stays the same. Move the markup into the component and run the JS in the mount hook (`useEffect`, `onMounted`…), removing listeners on unmount.
- **One language only**: replace `T("pt", "en")` with the text you want and delete the `EN` lines.
- **Ask an AI**: use **Copy prompt** in the demo's details and paste it into your assistant.

## Quality rules

Every demo must:

- [ ] be **a single file** with no external libraries;
- [ ] work **when the file is opened directly** (no server);
- [ ] have **PT and EN texts** via `T()`;
- [ ] work with the **keyboard** (visible focus with `:focus-visible`);
- [ ] have **semantics**: `role`, `aria-*` or native elements (`button`, `input`);
- [ ] respect **`prefers-reduced-motion`**;
- [ ] prefer animating **`transform` and `opacity`** (cheapest);
- [ ] have **PT and EN comments** on the important parts.

## Quick glossary

| Term | What it is |
|---|---|
| `transform` / `opacity` | properties the browser animates on the GPU without recalculating layout. The cheapest ones. |
| `clip-path` | clips the element to a shape (circle, polygon). Animatable. |
| `requestAnimationFrame` | calls your function before every screen frame. The right way to animate with JS. |
| Pointer events | one set of events for mouse, touch and pen (`pointerdown`, `pointermove`…). |
| `setPointerCapture` | keeps sending drag events to the element even if the pointer leaves it. |
| Interpolation (lerp) | `x += (target - x) * 0.15`: approaches the target gradually, which makes motion smooth. |
| `cubic-bezier` | an easing curve. Values above 1 overshoot and come back, like a spring. |
| `aria-live` | a region the screen reader reads aloud when its text changes. |
| `prefers-reduced-motion` | the OS setting of people who asked for less animation. |

## Next steps

- More demos per category (goal: 5 each).
- Light and dark theme for the gallery.
- Export each demo as a React component too.
- Browser test (Playwright) that opens each demo and looks for console errors.
- Publish on GitHub Pages. With no build step, you only turn Pages on for the branch.

## License

[MIT](LICENSE): use, copy and modify it, commercial projects included, as long as you keep the license notice.
