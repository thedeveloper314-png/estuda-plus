/* Cativo Estudos — interface: ano escolar, conta, trilhas, progresso de módulos e feedback. */
(function () {
  "use strict";

  const App = window.CativoApp;
  if (!App) return;
  const $ = (id) => document.getElementById(id);
  const esc = App.esc;
  const LETTERS = ["A", "B", "C", "D", "E"];
  const ui = {
    trilhaSubject: "todas",
    query: "",
    dataByYear: new Map(),
    openModuleId: null,
    authTab: "login",
    lastFocus: null,
    pulseTimer: null,
  };

  /* ---------------- Utilitários ---------------- */
  function subjectMeta(id) {
    return (window.CativoSubjects && CativoSubjects.byId(id)) || { id, name: "Geral", icon: "📘", color: "#64748b" };
  }
  function fgFor(meta) { return window.CativoSubjects ? CativoSubjects.contrastText(meta.color) : "#ffffff"; }
  function pulseVisitor() {
    const b = $("visitorBanner");
    if (!b) return;
    if (!CativoAuth.getUser()) b.classList.remove("hidden");
    b.classList.remove("attention");
    void b.offsetWidth;
    b.classList.add("attention");
    clearTimeout(ui.pulseTimer);
    ui.pulseTimer = setTimeout(() => b.classList.remove("attention"), 900);
  }
  function promptLogin(message) {
    pulseVisitor();
    App.toast(message || "Crie sua conta para salvar seu progresso.");
  }
  function normalize(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  /* ---------------- Ano escolar ---------------- */
  function populateYears() {
    const years = window.CativoSubjects ? CativoSubjects.years : [];
    ["yearSelectTop", "yearSelectSide", "yearSelectTrilhas"].forEach((id) => {
      const sel = $(id);
      if (!sel) return;
      sel.innerHTML = years.map((y) => `<option value="${esc(y.id)}">${esc(y.label)} · ${esc(y.stage)}</option>`).join("");
      sel.addEventListener("change", () => App.setYear(sel.value));
    });
    syncYearSelects();
  }
  function syncYearSelects() {
    const year = App.getYear();
    ["yearSelectTop", "yearSelectSide", "yearSelectTrilhas"].forEach((id) => { if ($(id)) $(id).value = year; });
    if ($("tutorYearBadge")) $("tutorYearBadge").textContent = App.getYearLabel();
  }

  /* ---------------- Conta e visitante ---------------- */
  function updateAuthUI() {
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    const demo = window.CativoAuth ? CativoAuth.isDemo() : true;
    const logged = !!user;
    const banner = $("visitorBanner");
    if (banner) banner.classList.toggle("hidden", logged);
    const accBtn = $("accountBtn");
    if (accBtn) {
      accBtn.textContent = logged ? "Minha conta" : "Entrar";
      accBtn.classList.toggle("btn-dark", logged);
      accBtn.classList.toggle("btn-line", !logged);
    }
    const sideBtn = $("sidebarAuthBtn");
    if (sideBtn) sideBtn.textContent = logged ? "Minha conta" : "Entrar ou criar conta";
    const note = $("progressAccountNote");
    if (note) note.textContent = !logged ? "Visitante: progresso não está sendo salvo" : (user.demo ? "Conta local de demonstração — salvo neste navegador" : "Sincronizado com sua conta");
    if ($("authModal") && !$("authModal").hidden) paintAuthModal();
  }

  function paintAuthModal() {
    const user = window.CativoAuth ? CativoAuth.getUser() : null;
    const demo = window.CativoAuth ? CativoAuth.isDemo() : true;
    const loggedOut = $("authLoggedOut");
    const box = $("authAccountBox");
    const recovery = $("authRecoveryBox");
    const note = $("authModeNote");
    const title = $("authTitle");
    const isRecovery = !!(user && window.CativoAuth && CativoAuth.isRecovery && CativoAuth.isRecovery());
    if (recovery) recovery.classList.toggle("hidden", !isRecovery);
    if (note) {
      note.textContent = demo
        ? "Modo local de demonstração: ainda sem servidor configurado, a conta e o progresso ficam somente neste navegador. Para contas reais e sincronização, configure o Supabase em js/config.js."
        : "Contas reais via Supabase. Seu progresso é sincronizado com segurança e protegido por regras de acesso.";
    }
    if (isRecovery) {
      loggedOut.hidden = true;
      box.classList.add("hidden");
      title.textContent = "Redefina sua senha.";
      if ($("authRecoveryError")) $("authRecoveryError").textContent = "";
      return;
    }
    if (user) {
      loggedOut.hidden = true;
      box.classList.remove("hidden");
      $("authUserEmail").textContent = user.email || "Conta Cativo";
      $("authUserMode").textContent = user.demo
        ? "Conta local de demonstração — os dados ficam apenas neste navegador."
        : "Conta conectada ao Supabase — progresso, cronogramas e histórico sincronizados.";
      title.textContent = "Sua conta Cativo.";
    } else {
      loggedOut.hidden = false;
      box.classList.add("hidden");
      setAuthTab(ui.authTab);
    }
  }

  function setAuthTab(tab) {
    ui.authTab = tab === "signup" ? "signup" : "login";
    const isSignup = ui.authTab === "signup";
    document.querySelectorAll("[data-auth-tab]").forEach((b) => {
      const active = b.dataset.authTab === ui.authTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if ($("authTitle")) $("authTitle").textContent = isSignup ? "Crie sua conta e salve seu progresso." : "Entre para salvar seu progresso.";
    if ($("authSubmit")) $("authSubmit").textContent = isSignup ? "Criar conta" : "Entrar";
    if ($("authPassword")) $("authPassword").setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    if ($("authError")) $("authError").textContent = "";
    if ($("authOk")) $("authOk").classList.add("hidden");
  }

  function openAuth(tab) {
    const modal = $("authModal");
    if (!modal) return;
    ui.lastFocus = document.activeElement;
    ui.authTab = tab === "signup" ? "signup" : "login";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    paintAuthModal();
    if ($("authError")) $("authError").textContent = "";
    if ($("authOk")) $("authOk").classList.add("hidden");
    setTimeout(() => {
      const target = CativoAuth.getUser() ? $("authLogout") : $("authEmail");
      if (target) target.focus();
    }, 30);
  }

  function closeAuth() {
    const modal = $("authModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if ($("feedbackModal") && $("feedbackModal").hidden) document.body.classList.remove("modal-open");
    if (ui.lastFocus && typeof ui.lastFocus.focus === "function") ui.lastFocus.focus();
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const email = $("authEmail").value.trim();
    const password = $("authPassword").value;
    const error = $("authError");
    const ok = $("authOk");
    const btn = $("authSubmit");
    error.textContent = "";
    ok.classList.add("hidden");
    if (!window.CativoAuth) { error.textContent = "Autenticação indisponível neste carregamento."; return; }
    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = ui.authTab === "signup" ? "Criando conta..." : "Entrando...";
    try {
      if (ui.authTab === "signup") {
        const result = await CativoAuth.signUp(email, password);
        if (result.needsConfirmation) {
          ok.textContent = "Conta criada! Enviamos um link de confirmação para o seu e-mail. Confirme antes de entrar.";
          ok.classList.remove("hidden");
          return;
        }
      } else {
        await CativoAuth.signIn(email, password);
      }
      $("authForm").reset();
      closeAuth();
    } catch (err) {
      error.textContent = err && err.message ? err.message : "Não foi possível concluir. Tente novamente.";
    } finally {
      btn.disabled = false;
      btn.textContent = $("authLoggedOut").hidden ? original : (ui.authTab === "signup" ? "Criar conta" : "Entrar");
    }
  }

  async function handleForgot() {
    const error = $("authError");
    const ok = $("authOk");
    error.textContent = "";
    ok.classList.add("hidden");
    try {
      await CativoAuth.requestPasswordReset($("authEmail").value.trim());
      ok.textContent = "Enviamos as instruções de recuperação para o seu e-mail.";
      ok.classList.remove("hidden");
    } catch (err) {
      error.textContent = err && err.message ? err.message : "Não foi possível enviar o e-mail.";
    }
  }

  function bindAuth() {
    if (window.CativoAuth) CativoAuth.onChange(updateAuthUI);
    ["accountBtn", "sidebarAuthBtn", "visitorLoginBtn"].forEach((id) => {
      const b = $(id);
      if (b) b.addEventListener("click", () => openAuth("login"));
    });
    if ($("authClose")) $("authClose").addEventListener("click", closeAuth);
    if ($("authModal")) $("authModal").addEventListener("click", (e) => { if (e.target === $("authModal")) closeAuth(); });
    document.querySelectorAll("[data-auth-tab]").forEach((b) => b.addEventListener("click", () => setAuthTab(b.dataset.authTab)));
    if ($("authForm")) $("authForm").addEventListener("submit", handleAuthSubmit);
    if ($("authForgot")) $("authForgot").addEventListener("click", handleForgot);
    if ($("authRecoveryForm")) {
      $("authRecoveryForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const err = $("authRecoveryError");
        const btn = $("authRecoverySubmit");
        err.textContent = "";
        btn.disabled = true;
        try {
          await CativoAuth.updatePassword($("authNewPassword").value);
          $("authRecoveryForm").reset();
          App.toast("Senha alterada! Sua conta continua conectada.");
          paintAuthModal();
          const target = $("authLogout");
          if (target) target.focus();
        } catch (ex) {
          err.textContent = ex && ex.message ? ex.message : "Não foi possível alterar a senha.";
        } finally {
          btn.disabled = false;
        }
      });
    }
    if ($("authLogout")) {
      $("authLogout").addEventListener("click", async () => {
        await CativoAuth.signOut();
        setAuthTab("login");
        const modal = $("authModal");
        if (modal) modal.hidden = true;
        document.body.classList.remove("modal-open");
        if (ui.lastFocus && typeof ui.lastFocus.focus === "function") ui.lastFocus.focus();
      });
    }
  }

  /* ---------------- Trilhas ---------------- */
  async function loadYearData(year, force) {
    if (!force && ui.dataByYear.has(year)) return ui.dataByYear.get(year);
    const data = await CativoCurriculum.getYearData(year);
    ui.dataByYear.set(year, data);
    return data;
  }

  function completedInYear(year) {
    const st = App.getState();
    return Object.keys(st.completedModules || {}).filter((id) => id.includes("-" + year + "-")).length;
  }

  function moduleProgressFor(moduleId) {
    return (App.getState().moduleProgress || {})[moduleId] || null;
  }

  function renderTrilhaChips(data) {
    const year = App.getYear();
    const subjects = window.CativoSubjects ? CativoSubjects.subjects : [];
    const counts = {};
    if (data) (data.subjects || []).forEach((b) => { counts[b.subjectId] = (b.modules || []).length; });
    const opts = [{ id: "todas", name: "Todas", icon: "✨", color: "#14120f" }, ...subjects];
    $("trilhaChips").innerHTML = opts.map((s) => {
      const count = s.id === "todas"
        ? subjects.reduce((sum, x) => sum + (counts[x.id] ?? (CativoCurriculum.countFor(x.id, year) || 0)), 0)
        : (counts[s.id] ?? (CativoCurriculum.countFor(s.id, year) || 0));
      if (s.id !== "todas" && !count) return "";
      return `<button type="button" class="chip trilha-chip ${ui.trilhaSubject === s.id ? "active" : ""}" data-trilha-subject="${esc(s.id)}" aria-pressed="${ui.trilhaSubject === s.id}">
        <span class="trilha-dot" style="background:${App.safeColor(s.color)}" aria-hidden="true"></span>${esc(s.name)} <span class="trilha-chip-count">${count}</span>
      </button>`;
    }).join("");
  }

  function moduleCardHtml(block, m, index) {
    const meta = subjectMeta(block.subjectId);
    const color = App.safeColor(meta.color);
    const fg = fgFor(meta);
    const st = App.getState();
    const prog = moduleProgressFor(m.id);
    const answers = (prog && prog.answers) || {};
    const exercises = Array.isArray(m.exercises) ? m.exercises : [];
    const answeredCount = exercises.filter((ex) => answers[ex.id] !== undefined).length;
    const correct = exercises.filter((ex) => answers[ex.id] === ex.answer).length;
    const completed = !!st.completedModules[m.id];
    const open = ui.openModuleId === m.id;
    const bodyId = "trilha-body-" + m.id;

    const formulas = (m.formulas || []).length
      ? `<div class="trilha-block"><h3>Fórmulas e regras-chave</h3><ul class="trilha-formulas">${m.formulas.map((f) => `<li>${App.richInline(f)}</li>`).join("")}</ul></div>` : "";
    const examples = (m.examples || []).length
      ? `<div class="trilha-block"><h3>Exemplos práticos</h3><ul class="trilha-examples">${m.examples.map((ex) => `<li>${App.richInline(ex)}</li>`).join("")}</ul></div>` : "";
    const keyPoints = (m.keyPoints || []).length
      ? `<div class="trilha-block key-points"><strong>💡 Ideias-chave</strong><ul>${m.keyPoints.map((k) => `<li>${App.richInline(k)}</li>`).join("")}</ul></div>` : "";

    const exercisesHtml = exercises.map((ex, i) => {
      const chosen = answers[ex.id];
      const answered = chosen !== undefined;
      const isRight = answered && chosen === ex.answer;
      const options = (ex.options || []).map((opt, oi) => {
        const optCorrect = answered && oi === ex.answer;
        const optWrong = answered && chosen === oi && oi !== ex.answer;
        const mark = optCorrect
          ? `<span aria-hidden="true">✔</span><span class="sr-only">Resposta correta</span>`
          : (optWrong ? `<span aria-hidden="true">✕</span><span class="sr-only">Sua resposta</span>` : "");
        return `<button type="button" class="trilha-option ${optCorrect ? "correct" : ""} ${optWrong ? "wrong" : ""}" data-ex-answer="${esc(m.id)}" data-ex-id="${esc(ex.id)}" data-ex-opt="${oi}" ${answered ? "disabled" : ""}>
          <span class="letter">${LETTERS[oi]}</span><span class="trilha-option-text">${App.richInline(opt)}</span>${mark}
        </button>`;
      }).join("");
      return `<div class="trilha-exercise ${answered ? (isRight ? "correct" : "wrong") : ""}">
        <p class="trilha-ex-question"><span class="trilha-ex-num">${String(i + 1).padStart(2, "0")}</span> ${App.richInline(ex.prompt)}</p>
        <div class="trilha-options" role="group" aria-label="Alternativas do exercício ${i + 1}">${options}</div>
        ${answered ? `<div class="explanation"><strong>${isRight ? "✅ Correto!" : "❌ Resposta correta: " + (LETTERS[ex.answer] || "?")}</strong><br>${App.rich(ex.explanation)}</div>` : ""}
      </div>`;
    }).join("");

    const actionLabel = completed ? "✔ Módulo concluído" : "Marcar módulo como concluído (+15 XP)";
    return `<article class="trilha-module ${completed ? "done" : ""} ${open ? "open" : ""}" style="--subject-color:${color};--subject-fg:${fg}">
      <button type="button" class="trilha-module-toggle" data-module-toggle="${esc(m.id)}" aria-expanded="${open}" aria-controls="${esc(bodyId)}">
        <span class="trilha-module-num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <span class="trilha-module-title">${esc(m.title)}</span>
        <span class="trilha-module-meta">
          ${completed ? `<span class="tag tag-done">✔ Concluído</span>` : ""}
          <span class="tag">${answeredCount}/${exercises.length} exercícios</span>
          <span class="chevron" aria-hidden="true">${open ? "−" : "+"}</span>
        </span>
      </button>
      ${open ? `<div class="trilha-module-body" id="${esc(bodyId)}">
        <div class="trilha-theory">${App.rich(m.summary || "")}</div>
        ${formulas}${examples}${keyPoints}
        <div class="trilha-block trilha-exercises">
          <h3>Exercícios de fixação <span class="muted small">· gabarito comentado</span></h3>
          ${exercisesHtml || `<p class="muted small">Este módulo ainda não tem exercícios cadastrados.</p>`}
        </div>
        <div class="trilha-module-actions">
          <button type="button" class="btn ${completed ? "btn-line" : "btn-dark"}" data-module-complete="${esc(m.id)}" ${completed ? "disabled" : ""}>${actionLabel}</button>
          <span class="muted small">${answeredCount}/${exercises.length} respondidos · ${correct} ${correct === 1 ? "acerto" : "acertos"}${prog && prog.completed ? " · concluído" : ""}</span>
        </div>
      </div>` : ""}
    </article>`;
  }

  function renderTrilhaList() {
    const year = App.getYear();
    const data = ui.dataByYear.get(year);
    const list = $("trilhaList");
    if (!list) return null;
    const query = normalize(ui.query.trim());
    let totalShown = 0;
    if (!data) return null;

    const html = (data.subjects || []).map((block) => {
      const meta = subjectMeta(block.subjectId);
      const color = App.safeColor(meta.color);
      const fg = fgFor(meta);
      if (ui.trilhaSubject !== "todas" && block.subjectId !== ui.trilhaSubject) return "";
      const allModules = block.modules || [];
      const modules = allModules.filter((m) => {
        if (!query) return true;
        const hay = normalize([m.title, m.summary, (m.keyPoints || []).join(" "), (m.formulas || []).join(" "), (m.examples || []).join(" "), (m.exercises || []).map((e) => e.prompt + " " + e.options.join(" ")).join(" ")].join(" "));
        return query.split(/\s+/).every((w) => hay.includes(w));
      });
      if (!modules.length) return "";
      totalShown += modules.length;
      const completedCount = allModules.filter((m) => App.getState().completedModules[m.id]).length;
      const pct = allModules.length ? Math.round((completedCount / allModules.length) * 100) : 0;
      return `<section class="trilha-subject" aria-labelledby="trilha-subject-${esc(block.subjectId)}" style="--subject-color:${color};--subject-fg:${fg};--subject-text:${fg}">
        <header class="trilha-subject-head">
          <span class="trilha-subject-mark" style="background:${color};color:${fg}" aria-hidden="true">${esc(meta.icon)}</span>
          <div class="trilha-subject-title">
            <h2 id="trilha-subject-${esc(block.subjectId)}">${esc(meta.name)}</h2>
            <p class="muted small">${modules.length} ${modules.length === 1 ? "módulo" : "módulos"} em ${esc(App.getYearLabel())}${query ? ` · ${allModules.length} no total` : ""}</p>
          </div>
          <div class="trilha-subject-progress">
            <div class="progress" role="progressbar" aria-label="Módulos concluídos de ${esc(meta.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar" style="width:${pct}%;background:${color}"></div></div>
            <span class="muted small">${completedCount}/${allModules.length} concluídos</span>
          </div>
        </header>
        <div class="trilha-modules">${modules.map((m, i) => moduleCardHtml(block, m, i)).join("")}</div>
      </section>`;
    }).join("");

    list.innerHTML = html || `<div class="panel empty">Nenhum módulo encontrado para essa busca${ui.trilhaSubject !== "todas" ? " nesta matéria" : ""}. <button class="link-btn" type="button" id="trilhaClearFilters">Limpar filtros</button></div>`;
    return totalShown;
  }

  function updateTrilhaStats(shown) {
    const year = App.getYear();
    const yLabel = App.getYearLabel();
    const data = ui.dataByYear.get(year);
    if ($("trilhaSubtitle")) $("trilhaSubtitle").textContent = `Módulos de ${yLabel} com teoria completa, exemplos, fórmulas/regras e exercícios com gabarito comentado.`;
    const total = data ? (data.subjects || []).reduce((a, b) => a + (b.modules || []).length, 0) : CativoCurriculum.totalModules(year);
    const done = completedInYear(year);
    const subjCount = data ? (data.subjects || []).length : (CativoCurriculum.totalModules(year) ? 14 : 0);
    if ($("trilhaStats")) $("trilhaStats").textContent = `${total} módulos · ${subjCount} matérias · ${done} ${done === 1 ? "concluído" : "concluídos"} em ${yLabel}`;
    const note = $("trilhaProgressNote");
    if (note) {
      if (!App.isLoggedIn()) note.textContent = "Você está no modo visitante: pode abrir e ler todos os módulos. Para responder exercícios, concluir módulos e guardar seu avanço, entre na sua conta.";
      else if (App.getUser() && App.getUser().demo) note.textContent = "Conta local de demonstração: módulos concluídos e respostas ficam salvos apenas neste navegador.";
      else note.textContent = `Progresso salvo na sua conta · ${done} de ${total} módulos concluídos em ${yLabel}.`;
    }
  }

  async function renderTrilhas(force) {
    const year = App.getYear();
    renderTrilhaChips(ui.dataByYear.get(year) || null);
    $("trilhaSubtitle").textContent = `Carregando módulos de ${App.getYearLabel()}...`;
    if (!ui.dataByYear.has(year) || force) {
      $("trilhaList").innerHTML = `<div class="panel empty trilha-loading"><span class="loading-dot" aria-hidden="true"></span> Carregando trilhas de ${esc(App.getYearLabel())}...</div>`;
      try {
        await loadYearData(year, force);
      } catch (err) {
        $("trilhaList").innerHTML = `<div class="panel empty">Não foi possível carregar as trilhas deste ano agora. Verifique sua conexão e tente novamente. <button class="btn btn-line" type="button" id="trilhaRetry">Tentar novamente</button></div>`;
        if ($("trilhaStats")) $("trilhaStats").textContent = "";
        return;
      }
      if (App.getYear() !== year) return;
    }
    const data = ui.dataByYear.get(year);
    renderTrilhaChips(data);
    const shown = renderTrilhaList();
    updateTrilhaStats(shown);
  }

  function findModule(moduleId) {
    const data = ui.dataByYear.get(App.getYear());
    return CativoCurriculum.findModule(data, moduleId);
  }

  function answerExercise(moduleId, exId, optionIndex) {
    if (!App.isLoggedIn()) {
      promptLogin("Crie sua conta ou entre para responder e salvar seus acertos.");
      return;
    }
    const found = findModule(moduleId);
    if (!found) return;
    const m = found.module;
    const ex = (m.exercises || []).find((x) => x.id === exId);
    if (!ex) return;
    const st = App.getState();
    const prog = st.moduleProgress[moduleId] || { answers: {}, correct: 0, total: (m.exercises || []).length, completed: false, updatedAt: Date.now() };
    if (prog.answers[exId] !== undefined) return;
    prog.answers[exId] = optionIndex;
    prog.total = (m.exercises || []).length;
    prog.correct = (m.exercises || []).filter((x) => prog.answers[x.id] === x.answer).length;
    prog.updatedAt = Date.now();
    st.moduleProgress[moduleId] = prog;
    const right = optionIndex === ex.answer;
    ui.openModuleId = moduleId;
    if (right) App.addActivity(1, 5, "Exercício correto");
    else { App.save(); App.toast("Resposta registrada. Leia o gabarito comentado."); }
    App.renderSubjects();
    const shown = renderTrilhaList();
    updateTrilhaStats(shown);
    const target = document.querySelector(`[data-ex-answer="${moduleId}"][data-ex-id="${exId}"][data-ex-opt="${ex.answer}"]`);
    if (target) target.focus({ preventScroll: true });
  }

  function completeModule(moduleId) {
    if (!App.isLoggedIn()) {
      promptLogin("Crie sua conta ou entre para concluir o módulo e salvar seu progresso.");
      return;
    }
    const found = findModule(moduleId);
    if (!found) return;
    const st = App.getState();
    if (st.completedModules[moduleId]) return;
    st.completedModules[moduleId] = true;
    const prog = st.moduleProgress[moduleId];
    if (prog) { prog.completed = true; prog.updatedAt = Date.now(); }
    ui.openModuleId = moduleId;
    App.addActivity(5, 15, "Módulo concluído");
    App.renderSubjects();
    const shown = renderTrilhaList();
    updateTrilhaStats(shown);
    const target = document.querySelector(`[data-module-toggle="${moduleId}"]`);
    if (target) target.focus({ preventScroll: true });
    if (currentViewIs("progresso")) renderModuleProgressSummary();
  }

  function currentViewIs(name) {
    const v = $("view-" + name);
    return !!(v && v.classList.contains("active"));
  }

  function bindTrilhas() {
    const chips = $("trilhaChips");
    if (chips) chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-trilha-subject]");
      if (!b) return;
      ui.trilhaSubject = b.dataset.trilhaSubject;
      renderTrilhaChips(ui.dataByYear.get(App.getYear()) || null);
      const shown = renderTrilhaList();
      updateTrilhaStats(shown);
    });
    const search = $("trilhaSearch");
    if (search) search.addEventListener("input", () => {
      ui.query = search.value;
      const shown = renderTrilhaList();
      updateTrilhaStats(shown);
    });
    const list = $("trilhaList");
    if (list) list.addEventListener("click", (e) => {
      if (e.target.closest("#trilhaRetry")) { renderTrilhas(true); return; }
      if (e.target.closest("#trilhaClearFilters")) {
        ui.trilhaSubject = "todas"; ui.query = "";
        if ($("trilhaSearch")) $("trilhaSearch").value = "";
        renderTrilhaChips(ui.dataByYear.get(App.getYear()) || null);
        const shown = renderTrilhaList(); updateTrilhaStats(shown);
        return;
      }
      const toggle = e.target.closest("[data-module-toggle]");
      if (toggle) {
        const id = toggle.dataset.moduleToggle;
        ui.openModuleId = ui.openModuleId === id ? null : id;
        const shown = renderTrilhaList();
        updateTrilhaStats(shown);
        const again = document.querySelector(`[data-module-toggle="${id}"]`);
        if (again) again.focus({ preventScroll: true });
        return;
      }
      const opt = e.target.closest("[data-ex-answer]");
      if (opt) { answerExercise(opt.dataset.exAnswer, opt.dataset.exId, Number(opt.dataset.exOpt)); return; }
      const comp = e.target.closest("[data-module-complete]");
      if (comp) { completeModule(comp.dataset.moduleComplete); return; }
    });
    window.addEventListener("cativo:open-trilha", (e) => {
      ui.trilhaSubject = (e.detail && e.detail.subjectId) || "todas";
      ui.query = "";
      if ($("trilhaSearch")) $("trilhaSearch").value = "";
      App.showView("trilhas", { focus: true });
    });
  }

  /* ---------------- Progresso dos módulos ---------------- */
  function renderModuleProgressSummary() {
    const host = $("moduleProgressSummary");
    if (!host) return;
    const year = App.getYear();
    const st = App.getState();
    const totalModules = CativoCurriculum.totalModules(year) || (ui.dataByYear.get(year)?.subjects || []).reduce((a, b) => a + b.modules.length, 0);
    const doneModules = completedInYear(year);
    const subjects = window.CativoSubjects ? CativoSubjects.subjects : [];
    const rows = subjects.map((s) => {
      const total = CativoCurriculum.countFor(s.id, year) || ((ui.dataByYear.get(year)?.subjects || []).find((b) => b.subjectId === s.id)?.modules || []).length;
      const done = Object.keys(st.completedModules || {}).filter((id) => id.startsWith(modulePrefix(s.id)) && id.includes("-" + year + "-")).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const color = App.safeColor(s.color);
      return `<div class="progress-row module-progress-row">
        <span><span aria-hidden="true">${esc(s.icon)}</span> ${esc(s.name)}</span>
        <div class="progress" role="progressbar" aria-label="Módulos concluídos de ${esc(s.name)} em ${esc(App.getYearLabel())}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar" style="width:${pct}%;background:${color}"></div></div>
        <span class="muted small">${done}/${total} módulos</span>
      </div>`;
    }).join("");
    const chatCount = (st.chatHistory || []).length;
    const schedCount = (st.schedules || []).length;
    const note = !App.isLoggedIn()
      ? `<div class="visitor-inline-note"><strong>Modo visitante:</strong> este progresso não está sendo salvo. <button class="link-btn" type="button" data-open-auth="1">Entrar ou criar conta</button> para guardar módulos, acertos e cronogramas.</div>`
      : "";
    host.innerHTML = `${note}
      <p class="muted small"><strong>${doneModules}</strong> de <strong>${totalModules}</strong> módulos concluídos em ${esc(App.getYearLabel())} · <strong>${chatCount}</strong> ${chatCount === 1 ? "mensagem" : "mensagens"} no Cativo IA · <strong>${schedCount}</strong> ${schedCount === 1 ? "cronograma salvo" : "cronogramas salvos"}</p>
      <div class="progress-table">${rows}</div>`;
    host.querySelectorAll("[data-open-auth]").forEach((b) => b.addEventListener("click", () => {
      const m = $("authModal");
      if (m) { openAuth("signup"); } else if (window.CativoFeedback) { /* sem modal de conta */ }
    }));
  }
  function modulePrefix(subjectId) {
    const map = {
      matematica: "mat", fisica: "fis", quimica: "qui", historia: "his", geografia: "geo", biologia: "bio",
      ingles: "ing", espanhol: "esp", redacao: "red", portugues: "por", "filosofia-sociologia": "fil",
      "ed-tecnologica": "tec", "ed-financeira": "fin", socioemocional: "soc"
    };
    return (map[subjectId] || subjectId) + "-";
  }

  /* ---------------- Eventos globais ---------------- */
  function bindGlobalEvents() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if ($("authModal") && !$("authModal").hidden) { e.preventDefault(); closeAuth(); }
    });
    window.addEventListener("cativo:visitor-save-attempt", pulseVisitor);
    window.addEventListener("cativo:sync-error", (e) => {
      if (e.detail && e.detail.message) App.toast(e.detail.message);
      const note = $("progressAccountNote");
      if (note && App.isLoggedIn()) note.textContent = "Salvo neste aparelho · sincronização pendente";
    });
    window.addEventListener("cativo:sync-ok", () => {
      const note = $("progressAccountNote");
      if (note && App.isLoggedIn() && !(App.getUser() && App.getUser().demo)) note.textContent = "Sincronizado com sua conta";
    });
    window.addEventListener("cativo:year-change", () => {
      syncYearSelects();
      ui.openModuleId = null;
      if (ui.trilhaSubject !== "todas" && !CativoSubjects.subjectIds.includes(ui.trilhaSubject)) ui.trilhaSubject = "todas";
      renderTrilhaChips(ui.dataByYear.get(App.getYear()) || null);
      if (currentViewIs("trilhas")) renderTrilhas();
      if (currentViewIs("progresso")) renderModuleProgressSummary();
      if (ui.dataByYear.has(App.getYear())) updateTrilhaStats();
    });
    window.addEventListener("cativo:view", (e) => {
      const name = e.detail && e.detail.name;
      if (name === "trilhas") renderTrilhas();
      if (name === "progresso") { updateAuthUI(); renderModuleProgressSummary(); }
    });
    window.addEventListener("cativo:auth-applied", () => {
      updateAuthUI();
      // Re-renderiza a view atual para refletir o estado da conta recém-carregado.
      if (currentViewIs("trilhas")) {
        renderTrilhaChips(ui.dataByYear.get(App.getYear()) || null);
        const shown = renderTrilhaList(); updateTrilhaStats(shown);
      }
      if (currentViewIs("progresso")) renderModuleProgressSummary();
    });
    // Mantém selects sincronizados também quando outra parte da UI troca o ano.
    if (window.CativoTutor) { /* tutor carrega depois; sem dependência aqui */ }
  }

  function init() {
    populateYears();
    bindAuth();
    bindTrilhas();
    bindGlobalEvents();
    bindCookieBar();
    bindFeedback();
    updateAuthUI();
    // Link de recuperação de senha do Supabase: abre o modal já pedindo a nova senha.
    if (window.CativoAuth && CativoAuth.consumeRecoveryFromUrl) {
      CativoAuth.consumeRecoveryFromUrl().then((ok) => { if (ok) openAuth("login"); }).catch(() => {});
    }
    // Carrega o manifesto para os números do painel (módulos por matéria/ano).
    if (window.CativoCurriculum) {
      CativoCurriculum.loadManifest().then(() => {
        App.renderStats();
        if (currentViewIs("painel")) App.renderSubjects();
        if (currentViewIs("progresso")) renderModuleProgressSummary();
        renderTrilhaChips(ui.dataByYear.get(App.getYear()) || null);
      }).catch(() => {});
    }
    window.CativoUI = { openAuth, closeAuth, renderTrilhas, completeModule };
  }

  function bindCookieBar() {
    const bar = $("cookieBar");
    const btn = $("cookieAccept");
    if (!bar || !btn) return;
    const accepted = localStorage.getItem("cookieAccepted") === "true";
    if (accepted) {
      bar.hidden = true;
      document.body.classList.remove("cookie-visible");
    } else {
      bar.hidden = false;
      document.body.classList.add("cookie-visible");
    }
    btn.addEventListener("click", () => {
      localStorage.setItem("cookieAccepted", "true");
      bar.hidden = true;
      document.body.classList.remove("cookie-visible");
    });
  }

  function bindFeedback() {
    const btn = $("sidebarFeedbackBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const modal = $("feedbackModal");
      if (!modal) return;
      ui.lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      if ($("feedbackError")) $("feedbackError").textContent = "";
      if ($("feedbackSuccess")) $("feedbackSuccess").classList.add("hidden");
      if ($("feedbackForm")) $("feedbackForm").reset();
      setTimeout(() => { const first = modal.querySelector("select, button, textarea"); if (first) first.focus(); }, 30);
    });
    if ($("feedbackClose")) $("feedbackClose").addEventListener("click", () => closeFeedback());
    if ($("feedbackDone")) $("feedbackDone").addEventListener("click", () => closeFeedback());
    if ($("feedbackModal")) $("feedbackModal").addEventListener("click", (e) => { if (e.target === $("feedbackModal")) closeFeedback(); });
    if ($("feedbackForm")) {
      $("feedbackForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const category = $("feedbackCategory").value;
        const stars = parseInt($("feedbackStars").dataset.rating || "0", 10);
        const message = $("feedbackMessage").value.trim();
        const error = $("feedbackError");
        const btn = $("feedbackSubmit");
        error.textContent = "";
        if (!category) { error.textContent = "Selecione uma categoria."; return; }
        if (!stars) { error.textContent = "Dê uma nota de 1 a 5 estrelas."; return; }
        if (!message) { error.textContent = "Escreva sua mensagem."; return; }
        btn.disabled = true;
        try {
          const user = window.CativoAuth ? CativoAuth.getUser() : null;
          if (user && window.CativoProgressStore) {
            await CativoProgressStore.submitFeedback(user.id, { category, stars, message });
          } else {
            const queue = JSON.parse(localStorage.getItem("feedbackQueue") || "[]");
            queue.push({ category, stars, message, createdAt: Date.now() });
            localStorage.setItem("feedbackQueue", JSON.stringify(queue));
          }
          closeFeedback();
          App.toast("Obrigado pelo feedback!");
        } catch (err) {
          error.textContent = err && err.message ? err.message : "Não foi possível enviar.";
        } finally {
          btn.disabled = false;
        }
      });
    }
    // Star rating
    const starsEl = $("feedbackStars");
    if (starsEl) {
      starsEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".star-btn");
        if (!btn) return;
        const rating = parseInt(btn.dataset.value, 10);
        starsEl.dataset.rating = String(rating);
        starsEl.querySelectorAll(".star-btn").forEach((b) => {
          const v = parseInt(b.dataset.value, 10);
          b.classList.toggle("filled", v <= rating);
          b.setAttribute("aria-checked", v <= rating ? "true" : "false");
        });
      });
      starsEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const current = parseInt(starsEl.dataset.rating || "0", 10);
          let next = current + (e.key === "ArrowRight" ? 1 : -1);
          next = Math.max(1, Math.min(5, next));
          starsEl.dataset.rating = String(next);
          starsEl.querySelectorAll(".star-btn").forEach((b) => {
            const v = parseInt(b.dataset.value, 10);
            b.classList.toggle("filled", v <= next);
            b.setAttribute("aria-checked", v <= next ? "true" : "false");
          });
          e.preventDefault();
        }
      });
    }
  }

  function closeFeedback() {
    const modal = $("feedbackModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if ($("authModal") && $("authModal").hidden) document.body.classList.remove("modal-open");
    if (ui.lastFocus && typeof ui.lastFocus.focus === "function") ui.lastFocus.focus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
