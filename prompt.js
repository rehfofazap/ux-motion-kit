// prompt.js: monta o prompt de integração de um demo (usado pela galeria e pelo PROMPTS.md)
// builds the integration prompt for a demo (used by the gallery and by PROMPTS.md)
window.RAW = "https://raw.githubusercontent.com/rehfofazap/ui-momentos/main/demos/";

window.promptIntegrar = (d, lang) => {
  const url = window.RAW + d.id + "/index.html";
  const nome = d[lang].titulo;
  if (lang === "en") return `I want to add the "${nome}" component to my project.

Original code: ${url}

1. Read that whole file.
2. Adapt it to my project: same framework, same styling approach and same file layout I already use.
3. Keep the behavior, the animation and the accessibility (keyboard, aria, prefers-reduced-motion).
4. Remove the language switching (the T() function and ?lang=) and keep the texts in English.
5. Tell me which files you created or changed.`;

  return `Quero adicionar o componente "${nome}" no meu projeto.

Código original: ${url}

1. Leia esse arquivo inteiro.
2. Adapte pro meu projeto: mesmo framework, mesmo jeito de fazer CSS e mesma organização de pastas que eu já uso.
3. Mantenha o funcionamento, a animação e a acessibilidade (teclado, aria, prefers-reduced-motion).
4. Tire a troca de idioma (a função T() e o ?lang=) e deixe os textos em português.
5. Me diga quais arquivos você criou ou mudou.`;
};
