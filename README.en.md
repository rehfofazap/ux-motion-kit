<div align="center">

<img src="docs/icon.svg" width="96" alt="UX Motion Kit" />

# UX Motion Kit

Animated UI components, ready to copy or hand to your AI.<br>
Switch, loader, swipe, rating and more, each one in a single HTML file. Comes with the **UI/UX Pro Max** skill.

<br>

[![Stars](https://img.shields.io/github/stars/rehfofazap/ux-motion-kit?style=for-the-badge&color=FEE75C&label=STARS)](https://github.com/rehfofazap/ux-motion-kit/stargazers)
&nbsp;
[![Components](https://img.shields.io/badge/COMPONENTS-32-7c5cff?style=for-the-badge)](#-components)
&nbsp;
[![AI](https://img.shields.io/badge/AI_READY-PROMPTS-22d3ee?style=for-the-badge)](PROMPTS.md)
&nbsp;
[![License](https://img.shields.io/badge/LICENSE-MIT-a3acbd?style=for-the-badge)](LICENSE)

<br>

### [🌐 Live demo](https://rehfofazap.github.io/ux-motion-kit/) &nbsp;•&nbsp; [🤖 AI prompts](PROMPTS.md) &nbsp;•&nbsp; [🎨 UI/UX Pro Max skill](#-uiux-pro-max-skill) &nbsp;•&nbsp; [🇧🇷 Português](README.md)

<sub>Plain HTML, CSS and JS • No build • No dependencies • Keyboard and screen reader friendly</sub>

<br><br>

<a href="https://rehfofazap.github.io/ux-motion-kit/"><img src="docs/gallery.png" width="860" alt="UX Motion Kit gallery" /></a>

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

<sub>Click a GIF to open the working component.</sub>

</div>

<br>

## 📌 What it is

A gallery of animated interface components. Each one lives in a single file, so you can open it, copy it into your project, or send the prompt to your AI and let it do that for you.

- 📄 **One file per component**: `demos/<id>/index.html`, open it and it works
- 🤖 **Ready AI prompt**: the AI reads the code from here and adapts it to your framework
- 🎨 **UI/UX Pro Max skill included**: styles, palettes, fonts and UX rules for your AI
- ♿ **Accessible**: keyboard, `aria` and `prefers-reduced-motion` in all of them
- 🇺🇸 **EN and PT**: the gallery and the components switch language with one button

<br>

## 🧩 Components

<!-- components:start -->
<details>
<summary>&nbsp;<b>🎛️ Controls</b> <sub>(5)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`liquid-switch`](demos/liquid-switch/index.html) | A switch where the color spreads like ink and the knob stretches on the way. |
| [`hold-to-confirm`](demos/hold-to-confirm/index.html) | For dangerous actions: it only confirms if you hold the button until the bar fills. |
| [`segmented-control`](demos/segmented-control/index.html) | Pill-shaped tabs: the background slides to the chosen option. |
| [`theme-toggle`](demos/theme-toggle/index.html) | A theme button where the sun turns into a moon and the whole page changes color with it. |
| [`accordion`](demos/accordion/index.html) | Questions that open and close with animated height, without knowing the content size. |

</details>

<details>
<summary>&nbsp;<b>🪟 Overlays</b> <sub>(5)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`modal-dialog`](demos/modal-dialog/index.html) | A confirmation dialog that grows in, animates out and nudges if you click outside. |
| [`bottom-sheet`](demos/bottom-sheet/index.html) | A panel that slides up, follows your finger and closes if you pull it down or flick it. |
| [`tooltip`](demos/tooltip/index.html) | Tooltips that wait a bit on first hover, then jump instantly from one button to the next. |
| [`dropdown-menu`](demos/dropdown-menu/index.html) | An actions menu that grows from its button, with full keyboard support. |
| [`command-palette`](demos/command-palette/index.html) | A Ctrl+K command search: filters as you type and the highlight slides between options. |

</details>

<details>
<summary>&nbsp;<b>✨ Visual</b> <sub>(6)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`magnetic-grid`](demos/magnetic-grid/index.html) | A dot grid that runs away and grows near the cursor. |
| [`tilt-card`](demos/tilt-card/index.html) | A 3D card that tilts toward the mouse, with a glare that follows. |
| [`spotlight-card`](demos/spotlight-card/index.html) | Cards with a light on the border that follows the mouse and flows from one card to the next. |
| [`text-scramble`](demos/text-scramble/index.html) | A heading that scrambles its letters while revealing the next phrase. |
| [`number-ticker`](demos/number-ticker/index.html) | A number where each digit rolls like a mechanical counter, right to left. |
| [`marquee`](demos/marquee/index.html) | A strip of logos looping forever, in two rows going opposite ways. |

</details>

<details>
<summary>&nbsp;<b>👆 Gestures</b> <sub>(3)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`swipe-to-confirm`](demos/swipe-to-confirm/index.html) | Drag the handle to the end to confirm. Let go early and it springs back. |
| [`swipe-cards`](demos/swipe-cards/index.html) | A stack of cards to drag sideways: right likes, left skips. |
| [`sortable-list`](demos/sortable-list/index.html) | A list you reorder by dragging, with the other items smoothly making room. |

</details>

<details>
<summary>&nbsp;<b>✅ Feedback</b> <sub>(4)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`copy-button`](demos/copy-button/index.html) | Copies the text and shows it worked right away: the icon turns into a check and a tooltip pops up. |
| [`heart-like`](demos/heart-like/index.html) | A like button with a popping heart, an expanding ring, confetti and a rolling counter. |
| [`toast-stack`](demos/toast-stack/index.html) | Stacked notifications in the corner that fan out into a list on hover. |
| [`ripple-button`](demos/ripple-button/index.html) | A button with a ripple that starts exactly where you clicked. |

</details>

<details>
<summary>&nbsp;<b>📝 Inputs</b> <sub>(5)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`star-rating`](demos/star-rating/index.html) | 1 to 5 rating with a hover preview and sparks when you pick. |
| [`otp-input`](demos/otp-input/index.html) | A 6-digit code field that auto-advances, accepts paste and shows if you got it right. |
| [`floating-input`](demos/floating-input/index.html) | An input whose label floats up on focus, with an underline growing from the center and email validation. |
| [`password-strength`](demos/password-strength/index.html) | A password field with a strength bar, rules that get checked and an eye to reveal it. |
| [`quantity-stepper`](demos/quantity-stepper/index.html) | − and + buttons with a rolling number, hold to repeat and a bump when you hit the limit. |

</details>

<details>
<summary>&nbsp;<b>⏳ Loaders</b> <sub>(4)</sub></summary>
<br>

| Component | What it does |
|:--|:--|
| [`wave-loader`](demos/wave-loader/index.html) | Bars rising in a wave. Change count, speed and color, then copy the ready HTML. |
| [`skeleton-loader`](demos/skeleton-loader/index.html) | A card skeleton with a shimmer while loading, then the content fades in. |
| [`progress-ring`](demos/progress-ring/index.html) | A progress ring with a gradient and a number that counts along. |
| [`typing-indicator`](demos/typing-indicator/index.html) | The three "typing…" dots in a chat that keeps exchanging messages on its own. |

</details>
<!-- components:end -->

<br>

## 🤖 Using it with AI

Every component has a ready prompt in **[PROMPTS.md](PROMPTS.md)**. Copy it, paste it into Claude, ChatGPT, Cursor or Copilot, and the AI pulls the code from here and fits it into your project, whether it's React, Vue, Svelte or plain HTML.

```text
Add the "Copy Button" component to my project.

Code: https://raw.githubusercontent.com/rehfofazap/ux-motion-kit/main/demos/copy-button/index.html

1. Read the whole file.
2. Adapt it to my project: same framework, same styling approach and same folder structure I already use.
3. Keep the behavior, the animation and the accessibility (keyboard, aria, prefers-reduced-motion).
4. Remove the language switch (the T() function and ?lang=) and keep the texts in English.
5. Tell me which files you created or changed.
```

> [!TIP]
> You can also do it from the gallery: open a component with **View details** and click **Copy prompt**.

<br>

## 🎨 UI/UX Pro Max skill

The [`skills/ui-ux-pro-max`](skills/ui-ux-pro-max) folder ships the **[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** skill. With it, your AI checks a design knowledge base before building a screen:

- 🎨 **80 UI styles** and **194 palettes** matched to product types
- 🔤 **74 font pairings** and **141 UX rules** (contrast, touch, animation, forms…)
- 📊 **25 chart types** and tips for **23 stacks** (React, Next, Vue, Tailwind, Flutter…)

<details>
<summary>&nbsp;<b>Install in Claude Code</b></summary>
<br>

Copy the folder into Claude's skills:

```bash
# this project only
cp -r skills/ui-ux-pro-max .claude/skills/

# or every project
cp -r skills/ui-ux-pro-max ~/.claude/skills/
```

On Windows (PowerShell):

```powershell
Copy-Item -Recurse skills\ui-ux-pro-max "$HOME\.claude\skills\"
```

Needs **Python 3** (no extra packages). Then just ask for UI work as usual, like *"build a landing page for a barbershop"*, and Claude uses the skill on its own.

</details>

<details>
<summary>&nbsp;<b>Install in Cursor, Windsurf, Copilot and others</b></summary>
<br>

The skill authors have an installer that puts it in the right place for each AI:

```bash
npx ui-ux-pro-max-cli init --ai cursor
```

Swap `cursor` for `windsurf`, `copilot`, `codex`, `gemini`, `kiro`... The full list is in [their repository](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

</details>

<sub>The skill is by <a href="https://github.com/nextlevelbuilder">Next Level Builder</a>, under the MIT license (<a href="skills/ui-ux-pro-max/LICENSE">LICENSE</a>). It's included unchanged.</sub>

<br>

## 🚀 Getting started

Just want to look? Open **https://rehfofazap.github.io/ux-motion-kit/**. It works on desktop and mobile, nothing to download.

To use it in your project:

1. Download the repo (**Code → Download ZIP**) or clone it with `git clone https://github.com/rehfofazap/ux-motion-kit`
2. Open `index.html` in your browser
3. Pick a component and click **View details**
4. Copy the prompt for your AI, or copy the code by hand

> [!NOTE]
> When you open the file directly, only the **View code** button doesn't work. For that, run `npm start` and open http://127.0.0.1:5173

<br>

## 🔧 How it's built

| Folder / file | What's in it |
|:--|:--|
| `demos/` | One component per folder, each in an `index.html` that works on its own |
| `demos/_template/` | Starting point for a new component |
| `demos.js` | The component list, with explanations in PT and EN |
| `prompt.js` | Builds each component's prompt |
| `gallery.js` / `gallery.css` | The gallery page |
| `skills/ui-ux-pro-max/` | The design skill for AI |
| `tools/` | Local server, check script and PROMPTS.md generator |

<details>
<summary>&nbsp;<b>Add a component</b></summary>
<br>

1. Copy `demos/_template` using the component's name (e.g. `demos/like-button`)
2. Build the component in there. The template explains each part
3. Add it to the list in `demos.js`
4. Run:

```bash
npm test          # checks nothing is missing
npm run prompts   # updates PROMPTS.md and the README list
```

</details>

<br>

## ❓ FAQ

<details>
<summary><b>Does it work with React, Vue or Svelte?</b></summary>
<br>
Yes. The CSS stays the same, the HTML becomes the component and the JS goes into <code>useEffect</code> or <code>onMounted</code>. The fastest way is the prompt: the AI does that adaptation for you.
</details>

<details>
<summary><b>Do I need to install anything?</b></summary>
<br>
Not for the components. Just open the file. Node is only for <code>npm start</code> and the maintenance commands, and Python only for the UI/UX Pro Max skill.
</details>

<details>
<summary><b>Can I use it in a commercial project?</b></summary>
<br>
Yes. Everything here is MIT. Just keep the license notice if you copy whole files.
</details>

<details>
<summary><b>Why are the comments in Portuguese?</b></summary>
<br>
The code itself (classes, variables, functions) is in English; only the comments are in Portuguese. On-screen texts switch with <code>?lang=en</code>. The prompt tells the AI to write the comments in your project's language.
</details>

<br>

## 🤝 Contributing

Got a component idea or found a bug? Open an [issue](https://github.com/rehfofazap/ux-motion-kit/issues/new/choose).<br>
Want to send a component? Fork it, create the folder from `_template` and open a PR. See [CONTRIBUTING](CONTRIBUTING.md).

<br>

---

<div align="center">

<sub>Made with 💜 by <a href="https://github.com/rehfofazap">@rehfofazap</a></sub>

<sub>UI/UX Pro Max skill by <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill">Next Level Builder</a> • Gallery idea inspired by <a href="https://github.com/guanmo-ai/ui-moments">ui-moments</a></sub>

<sub>If it helped, leave a ⭐</sub>

</div>
