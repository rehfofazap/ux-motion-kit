// prompt.js: monta o prompt de integração de cada componente (usado na galeria e no PROMPTS.md)
// builds the integration prompt for each component (used by the gallery and PROMPTS.md)
window.REPO = "https://github.com/rehfofazap/ux-motion-kit";
window.RAW = "https://raw.githubusercontent.com/rehfofazap/ux-motion-kit/main/demos/";

window.promptIntegrar = (d, lang) => {
  const url = window.RAW + d.id + "/index.html";
  if (lang === "en") return `Add the "${d.titulo}" component to my project.

Code: ${url}

1. Read the whole file.
2. Adapt it to my project: same framework, same styling approach and same folder structure I already use.
3. Keep the behavior, the animation and the accessibility (keyboard, aria, prefers-reduced-motion).
4. Remove the language switch (the T() function and ?lang=) and keep the texts in English.
5. Tell me which files you created or changed.`;

  return `Adiciona o componente "${d.titulo}" no meu projeto.

Código: ${url}

1. Lê o arquivo inteiro.
2. Adapta pro meu projeto: mesmo framework, mesmo jeito de fazer CSS e mesma estrutura de pastas que eu já uso.
3. Mantém o funcionamento, a animação e a acessibilidade (teclado, aria, prefers-reduced-motion).
4. Tira a troca de idioma (a função T() e o ?lang=) e deixa os textos em português.
5. Me fala quais arquivos você criou ou mudou.`;
};
