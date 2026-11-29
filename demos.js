/*
 * demos.js — O CATÁLOGO da galeria / The gallery CATALOG
 *
 * PT: Cada objeto abaixo é um card da galeria. Para adicionar um demo novo:
 *     1) copie a pasta demos/_modelo para demos/<seu-id>
 *     2) adicione um objeto aqui com o mesmo "id"
 *     Os textos ficam em "pt" e "en"; a galeria escolhe pelo idioma ativo.
 *
 * EN: Each object below is one gallery card. To add a new demo:
 *     1) copy demos/_modelo to demos/<your-id>
 *     2) add an object here with the same "id"
 *     Texts live in "pt" and "en"; the gallery picks the active language.
 *
 * Campos / Fields:
 *   id         pasta em demos/ / folder inside demos/
 *   categoria  uma das chaves de CATEGORIAS / one of the CATEGORIAS keys
 *   tags       conceitos usados (não traduzidos) / techniques used (not translated)
 *   nivel      1 = simples, 2 = médio, 3 = avançado / 1 = easy, 2 = medium, 3 = advanced
 *   pt / en    { titulo, resumo, como: [passos], prompt }
 */

window.CATEGORIAS = {
  controles:    { pt: "Controles",        en: "Controls" },
  visual:       { pt: "Visual",           en: "Visual" },
  gestos:       { pt: "Gestos e física",  en: "Gestures & physics" },
  feedback:     { pt: "Feedback de ação", en: "Action feedback" },
  formularios:  { pt: "Formulários",      en: "Form inputs" },
  carregadores: { pt: "Carregadores",     en: "Loaders" },
};

window.DEMOS = [
  {
    id: "interruptor-liquido",
    categoria: "controles",
    tags: ["clip-path", "keyframes", "role=switch"],
    nivel: 1,
    pt: {
      titulo: "Interruptor Líquido",
      resumo: "Um switch em que a cor se espalha como tinta e a bolinha estica no caminho.",
      como: [
        "O botão usa role=\"switch\" e aria-checked, então leitores de tela entendem que é um liga/desliga.",
        "A cor de fundo é um ::before com clip-path: circle(). Ligado, o círculo cresce de 0 até cobrir tudo.",
        "A bolinha anda com transform e, ao mesmo tempo, roda uma animação que alarga e volta (efeito de 'esticar').",
        "Com prefers-reduced-motion, tudo vira troca instantânea.",
      ],
      prompt: "Crie um interruptor (switch) acessível em HTML/CSS/JS puro: role=switch com aria-checked; ao ligar, a cor de fundo se espalha a partir da bolinha usando clip-path circle(); a bolinha se move com transform e estica no meio do caminho com @keyframes; respeite prefers-reduced-motion.",
    },
    en: {
      titulo: "Liquid Switch",
      resumo: "A switch where the color spreads like ink and the knob stretches along the way.",
      como: [
        "The button uses role=\"switch\" and aria-checked, so screen readers announce it as an on/off control.",
        "The background color is a ::before with clip-path: circle(). When on, the circle grows from 0 to cover everything.",
        "The knob moves with transform while a keyframe animation widens and shrinks it (the 'stretch').",
        "With prefers-reduced-motion everything becomes an instant swap.",
      ],
      prompt: "Build an accessible toggle switch in plain HTML/CSS/JS: role=switch with aria-checked; when turned on, the background color spreads from the knob using clip-path circle(); the knob moves with transform and stretches mid-way with @keyframes; respect prefers-reduced-motion.",
    },
  },
  {
    id: "segure-confirmar",
    categoria: "controles",
    tags: ["pointer events", "requestAnimationFrame", "teclado"],
    nivel: 2,
    pt: {
      titulo: "Segure para Confirmar",
      resumo: "Para ações perigosas: só confirma se você segurar o botão até a barra encher.",
      como: [
        "pointerdown começa a encher e pointerup/pointerleave cancela. Funciona com mouse, toque e caneta.",
        "O progresso é calculado com requestAnimationFrame pelo tempo real, então não depende do FPS.",
        "Soltar antes do fim faz a barra voltar suavemente, sem pular.",
        "No teclado, segurar Espaço ou Enter faz o mesmo. Ao completar, o texto muda e o aria-live avisa.",
      ],
      prompt: "Crie um botão 'segure para confirmar' em HTML/CSS/JS puro: ao pressionar (pointer events ou Espaço/Enter segurado) uma barra enche em 1,2 s medidos com requestAnimationFrame; soltar antes volta a barra suavemente; ao completar mostra estado de sucesso e anuncia via aria-live.",
    },
    en: {
      titulo: "Hold to Confirm",
      resumo: "For dangerous actions: it only confirms if you hold the button until the bar fills.",
      como: [
        "pointerdown starts filling and pointerup/pointerleave cancels. Works with mouse, touch and pen.",
        "Progress is computed with requestAnimationFrame from real elapsed time, so it does not depend on FPS.",
        "Releasing early makes the bar drain back smoothly instead of jumping.",
        "Holding Space or Enter does the same on the keyboard. On completion the label changes and aria-live announces it.",
      ],
      prompt: "Build a 'hold to confirm' button in plain HTML/CSS/JS: pressing (pointer events or held Space/Enter) fills a bar over 1.2 s measured with requestAnimationFrame; releasing early drains it smoothly; on completion show a success state and announce it via aria-live.",
    },
  },
  {
    id: "grade-magnetica",
    categoria: "visual",
    tags: ["canvas", "devicePixelRatio", "interpolação"],
    nivel: 2,
    pt: {
      titulo: "Grade Magnética",
      resumo: "Uma grade de pontos que foge e cresce perto do cursor, como um campo magnético.",
      como: [
        "Tudo é desenhado num <canvas>, mais leve que centenas de divs.",
        "Cada ponto tem uma posição de repouso. Perto do cursor ele é empurrado na direção oposta, com força maior quanto mais perto.",
        "A posição atual persegue a posição-alvo com interpolação (x += (alvo - x) * 0.15), o que dá o movimento macio.",
        "O canvas usa devicePixelRatio para ficar nítido em telas de alta densidade.",
      ],
      prompt: "Crie uma grade de pontos em <canvas> que reage ao cursor: cada ponto é empurrado para longe do ponteiro com força inversa à distância e cresce perto dele; use interpolação linear para suavizar, ajuste ao devicePixelRatio e redimensione com ResizeObserver.",
    },
    en: {
      titulo: "Magnetic Grid",
      resumo: "A grid of dots that flees and grows near the cursor, like a magnetic field.",
      como: [
        "Everything is drawn on a <canvas>, lighter than hundreds of divs.",
        "Each dot has a rest position. Near the cursor it is pushed the opposite way, harder the closer it is.",
        "The current position chases the target with interpolation (x += (target - x) * 0.15), which makes the motion smooth.",
        "The canvas uses devicePixelRatio to stay sharp on high-density screens.",
      ],
      prompt: "Build a dot grid on <canvas> that reacts to the cursor: each dot is pushed away from the pointer with force inversely proportional to distance and grows near it; use linear interpolation for smoothing, scale for devicePixelRatio and resize with ResizeObserver.",
    },
  },
  {
    id: "deslizar-confirmar",
    categoria: "gestos",
    tags: ["setPointerCapture", "arrastar", "mola"],
    nivel: 2,
    pt: {
      titulo: "Deslizar para Confirmar",
      resumo: "Arraste a alça até o fim para confirmar. Se soltar antes, ela volta como uma mola.",
      como: [
        "setPointerCapture garante que o arraste continua mesmo se o dedo sair da trilha.",
        "A posição da alça é limitada entre 0 e o fim da trilha, e o texto vai sumindo conforme você arrasta.",
        "Passou de 90%? Confirma. Senão, uma transição com cubic-bezier de 'overshoot' leva de volta (efeito mola).",
        "Alternativa de teclado: focar e apertar Enter confirma, porque nem todo mundo consegue arrastar.",
      ],
      prompt: "Crie um controle 'deslize para confirmar' em HTML/CSS/JS puro: alça arrastável com pointer events e setPointerCapture, limitada à trilha; o texto some conforme o progresso; acima de 90% confirma, abaixo volta com transição tipo mola (cubic-bezier com overshoot); Enter confirma pelo teclado.",
    },
    en: {
      titulo: "Swipe to Confirm",
      resumo: "Drag the handle to the end to confirm. Let go early and it springs back.",
      como: [
        "setPointerCapture keeps the drag going even if the finger leaves the track.",
        "The handle position is clamped between 0 and the end of the track, and the label fades as you drag.",
        "Past 90%? Confirm. Otherwise an 'overshoot' cubic-bezier transition brings it back (spring feel).",
        "Keyboard fallback: focus it and press Enter to confirm, because not everyone can drag.",
      ],
      prompt: "Build a 'swipe to confirm' control in plain HTML/CSS/JS: a draggable handle using pointer events and setPointerCapture, clamped to the track; the label fades with progress; above 90% it confirms, below it springs back with an overshoot cubic-bezier transition; Enter confirms from the keyboard.",
    },
  },
  {
    id: "botao-copiar",
    categoria: "feedback",
    tags: ["Clipboard API", "SVG", "aria-live"],
    nivel: 1,
    pt: {
      titulo: "Botão Copiar",
      resumo: "Copia o texto e mostra na hora que deu certo: o ícone vira um check e um aviso sobe.",
      como: [
        "navigator.clipboard.writeText copia. Se não estiver disponível (http sem segurança), cai num plano B com textarea.",
        "Os dois ícones (copiar e check) ficam empilhados, e a classe .ok troca qual aparece, com escala e opacidade.",
        "O aviso 'Copiado!' sobe e some com uma transição curta.",
        "Um aria-live='polite' fala o resultado para quem usa leitor de tela. Depois de 1,6 s tudo volta ao normal.",
      ],
      prompt: "Crie um botão de copiar em HTML/CSS/JS puro: usa navigator.clipboard.writeText com plano B via textarea + execCommand; troca o ícone SVG de copiar por um check com escala/opacidade; mostra um aviso 'Copiado!' que sobe e some; anuncia via aria-live; volta ao estado inicial após 1,6 s.",
    },
    en: {
      titulo: "Copy Button",
      resumo: "Copies the text and shows it worked right away: the icon turns into a check and a tooltip rises.",
      como: [
        "navigator.clipboard.writeText does the copy. If it is unavailable (insecure http), it falls back to a textarea.",
        "Both icons (copy and check) are stacked, and the .ok class swaps which one shows, with scale and opacity.",
        "The 'Copied!' tooltip rises and fades with a short transition.",
        "An aria-live='polite' region tells screen-reader users the result. After 1.6 s everything resets.",
      ],
      prompt: "Build a copy button in plain HTML/CSS/JS: use navigator.clipboard.writeText with a textarea + execCommand fallback; swap the copy SVG icon for a check with scale/opacity; show a 'Copied!' tooltip that rises and fades; announce via aria-live; reset after 1.6 s.",
    },
  },
  {
    id: "avaliacao-estrelas",
    categoria: "formularios",
    tags: ["radio", "fieldset", "partículas"],
    nivel: 2,
    pt: {
      titulo: "Avaliação com Estrelas",
      resumo: "Notas de 1 a 5 com prévia ao passar o mouse e uma explosão de faíscas ao escolher.",
      como: [
        "Por baixo são inputs type=radio de verdade, então funciona em formulários e com setas do teclado sem JS extra.",
        "Passar o mouse acende as estrelas até aquela posição (classe .previa). Sair volta para a nota escolhida.",
        "Ao escolher, a estrela dá um 'pulo' e cria 8 faíscas (spans) que voam em círculo e se apagam sozinhas.",
        "O texto ao lado diz a nota em palavras (Ruim … Incrível).",
      ],
      prompt: "Crie uma avaliação de 1 a 5 estrelas em HTML/CSS/JS puro baseada em input type=radio dentro de fieldset (funciona com teclado e formulários); prévia ao passar o mouse; ao escolher, a estrela pula e solta 8 faíscas em círculo que se removem no animationend; mostre a nota em palavras.",
    },
    en: {
      titulo: "Star Rating",
      resumo: "Ratings from 1 to 5 with a hover preview and a burst of sparks when you pick.",
      como: [
        "Underneath are real type=radio inputs, so it works in forms and with arrow keys without extra JS.",
        "Hovering lights the stars up to that position (.previa class). Leaving restores the chosen rating.",
        "On pick, the star 'jumps' and spawns 8 sparks (spans) that fly in a circle and remove themselves.",
        "The label next to it says the rating in words (Bad … Amazing).",
      ],
      prompt: "Build a 1–5 star rating in plain HTML/CSS/JS based on input type=radio inside a fieldset (keyboard and form friendly); hover preview; on pick the star jumps and emits 8 sparks in a circle that remove themselves on animationend; show the rating in words.",
    },
  },
  {
    id: "carregador-ondas",
    categoria: "carregadores",
    tags: ["CSS custom properties", "animation-delay", "exportar"],
    nivel: 1,
    pt: {
      titulo: "Carregador de Ondas",
      resumo: "Barras que sobem em onda. Dá para ajustar quantidade, velocidade e cor, e copiar o HTML pronto.",
      como: [
        "Cada barra usa a mesma animação, mas com animation-delay diferente (índice × atraso). É isso que cria a onda.",
        "Quantidade, velocidade e cor são variáveis CSS (--n, --vel, --cor), então os controles só mudam as variáveis.",
        "O botão 'Copiar HTML' monta um trecho independente com o CSS já com seus valores.",
        "role='status' e um texto escondido dizem 'Carregando' para leitores de tela.",
      ],
      prompt: "Crie um loader de barras em onda em HTML/CSS puro: cada barra com a mesma @keyframes e animation-delay proporcional ao índice; quantidade, velocidade e cor controladas por variáveis CSS; painel com inputs range/color e botão que exporta um trecho HTML+CSS independente; role=status com texto para leitor de tela.",
    },
    en: {
      titulo: "Wave Loader",
      resumo: "Bars rising in a wave. Tune count, speed and color, then copy ready-made HTML.",
      como: [
        "Every bar runs the same animation with a different animation-delay (index × step). That is what makes the wave.",
        "Count, speed and color are CSS variables (--n, --vel, --cor), so the controls only change variables.",
        "The 'Copy HTML' button builds a standalone snippet with the CSS already set to your values.",
        "role='status' plus visually hidden text says 'Loading' to screen readers.",
      ],
      prompt: "Build a wave bar loader in plain HTML/CSS: every bar shares one @keyframes with animation-delay proportional to its index; count, speed and color driven by CSS variables; a panel with range/color inputs and a button that exports a standalone HTML+CSS snippet; role=status with screen-reader text.",
    },
  },
];
