/*
 * gallery.js: monta a galeria a partir de window.DEMOS (demos.js).
 *
 * Fluxo: lê o idioma salvo → desenha os filtros → desenha os cards → abre os detalhes no clique.
 * Trocar o idioma só redesenha. Os componentes recebem ?lang=pt|en na URL do iframe.
 */
(() => {
  // textos da interface
  const UI = {
    pt: {
      subtitle: "Componentes de UI com animação, prontos pra copiar ou mandar pra IA.",
      search: "Buscar componentes",
      searchPlaceholder: "Buscar… (ex.: canvas, drag, loader)",
      all: "Todos",
      count: (n) => `${n} ${n === 1 ? "componente" : "componentes"}`,
      empty: "Nada encontrado. Tente outra palavra.",
      details: "Ver detalhes",
      how: "Como funciona",
      techniques: "Técnicas",
      copyPrompt: "Copiar prompt",
      copied: "Prompt copiado!",
      open: "Abrir sozinho",
      viewCode: "Ver código",
      hideCode: "Esconder código",
      noFetch: "Pra ver o código aqui, rode npm start (veja o README). Ou abra o arquivo direto na pasta demos/.",
      levels: ["", "Simples", "Médio", "Avançado"],
      footer: 'Feito por <a href="https://github.com/rehfofazap" target="_blank" rel="noopener">@rehfofazap</a> · MIT · <a href="https://github.com/rehfofazap/ux-motion-kit" target="_blank" rel="noopener">GitHub</a>',
    },
    en: {
      subtitle: "Animated UI components, ready to copy or hand to your AI.",
      search: "Search components",
      searchPlaceholder: "Search… (e.g. canvas, drag, loader)",
      all: "All",
      count: (n) => `${n} ${n === 1 ? "component" : "components"}`,
      empty: "Nothing found. Try another word.",
      details: "View details",
      how: "How it works",
      techniques: "Techniques",
      copyPrompt: "Copy prompt",
      copied: "Prompt copied!",
      open: "Open standalone",
      viewCode: "View code",
      hideCode: "Hide code",
      noFetch: "To see the code here, run npm start (see the README). Or open the file directly in the demos/ folder.",
      levels: ["", "Easy", "Medium", "Advanced"],
      footer: 'Made by <a href="https://github.com/rehfofazap" target="_blank" rel="noopener">@rehfofazap</a> · MIT · <a href="https://github.com/rehfofazap/ux-motion-kit" target="_blank" rel="noopener">GitHub</a>',
    },
  };

  const $ = (s) => document.querySelector(s);
  const state = {
    lang: localStorage.getItem("uxmk.lang") || (navigator.language.startsWith("pt") ? "pt" : "en"),
    category: "all",
    query: "",
  };
  const t = (k) => UI[state.lang][k];
  const demoUrl = (d) => `demos/${d.id}/index.html?lang=${state.lang}`;

  // textos fixos marcados com data-t
  function translate() {
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = t(el.dataset.t);
      if (el.dataset.t === "footer") el.innerHTML = v; else el.textContent = v;
    });
    $("#search").placeholder = t("searchPlaceholder");
    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  }

  function renderFilters() {
    const box = $("#filters");
    box.innerHTML = "";
    for (const [key, label] of [["all", t("all")], ...CATEGORIES.map((c) => [c, c])]) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("aria-pressed", String(state.category === key));
      b.onclick = () => { state.category = key; renderFilters(); renderCards(); };
      box.append(b);
    }
  }

  // busca no título, no resumo e nas tags, ignorando acento
  const normalize = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function filtered() {
    const q = normalize(state.query.trim());
    return DEMOS.filter((d) => {
      if (state.category !== "all" && d.category !== state.category) return false;
      if (!q) return true;
      return normalize([d.title, d[state.lang].summary, ...d.tags].join(" ")).includes(q);
    });
  }

  function renderCards() {
    const list = filtered();
    const grid = $("#grid");
    grid.innerHTML = "";
    $("#count").textContent = list.length ? t("count")(list.length) : t("empty");
    for (const d of list) {
      const li = document.createElement("li");
      li.className = "card";
      li.innerHTML = `
        <iframe loading="lazy" tabindex="-1" title="${d.title}" src="${demoUrl(d)}"></iframe>
        <div class="card-body">
          <p class="cat">${d.category}</p>
          <h2>${d.title}</h2>
          <p>${d[state.lang].summary}</p>
          <div class="row">
            <span class="level">${"●".repeat(d.level)}${"○".repeat(3 - d.level)} ${t("levels")[d.level]}</span>
            <button type="button" class="btn">${t("details")}</button>
          </div>
        </div>`;
      li.querySelector("button").onclick = () => openDetail(d);
      grid.append(li);
    }
  }

  let current = null;
  function openDetail(d) {
    current = d;
    const text = d[state.lang];
    $("#d-frame").src = demoUrl(d);
    $("#d-frame").title = d.title;
    $("#d-cat").textContent = d.category;
    $("#d-title").textContent = d.title;
    $("#d-summary").textContent = text.summary;
    $("#d-steps").innerHTML = text.steps.map((p) => `<li>${p}</li>`).join("");
    $("#d-tags").innerHTML = d.tags.map((x) => `<span>${x}</span>`).join("");
    $("#d-open").href = demoUrl(d);
    $("#d-source").hidden = true;
    $("#d-code").textContent = t("viewCode");
    const dialog = $("#detail");
    if (!dialog.open) dialog.showModal();
  }

  // Copiar prompt: manda a IA ler o código no GitHub e integrar no projeto (prompt.js)
  $("#d-prompt").onclick = async (e) => {
    const b = e.currentTarget;
    const text = buildPrompt(current, state.lang);
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    b.textContent = t("copied");
    setTimeout(() => (b.textContent = t("copyPrompt")), 1600);
  };

  // Ver código: busca o index.html do componente (precisa de servidor local)
  $("#d-code").onclick = async () => {
    const pre = $("#d-source");
    if (!pre.hidden) { pre.hidden = true; $("#d-code").textContent = t("viewCode"); return; }
    let code;
    try {
      const r = await fetch(`demos/${current.id}/index.html`);
      code = await r.text();
    } catch { code = t("noFetch"); }
    pre.querySelector("code").textContent = code;
    pre.hidden = false;
    $("#d-code").textContent = t("hideCode");
  };

  $("#detail").addEventListener("close", () => { $("#d-frame").src = "about:blank"; });
  $("#search").addEventListener("input", (e) => { state.query = e.target.value; renderCards(); });
  document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
    state.lang = b.dataset.lang;
    localStorage.setItem("uxmk.lang", state.lang);
    translate(); renderFilters(); renderCards();
    if ($("#detail").open) openDetail(current);
  }));

  translate();
  renderFilters();
  renderCards();
})();
