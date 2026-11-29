/*
 * demos.js: a lista de componentes da galeria / the gallery's component list
 *
 * Pra adicionar um / to add one:
 *   1. copie demos/_modelo pra demos/<id>   (copy demos/_modelo to demos/<id>)
 *   2. coloque ele aqui com o mesmo id      (add it here with the same id)
 *
 * Campos / fields:
 *   id         nome da pasta em demos/ / folder name in demos/
 *   titulo     nome do componente (em inglês, como todo mundo chama) / component name
 *   categoria  uma das CATEGORIAS / one of CATEGORIAS
 *   tags       técnicas usadas / techniques used
 *   nivel      1 fácil · 2 médio · 3 difícil / 1 easy · 2 medium · 3 hard
 *   pt / en    { resumo, como: [passos] }
 *
 * O prompt pra IA é montado sozinho no prompt.js. / The AI prompt is built in prompt.js.
 */

window.CATEGORIAS = ["Controls", "Visual", "Gestures", "Feedback", "Inputs", "Loaders"];

window.DEMOS = [
  {
    id: "liquid-switch",
    titulo: "Liquid Switch",
    categoria: "Controls",
    tags: ["clip-path", "keyframes", "role=switch"],
    nivel: 1,
    pt: {
      resumo: "Switch em que a cor se espalha como tinta e o knob estica no caminho.",
      como: [
        "É um button com role=\"switch\" e aria-checked, então o leitor de tela entende que é liga/desliga.",
        "A cor de fundo é um ::before com clip-path: circle(). Ligou, o círculo cresce até cobrir tudo.",
        "O knob anda com transform e roda um keyframe que alarga e volta. É daí que vem o efeito de esticar.",
        "Com prefers-reduced-motion ligado, troca na hora, sem animação.",
      ],
    },
    en: {
      resumo: "A switch where the color spreads like ink and the knob stretches on the way.",
      como: [
        "It's a button with role=\"switch\" and aria-checked, so screen readers know it's on/off.",
        "The background is a ::before with clip-path: circle(). When on, the circle grows to cover everything.",
        "The knob moves with transform and runs a keyframe that widens it and back. That's the stretch.",
        "With prefers-reduced-motion it just swaps, no animation.",
      ],
    },
  },
  {
    id: "hold-to-confirm",
    titulo: "Hold to Confirm",
    categoria: "Controls",
    tags: ["pointer events", "requestAnimationFrame", "keyboard"],
    nivel: 2,
    pt: {
      resumo: "Pra ação perigosa: só confirma se segurar o botão até a barra encher.",
      como: [
        "pointerdown começa a encher, pointerup cancela. Funciona com mouse, toque e caneta.",
        "O progresso é contado pelo tempo real dentro do requestAnimationFrame, então não muda com o FPS.",
        "Soltou antes? A barra volta suave em vez de pular.",
        "No teclado é só segurar Espaço ou Enter. Quando completa, o aria-live avisa.",
      ],
    },
    en: {
      resumo: "For dangerous actions: it only confirms if you hold the button until the bar fills.",
      como: [
        "pointerdown starts filling, pointerup cancels. Works with mouse, touch and pen.",
        "Progress is counted from real time inside requestAnimationFrame, so FPS doesn't change it.",
        "Let go early and the bar drains back smoothly instead of jumping.",
        "On the keyboard just hold Space or Enter. When it completes, aria-live announces it.",
      ],
    },
  },
  {
    id: "magnetic-grid",
    titulo: "Magnetic Grid",
    categoria: "Visual",
    tags: ["canvas", "lerp", "devicePixelRatio"],
    nivel: 2,
    pt: {
      resumo: "Grid de pontos que foge e cresce perto do cursor.",
      como: [
        "Tudo é desenhado num <canvas>, bem mais leve que centenas de divs.",
        "Cada ponto tem uma posição de descanso. Perto do cursor ele é empurrado pro lado contrário, mais forte quanto mais perto.",
        "A posição vai atrás do alvo com lerp (x += (alvo - x) * 0.15), o que deixa o movimento macio.",
        "O canvas usa o devicePixelRatio pra ficar nítido em tela de alta resolução.",
      ],
    },
    en: {
      resumo: "A dot grid that runs away and grows near the cursor.",
      como: [
        "Everything is drawn on a <canvas>, much lighter than hundreds of divs.",
        "Each dot has a rest position. Near the cursor it's pushed the other way, harder the closer it is.",
        "The position chases the target with lerp (x += (target - x) * 0.15), which makes the motion smooth.",
        "The canvas uses devicePixelRatio to stay sharp on high-res screens.",
      ],
    },
  },
  {
    id: "swipe-to-confirm",
    titulo: "Swipe to Confirm",
    categoria: "Gestures",
    tags: ["setPointerCapture", "drag", "spring"],
    nivel: 2,
    pt: {
      resumo: "Arrasta o handle até o fim pra confirmar. Soltou antes, ele volta tipo mola.",
      como: [
        "setPointerCapture faz o drag continuar mesmo se o dedo sair da barra.",
        "O handle fica preso entre o começo e o fim do track, e o texto some conforme você arrasta.",
        "Passou de 90%? Confirma. Se não, volta com um cubic-bezier que passa do ponto, dando o efeito de mola.",
        "Pelo teclado, Enter confirma, porque nem todo mundo consegue arrastar.",
      ],
    },
    en: {
      resumo: "Drag the handle to the end to confirm. Let go early and it springs back.",
      como: [
        "setPointerCapture keeps the drag going even if the finger leaves the bar.",
        "The handle is clamped between the start and end of the track, and the label fades as you drag.",
        "Past 90%? Confirm. Otherwise it goes back with an overshooting cubic-bezier, which gives the spring.",
        "From the keyboard, Enter confirms, because not everyone can drag.",
      ],
    },
  },
  {
    id: "copy-button",
    titulo: "Copy Button",
    categoria: "Feedback",
    tags: ["Clipboard API", "SVG", "aria-live"],
    nivel: 1,
    pt: {
      resumo: "Copia o texto e mostra na hora que deu certo: o ícone vira check e sobe um tooltip.",
      como: [
        "navigator.clipboard.writeText copia. Se não der (site sem https), usa um textarea escondido.",
        "Os dois ícones ficam no mesmo lugar e a classe .ok troca qual aparece, com scale e opacity.",
        "O tooltip \"Copiado!\" sobe e some, e o risco do check é desenhado com stroke-dashoffset.",
        "Um aria-live avisa quem usa leitor de tela. Depois de 1,6 s volta ao normal.",
      ],
    },
    en: {
      resumo: "Copies the text and shows it worked right away: the icon turns into a check and a tooltip pops up.",
      como: [
        "navigator.clipboard.writeText does the copy. If it can't (no https), it falls back to a hidden textarea.",
        "Both icons sit in the same spot and the .ok class swaps which one shows, with scale and opacity.",
        "The \"Copied!\" tooltip rises and fades, and the check stroke is drawn with stroke-dashoffset.",
        "An aria-live region tells screen reader users. After 1.6 s it resets.",
      ],
    },
  },
  {
    id: "star-rating",
    titulo: "Star Rating",
    categoria: "Inputs",
    tags: ["radio", "fieldset", "particles"],
    nivel: 2,
    pt: {
      resumo: "Nota de 1 a 5 com preview no hover e faísca quando escolhe.",
      como: [
        "Por baixo são input type=radio de verdade, então funciona em form e com as setas do teclado sem JS a mais.",
        "No hover acendem as estrelas até ali. Tirou o mouse, volta pra nota escolhida.",
        "Ao escolher, a estrela pula e solta 8 faíscas que voam em círculo e se apagam sozinhas.",
        "Do lado aparece a nota em palavra (Ruim … Incrível).",
      ],
    },
    en: {
      resumo: "1 to 5 rating with a hover preview and sparks when you pick.",
      como: [
        "Underneath are real input type=radio, so it works in forms and with arrow keys with no extra JS.",
        "On hover the stars light up to that point. Move away and it goes back to the chosen rating.",
        "When you pick, the star jumps and throws 8 sparks in a circle that remove themselves.",
        "The rating shows up as a word next to it (Bad … Amazing).",
      ],
    },
  },
  {
    id: "wave-loader",
    titulo: "Wave Loader",
    categoria: "Loaders",
    tags: ["CSS variables", "animation-delay", "export"],
    nivel: 1,
    pt: {
      resumo: "Barras subindo em onda. Dá pra mudar quantidade, velocidade e cor e copiar o HTML pronto.",
      como: [
        "Toda barra usa o mesmo keyframe, só que com animation-delay diferente. É isso que forma a onda.",
        "Quantidade, velocidade e cor são variáveis CSS (--vel, --cor), então os controles só mexem nelas.",
        "O botão \"Copiar HTML\" gera um trecho que funciona sozinho, já com os seus valores.",
        "role=\"status\" com um texto escondido avisa \"Carregando\" pro leitor de tela.",
      ],
    },
    en: {
      resumo: "Bars rising in a wave. Change count, speed and color, then copy the ready HTML.",
      como: [
        "Every bar uses the same keyframe with a different animation-delay. That's what makes the wave.",
        "Count, speed and color are CSS variables (--vel, --cor), so the controls only touch those.",
        "The \"Copy HTML\" button builds a standalone snippet with your values already in.",
        "role=\"status\" with hidden text says \"Loading\" to screen readers.",
      ],
    },
  },
];
