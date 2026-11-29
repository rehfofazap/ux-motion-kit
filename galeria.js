/*
 * galeria.js — monta a galeria a partir de window.DEMOS (demos.js)
 *            — builds the gallery from window.DEMOS (demos.js)
 *
 * PT: Fluxo: lê o idioma salvo → desenha filtros → desenha cards → abre o
 *     detalhe ao clicar. Trocar o idioma só redesenha; os demos recebem
 *     ?lang=pt|en na URL do iframe.
 * EN: Flow: read saved language → draw filters → draw cards → open the
 *     detail on click. Switching language just redraws; demos get
 *     ?lang=pt|en in the iframe URL.
 */
(() => {
  // Textos da interface / UI strings
  const UI = {
    pt: {
      subtitulo: "Componentes de UI com animação, prontos pra copiar ou mandar pra IA.",
      buscar: "Buscar demos",
      buscaPh: "Buscar… (ex.: canvas, drag, loader)",
      todos: "Todos",
      contagem: (n) => `${n} ${n === 1 ? "demo" : "demos"}`,
      nada: "Nada encontrado. Tente outra palavra.",
      detalhes: "Ver detalhes",
      como: "Como funciona",
      tecnicas: "Técnicas",
      copiarPrompt: "Copiar prompt",
      copiado: "Prompt copiado!",
      abrir: "Abrir sozinho",
      verCodigo: "Ver código",
      esconderCodigo: "Esconder código",
      semFetch: "Para ver o código aqui, rode um servidor local (veja o README). Ou abra o arquivo direto na pasta demos/.",
      niveis: ["", "Simples", "Médio", "Avançado"],
      rodape: 'Feito por <a href="https://github.com/rehfofazap" target="_blank" rel="noopener">@rehfofazap</a> · MIT · <a href="https://github.com/rehfofazap/ux-motion-kit" target="_blank" rel="noopener">GitHub</a>',
    },
    en: {
      subtitulo: "Animated UI components, ready to copy or hand to your AI.",
      buscar: "Search demos",
      buscaPh: "Search… (e.g. canvas, drag)",
      todos: "All",
      contagem: (n) => `${n} ${n === 1 ? "demo" : "demos"}`,
      nada: "Nothing found. Try another word.",
      detalhes: "View details",
      como: "How it works",
      tecnicas: "Techniques",
      copiarPrompt: "Copy prompt",
      copiado: "Prompt copied!",
      abrir: "Open standalone",
      verCodigo: "View code",
      esconderCodigo: "Hide code",
      semFetch: "To see the code here, run a local server (see the README). Or open the file directly in the demos/ folder.",
      niveis: ["", "Easy", "Medium", "Advanced"],
      rodape: 'Made by <a href="https://github.com/rehfofazap" target="_blank" rel="noopener">@rehfofazap</a> · MIT · <a href="https://github.com/rehfofazap/ux-motion-kit" target="_blank" rel="noopener">GitHub</a>',
    },
  };

  const $ = (s) => document.querySelector(s);
  const estado = {
    lang: localStorage.getItem("uim.lang") || (navigator.language.startsWith("pt") ? "pt" : "en"),
    cat: "todos",
    busca: "",
  };
  const t = (k) => UI[estado.lang][k];
  const urlDemo = (d) => `demos/${d.id}/index.html?lang=${estado.lang}`;

  // Textos fixos marcados com data-t / static texts marked with data-t
  function traduzir() {
    document.documentElement.lang = estado.lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = t(el.dataset.t);
      if (el.dataset.t === "rodape") el.innerHTML = v; else el.textContent = v;
    });
    $("#busca").placeholder = t("buscaPh");
    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === estado.lang)));
  }

  function desenharFiltros() {
    const caixa = $("#filtros");
    caixa.innerHTML = "";
    const cats = [["todos", t("todos")], ...CATEGORIAS.map((c) => [c, c])];
    for (const [k, nome] of cats) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = nome;
      b.setAttribute("aria-pressed", String(estado.cat === k));
      b.onclick = () => { estado.cat = k; desenharFiltros(); desenharCards(); };
      caixa.append(b);
    }
  }

  // Busca no título, resumo e tags (sem acento) / searches title, summary and tags (accent-insensitive)
  const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function filtrados() {
    const q = normal(estado.busca.trim());
    return DEMOS.filter((d) => {
      if (estado.cat !== "todos" && d.categoria !== estado.cat) return false;
      if (!q) return true;
      const txt = d[estado.lang];
      return normal([d.titulo, txt.resumo, ...d.tags].join(" ")).includes(q);
    });
  }

  function desenharCards() {
    const lista = filtrados();
    const grade = $("#grade");
    grade.innerHTML = "";
    $("#contagem").textContent = lista.length ? t("contagem")(lista.length) : t("nada");
    for (const d of lista) {
      const txt = d[estado.lang];
      const li = document.createElement("li");
      li.className = "card";
      li.innerHTML = `
        <iframe loading="lazy" tabindex="-1" title="${d.titulo}" src="${urlDemo(d)}"></iframe>
        <div class="card-txt">
          <p class="cat">${d.categoria}</p>
          <h2>${d.titulo}</h2>
          <p>${txt.resumo}</p>
          <div class="linha">
            <span class="nivel">${"●".repeat(d.nivel)}${"○".repeat(3 - d.nivel)} ${t("niveis")[d.nivel]}</span>
            <button type="button" class="bt">${t("detalhes")}</button>
          </div>
        </div>`;
      li.querySelector("button").onclick = () => abrirDetalhe(d);
      grade.append(li);
    }
  }

  let atual = null;
  function abrirDetalhe(d) {
    atual = d;
    const txt = d[estado.lang];
    $("#d-frame").src = urlDemo(d);
    $("#d-frame").title = d.titulo;
    $("#d-cat").textContent = d.categoria;
    $("#d-titulo").textContent = d.titulo;
    $("#d-resumo").textContent = txt.resumo;
    $("#d-como").innerHTML = txt.como.map((p) => `<li>${p}</li>`).join("");
    $("#d-tags").innerHTML = d.tags.map((x) => `<span>${x}</span>`).join("");
    $("#d-abrir").href = urlDemo(d);
    $("#d-fonte").hidden = true;
    $("#d-codigo").textContent = t("verCodigo");
    const dlg = $("#detalhe");
    if (!dlg.open) dlg.showModal();
  }

  // Copiar prompt: manda a IA ler o código no GitHub e integrar no projeto (prompt.js)
  // Copy prompt: tells the AI to read the code on GitHub and integrate it (prompt.js)
  $("#d-prompt").onclick = async (e) => {
    const b = e.currentTarget;
    const txt = promptIntegrar(atual, estado.lang);
    try { await navigator.clipboard.writeText(txt); } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: txt });
      document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    b.textContent = t("copiado");
    setTimeout(() => (b.textContent = t("copiarPrompt")), 1600);
  };

  // Ver código: busca o index.html do demo (precisa de servidor local) / fetch the demo file (needs a local server)
  $("#d-codigo").onclick = async () => {
    const pre = $("#d-fonte");
    if (!pre.hidden) { pre.hidden = true; $("#d-codigo").textContent = t("verCodigo"); return; }
    let codigo;
    try {
      const r = await fetch(`demos/${atual.id}/index.html`);
      codigo = await r.text();
    } catch { codigo = t("semFetch"); }
    pre.querySelector("code").textContent = codigo;
    pre.hidden = false;
    $("#d-codigo").textContent = t("esconderCodigo");
  };

  $("#detalhe").addEventListener("close", () => { $("#d-frame").src = "about:blank"; });
  $("#busca").addEventListener("input", (e) => { estado.busca = e.target.value; desenharCards(); });
  document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
    estado.lang = b.dataset.lang;
    localStorage.setItem("uim.lang", estado.lang);
    traduzir(); desenharFiltros(); desenharCards();
    if ($("#detalhe").open) abrirDetalhe(atual);
  }));

  traduzir();
  desenharFiltros();
  desenharCards();
})();
