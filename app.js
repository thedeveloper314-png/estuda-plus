(function () {
  "use strict";

  const DATA = window.STUDY_DATA || { subjects: [], summaries: [], decks: [], quizzes: [] };
  if (window.CativoSubjects) window.CativoSubjects.normalizeData(DATA);
  const STORAGE_KEY = "estuda_plus_v1"; // dado legado: importado uma única vez ao entrar em uma conta
  const PREFS_KEY = "cativo_prefs_v1";
  const BOX_INTERVALS = [0, 1, 3, 7, 14, 30];
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Formatação inline segura: `código`, **negrito** e *itálico* (sem confundir com multiplicação).
  const mdInline = (raw) => {
    const codes = [];
    let out = esc(raw).replace(/`([^`\n]+)`/g, (_, c) => {
      codes.push(c);
      return `\u0000${codes.length - 1}\u0000`;
    });
    out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^\w*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?!\*)/g, "$1<em>$2</em>");
    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`).replace(/\n/g, "<br>");
  };
  const rich = (s) => String(s ?? "").split(/\n{2,}/).map((p) => `<p>${mdInline(p)}</p>`).join("");
  const richInline = (s) => mdInline(String(s ?? ""));
  const safeColor = (c) => /^#[0-9a-fA-F]{3,8}$/.test(String(c)) ? String(c) : "#5e5e5a";
  const num = (v, fallback = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fallback; };
  const isDateKey = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const isTyping = (el) => !!el && (
    ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) ||
    el.isContentEditable || !!el.closest?.("[contenteditable='true']")
  );

  /* ---------------- Movimento e animações ---------------- */
  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const prefersReducedMotion = () => !!(motionQuery && motionQuery.matches);

  // Contador animado: mantém o valor anterior em dataset para animar a partir dele.
  function countUp(el, target, opts = {}) {
    if (!el) return;
    const suffix = opts.suffix || "";
    const duration = opts.duration || 650;
    const prev = Number(el.dataset.countValue);
    const from = Number.isFinite(prev) ? prev : 0;
    el.dataset.countValue = String(target);
    const fmt = (v) => `${Math.round(v).toLocaleString("pt-BR")}${suffix}`;
    if (prefersReducedMotion() || from === target) { el.textContent = fmt(target); return; }
    if (el._countRaf) cancelAnimationFrame(el._countRaf);
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(from + (target - from) * eased);
      if (t < 1) el._countRaf = requestAnimationFrame(step);
      else el._countRaf = null;
    };
    el.textContent = fmt(from);
    el._countRaf = requestAnimationFrame(step);
  }

  // Confete monocromático e leve, criado só no momento da celebração.
  function confetti(count = 36) {
    if (prefersReducedMotion()) return;
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    const colors = ["var(--text)", "var(--muted)", "var(--surface-2)", "var(--primary)"];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      const dur = 1.6 + Math.random() * 1.3;
      const delay = Math.random() * .25;
      const dx = (Math.random() - .5) * 260;
      const rot = Math.round(Math.random() * 720 - 360);
      p.style.cssText = `left:${(Math.random() * 100).toFixed(1)}vw;background:${colors[i % colors.length]};width:${(6 + Math.random() * 6).toFixed(1)}px;height:${(8 + Math.random() * 8).toFixed(1)}px;--dx:${dx.toFixed(0)}px;--rot:${rot}deg;animation-duration:${dur.toFixed(2)}s;animation-delay:${delay.toFixed(2)}s`;
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 3400);
  }

  const revealObserver = (!prefersReducedMotion() && "IntersectionObserver" in window)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        });
      }, { threshold: .1, rootMargin: "0px 0px -6% 0px" })
    : null;

  // Marca elementos para aparecerem suavemente ao entrar na viewport (com atraso em cascata opcional).
  function revealAll(selector, root = document, step = 0) {
    if (!revealObserver || !root) return;
    Array.from(root.querySelectorAll(selector)).forEach((el, i) => {
      if (el.dataset.revealBound) return;
      el.dataset.revealBound = "1";
      el.dataset.reveal = "";
      if (step) el.style.setProperty("--reveal-delay", `${Math.min(i * step, 480)}ms`);
      revealObserver.observe(el);
    });
  }

  // Quebra o título do hero em palavras para a entrada em cascata (mantendo o texto acessível).
  function splitHeroWords() {
    const h = $("#titulo-painel");
    if (!h || h.dataset.split) return;
    h.dataset.split = "1";
    const text = h.textContent.trim();
    h.setAttribute("aria-label", text);
    h.innerHTML = text.split(/\s+/).map((word, i) =>
      `<span class="word" aria-hidden="true" style="--i:${i}"><span>${esc(word)}</span></span>`).join(" ");
  }

  function initReveals() {
    if (!revealObserver) return;
    revealAll("#view-painel .editorial-section");
    revealAll("#view-painel .method-grid > div", document, 90);
    revealAll("#view-painel .faq-block");
    revealAll(".view:not(#view-painel) .page-head");
    revealAll(".view:not(#view-painel) .panel", document, 80);
    revealAll(".view:not(#view-painel) .filter-bar");
    revealAll(".footer h2, .footer-cta, .footer-bottom", document, 80);
  }

  function defaultState() {
    return {
      theme: "light",
      dailyGoal: 25,
      xp: 0,
      activityByDate: {},
      completedSummaries: {},
      cardSchedule: {},
      quizBest: {},
      tasks: [],
      notes: [],
      pomodoroCycles: 0,
      cookieAccepted: false,
      completedModules: {},
      moduleProgress: {},
      chatHistory: [],
      schedules: [],
    };
  }

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return {
        theme: p.theme === "dark" ? "dark" : "light",
        year: window.CativoSubjects && CativoSubjects.yearIds.includes(p.year) ? p.year : "1em",
        cookieAccepted: p.cookieAccepted === true,
        legacyClaimed: p.legacyClaimed === true,
      };
    } catch (e) { return { theme: "light", year: "1em", cookieAccepted: false, legacyClaimed: false }; }
  }

  // Migração segura: normaliza dados corrompidos ou de versões antigas.
  function sanitizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    base.theme = raw.theme === "dark" ? "dark" : "light";
    base.dailyGoal = Math.max(5, Math.min(480, Math.round(num(raw.dailyGoal, 25)) || 25));
    base.xp = Math.max(0, Math.round(num(raw.xp)));
    base.pomodoroCycles = Math.max(0, Math.round(num(raw.pomodoroCycles)));
    base.cookieAccepted = raw.cookieAccepted === true;

    if (raw.activityByDate && typeof raw.activityByDate === "object" && !Array.isArray(raw.activityByDate)) {
      for (const [k, v] of Object.entries(raw.activityByDate)) {
        if (!isDateKey(k) || !v || typeof v !== "object") continue;
        const minutes = Math.max(0, num(v.minutes));
        const events = Math.max(0, Math.round(num(v.events)));
        if (minutes > 0 || events > 0) base.activityByDate[k] = { minutes, events };
      }
    }
    if (raw.completedSummaries && typeof raw.completedSummaries === "object" && !Array.isArray(raw.completedSummaries)) {
      for (const [k, v] of Object.entries(raw.completedSummaries)) if (v) base.completedSummaries[k] = true;
    }
    if (raw.cardSchedule && typeof raw.cardSchedule === "object" && !Array.isArray(raw.cardSchedule)) {
      for (const [k, v] of Object.entries(raw.cardSchedule)) {
        if (!v || typeof v !== "object") continue;
        base.cardSchedule[k] = {
          box: Math.max(0, Math.min(BOX_INTERVALS.length - 1, Math.round(num(v.box)))),
          reps: Math.max(0, Math.round(num(v.reps))),
          due: isDateKey(v.due) ? v.due : todayKey(),
        };
      }
    }
    if (raw.quizBest && typeof raw.quizBest === "object" && !Array.isArray(raw.quizBest)) {
      for (const [k, v] of Object.entries(raw.quizBest)) {
        if (!v || typeof v !== "object") continue;
        base.quizBest[k] = {
          score: Math.max(0, Math.round(num(v.score))),
          total: Math.max(0, Math.round(num(v.total))),
          date: isDateKey(v.date) ? v.date : todayKey(),
        };
      }
    }
    if (Array.isArray(raw.tasks)) {
      base.tasks = raw.tasks.filter((t) => t && typeof t === "object" && typeof t.title === "string")
        .map((t) => ({
          id: typeof t.id === "string" && t.id ? t.id : uid(),
          title: t.title.slice(0, 140),
          subjectId: typeof t.subjectId === "string" ? t.subjectId : "geral",
          date: isDateKey(t.date) ? t.date : "",
          priority: ["alta", "media", "baixa"].includes(t.priority) ? t.priority : "media",
          done: t.done === true,
        }));
    }
    if (Array.isArray(raw.notes)) {
      base.notes = raw.notes.filter((n) => n && typeof n === "object")
        .map((n) => ({
          id: typeof n.id === "string" && n.id ? n.id : uid(),
          title: typeof n.title === "string" ? n.title : "",
          body: typeof n.body === "string" ? n.body : "",
          subjectId: typeof n.subjectId === "string" ? n.subjectId : "geral",
          updatedAt: num(n.updatedAt, Date.now()),
        }));
    }
    if (raw.completedModules && typeof raw.completedModules === "object" && !Array.isArray(raw.completedModules)) {
      for (const [k, v] of Object.entries(raw.completedModules)) if (v) base.completedModules[k] = true;
    }
    if (raw.moduleProgress && typeof raw.moduleProgress === "object" && !Array.isArray(raw.moduleProgress)) {
      for (const [k, v] of Object.entries(raw.moduleProgress)) {
        if (!v || typeof v !== "object") continue;
        const answers = {};
        if (v.answers && typeof v.answers === "object" && !Array.isArray(v.answers)) {
          for (const [ex, opt] of Object.entries(v.answers)) {
            const n = Math.round(Number(opt));
            if (Number.isFinite(n) && n >= 0 && n <= 9) answers[ex] = n;
          }
        }
        base.moduleProgress[k] = {
          answers,
          correct: Math.max(0, Math.round(num(v.correct))),
          total: Math.max(0, Math.round(num(v.total))),
          completed: v.completed === true,
          updatedAt: num(v.updatedAt, Date.now()),
        };
      }
    }
    if (Array.isArray(raw.chatHistory)) {
      base.chatHistory = raw.chatHistory.filter((m) => m && typeof m === "object" && typeof m.content === "string")
        .slice(-80).map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content.slice(0, 8000),
          mode: ["professor", "auxiliador", "organizador"].includes(m.mode) ? m.mode : "professor",
          at: num(m.at, Date.now()),
        }));
    }
    if (Array.isArray(raw.schedules)) {
      base.schedules = raw.schedules.filter((s) => s && typeof s === "object" && Array.isArray(s.items))
        .slice(-20).map((s) => ({
          id: typeof s.id === "string" && s.id ? s.id : uid(),
          title: String(s.title || "Cronograma de estudos").slice(0, 160),
          year: String(s.year || "").slice(0, 20),
          items: s.items.slice(0, 40),
          createdAt: num(s.createdAt, Date.now()),
        }));
    }
    return base;
  }

  let prefs = loadPrefs();
  let selectedYear = prefs.year;
  let state = defaultState();
  state.theme = prefs.theme;
  state.cookieAccepted = prefs.cookieAccepted;

  function hasProgressData(s) {
    return !!(
      s.xp || Object.keys(s.activityByDate || {}).length || Object.keys(s.completedSummaries || {}).length ||
      Object.keys(s.cardSchedule || {}).length || Object.keys(s.quizBest || {}).length ||
      (s.tasks || []).length || (s.notes || []).length || Object.keys(s.completedModules || {}).length ||
      Object.keys(s.moduleProgress || {}).length || (s.chatHistory || []).length || (s.schedules || []).length
    );
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        theme: state.theme, year: selectedYear, cookieAccepted: state.cookieAccepted, legacyClaimed: prefs.legacyClaimed,
      }));
    } catch (e) { /* armazenamento indisponível */ }
  }

  function sanitizeForUser(raw) {
    const next = sanitizeState(raw);
    next.theme = state.theme;
    next.cookieAccepted = state.cookieAccepted;
    return next;
  }

  // Estado da conta: cache local do usuário → dado legado do Estuda+ (uma vez) → sessão visitante → estado novo.
  // Em contas reais com Supabase, se ainda não há cache local, espera a nuvem antes de gravar (evita sobrescrever).
  let hydrating = false;
  let hydrateTimer = null;
  let pendingVisitorState = null;

  function stateForAccount(user, currentVisitorState, opts = {}) {
    const stored = window.CativoProgressStore ? CativoProgressStore.load(user.id) : null;
    if (stored && stored.state) return sanitizeForUser(stored.state);
    let legacyState = null;
    if (!prefs.legacyClaimed) {
      prefs.legacyClaimed = true;
      try {
        const legacy = localStorage.getItem(STORAGE_KEY);
        if (legacy) legacyState = sanitizeForUser(JSON.parse(legacy));
      } catch (e) { /* legado inválido */ }
    }
    if (legacyState) return legacyState;
    if (!opts.skipVisitor && currentVisitorState && hasProgressData(currentVisitorState)) {
      return sanitizeForUser(currentVisitorState);
    }
    const fresh = defaultState();
    fresh.theme = state.theme;
    fresh.cookieAccepted = state.cookieAccepted;
    return fresh;
  }

  function beginHydrationIfNeeded(user, visitorState) {
    const remote = !!(window.CativoProgressStore && CativoProgressStore.hasRemote && CativoProgressStore.hasRemote());
    const hasLocal = !!(window.CativoProgressStore && CativoProgressStore.peek(user.id));
    if (!remote || user.demo || String(user.id).startsWith("demo-") || hasLocal) {
      hydrating = false;
      clearTimeout(hydrateTimer);
      return false;
    }
    hydrating = true;
    pendingVisitorState = visitorState && hasProgressData(visitorState) ? visitorState : null;
    clearTimeout(hydrateTimer);
    hydrateTimer = setTimeout(() => {
      if (!hydrating) return;
      hydrating = false;
      const u = window.CativoAuth ? CativoAuth.getUser() : null;
      if (u && u.id === user.id && window.CativoProgressStore) CativoProgressStore.save(u.id, state, true);
    }, 2200);
    return true;
  }

  const initialUser = window.CativoAuth ? CativoAuth.getUser() : null;
  if (initialUser) {
    const needs = beginHydrationIfNeeded(initialUser, null);
    state = stateForAccount(initialUser, null, { skipVisitor: needs });
  }

  let saveTimer = null;
  const persist = () => {
    savePrefs();
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    if (!user) {
      window.dispatchEvent(new CustomEvent("cativo:visitor-save-attempt"));
      return;
    }
    if (hydrating) return; // aguardando a nuvem para não sobrescrever o progresso existente
    if (window.CativoProgressStore) CativoProgressStore.save(user.id, state);
  };
  const save = () => { clearTimeout(saveTimer); saveTimer = null; persist(); };
  const scheduleSave = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => { saveTimer = null; persist(); }, 350); };
  window.addEventListener("pagehide", () => { if (saveTimer) { saveTimer = null; persist(); } });

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const subjectOf = (id) => byId(DATA.subjects, id) || { id, name: "Geral", color: "#5e5e5a", icon: "📘" };

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => { if (!el.classList.contains("show")) el.textContent = ""; }, 250);
    }, 2600);
  }

  function addActivity(minutes, xp, reason) {
    const k = todayKey();
    if (!state.activityByDate[k]) state.activityByDate[k] = { minutes: 0, events: 0 };
    state.activityByDate[k].minutes += minutes;
    state.activityByDate[k].events += 1;
    state.xp += xp;
    save();
    renderStats();
    if (reason) toast(xp ? `${reason} (+${xp} XP)` : reason);
  }

  function streakDays() {
    let d = new Date();
    if (!state.activityByDate[todayKey(d)]) d.setDate(d.getDate() - 1);
    let n = 0;
    while (state.activityByDate[todayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function todayMinutes() { return state.activityByDate[todayKey()]?.minutes || 0; }

  /* ---------------- Navegação ---------------- */
  const VIEW_TITLES = {
    painel: "Kleen Academy — Formando a próxima geração de quem estuda com propósito",
    trilhas: "Trilhas por ano — Kleen Academy",
    resumos: "Resumos — Kleen Academy",
    flashcards: "Flashcards — Kleen Academy",
    quiz: "Quiz — Kleen Academy",
    pomodoro: "Pomodoro — Kleen Academy",
    planner: "Planejador — Kleen Academy",
    caderno: "Caderno — Kleen Academy",
    progresso: "Progresso — Kleen Academy",
    busca: "Resultados da busca — Kleen Academy",
  };
  const renderedViews = new Set();
  let currentView = "painel";

  // Conteúdo de cada view é montado na primeira visita para reduzir o trabalho inicial.
  function ensureView(name) {
    if (renderedViews.has(name)) return;
    renderedViews.add(name);
    if (name === "resumos") { renderResumoChips(); renderSummaries(); }
    if (name === "flashcards") populateDecks();
    if (name === "quiz") populateQuizzes();
    if (name === "planner") renderTasks();
    if (name === "caderno") renderNotes();
    if (name === "progresso") renderProgress();
  }

  function setSidebar(open, restoreFocus = false) {
    const sidebar = $("#sidebar");
    const isOpen = sidebar.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", isOpen);
    sidebar.toggleAttribute("inert", !isOpen);
    sidebar.setAttribute("aria-hidden", String(!isOpen));
    $("#menuBtn").setAttribute("aria-expanded", String(isOpen));
    if (isOpen) $("#sidebarClose").focus();
    else if (restoreFocus) $("#menuBtn").focus();
  }

  function showView(name, opts = {}) {
    if (!$("#view-" + name)) return;
    currentView = name;
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
    $$(".nav-item").forEach((b) => {
      const active = b.dataset.view === name;
      b.classList.toggle("active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    $$(".topbar-nav button").forEach((b) => {
      const active = b.dataset.go === name;
      b.classList.toggle("active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    document.title = VIEW_TITLES[name] || VIEW_TITLES.painel;
    setSidebar(false);
    ensureView(name);
    // A view de Resumos pode ser aberta com matéria ou resumo pré-selecionados (Início e busca global).
    window.dispatchEvent(new CustomEvent("cativo:view", { detail: { name, opts } }));
    if (name === "resumos") { renderResumoChips(); renderSummaries(); }
    if (name === "painel") { renderStats(); renderSubjects(); }
    if (name === "quiz" && !quizState) renderQuizHistory();
    if (opts.focus) {
      const heading = $("#view-" + name).querySelector("h1");
      if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
    }
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(updateScrollProgress);
  }

  $$(".nav-item").forEach((b) => b.addEventListener("click", () => showView(b.dataset.view, { focus: true })));
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { e.preventDefault(); showView(go.dataset.go, { focus: true }); }
  });
  $("#menuBtn").addEventListener("click", () => setSidebar(!$("#sidebar").classList.contains("open")));
  $("#sidebarClose").addEventListener("click", () => setSidebar(false, true));
  $("#sidebarBackdrop").addEventListener("click", () => setSidebar(false, true));

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const dark = state.theme === "dark";
    $("#themeColorMeta").content = dark ? "#080e22" : "#f3f6fd";
    $("#themeToggle").textContent = dark ? "☀️ Modo claro" : "🌙 Modo escuro";
    $("#themeToggle").setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
  }
  $("#themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    save(); applyTheme();
  });
  applyTheme();

  /* ---------------- Painel ---------------- */
  function renderStats() {
    const mins = todayMinutes();
    const streak = streakDays();
    const pct = Math.min(100, Math.round((mins / state.dailyGoal) * 100));
    const cardsReviewed = Object.keys(state.cardSchedule).length;
    const quizzesDone = Object.keys(state.quizBest).length;
    const totalMinutes = Object.values(state.activityByDate).reduce((a, b) => a + (b.minutes || 0), 0);

    const setPill = (el, text) => {
      if (el.textContent === text) return;
      el.textContent = text;
      el.classList.remove("pop");
      void el.offsetWidth;
      el.classList.add("pop");
    };
    setPill($("#streakPill"), `🔥 ${streak} ${streak === 1 ? "dia" : "dias"}`);
    setPill($("#xpPill"), `⭐ ${state.xp} XP`);
    $("#sidebarGoal").textContent = `${mins} / ${state.dailyGoal} min`;
    $("#sidebarGoalBar").style.width = pct + "%";
    $("#sidebarGoalTrack").setAttribute("aria-valuenow", String(pct));
    $("#dailyGoalText").textContent = `${mins} de ${state.dailyGoal} min`;
    countUp($("#goalPercent"), pct, { suffix: "%", duration: 800 });
    const ring = $("#goalRing");
    ring.style.setProperty("--pct", pct);
    ring.setAttribute("aria-label", `${pct}% da meta diária concluída`);

    // Mantém os números editoriais sempre coerentes com o conteúdo carregado.
    const totalCards = DATA.decks.reduce((a, d) => a + (d.cards?.length || 0), 0);
    const totalQuestions = DATA.quizzes.reduce((a, q) => a + (q.questions?.length || 0), 0);
    const totalModules = window.CativoCurriculum ? CativoCurriculum.totalModules() : 0;
    $("#aboutSubjects").textContent = `${DATA.subjects.length} ${DATA.subjects.length === 1 ? "matéria" : "matérias"}`;
    if ($("#aboutModules")) $("#aboutModules").textContent = `${totalModules} módulos`;
    $("#aboutSummaries").textContent = `${DATA.summaries.length} ${DATA.summaries.length === 1 ? "resumo" : "resumos"}`;
    $("#aboutCards").textContent = `${totalCards} flashcards`;
    $("#aboutQuestions").textContent = `${totalQuestions} questões com explicação`;
    countUp($("#heroSubjects"), DATA.subjects.length);
    if ($("#heroModules")) countUp($("#heroModules"), totalModules);
    countUp($("#heroSummaries"), DATA.summaries.length);
    countUp($("#heroCards"), totalCards);
    countUp($("#heroQuestions"), totalQuestions);

    const statDefs = [
      [totalMinutes, "minutos estudados"],
      [streak, "dias de sequência"],
      [cardsReviewed, "cards agendados"],
      [quizzesDone, "quizzes concluídos"],
    ];
    const statsHost = $("#dashboardStats");
    if (statsHost.children.length !== statDefs.length) {
      statsHost.innerHTML = statDefs.map(([, label], i) =>
        `<div class="stat"><span class="stat-index" aria-hidden="true">${String(i + 1).padStart(2, "0")} / 04</span><strong data-stat="${i}">0</strong><span class="stat-label">${label}</span></div>`).join("");
      revealAll(".stat", statsHost, 70);
    }
    statDefs.forEach(([val], i) => countUp(statsHost.querySelector(`[data-stat="${i}"]`), val));

    const now = new Date();
    const h = now.getHours();
    const saudacao = h < 12 ? "BOM DIA" : h < 18 ? "BOA TARDE" : "BOA NOITE";
    $("#greetingDate").textContent = `${saudacao} · ${now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}`;
    $("#dailyGoalInput").value = state.dailyGoal;

    const open = state.tasks.filter((t) => !t.done).slice(0, 4);
    $("#dashboardTasks").innerHTML = open.length
      ? open.map((t) => {
        const sub = subjectOf(t.subjectId);
        const color = safeColor(sub.color);
        return `<div class="task-item"><input type="checkbox" data-task-toggle="${esc(t.id)}" aria-label="Concluir tarefa: ${esc(t.title)}"><span class="task-title">${esc(t.title)}</span><span class="tag" style="background:${color}22;color:var(--text)">${esc(sub.name)}</span></div>`;
      }).join("")
      : `<div class="empty">Nenhuma tarefa aberta. <button class="link-btn" data-go="planner">Criar tarefa →</button></div>`;
  }
  $("#saveGoalBtn").addEventListener("click", () => {
    const v = Math.max(5, Math.min(480, Number($("#dailyGoalInput").value) || 25));
    state.dailyGoal = v; save(); renderStats(); toast(`Meta diária: ${v} min`);
  });

  let subjectsStaggered = false;
  function subjectsForYear() {
    return window.CativoSubjects ? CativoSubjects.availableForYear(selectedYear) : DATA.subjects;
  }
  function renderSubjects() {
    const list = subjectsForYear();
    const yearLabel = window.CativoSubjects ? CativoSubjects.yearById(selectedYear).label : "";
    $("#subjectGrid").innerHTML = list.map((s, i) => {
      const summaries = DATA.summaries.filter((x) => x.subjectId === s.id).length;
      const modules = window.CativoCurriculum ? CativoCurriculum.countFor(s.id, selectedYear) : 0;
      const color = safeColor(s.color);
      const fg = window.CativoSubjects ? CativoSubjects.contrastText(s.color) : "#ffffff";
      return `<button class="subject-card" data-subject-go="${esc(s.id)}" data-subject-trilha="${esc(s.id)}" style="--subject-color:${color};--subject-fg:${fg}" aria-label="${esc(s.name)}: ${modules} módulos em ${esc(yearLabel)}, ${summaries} resumos. Abrir trilha do ano">
        <span class="subject-top"><span class="subject-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="subject-mark subject-emoji" aria-hidden="true">${esc(s.icon)}</span></span>
        <span class="subject-title">${esc(s.name)}</span>
        <span class="subject-desc">${esc(s.description || "")}</span>
        <span class="subject-meta"><span class="subject-color-chip" style="background:${color};color:${fg}">${modules} módulos · ${esc(yearLabel)}</span>${summaries} resumos · ${DATA.decks.filter((x) => x.subjectId === s.id).reduce((a, d) => a + (d.cards?.length || 0), 0)} cards</span>
      </button>`;
    }).join("");
    if (!subjectsStaggered) { subjectsStaggered = true; revealAll(".subject-card", $("#subjectGrid"), 55); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-subject-go]");
    if (!b) return;
    if (b.dataset.subjectTrilha) {
      window.dispatchEvent(new CustomEvent("cativo:open-trilha", { detail: { subjectId: b.dataset.subjectTrilha } }));
      return;
    }
    activeSummarySubject = b.dataset.subjectGo;
    openSummaryId = null;
    showView("resumos", { focus: true });
  });

  /* ---------------- Resumos ---------------- */
  let activeSummarySubject = "todas";
  let openSummaryId = null;
  let summariesStaggered = false;

  function renderResumoChips() {
    const allowed = subjectsForYear();
    const allowedIds = new Set(allowed.map((s) => s.id));
    if (activeSummarySubject !== "todas" && !allowedIds.has(activeSummarySubject)) activeSummarySubject = "todas";
    const opts = [{ id: "todas", name: "Todas", icon: "✨" }, ...allowed];
    $("#resumoChips").innerHTML = opts.map((s) =>
      `<button class="chip ${activeSummarySubject === s.id ? "active" : ""}" data-sum-subject="${esc(s.id)}" aria-pressed="${activeSummarySubject === s.id}"><span aria-hidden="true">${esc(s.icon || "")}</span> ${esc(s.name)}</button>`).join("");
  }
  $("#resumoChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sum-subject]");
    if (!b) return;
    activeSummarySubject = b.dataset.sumSubject;
    renderResumoChips(); renderSummaries();
  });
  $("#resumoSearch").addEventListener("input", renderSummaries);

  function renderSummaries() {
    const q = ($("#resumoSearch").value || "").toLowerCase().trim();
    const allowedIds = new Set(subjectsForYear().map((s) => s.id));
    const list = DATA.summaries.filter((s) =>
      allowedIds.has(s.subjectId) &&
      (activeSummarySubject === "todas" || s.subjectId === activeSummarySubject) &&
      (!q || (s.title + " " + s.body + " " + (s.keyPoints || []).join(" ") + " " + (s.tags || []).join(" ")).toLowerCase().includes(q)));

    if (!list.length) { $("#resumoList").innerHTML = `<div class="card empty">Nenhum resumo encontrado.</div>`; return; }
    $("#resumoList").innerHTML = list.map((s) => {
      const sub = subjectOf(s.subjectId);
      const color = safeColor(sub.color);
      const isOpen = openSummaryId === s.id;
      const studied = !!state.completedSummaries[s.id];
      const sid = esc(s.id);
      return `<article class="summary-card ${isOpen ? "open" : ""}" id="sum-${sid}">
        <header><h2><button type="button" class="summary-toggle" id="sum-btn-${sid}" data-sum-toggle="${sid}" aria-expanded="${isOpen}" aria-controls="sum-body-${sid}">
          <span class="summary-badge" style="--subject-color:${color}"><span aria-hidden="true">${esc(sub.icon)}</span> ${esc(sub.name)}</span>
          <span class="summary-title">${esc(s.title)}</span>
          ${studied ? `<span class="tag tag-done">✔ Estudado</span>` : ""}
          <span class="chevron" aria-hidden="true">+</span>
        </button></h2></header>
        ${isOpen ? `<div class="summary-body" id="sum-body-${sid}" role="region" aria-labelledby="sum-btn-${sid}">
          ${rich(s.body)}
          ${s.keyPoints && s.keyPoints.length ? `<div class="key-points"><strong>💡 Ideias-chave</strong><ul>${s.keyPoints.map((p) => `<li>${richInline(p)}</li>`).join("")}</ul></div>` : ""}
          <div class="inline">
            ${(s.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}
            <button class="btn ${studied ? "btn-line" : "btn-dark"}" data-sum-done="${sid}" style="margin-left:auto">${studied ? "✔ Já estudado" : "Marcar como estudado (+10 XP)"}</button>
          </div>
        </div>` : ""}
      </article>`;
    }).join("");
    if (!summariesStaggered) { summariesStaggered = true; revealAll(".summary-card", $("#resumoList"), 45); }
  }
  $("#resumoList").addEventListener("click", (e) => {
    const done = e.target.closest("[data-sum-done]");
    if (done) {
      const id = done.dataset.sumDone;
      if (!state.completedSummaries[id]) {
        state.completedSummaries[id] = true;
        addActivity(5, 10, "Resumo concluído");
      }
      renderSummaries(); return;
    }
    const toggle = e.target.closest("[data-sum-toggle]");
    if (toggle) {
      openSummaryId = openSummaryId === toggle.dataset.sumToggle ? null : toggle.dataset.sumToggle;
      renderSummaries();
      const again = $(`#sum-btn-${CSS.escape(openSummaryId || "")}`);
      if (again) again.focus();
    }
  });

  /* ---------------- Flashcards ---------------- */
  const deckKey = (deckId, idx) => `${deckId}::${idx}`;
  let activeDeckId = null;
  let queue = [];
  let queueIndex = 0;
  let flipped = false;

  function populateDecks() {
    $("#deckSelect").innerHTML = DATA.decks.map((d) => {
      const sub = subjectOf(d.subjectId);
      return `<option value="${esc(d.id)}">${esc(sub.icon)} ${esc(sub.name)} — ${esc(d.title)} (${d.cards.length} cards)</option>`;
    }).join("");
    activeDeckId = activeDeckId || DATA.decks[0]?.id || null;
    $("#deckSelect").value = activeDeckId;
    buildQueue();
  }
  function buildQueue() {
    const deck = byId(DATA.decks, activeDeckId);
    if (!deck) { $("#flashcardStage").innerHTML = `<div class="empty">Nenhum baralho disponível.</div>`; return; }
    const dueOnly = $("#dueOnly").checked;
    const today = todayKey();
    queue = deck.cards.map((_, i) => i).filter((i) => {
      if (!dueOnly) return true;
      const sch = state.cardSchedule[deckKey(deck.id, i)];
      return !sch || sch.due <= today;
    });
    queueIndex = 0; flipped = false;
    renderCard();
  }
  function renderCard() {
    const deck = byId(DATA.decks, activeDeckId);
    const stage = $("#flashcardStage");
    if (!queue.length) {
      stage.innerHTML = `<div class="empty">🎉 Todos os cartões deste baralho estão em dia para hoje!<br><button class="btn btn-line" id="showAllCardsBtn" style="margin-top:1rem">Revisar mesmo assim</button></div>`;
      $("#showAllCardsBtn").addEventListener("click", () => { $("#dueOnly").checked = false; buildQueue(); });
      return;
    }
    if (!deck || !deck.cards[queue[queueIndex]]) { stage.innerHTML = `<div class="empty">Nenhum cartão disponível.</div>`; return; }
    const idx = queue[queueIndex];
    const card = deck.cards[idx];
    const sch = state.cardSchedule[deckKey(deck.id, idx)];
    const pct = Math.round((queueIndex / queue.length) * 100);
    stage.innerHTML = `
      <div class="deck-progress"><span>${esc(deck.title)}</span><span>Cartão ${queueIndex + 1} de ${queue.length} ${sch ? `• caixa ${sch.box}` : "• novo"}</span></div>
      <div class="progress" style="margin-bottom:1rem" role="progressbar" aria-label="Progresso do baralho" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar" style="width:${pct}%"></div></div>
      <div class="flashcard card-enter" id="flashcard" role="button" tabindex="0" aria-label="Mostrar resposta">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front"><small>Pergunta</small><div>${rich(card.front)}</div></div>
          <div class="flashcard-face flashcard-back"><small>Resposta</small><div>${rich(card.back)}</div></div>
        </div>
      </div>
      <div class="flashcard-controls" id="flashcardControls"></div>`;
    const cardEl = $("#flashcard");
    cardEl.addEventListener("click", () => flipCard());
    cardEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.code === "Space") { e.preventDefault(); e.stopPropagation(); flipCard(); }
    });
    renderCardControls();
  }

  function renderCardControls() {
    const box = $("#flashcardControls");
    if (!box) return;
    box.innerHTML = flipped
      ? `<button class="btn btn-hard" data-rate="hard">😅 Difícil (revisar amanhã)</button>
         <button class="btn btn-easy" data-rate="easy">😎 Fácil (espaçar)</button>`
      : `<button class="btn btn-dark" id="flipBtn">Virar cartão</button>`;
    box.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => rateCard(b.dataset.rate)));
    $("#flipBtn")?.addEventListener("click", () => flipCard(true));
  }

  function flipCard(next) {
    flipped = typeof next === "boolean" ? next : !flipped;
    const cardEl = $("#flashcard");
    if (cardEl) {
      cardEl.classList.toggle("flipped", flipped);
      cardEl.setAttribute("aria-label", flipped ? "Mostrar pergunta" : "Mostrar resposta");
    }
    renderCardControls();
  }
  function rateCard(rating) {
    const deck = byId(DATA.decks, activeDeckId);
    if (!deck || !queue.length || queueIndex >= queue.length) return;
    const idx = queue[queueIndex];
    const k = deckKey(deck.id, idx);
    const prev = state.cardSchedule[k] || { box: 0, reps: 0 };
    const box = rating === "easy" ? Math.min(BOX_INTERVALS.length - 1, prev.box + 1) : 0;
    const d = new Date();
    d.setDate(d.getDate() + BOX_INTERVALS[box]);
    state.cardSchedule[k] = { box, reps: prev.reps + 1, due: todayKey(d) };
    addActivity(1, 5, rating === "easy" ? "Card dominado" : "Card revisado");
    queueIndex++; flipped = false;
    if (queueIndex >= queue.length) {
      toast("Baralho concluído! 🎉");
      confetti(34);
      queue = [];
    }
    renderCard();
  }
  $("#deckSelect").addEventListener("change", (e) => { activeDeckId = e.target.value; buildQueue(); });
  $("#dueOnly").addEventListener("change", buildQueue);
  $("#shuffleDeckBtn").addEventListener("click", () => {
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
    queueIndex = 0; flipped = false; renderCard(); toast("Baralho embaralhado");
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#view-flashcards").classList.contains("active")) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || isTyping(document.activeElement)) return;
    if (document.activeElement.tagName === "BUTTON" || document.activeElement.tagName === "A") return;
    if (e.code === "Space" && !flipped && queue.length) { e.preventDefault(); flipCard(true); }
    if (flipped && e.key === "1") rateCard("hard");
    if (flipped && e.key === "2") rateCard("easy");
  });

  /* ---------------- Quiz ---------------- */
  let quizState = null;
  function populateQuizzes() {
    $("#quizSelect").innerHTML = DATA.quizzes.map((q) => {
      const sub = subjectOf(q.subjectId);
      return `<option value="${esc(q.id)}">${esc(sub.icon)} ${esc(sub.name)} — ${esc(q.title)} (${q.questions.length} questões)</option>`;
    }).join("");
    renderQuizHistory();
  }
  function renderQuizHistory() {
    const entries = Object.entries(state.quizBest);
    $("#quizHistory").innerHTML = entries.length
      ? "Melhores resultados: " + entries.map(([id, r]) => `<span class="tag">${esc(byId(DATA.quizzes, id)?.title || id)}: ${num(r.score)}/${num(r.total)}</span>`).join("")
      : "Escolha um questionário e teste seus conhecimentos.";
  }
  const focusQuiz = (el) => { if (el) el.focus({ preventScroll: false }); };
  $("#startQuizBtn").addEventListener("click", () => {
    const quiz = byId(DATA.quizzes, $("#quizSelect").value);
    if (!quiz) return;
    quizState = { quiz, index: 0, score: 0, answered: false };
    $("#quizFeedback").textContent = "";
    $("#quizSetup").classList.add("hidden");
    $("#quizRunner").classList.remove("hidden");
    renderQuiz("question");
  });
  // focus: "question" (nova questão), "next" (após responder), "result" (tela final).
  function renderQuiz(focus = "none") {
    const { quiz, index, score, answered } = quizState;
    const q = quiz.questions[index];
    const sub = subjectOf(quiz.subjectId);
    const total = quiz.questions.length;
    if (!q) {
      const prev = state.quizBest[quiz.id];
      if (!prev || score > prev.score) state.quizBest[quiz.id] = { score, total, date: todayKey() };
      addActivity(Math.max(3, total * 2), 0, `Quiz finalizado: ${score}/${total}`);
      const pct = total ? Math.round((score / total) * 100) : 0;
      const msg = score / total >= .8
        ? "Excelente domínio do conteúdo. Você está pronto para o próximo nível."
        : "Revise as explicações com calma e tente novamente. Errar faz parte de fixar.";
      $("#quizFeedback").textContent = `Quiz finalizado: ${score} de ${total} acertos, ${pct}%.`;
      $("#quizRunner").innerHTML = `<div class="quiz-result">
        <p class="label-xs">RESULTADO · ${esc(quiz.title)}</p>
        <p class="sr-only">${score} de ${total} acertos.</p>
        <strong class="quiz-score" aria-hidden="true">${score}<span>/${total}</span></strong>
        <h2 id="quizResultTitle" tabindex="-1">${pct}% de acertos.</h2>
        <p class="muted">${msg}</p>
        <div class="inline center" style="margin-top:1.4rem">
          <button class="btn btn-dark" id="retryQuizBtn">Tentar de novo</button>
          <button class="btn btn-line" id="exitQuizBtn">Outro questionário</button>
        </div></div>`;
      if (total && score / total >= .8) confetti(48);
      $("#retryQuizBtn").addEventListener("click", () => { quizState = { quiz, index: 0, score: 0, answered: false }; renderQuiz("question"); });
      $("#exitQuizBtn").addEventListener("click", exitQuiz);
      if (focus === "result") focusQuiz($("#quizResultTitle"));
      return;
    }
    const color = safeColor(sub.color);
    const correctLetter = LETTERS[q.answer] || "";
    const runner = $("#quizRunner");
    if (!answered) {
      runner.classList.remove("question-in");
      void runner.offsetWidth;
      runner.classList.add("question-in");
    }
    runner.innerHTML = `
      <div class="quiz-meta"><span><span class="summary-badge" style="--subject-color:${color}">${esc(sub.icon)} ${esc(sub.name)}</span> ${esc(quiz.title)}</span><span>Questão ${index + 1} de ${total} · acertos: ${score}</span></div>
      <h2 class="quiz-question" tabindex="-1">${richInline(q.prompt)}</h2>
      <div id="quizOptions">${q.options.map((opt, i) => {
        const isCorrect = answered && i === q.answer;
        const isWrong = answered && quizState.chosen === i && i !== q.answer;
        return `<button class="option ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}" data-opt="${i}" ${answered ? "disabled" : ""}>
          <span class="letter">${LETTERS[i]}</span><span>${richInline(opt)}</span>
          ${answered && i === q.answer ? `<span style="margin-left:auto" aria-hidden="true">✔</span><span class="sr-only">Resposta correta</span>` : answered && quizState.chosen === i ? `<span style="margin-left:auto" aria-hidden="true">✕</span><span class="sr-only">Sua resposta</span>` : ""}
        </button>`;
      }).join("")}</div>
      ${answered ? `<div class="explanation"><strong>${quizState.chosen === q.answer ? "✅ Correto!" : "❌ Resposta correta: " + correctLetter}</strong><br>${rich(q.explanation)}</div>
        <button class="btn btn-dark" id="nextQuestionBtn">${index + 1 === total ? "Ver resultado" : "Próxima questão →"}</button>` : ""}`;
    if (!answered) {
      if (focus === "question") focusQuiz(runner.querySelector(".quiz-question"));
      $$("[data-opt]", runner).forEach((b) => b.addEventListener("click", () => {
        const chosen = Number(b.dataset.opt);
        quizState.chosen = chosen;
        quizState.answered = true;
        if (chosen === q.answer) { quizState.score++; state.xp += 2; save(); renderStats(); }
        $("#quizFeedback").textContent = chosen === q.answer
          ? `Questão ${index + 1}: resposta correta.`
          : `Questão ${index + 1}: resposta incorreta. A resposta correta é ${correctLetter}.`;
        renderQuiz("next");
      }));
    } else {
      if (focus === "next") focusQuiz($("#nextQuestionBtn"));
      $("#nextQuestionBtn").addEventListener("click", () => {
        quizState.index++; quizState.answered = false; quizState.chosen = null;
        const nextIndex = quizState.index;
        const hasNext = nextIndex < total;
        renderQuiz(hasNext ? "question" : "result");
      });
    }
  }
  function exitQuiz() {
    quizState = null;
    $("#quizFeedback").textContent = "";
    $("#quizRunner").classList.add("hidden");
    $("#quizSetup").classList.remove("hidden");
    renderQuizHistory();
  }

  /* ---------------- Pomodoro ---------------- */
  let timer = { seconds: 25 * 60, total: 25 * 60, running: false, endAt: 0, label: "Foco", handle: null };
  const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  function renderTimer() {
    $("#timerDisplay").textContent = fmtTime(timer.seconds);
    $("#timerDisplay").classList.toggle("running", timer.running);
    $("#timerLabel").textContent = timer.label;
    $("#timerToggle").textContent = timer.running ? "⏸ Pausar" : "▶ Iniciar";
  }
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 660; gain.gain.value = .15;
      osc.onended = () => { try { ctx.close(); } catch (e) {} };
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      osc.start(); osc.stop(ctx.currentTime + .35);
    } catch (e) { /* áudio opcional */ }
  }
  function tick() {
    if (!timer.running) return;
    // Usa tempo absoluto para manter a precisão ao trocar de aba.
    timer.seconds = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    renderTimer();
    if (timer.seconds === 0) {
      clearInterval(timer.handle);
      timer.handle = null;
      timer.running = false;
      beep();
      if (timer.label === "Foco") {
        state.pomodoroCycles++;
        addActivity(Math.round(timer.total / 60), 20, "Ciclo de foco concluído");
        confetti(36);
        $("#pomodoroMessage").textContent = "Ótimo trabalho! Faça uma pausa de 5 minutos.";
      } else {
        save();
        $("#pomodoroMessage").textContent = "Pausa concluída. Pronto para o próximo ciclo?";
      }
      renderTimer();
    }
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
  $("#timerToggle").addEventListener("click", () => {
    if (timer.running) {
      clearInterval(timer.handle);
      timer.running = false;
      timer.seconds = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    } else {
      if (timer.seconds <= 0) timer.seconds = timer.total;
      timer.endAt = Date.now() + timer.seconds * 1000;
      timer.running = true;
      timer.handle = setInterval(tick, 250);
      $("#pomodoroMessage").textContent = timer.label === "Foco"
        ? "Foco! Evite distrações até o fim do cronômetro."
        : "Pausa: levante, respire e descanse os olhos até o cronômetro tocar.";
    }
    renderTimer();
  });
  $("#timerReset").addEventListener("click", () => {
    clearInterval(timer.handle); timer.running = false; timer.seconds = timer.total;
    $("#pomodoroMessage").textContent = "";
    renderTimer();
  });
  $("#pomodoroModes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-minutes]");
    if (!b) return;
    $$("#pomodoroModes .tab").forEach((t) => {
      t.classList.toggle("active", t === b);
      t.setAttribute("aria-pressed", String(t === b));
    });
    clearInterval(timer.handle); timer.handle = null; timer.running = false;
    timer.total = Number(b.dataset.minutes) * 60; timer.seconds = timer.total; timer.label = b.dataset.label;
    $("#pomodoroMessage").textContent = "";
    renderTimer();
  });
  renderTimer();

  /* ---------------- Planejador ---------------- */
  let taskFilter = "todas";
  function subjectOptions() {
    return `<option value="geral">📘 Geral</option>` + DATA.subjects.map((s) => `<option value="${esc(s.id)}">${esc(s.icon)} ${esc(s.name)}</option>`).join("");
  }
  $("#taskSubject").innerHTML = subjectOptions();
  $("#noteSubject").innerHTML = subjectOptions();
  $("#taskDate").value = todayKey();

  $("#taskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#taskTitle").value.trim();
    if (!title) return;
    state.tasks.unshift({ id: uid(), title, subjectId: $("#taskSubject").value, date: $("#taskDate").value, priority: $("#taskPriority").value, done: false });
    $("#taskTitle").value = "";
    save(); renderTasks(); renderStats(); toast("Tarefa adicionada");
  });
  $("#taskFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    taskFilter = b.dataset.filter;
    $$("#taskFilters .chip").forEach((c) => {
      c.classList.toggle("active", c === b);
      c.setAttribute("aria-pressed", String(c === b));
    });
    renderTasks();
  });
  document.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-task-toggle]");
    if (!cb) return;
    const t = byId(state.tasks, cb.dataset.taskToggle);
    if (t && !t.done) { t.done = true; addActivity(5, 10, "Tarefa concluída"); }
    // Sempre rerenderiza para restaurar o estado do checkbox de tarefas já concluídas.
    renderTasks(); renderStats();
  });
  document.addEventListener("click", (e) => {
    const del = e.target.closest("[data-task-delete]");
    if (!del) return;
    state.tasks = state.tasks.filter((t) => t.id !== del.dataset.taskDelete);
    save(); renderTasks(); renderStats();
  });
  function renderTasks() {
    const list = state.tasks.filter((t) => taskFilter === "todas" || (taskFilter === "abertas" ? !t.done : t.done));
    $("#taskList").innerHTML = list.length ? list.map((t) => {
      const s = subjectOf(t.subjectId);
      const color = safeColor(s.color);
      const dateLabel = isDateKey(t.date)
        ? new Date(t.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
        : "";
      return `<div class="task-item ${t.done ? "done" : ""}">
        <input type="checkbox" data-task-toggle="${esc(t.id)}" ${t.done ? "checked" : ""} aria-label="${t.done ? "Tarefa concluída" : "Concluir tarefa"}: ${esc(t.title)}">
        <span class="task-title">${esc(t.title)}</span>
        <span class="task-meta">
          <span class="tag" style="background:${color}22;color:var(--text)">${esc(s.name)}</span>
          <span class="priority ${esc(t.priority)}">${esc(t.priority)}</span>
          ${dateLabel ? `<span class="muted small">${dateLabel}</span>` : ""}
        </span>
        <button class="icon-btn" data-task-delete="${esc(t.id)}" aria-label="Excluir tarefa: ${esc(t.title)}"><span aria-hidden="true">🗑</span></button>
      </div>`;
    }).join("") : `<div class="empty">Nenhuma tarefa por aqui. Adicione sua primeira acima!</div>`;
  }

  /* ---------------- Caderno ---------------- */
  let activeNoteId = null;
  function renderNotes(opts = {}) {
    const q = ($("#noteSearch").value || "").toLowerCase().trim();
    const list = state.notes.filter((n) => !q || (n.title + " " + n.body).toLowerCase().includes(q));
    $("#notesList").innerHTML = list.length ? list.map((n) => {
      const date = new Date(num(n.updatedAt, Date.now()));
      const dateLabel = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("pt-BR");
      return `<button class="note-item ${activeNoteId === n.id ? "active" : ""}" data-note-open="${esc(n.id)}" aria-current="${activeNoteId === n.id ? "true" : "false"}">
        <strong>${esc(n.title || "Sem título")}</strong>
        <small>${esc(subjectOf(n.subjectId).name)}${dateLabel ? " • " + dateLabel : ""}</small>
      </button>`;
    }).join("") : `<div class="empty small">Nenhuma nota ainda.</div>`;
    const active = byId(state.notes, activeNoteId);
    $("#noteTitle").disabled = !active; $("#noteBody").disabled = !active; $("#noteSubject").disabled = !active;
    $("#deleteNoteBtn").disabled = !active;
    if (opts.skipEditor) return; // Evita repor o valor e mover o cursor enquanto digita.
    if (active) {
      $("#noteTitle").value = active.title; $("#noteBody").value = active.body; $("#noteSubject").value = active.subjectId;
    } else {
      $("#noteTitle").value = ""; $("#noteBody").value = "";
    }
  }
  function saveNote() {
    if (!activeNoteId) return;
    const n = byId(state.notes, activeNoteId);
    if (!n) return;
    n.title = $("#noteTitle").value;
    n.body = $("#noteBody").value;
    n.subjectId = $("#noteSubject").value;
    n.updatedAt = Date.now();
    scheduleSave();
    const logged = !!(window.CativoAuth && CativoAuth.getUser());
    $("#noteStatus").textContent = logged
      ? "Salvo automaticamente às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
      : "Entre na sua conta para salvar esta nota";
    renderNotes({ skipEditor: true });
  }
  $("#newNoteBtn").addEventListener("click", () => {
    const n = { id: uid(), title: "", body: "", subjectId: "geral", updatedAt: Date.now() };
    state.notes.unshift(n); activeNoteId = n.id; save(); renderNotes(); $("#noteTitle").focus();
  });
  $("#notesList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-note-open]");
    if (!b) return;
    if (saveTimer) save();
    activeNoteId = b.dataset.noteOpen; renderNotes();
  });
  ["#noteTitle", "#noteBody", "#noteSubject"].forEach((sel) => $(sel).addEventListener("input", saveNote));
  $("#noteSearch").addEventListener("input", () => renderNotes({ skipEditor: true }));
  $("#deleteNoteBtn").addEventListener("click", () => {
    if (!activeNoteId) return;
    state.notes = state.notes.filter((n) => n.id !== activeNoteId);
    activeNoteId = state.notes[0]?.id || null;
    save(); renderNotes(); toast("Nota excluída");
  });

  /* ---------------- Progresso ---------------- */
  let progressStaggered = false;
  function renderProgress() {
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      days.push({ key: todayKey(d), label: d.getDate(), mins: state.activityByDate[todayKey(d)]?.minutes || 0 });
    }
    const max = Math.max(30, ...days.map((d) => d.mins));
    $("#heatmap").innerHTML = days.map((d, i) => {
      const h = 6 + Math.round((d.mins / max) * 68);
      // Monocromático, coerente com a identidade editorial preto e branco.
      const strength = d.mins ? Math.round(20 + 80 * (d.mins / max)) : 0;
      const bg = d.mins ? `color-mix(in srgb, var(--text) ${strength}%, var(--surface-2))` : "var(--surface-2)";
      return `<div class="heat-col" role="img" aria-label="${d.key}: ${d.mins} minutos estudados" title="${d.key}: ${d.mins} min"><div class="heat-bar" style="height:${h}px;background:${bg};--i:${i}" aria-hidden="true"></div><span aria-hidden="true">${d.label}</span></div>`;
    }).join("");

    $("#subjectProgress").innerHTML = DATA.subjects.map((s, i) => {
      const total = DATA.summaries.filter((x) => x.subjectId === s.id).length;
      const done = DATA.summaries.filter((x) => x.subjectId === s.id && state.completedSummaries[x.id]).length;
      const cards = DATA.decks.filter((x) => x.subjectId === s.id).reduce((a, d) => a + (d.cards?.length || 0), 0);
      const reviewed = Object.keys(state.cardSchedule).filter((k) => {
        const deck = DATA.decks.find((d) => k.startsWith(d.id + "::"));
        return deck && deck.subjectId === s.id;
      }).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return `<div class="progress-row"><span><span aria-hidden="true">${esc(s.icon)}</span> ${esc(s.name)}</span>
        <div class="progress" role="progressbar" aria-label="Resumos estudados de ${esc(s.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar" style="width:${pct}%;background:${safeColor(s.color)};--i:${i}"></div></div>
        <span class="muted small">${done}/${total} resumos · ${reviewed}/${cards} cards</span></div>`;
    }).join("");
    if (!progressStaggered) { progressStaggered = true; revealAll(".progress-row", $("#subjectProgress"), 50); }
  }
  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `kleen-academy-backup-${todayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Backup exportado");
  });
  $("#importInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try { state = sanitizeState(JSON.parse(String(reader.result))); save(); renderAll(); toast("Progresso importado"); }
      catch (err) { toast("Arquivo inválido"); }
      e.target.value = "";
    };
    reader.readAsText(file);
  });
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("Apagar todo o seu progresso, tarefas e anotações? Esta ação não pode ser desfeita.")) return;
    state = defaultState(); activeNoteId = null; openSummaryId = null;
    save(); renderAll(); toast("Dados apagados");
  });

  /* ---------------- Busca global ---------------- */
  let searchResults = [];
  $("#globalSearch").addEventListener("input", (e) => {
    const raw = e.target.value.trim();
    const q = raw.toLowerCase();
    if (!q) { if ($("#view-busca").classList.contains("active")) showView("painel"); return; }
    const results = [];
    DATA.summaries.forEach((s) => {
      const hay = (s.title + " " + subjectOf(s.subjectId).name + " " + s.body + " " + (s.keyPoints || []).join(" ") + " " + (s.tags || []).join(" ")).toLowerCase();
      if (hay.includes(q)) results.push({ type: "Resumo", icon: "📖", title: s.title, sub: subjectOf(s.subjectId).name, go: () => { activeSummarySubject = s.subjectId; openSummaryId = s.id; $("#resumoSearch").value = ""; showView("resumos", { focus: true }); } });
    });
    DATA.decks.forEach((d) => {
      const hay = (d.title + " " + subjectOf(d.subjectId).name + " " + d.cards.map((c) => (c.front || "") + " " + (c.back || "")).join(" ")).toLowerCase();
      if (hay.includes(q)) results.push({ type: "Flashcards", icon: "🗂️", title: d.title, sub: `${d.cards.length} cartões · ${subjectOf(d.subjectId).name}`, go: () => { activeDeckId = d.id; ensureView("flashcards"); $("#deckSelect").value = d.id; buildQueue(); showView("flashcards"); } });
    });
    DATA.quizzes.forEach((qz) => {
      const hay = (qz.title + " " + subjectOf(qz.subjectId).name + " " + qz.questions.map((x) => (x.prompt || "") + " " + (x.options || []).join(" ") + " " + (x.explanation || "")).join(" ")).toLowerCase();
      if (hay.includes(q)) results.push({ type: "Quiz", icon: "🎯", title: qz.title, sub: `${qz.questions.length} questões · ${subjectOf(qz.subjectId).name}`, go: () => { ensureView("quiz"); $("#quizSelect").value = qz.id; exitQuiz(); showView("quiz"); } });
    });
    state.notes.forEach((n) => {
      if ((n.title + " " + subjectOf(n.subjectId).name + " " + n.body).toLowerCase().includes(q)) results.push({ type: "Nota", icon: "✍️", title: n.title || "Sem título", sub: subjectOf(n.subjectId).name, go: () => { activeNoteId = n.id; renderNotes(); showView("caderno"); } });
    });
    searchResults = results;
    $("#searchSummary").textContent = `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para "${raw}"`;
    $("#searchResults").innerHTML = results.length ? results.map((r, i) =>
      `<button class="search-result" data-search-idx="${i}">
        <span class="search-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="search-body"><span class="tag" style="justify-self:start">${r.icon} ${r.type}</span><strong>${esc(r.title)}</strong><small>${esc(r.sub)}</small></span>
        <span class="search-arrow" aria-hidden="true">→</span>
      </button>`).join("") : `<div class="empty">Nada encontrado. Tente outro termo.</div>`;
    $$("[data-search-idx]", $("#searchResults")).forEach((b) => b.addEventListener("click", () => searchResults[Number(b.dataset.searchIdx)]?.go()));
    showView("busca", { keepScroll: true });
  });
  $("#clearSearchBtn").addEventListener("click", () => { $("#globalSearch").value = ""; showView("painel"); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("#sidebar").classList.contains("open")) { e.preventDefault(); setSidebar(false, true); }
      return;
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping(document.activeElement)) {
      e.preventDefault(); $("#globalSearch").focus();
    }
  });

  /* ---------------- Aviso de armazenamento local ---------------- */
  function syncCookieBar() {
    const bar = $("#cookieBar");
    if (!bar) return;
    const show = !state.cookieAccepted;
    bar.classList.toggle("hidden", !show);
    document.body.classList.toggle("cookie-visible", show);
  }
  syncCookieBar();
  $("#cookieAccept")?.addEventListener("click", () => {
    state.cookieAccepted = true;
    save();
    syncCookieBar();
  });

  /* ---------------- Barra de progresso de leitura ---------------- */
  const scrollProgressEl = $("#scrollProgress");
  let scrollTicking = false;
  function updateScrollProgress() {
    scrollTicking = false;
    if (!scrollProgressEl) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    scrollProgressEl.style.transform = `scaleX(${p.toFixed(4)})`;
  }
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateScrollProgress);
  }, { passive: true });
  window.addEventListener("resize", updateScrollProgress);

  splitHeroWords();
  initReveals();
  updateScrollProgress();

  function renderAll() {
    if (saveTimer) save();
    applyTheme();
    renderStats();
    renderSubjects();
    activeNoteId = byId(state.notes, activeNoteId) ? activeNoteId : (state.notes[0]?.id || null);
    if (openSummaryId && !byId(DATA.summaries, openSummaryId)) openSummaryId = null;
    renderedViews.clear();
    ensureView(currentView);
    window.dispatchEvent(new CustomEvent("cativo:view", { detail: { name: currentView, afterRenderAll: true } }));
    $("#themeToggle").setAttribute("aria-label", state.theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro");
    syncCookieBar();
  }

  /* ---------------- Ano escolar, conta e pontes para os módulos Cativo ---------------- */
  function setSelectedYear(year) {
    if (!window.CativoSubjects) return;
    const y = CativoSubjects.yearById(year);
    if (!y || y.id === selectedYear) return;
    selectedYear = y.id;
    prefs.year = selectedYear;
    savePrefs();
    subjectsStaggered = false;
    renderStats();
    renderSubjects();
    renderResumoChips();
    renderSummaries();
    if (renderedViews.has("progresso")) renderProgress();
    window.dispatchEvent(new CustomEvent("cativo:year-change", { detail: { year: selectedYear } }));
  }

  function pushChat(entry, persistRemote = true) {
    const msg = {
      role: entry.role === "assistant" ? "assistant" : "user",
      content: String(entry.content || "").slice(0, 8000),
      mode: ["professor", "auxiliador", "organizador"].includes(entry.mode) ? entry.mode : "professor",
      at: Date.now(),
    };
    state.chatHistory.push(msg);
    if (state.chatHistory.length > 80) state.chatHistory = state.chatHistory.slice(-80);
    save();
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    if (persistRemote && user && window.CativoProgressStore) CativoProgressStore.recordChat(user.id, { ...msg, year: selectedYear });
    return msg;
  }

  function addSchedule(schedule) {
    const item = {
      id: uid(),
      title: String(schedule.title || "Cronograma de estudos").slice(0, 160),
      year: selectedYear,
      items: Array.isArray(schedule.items) ? schedule.items.slice(0, 40) : [],
      createdAt: Date.now(),
    };
    state.schedules.push(item);
    if (state.schedules.length > 20) state.schedules = state.schedules.slice(-20);
    save();
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    if (user && window.CativoProgressStore) CativoProgressStore.saveScheduleRemote(user.id, item);
    return item;
  }

  function handleAuthChange(detail) {
    const user = detail.user;
    if (user) {
      if (detail.reason === "expired") {
        // Sessão expirada: mantém o estado em memória até a pessoa entrar de novo.
        renderAll();
        window.dispatchEvent(new CustomEvent("cativo:auth-applied", { detail }));
        return;
      }
      const visitor = state;
      const waiting = beginHydrationIfNeeded(user, visitor);
      state = stateForAccount(user, visitor, { skipVisitor: waiting });
      savePrefs();
      if (!waiting) persist();
      renderAll();
      window.dispatchEvent(new CustomEvent("cativo:auth-applied", { detail }));
      toast(detail.reason === "signup" ? "Conta criada! Seu progresso agora é salvo." : "Você entrou. Seu progresso agora é salvo.");
    } else {
      hydrating = false;
      pendingVisitorState = null;
      clearTimeout(hydrateTimer);
      const theme = state.theme;
      const cookie = state.cookieAccepted;
      state = defaultState();
      state.theme = theme;
      state.cookieAccepted = cookie;
      renderAll();
      window.dispatchEvent(new CustomEvent("cativo:auth-applied", { detail }));
      if (detail.reason === "signout") toast("Você saiu. O progresso desta sessão não será salvo.");
    }
  }

  if (window.CativoAuth) CativoAuth.onChange(handleAuthChange);
  window.addEventListener("cativo:remote-progress", (e) => {
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    if (!user || !e.detail || e.detail.userId !== user.id) return;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    clearTimeout(hydrateTimer);
    hydrating = false;
    pendingVisitorState = null;
    state = sanitizeForUser(e.detail.state);
    savePrefs();
    renderAll();
    toast("Progresso sincronizado com a nuvem.");
  });
  window.addEventListener("cativo:remote-empty", (e) => {
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    if (!user || !hydrating || !e.detail || e.detail.userId !== user.id) return;
    clearTimeout(hydrateTimer);
    hydrating = false;
    if (pendingVisitorState && hasProgressData(pendingVisitorState)) {
      state = sanitizeForUser(pendingVisitorState);
      pendingVisitorState = null;
      renderAll();
      if (window.CativoProgressStore) CativoProgressStore.save(user.id, state, true);
    } else {
      // Nuvem vazia: envia o estado inicial da conta (tema, meta etc. já saneados).
      if (window.CativoProgressStore) CativoProgressStore.save(user.id, state, true);
    }
  });

  window.CativoApp = {
    getYear: () => selectedYear,
    setYear: setSelectedYear,
    getYearLabel: () => (window.CativoSubjects ? CativoSubjects.yearById(selectedYear).label : ""),
    getState: () => state,
    getUser: () => (window.CativoAuth ? CativoAuth.getUser() : null),
    isLoggedIn: () => !!(window.CativoAuth && CativoAuth.getUser()),
    save, persist, toast, addActivity, showView, pushChat, addSchedule,
    subjectOf, subjectsForYear,
    subjectColor: (id) => safeColor(subjectOf(id).color),
    esc, rich, richInline, mdInline, uid, safeColor,
    openSummary: (subjectId, summaryId) => {
      activeSummarySubject = subjectId || "todas";
      openSummaryId = summaryId || null;
      $("#resumoSearch").value = "";
      showView("resumos", { focus: true });
    },
    renderAll, renderStats, renderSubjects,
    completeModule: (moduleId) => { if (window.CativoUI && CativoUI.completeModule) CativoUI.completeModule(moduleId); },
  };

  savePrefs();
  renderAll();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {});
  }
})();
