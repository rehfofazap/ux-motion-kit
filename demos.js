/*
 * demos.js: a lista de componentes da galeria.
 *
 * Pra adicionar um:
 *   1. copie demos/_template pra demos/<id>
 *   2. coloque ele aqui com o mesmo id
 *
 * Campos:
 *   id        nome da pasta em demos/
 *   title     nome do componente
 *   category  uma das CATEGORIES
 *   tags      técnicas usadas
 *   level     1 fácil · 2 médio · 3 difícil
 *   pt / en   { summary, steps: [passos] } (textos que aparecem na galeria)
 *
 * O prompt pra IA é montado no prompt.js.
 */

window.CATEGORIES = ["Controls", "Overlays", "Visual", "Gestures", "Feedback", "Inputs", "Loaders"];

window.DEMOS = [
  {
    id: "liquid-switch",
    title: "Liquid Switch",
    category: "Controls",
    tags: ["clip-path", "keyframes", "role=switch"],
    level: 1,
    pt: {
      summary: "Switch em que a cor se espalha como tinta e o knob estica no caminho.",
      steps: [
        "É um button com role=\"switch\" e aria-checked, então o leitor de tela entende que é liga/desliga.",
        "A cor de fundo é um ::before com clip-path: circle(). Ligou, o círculo cresce até cobrir tudo.",
        "O knob anda com transform e roda um keyframe que alarga e volta. É daí que vem o efeito de esticar.",
        "Com prefers-reduced-motion ligado, troca na hora, sem animação.",
      ],
    },
    en: {
      summary: "A switch where the color spreads like ink and the knob stretches on the way.",
      steps: [
        "It's a button with role=\"switch\" and aria-checked, so screen readers know it's on/off.",
        "The background is a ::before with clip-path: circle(). When on, the circle grows to cover everything.",
        "The knob moves with transform and runs a keyframe that widens it and back. That's the stretch.",
        "With prefers-reduced-motion it just swaps, no animation.",
      ],
    },
  },
  {
    id: "hold-to-confirm",
    title: "Hold to Confirm",
    category: "Controls",
    tags: ["pointer events", "requestAnimationFrame", "keyboard"],
    level: 2,
    pt: {
      summary: "Pra ação perigosa: só confirma se segurar o botão até a barra encher.",
      steps: [
        "pointerdown começa a encher, pointerup cancela. Funciona com mouse, toque e caneta.",
        "O progresso é contado pelo tempo real dentro do requestAnimationFrame, então não muda com o FPS.",
        "Soltou antes? A barra volta suave em vez de pular.",
        "No teclado é só segurar Espaço ou Enter. Quando completa, o aria-live avisa.",
      ],
    },
    en: {
      summary: "For dangerous actions: it only confirms if you hold the button until the bar fills.",
      steps: [
        "pointerdown starts filling, pointerup cancels. Works with mouse, touch and pen.",
        "Progress is counted from real time inside requestAnimationFrame, so FPS doesn't change it.",
        "Let go early and the bar drains back smoothly instead of jumping.",
        "On the keyboard just hold Space or Enter. When it completes, aria-live announces it.",
      ],
    },
  },
  {
    id: "magnetic-grid",
    title: "Magnetic Grid",
    category: "Visual",
    tags: ["canvas", "lerp", "devicePixelRatio"],
    level: 2,
    pt: {
      summary: "Grid de pontos que foge e cresce perto do cursor.",
      steps: [
        "Tudo é desenhado num <canvas>, bem mais leve que centenas de divs.",
        "Cada ponto tem uma posição de descanso. Perto do cursor ele é empurrado pro lado contrário, mais forte quanto mais perto.",
        "A posição vai atrás do alvo com lerp (x += (alvo - x) * 0.15), o que deixa o movimento macio.",
        "O canvas usa o devicePixelRatio pra ficar nítido em tela de alta resolução.",
      ],
    },
    en: {
      summary: "A dot grid that runs away and grows near the cursor.",
      steps: [
        "Everything is drawn on a <canvas>, much lighter than hundreds of divs.",
        "Each dot has a rest position. Near the cursor it's pushed the other way, harder the closer it is.",
        "The position chases the target with lerp (x += (target - x) * 0.15), which makes the motion smooth.",
        "The canvas uses devicePixelRatio to stay sharp on high-res screens.",
      ],
    },
  },
  {
    id: "swipe-to-confirm",
    title: "Swipe to Confirm",
    category: "Gestures",
    tags: ["setPointerCapture", "drag", "spring"],
    level: 2,
    pt: {
      summary: "Arrasta o handle até o fim pra confirmar. Soltou antes, ele volta tipo mola.",
      steps: [
        "setPointerCapture faz o drag continuar mesmo se o dedo sair da barra.",
        "O handle fica preso entre o começo e o fim do track, e o texto some conforme você arrasta.",
        "Passou de 90%? Confirma. Se não, volta com um cubic-bezier que passa do ponto, dando o efeito de mola.",
        "Pelo teclado, Enter confirma, porque nem todo mundo consegue arrastar.",
      ],
    },
    en: {
      summary: "Drag the handle to the end to confirm. Let go early and it springs back.",
      steps: [
        "setPointerCapture keeps the drag going even if the finger leaves the bar.",
        "The handle is clamped between the start and end of the track, and the label fades as you drag.",
        "Past 90%? Confirm. Otherwise it goes back with an overshooting cubic-bezier, which gives the spring.",
        "From the keyboard, Enter confirms, because not everyone can drag.",
      ],
    },
  },
  {
    id: "copy-button",
    title: "Copy Button",
    category: "Feedback",
    tags: ["Clipboard API", "SVG", "aria-live"],
    level: 1,
    pt: {
      summary: "Copia o texto e mostra na hora que deu certo: o ícone vira check e sobe um tooltip.",
      steps: [
        "navigator.clipboard.writeText copia. Se não der (site sem https), usa um textarea escondido.",
        "Os dois ícones ficam no mesmo lugar e a classe .ok troca qual aparece, com scale e opacity.",
        "O tooltip \"Copiado!\" sobe e some, e o risco do check é desenhado com stroke-dashoffset.",
        "Um aria-live avisa quem usa leitor de tela. Depois de 1,6 s volta ao normal.",
      ],
    },
    en: {
      summary: "Copies the text and shows it worked right away: the icon turns into a check and a tooltip pops up.",
      steps: [
        "navigator.clipboard.writeText does the copy. If it can't (no https), it falls back to a hidden textarea.",
        "Both icons sit in the same spot and the .ok class swaps which one shows, with scale and opacity.",
        "The \"Copied!\" tooltip rises and fades, and the check stroke is drawn with stroke-dashoffset.",
        "An aria-live region tells screen reader users. After 1.6 s it resets.",
      ],
    },
  },
  {
    id: "star-rating",
    title: "Star Rating",
    category: "Inputs",
    tags: ["radio", "fieldset", "particles"],
    level: 2,
    pt: {
      summary: "Nota de 1 a 5 com preview no hover e faísca quando escolhe.",
      steps: [
        "Por baixo são input type=radio de verdade, então funciona em form e com as setas do teclado sem JS a mais.",
        "No hover acendem as estrelas até ali. Tirou o mouse, volta pra nota escolhida.",
        "Ao escolher, a estrela pula e solta 8 faíscas que voam em círculo e se apagam sozinhas.",
        "Do lado aparece a nota em palavra (Ruim … Incrível).",
      ],
    },
    en: {
      summary: "1 to 5 rating with a hover preview and sparks when you pick.",
      steps: [
        "Underneath are real input type=radio, so it works in forms and with arrow keys with no extra JS.",
        "On hover the stars light up to that point. Move away and it goes back to the chosen rating.",
        "When you pick, the star jumps and throws 8 sparks in a circle that remove themselves.",
        "The rating shows up as a word next to it (Bad … Amazing).",
      ],
    },
  },
  {
    id: "wave-loader",
    title: "Wave Loader",
    category: "Loaders",
    tags: ["CSS variables", "animation-delay", "export"],
    level: 1,
    pt: {
      summary: "Barras subindo em onda. Dá pra mudar quantidade, velocidade e cor e copiar o HTML pronto.",
      steps: [
        "Toda barra usa o mesmo keyframe, só que com animation-delay diferente. É isso que forma a onda.",
        "Quantidade, velocidade e cor são variáveis CSS (--vel, --cor), então os controles só mexem nelas.",
        "O botão \"Copiar HTML\" gera um trecho que funciona sozinho, já com os seus valores.",
        "role=\"status\" com um texto escondido avisa \"Carregando\" pro leitor de tela.",
      ],
    },
    en: {
      summary: "Bars rising in a wave. Change count, speed and color, then copy the ready HTML.",
      steps: [
        "Every bar uses the same keyframe with a different animation-delay. That's what makes the wave.",
        "Count, speed and color are CSS variables (--vel, --cor), so the controls only touch those.",
        "The \"Copy HTML\" button builds a standalone snippet with your values already in.",
        "role=\"status\" with hidden text says \"Loading\" to screen readers.",
      ],
    },
  },

  // ---------- Controls ----------
  {
    id: "segmented-control",
    title: "Segmented Control",
    category: "Controls",
    tags: ["role=radiogroup", "offsetLeft", "roving tabindex"],
    level: 1,
    pt: {
      summary: "Abas em formato de pílula: o fundo desliza até a opção escolhida.",
      steps: [
        "É um radiogroup: cada botão tem role=\"radio\" e aria-checked.",
        "A pílula é um span só. O JS mede o botão escolhido (offsetLeft e offsetWidth) e passa pras variáveis --x e --w.",
        "A transição tem um cubic-bezier que passa um pouco do ponto, por isso parece que quica.",
        "Setas trocam a opção e só o botão escolhido entra no Tab (roving tabindex).",
      ],
    },
    en: {
      summary: "Pill-shaped tabs: the background slides to the chosen option.",
      steps: [
        "It's a radiogroup: each button has role=\"radio\" and aria-checked.",
        "The pill is a single span. JS measures the chosen button (offsetLeft and offsetWidth) and passes it to --x and --w.",
        "The transition uses a slightly overshooting cubic-bezier, so it feels like a bounce.",
        "Arrow keys change the option and only the chosen button is in the Tab order (roving tabindex).",
      ],
    },
  },
  {
    id: "theme-toggle",
    title: "Theme Toggle",
    category: "Controls",
    tags: ["SVG mask", "aria-pressed", "transition"],
    level: 2,
    pt: {
      summary: "Botão de tema em que o sol vira lua, e a página toda troca de cor junto.",
      steps: [
        "Sol e lua são o mesmo SVG. A lua é o círculo com uma \"mordida\" de máscara por cima.",
        "No claro, a mordida sai de cima, o círculo diminui e os raios giram pra dentro da tela.",
        "As cores da página são variáveis CSS no body, então trocar uma classe muda tudo com transição.",
        "O botão usa aria-pressed pra dizer se o tema claro está ligado.",
      ],
    },
    en: {
      summary: "A theme button where the sun turns into a moon and the whole page changes color with it.",
      steps: [
        "Sun and moon are the same SVG. The moon is the circle with a mask \"bite\" on top.",
        "In light mode the bite moves away, the circle shrinks and the rays spin in.",
        "Page colors are CSS variables on body, so toggling one class changes everything with a transition.",
        "The button uses aria-pressed to say whether light theme is on.",
      ],
    },
  },

  // ---------- Visual ----------
  {
    id: "tilt-card",
    title: "Tilt Card",
    category: "Visual",
    tags: ["perspective", "rotateX/Y", "translateZ"],
    level: 2,
    pt: {
      summary: "Card 3D que inclina na direção do mouse, com um brilho que acompanha.",
      steps: [
        "O body tem perspective, então rotateX e rotateY no card dão profundidade de verdade.",
        "A posição do mouse dentro do card (0 a 1) vira o ângulo, até 14° pra cada lado.",
        "O brilho é um radial-gradient num ::after, centrado onde o mouse está.",
        "Título e selo têm translateZ, então parecem flutuar acima do card. Saiu o mouse, volta reto devagar.",
      ],
    },
    en: {
      summary: "A 3D card that tilts toward the mouse, with a glare that follows.",
      steps: [
        "body has perspective, so rotateX and rotateY on the card give real depth.",
        "The mouse position inside the card (0 to 1) becomes the angle, up to 14° each way.",
        "The glare is a radial-gradient on ::after, centered where the mouse is.",
        "Title and badge use translateZ, so they seem to float above the card. When the mouse leaves, it eases back flat.",
      ],
    },
  },
  {
    id: "spotlight-card",
    title: "Spotlight Card",
    category: "Visual",
    tags: ["radial-gradient", "CSS variables", "border trick"],
    level: 1,
    pt: {
      summary: "Cards com uma luz na borda que segue o mouse e passa de um card pro outro.",
      steps: [
        "Cada card tem 1px de padding e um fundo em radial-gradient. O miolo tapa o centro, então a luz só aparece na borda.",
        "Um listener só no documento manda pra cada card a posição do mouse relativa a ele (--x e --y).",
        "Por isso a luz continua andando quando o mouse passa no espaço entre os cards.",
        "Não precisa de canvas nem de biblioteca, é só gradiente.",
      ],
    },
    en: {
      summary: "Cards with a light on the border that follows the mouse and flows from one card to the next.",
      steps: [
        "Each card has 1px padding and a radial-gradient background. The inner box covers the middle, so the light only shows on the border.",
        "A single listener on the document gives each card the mouse position relative to it (--x and --y).",
        "That's why the light keeps moving when the mouse is in the gap between cards.",
        "No canvas or library needed, it's just gradients.",
      ],
    },
  },
  {
    id: "text-scramble",
    title: "Text Scramble",
    category: "Visual",
    tags: ["requestAnimationFrame", "random", "a11y"],
    level: 2,
    pt: {
      summary: "Título que embaralha as letras e vai revelando a próxima frase.",
      steps: [
        "Cada letra sorteia um quadro de início e de fim. Entre eles, mostra um símbolo aleatório.",
        "Como cada letra resolve num tempo diferente, o texto se monta de forma irregular.",
        "O leitor de tela lê um span escondido com a frase final, nunca o embaralhado.",
        "Com prefers-reduced-motion, a frase só troca, sem embaralhar.",
      ],
    },
    en: {
      summary: "A heading that scrambles its letters while revealing the next phrase.",
      steps: [
        "Each letter picks a random start and end frame. In between, it shows a random symbol.",
        "Since each letter resolves at a different time, the text assembles unevenly.",
        "Screen readers read a hidden span with the final phrase, never the scramble.",
        "With prefers-reduced-motion the phrase just swaps, no scrambling.",
      ],
    },
  },

  // ---------- Gestures ----------
  {
    id: "swipe-cards",
    title: "Swipe Cards",
    category: "Gestures",
    tags: ["pointer events", "drag", "stack"],
    level: 2,
    pt: {
      summary: "Pilha de cards pra arrastar pro lado: direita curte, esquerda passa.",
      steps: [
        "Só o card de cima aceita drag. Ele gira conforme arrasta (rotate = distância / 12).",
        "Os selos CURTI e PASSO aparecem com opacity proporcional à distância.",
        "Passou de 90px, o card voa pra fora. Se não, volta pro lugar com transição.",
        "Os de trás usam --n pra ficar menores e mais baixos, e sobem quando o de cima sai. Os botões ✕ e ♥ fazem o mesmo pelo teclado.",
      ],
    },
    en: {
      summary: "A stack of cards to drag sideways: right likes, left skips.",
      steps: [
        "Only the top card is draggable. It rotates as you drag (rotate = distance / 12).",
        "The LIKE and NOPE stamps fade in proportional to the distance.",
        "Past 90px the card flies off. Otherwise it goes back with a transition.",
        "Cards behind use --n to be smaller and lower, and move up when the top one leaves. The ✕ and ♥ buttons do the same from the keyboard.",
      ],
    },
  },
  {
    id: "sortable-list",
    title: "Sortable List",
    category: "Gestures",
    tags: ["FLIP", "Web Animations API", "keyboard"],
    level: 3,
    pt: {
      summary: "Lista que reordena arrastando, com os outros itens abrindo espaço suave.",
      steps: [
        "Arrasta pela alça ⠿. Quando o item passa do meio do vizinho, eles trocam de lugar no DOM.",
        "A troca usa FLIP: guarda a posição antiga, muda o DOM e anima da posição velha pra nova com element.animate().",
        "Depois da troca o ponto de partida do drag é corrigido, senão o item daria um pulo.",
        "Pelo teclado: Espaço pega o item, setas movem e Espaço solta. Cada passo é anunciado no aria-live.",
      ],
    },
    en: {
      summary: "A list you reorder by dragging, with the other items smoothly making room.",
      steps: [
        "Drag by the ⠿ handle. When the item passes a neighbor's middle, they swap places in the DOM.",
        "The swap uses FLIP: record the old position, change the DOM, then animate from old to new with element.animate().",
        "After a swap the drag starting point is corrected, otherwise the item would jump.",
        "Keyboard: Space grabs the item, arrows move it and Space drops it. Each step is announced via aria-live.",
      ],
    },
  },

  // ---------- Feedback ----------
  {
    id: "heart-like",
    title: "Heart Like",
    category: "Feedback",
    tags: ["keyframes", "particles", "aria-pressed"],
    level: 1,
    pt: {
      summary: "Botão de curtir com coração que pula, anel que abre, confete e contador que rola.",
      steps: [
        "São três camadas: o coração faz scale com mola, um anel cresce e some, e 10 bolinhas voam em círculo.",
        "As bolinhas usam a mesma animação com ângulos diferentes (--a) e se removem no animationend.",
        "O número novo entra por baixo e o velho sai por cima, como um odômetro.",
        "aria-pressed diz se está curtido, e o aria-label traz o total.",
      ],
    },
    en: {
      summary: "A like button with a popping heart, an expanding ring, confetti and a rolling counter.",
      steps: [
        "Three layers: the heart scales with a spring, a ring grows and fades, and 10 dots fly out in a circle.",
        "The dots share one animation with different angles (--a) and remove themselves on animationend.",
        "The new number comes in from below and the old one leaves upward, like an odometer.",
        "aria-pressed says whether it's liked, and aria-label carries the count.",
      ],
    },
  },
  {
    id: "toast-stack",
    title: "Toast Stack",
    category: "Feedback",
    tags: ["stacking", "aria-live", "animation-play-state"],
    level: 2,
    pt: {
      summary: "Notificações empilhadas no canto que abrem em lista quando passa o mouse.",
      steps: [
        "Cada toast tem --i (0 é o mais novo). Fechados, os de trás ficam menores e meio transparentes.",
        "No hover ou foco, a pilha abre e cada toast sobe a altura dele vezes --i.",
        "A barrinha embaixo é o tempo. Ela pausa no hover (animation-play-state) e fecha o toast quando termina.",
        "No máximo 3 ao mesmo tempo. A região tem aria-live, então o leitor de tela lê cada aviso.",
      ],
    },
    en: {
      summary: "Stacked notifications in the corner that fan out into a list on hover.",
      steps: [
        "Each toast has --i (0 is the newest). Collapsed, older ones are smaller and semi-transparent.",
        "On hover or focus the stack opens and each toast moves up its own height times --i.",
        "The little bar at the bottom is the timer. It pauses on hover (animation-play-state) and closes the toast when done.",
        "At most 3 at once. The region has aria-live, so screen readers read each notice.",
      ],
    },
  },
  {
    id: "ripple-button",
    title: "Ripple Button",
    category: "Feedback",
    tags: ["pointerdown", "Math.hypot", "keyframes"],
    level: 1,
    pt: {
      summary: "Botão com onda que nasce exatamente onde você clicou.",
      steps: [
        "No pointerdown, um span redondo é criado no ponto do clique.",
        "O raio é a distância até o canto mais longe (Math.hypot), então a onda sempre cobre o botão todo.",
        "Ele cresce com scale e some com opacity, e se remove sozinho no fim.",
        "Pelo teclado (Enter ou Espaço) a onda sai do centro.",
      ],
    },
    en: {
      summary: "A button with a ripple that starts exactly where you clicked.",
      steps: [
        "On pointerdown, a round span is created at the click point.",
        "The radius is the distance to the farthest corner (Math.hypot), so the ripple always covers the whole button.",
        "It grows with scale, fades with opacity and removes itself at the end.",
        "From the keyboard (Enter or Space) the ripple starts at the center.",
      ],
    },
  },

  // ---------- Inputs ----------
  {
    id: "otp-input",
    title: "OTP Input",
    category: "Inputs",
    tags: ["paste", "inputmode", "one-time-code"],
    level: 2,
    pt: {
      summary: "Campo de código de 6 dígitos que pula sozinho, aceita colar e mostra se acertou.",
      steps: [
        "São 6 inputs. Digitou, vai pro próximo. Backspace numa caixa vazia volta pra anterior.",
        "Colar o código inteiro em qualquer caixa espalha os dígitos por todas.",
        "inputmode=\"numeric\" abre o teclado de números no celular, e autocomplete=\"one-time-code\" deixa o sistema sugerir o código do SMS.",
        "Certo: uma onda verde passa pelas caixas. Errado: chacoalha e limpa.",
      ],
    },
    en: {
      summary: "A 6-digit code field that auto-advances, accepts paste and shows if you got it right.",
      steps: [
        "It's 6 inputs. Type a digit and it moves to the next. Backspace on an empty box goes back.",
        "Pasting the whole code into any box spreads the digits across all of them.",
        "inputmode=\"numeric\" opens the number pad on phones, and autocomplete=\"one-time-code\" lets the OS suggest the SMS code.",
        "Right: a green wave runs across the boxes. Wrong: it shakes and clears.",
      ],
    },
  },
  {
    id: "floating-input",
    title: "Floating Label Input",
    category: "Inputs",
    tags: [":placeholder-shown", "aria-invalid", "validation"],
    level: 1,
    pt: {
      summary: "Input com label que sobe quando você foca, linha que cresce do meio e validação de e-mail.",
      steps: [
        "O truque é placeholder=\" \": com ele, :placeholder-shown diz se o campo está vazio, sem JS.",
        "Focado ou preenchido, o label sobe e diminui com transform.",
        "O e-mail só é validado quando sai do campo, pra não ficar reclamando enquanto a pessoa digita.",
        "Com erro: borda vermelha, chacoalhada, aria-invalid e mensagem ligada por aria-describedby.",
      ],
    },
    en: {
      summary: "An input whose label floats up on focus, with an underline growing from the center and email validation.",
      steps: [
        "The trick is placeholder=\" \": with it, :placeholder-shown tells if the field is empty, no JS.",
        "When focused or filled, the label moves up and shrinks with transform.",
        "Email is only validated on blur, so it doesn't nag while the person types.",
        "On error: red border, a shake, aria-invalid and a message linked with aria-describedby.",
      ],
    },
  },

  // ---------- Loaders ----------
  {
    id: "skeleton-loader",
    title: "Skeleton Loader",
    category: "Loaders",
    tags: ["background-position", "aria-busy", "shimmer"],
    level: 1,
    pt: {
      summary: "Esqueleto do card com brilho passando enquanto carrega, e depois o conteúdo entra.",
      steps: [
        "Cada \"osso\" tem um gradiente 3x mais largo que ele, e o brilho é só o background-position andando.",
        "O esqueleto tem o mesmo formato do conteúdo real, então nada pula quando carrega.",
        "aria-busy=\"true\" avisa o leitor de tela que ainda está carregando.",
        "Quando termina, o conteúdo real aparece com fade por cima.",
      ],
    },
    en: {
      summary: "A card skeleton with a shimmer while loading, then the content fades in.",
      steps: [
        "Each \"bone\" has a gradient 3x wider than itself, and the shimmer is just background-position moving.",
        "The skeleton has the same shape as the real content, so nothing jumps when it loads.",
        "aria-busy=\"true\" tells screen readers it's still loading.",
        "When done, the real content fades in on top.",
      ],
    },
  },
  {
    id: "progress-ring",
    title: "Progress Ring",
    category: "Loaders",
    tags: ["SVG", "pathLength", "role=progressbar"],
    level: 2,
    pt: {
      summary: "Anel de progresso com gradiente e número que conta junto.",
      steps: [
        "O anel é um <circle> com stroke-dasharray. pathLength=\"100\" faz o traço ir de 0 a 100, igual porcentagem.",
        "O progresso é só stroke-dashoffset: calc(100 - var(--p)), com transição.",
        "O número conta com requestAnimationFrame na mesma duração, então os dois andam juntos.",
        "role=\"progressbar\" com aria-valuenow diz o valor pro leitor de tela.",
      ],
    },
    en: {
      summary: "A progress ring with a gradient and a number that counts along.",
      steps: [
        "The ring is a <circle> with stroke-dasharray. pathLength=\"100\" makes the stroke go from 0 to 100, like a percentage.",
        "Progress is just stroke-dashoffset: calc(100 - var(--p)), with a transition.",
        "The number counts with requestAnimationFrame over the same duration, so both move together.",
        "role=\"progressbar\" with aria-valuenow tells screen readers the value.",
      ],
    },
  },
  {
    id: "typing-indicator",
    title: "Typing Indicator",
    category: "Loaders",
    tags: ["keyframes", "animation-delay", "role=log"],
    level: 1,
    pt: {
      summary: "Os três pontinhos de \"digitando…\" num chat que vai trocando mensagens sozinho.",
      steps: [
        "Os 3 pontos usam a mesma animação de pulo, cada um com animation-delay um pouco maior.",
        "Quanto maior a frase, mais tempo os pontos ficam na tela antes da mensagem entrar.",
        "O indicador sai encolhendo e a bolha nova entra crescendo a partir do canto de onde ela \"sai\".",
        "O leitor de tela ouve \"digitando\" uma vez só. Com movimento reduzido, os pontos só piscam, sem pular.",
      ],
    },
    en: {
      summary: "The three \"typing…\" dots in a chat that keeps exchanging messages on its own.",
      steps: [
        "All 3 dots share one bounce animation, each with a slightly larger animation-delay.",
        "The longer the message, the longer the dots stay before the message appears.",
        "The indicator shrinks out and the new bubble grows in from the corner it \"comes\" from.",
        "Screen readers hear \"typing\" only once. With reduced motion the dots just fade, no bounce.",
      ],
    },
  },

  // ---------- Overlays ----------
  {
    id: "modal-dialog",
    title: "Modal Dialog",
    category: "Overlays",
    tags: ["<dialog>", "showModal", "::backdrop"],
    level: 1,
    pt: {
      summary: "Janela de confirmação que entra crescendo, sai animada e balança se você clicar fora.",
      steps: [
        "Usa o <dialog> do navegador com showModal(): ele já prende o foco, fecha no Esc e trava a página de trás.",
        "A entrada é um keyframe de scale e opacidade. O ::backdrop escurece e desfoca o fundo.",
        "Pra sair animado, coloca a classe .closing, espera o animationend e só então chama close().",
        "É uma ação perigosa, então clicar fora não fecha: a caixa balança pra mostrar que precisa escolher.",
      ],
    },
    en: {
      summary: "A confirmation dialog that grows in, animates out and nudges if you click outside.",
      steps: [
        "It's the browser's <dialog> with showModal(): it traps focus, closes on Esc and locks the page behind.",
        "The entrance is a scale + opacity keyframe. ::backdrop darkens and blurs the background.",
        "To animate out, it adds .closing, waits for animationend and only then calls close().",
        "It's a destructive action, so clicking outside doesn't close it: the box nudges to ask for a choice.",
      ],
    },
  },
  {
    id: "bottom-sheet",
    title: "Bottom Sheet",
    category: "Overlays",
    tags: ["pointer events", "velocity", "rubber band"],
    level: 3,
    pt: {
      summary: "Painel que sobe de baixo, segue o dedo e fecha se você puxar pra baixo ou jogar rápido.",
      steps: [
        "A posição é uma variável --y no transform. Arrastando, a transição desliga pra seguir o dedo sem atraso.",
        "Puxar pra cima resiste (o movimento é multiplicado por 0.2), igual ao efeito elástico do iPhone.",
        "Ao soltar, mede a velocidade: fecha se passou de 1/3 da altura ou se foi um movimento rápido pra baixo.",
        "Tem role=\"dialog\", Esc fecha, o Tab fica preso dentro e o foco volta pro botão que abriu.",
      ],
    },
    en: {
      summary: "A panel that slides up, follows your finger and closes if you pull it down or flick it.",
      steps: [
        "Position is a --y variable in the transform. While dragging, the transition is off so it tracks 1:1.",
        "Pulling up resists (movement times 0.2), like the iOS rubber band.",
        "On release it checks velocity: closes past 1/3 of its height or on a fast flick down.",
        "It has role=\"dialog\", Esc closes it, Tab is trapped inside and focus returns to the opener.",
      ],
    },
  },
  {
    id: "tooltip",
    title: "Tooltip",
    category: "Overlays",
    tags: ["role=tooltip", "delay", "transform-origin"],
    level: 2,
    pt: {
      summary: "Tooltips que esperam um pouco no primeiro hover, mas pulam na hora de um botão pro outro.",
      steps: [
        "O primeiro tooltip espera 400 ms, pra não piscar quando o mouse só passa por cima.",
        "Depois que um abriu, os vizinhos aparecem na hora e sem animação. Parece que o tooltip anda junto.",
        "Ele cresce a partir da ponta que aponta pro botão (transform-origin), não do meio.",
        "Pelo teclado aparece na hora, Esc esconde, e o botão sem texto usa aria-label e aria-describedby.",
      ],
    },
    en: {
      summary: "Tooltips that wait a bit on first hover, then jump instantly from one button to the next.",
      steps: [
        "The first tooltip waits 400 ms, so it doesn't flash when the mouse just passes by.",
        "Once one is open, neighbors show instantly with no animation. It feels like the tooltip follows you.",
        "It scales from the edge pointing at the button (transform-origin), not from the center.",
        "On keyboard focus it shows right away, Esc hides it, and icon buttons use aria-label and aria-describedby.",
      ],
    },
  },
  {
    id: "dropdown-menu",
    title: "Dropdown Menu",
    category: "Overlays",
    tags: ["role=menu", "roving focus", "typeahead"],
    level: 2,
    pt: {
      summary: "Menu de ações que abre crescendo a partir do botão, com teclado completo.",
      steps: [
        "O menu cresce de cima pra baixo (transform-origin: top left), saindo do botão que abriu.",
        "Setas, Home e End andam pelos itens. Digitar uma letra pula pro item que começa com ela.",
        "Passar o mouse move o foco junto, então mouse e teclado nunca destacam dois itens ao mesmo tempo.",
        "Esc fecha e devolve o foco pro botão. Clique fora fecha sem roubar o foco.",
      ],
    },
    en: {
      summary: "An actions menu that grows from its button, with full keyboard support.",
      steps: [
        "The menu scales from the top (transform-origin: top left), coming out of the button.",
        "Arrows, Home and End move through items. Typing a letter jumps to the item starting with it.",
        "Hovering moves focus too, so mouse and keyboard never highlight two items at once.",
        "Esc closes and returns focus to the button. Clicking outside closes without stealing focus.",
      ],
    },
  },
  {
    id: "command-palette",
    title: "Command Palette",
    category: "Overlays",
    tags: ["Ctrl+K", "combobox", "aria-activedescendant"],
    level: 3,
    pt: {
      summary: "Busca de comandos com Ctrl+K: filtra enquanto digita e o destaque desliza entre as opções.",
      steps: [
        "Ctrl+K (ou Cmd+K) abre de qualquer lugar. É um <dialog>, então o resto da página fica travado.",
        "Filtra ignorando acento e pinta as letras que bateram com a busca.",
        "O foco fica sempre no input. As setas só mudam o aria-activedescendant, como num combobox.",
        "O destaque é um elemento só que anda com transform até a opção ativa, em vez de piscar de uma pra outra.",
      ],
    },
    en: {
      summary: "A Ctrl+K command search: filters as you type and the highlight slides between options.",
      steps: [
        "Ctrl+K (or Cmd+K) opens it from anywhere. It's a <dialog>, so the rest of the page is locked.",
        "It filters ignoring accents and highlights the matching letters.",
        "Focus stays in the input. Arrows only change aria-activedescendant, like a combobox.",
        "The highlight is one element that moves with transform to the active option instead of jumping.",
      ],
    },
  },

  // ---------- novos em categorias que já existiam ----------
  {
    id: "accordion",
    title: "Accordion",
    category: "Controls",
    tags: ["grid-template-rows", "inert", "aria-expanded"],
    level: 1,
    pt: {
      summary: "Perguntas que abrem e fecham com altura animada, sem saber o tamanho do conteúdo.",
      steps: [
        "O truque da altura: o painel é um grid com grid-template-rows de 0fr pra 1fr. Anima sem medir nada.",
        "O \"+\" vira \"−\" girando a barra vertical até ficar deitada em cima da outra.",
        "O texto entra com um pequeno atraso e fade, depois que o espaço já começou a abrir.",
        "Painel fechado fica inert (sai do Tab e do leitor de tela). Botões com aria-expanded e setas pra navegar.",
      ],
    },
    en: {
      summary: "Questions that open and close with animated height, without knowing the content size.",
      steps: [
        "The height trick: the panel is a grid going from grid-template-rows 0fr to 1fr. No measuring.",
        "The \"+\" becomes \"−\" by rotating the vertical bar until it lies on top of the other.",
        "The text fades in with a small delay, after the space starts opening.",
        "Closed panels are inert (out of Tab and screen readers). Buttons have aria-expanded, arrows navigate.",
      ],
    },
  },
  {
    id: "number-ticker",
    title: "Number Ticker",
    category: "Visual",
    tags: ["translateY", "tabular-nums", "toLocaleString"],
    level: 2,
    pt: {
      summary: "Número em que cada dígito rola como um contador mecânico, da direita pra esquerda.",
      steps: [
        "Cada dígito é uma janela de 1em com a coluna 0 a 9 dentro. Mudar o número é só translateY(-n em).",
        "Os dígitos que já existem são reaproveitados, então eles rolam em vez de serem recriados.",
        "O da direita mexe primeiro (transition-delay maior pra esquerda), como um odômetro.",
        "tabular-nums deixa todo número com a mesma largura, então nada treme. O leitor de tela ouve só o valor final.",
      ],
    },
    en: {
      summary: "A number where each digit rolls like a mechanical counter, right to left.",
      steps: [
        "Each digit is a 1em window with a 0-9 column inside. Changing it is just translateY(-n em).",
        "Existing digits are reused, so they roll instead of being recreated.",
        "The rightmost moves first (bigger transition-delay to the left), like an odometer.",
        "tabular-nums makes every digit the same width, so nothing jitters. Screen readers hear only the final value.",
      ],
    },
  },
  {
    id: "marquee",
    title: "Marquee",
    category: "Visual",
    tags: ["infinite loop", "mask-image", "pause"],
    level: 1,
    pt: {
      summary: "Faixa de logos rodando sem parar, em duas linhas pra lados opostos.",
      steps: [
        "O conteúdo aparece 2 vezes seguidas. A faixa anda até -50% (uma cópia) e recomeça sem dar pra ver o pulo.",
        "mask-image com gradiente apaga as bordas, então os logos surgem e somem suave.",
        "Para no hover e tem botão de pausa, porque animação infinita precisa de um jeito de parar (WCAG 2.2.2).",
        "A cópia tem aria-hidden pra não ler tudo 2 vezes. Com movimento reduzido vira uma faixa que rola na mão.",
      ],
    },
    en: {
      summary: "A strip of logos looping forever, in two rows going opposite ways.",
      steps: [
        "The content appears twice in a row. The strip moves to -50% (one copy) and restarts with no visible jump.",
        "A gradient mask-image fades the edges, so logos appear and disappear softly.",
        "It pauses on hover and has a pause button, since infinite motion needs a way to stop (WCAG 2.2.2).",
        "The copy is aria-hidden so it isn't read twice. With reduced motion it becomes a scrollable strip.",
      ],
    },
  },
  {
    id: "password-strength",
    title: "Password Strength",
    category: "Inputs",
    tags: ["stroke-dashoffset", "aria-live", "show/hide"],
    level: 2,
    pt: {
      summary: "Campo de senha com barra de força, regras que ganham check e olho pra mostrar a senha.",
      steps: [
        "A força é quantas regras passaram. As 4 barrinhas acendem uma atrás da outra, com a cor do nível.",
        "Cada regra cumprida ganha um check que se desenha (stroke-dashoffset indo pra 0).",
        "O olho mostra e esconde a senha. O risco por cima dele também se desenha, e o botão usa aria-pressed.",
        "O leitor de tela só ouve quando o nível muda (Fraca, Boa…), e não a cada tecla.",
      ],
    },
    en: {
      summary: "A password field with a strength bar, rules that get checked and an eye to reveal it.",
      steps: [
        "Strength is how many rules pass. The 4 bars light up one after another, in the level's color.",
        "Each rule met gets a check that draws itself (stroke-dashoffset going to 0).",
        "The eye shows and hides the password. Its slash also draws itself, and the button uses aria-pressed.",
        "Screen readers only hear when the level changes (Weak, Good…), not on every key.",
      ],
    },
  },
  {
    id: "quantity-stepper",
    title: "Quantity Stepper",
    category: "Inputs",
    tags: ["role=spinbutton", "hold to repeat", "rolling number"],
    level: 2,
    pt: {
      summary: "Botões de − e + com número que rola, segurar pra repetir e um tranco quando bate no limite.",
      steps: [
        "O número rola na direção da mudança: subiu, o novo vem de baixo; desceu, vem de cima.",
        "Segurar o botão repete, e cada repetição vem mais rápido (o intervalo cai 25% até 60 ms).",
        "No limite, em vez de nada acontecer, o controle dá um tranco pro lado do botão apertado.",
        "O número é um role=\"spinbutton\" com setas, Home e End. Os botões no limite ficam aria-disabled.",
      ],
    },
    en: {
      summary: "− and + buttons with a rolling number, hold to repeat and a bump when you hit the limit.",
      steps: [
        "The number rolls in the direction of change: up comes from below, down comes from above.",
        "Holding a button repeats, faster each time (the interval drops 25% down to 60 ms).",
        "At the limit, instead of nothing happening, the control bumps toward the pressed button.",
        "The number is a role=\"spinbutton\" with arrows, Home and End. Buttons at the limit are aria-disabled.",
      ],
    },
  },
];

// agrupa por categoria na galeria, mantendo a ordem dentro de cada uma
window.DEMOS.sort((a, b) => window.CATEGORIES.indexOf(a.category) - window.CATEGORIES.indexOf(b.category));
