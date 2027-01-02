/* Nilo — tutor multifuncional do Kleen Academy (Professor, Auxiliador e Organizador). */
(function () {
  "use strict";

  const App = window.CativoApp;
  const cfg = window.CATIVO_CONFIG || {};
  const MODES = {
    professor: { label: "Professor", intro: "Vou explicar passo a passo, tirar dúvidas e criar exercícios no nível do seu ano escolar." },
    auxiliador: { label: "Auxiliador", intro: "Posso revisar sua redação com critérios do ENEM, resumir conteúdos e guiar a resolução de questões." },
    organizador: { label: "Organizador", intro: "Diga quantos dias e quanto tempo por dia você tem. Eu monto um cronograma com as matérias do seu ano." }
  };
  const QUICK = {
    professor: ["Explique um tópico do meu ano", "Crie um exercício para mim", "Como estudar para a prova?"],
    auxiliador: ["Revise minha redação", "Resuma este conteúdo: ", "Como resolver uma questão?"],
    organizador: ["Cronograma de 5 dias", "Rotina de 30 minutos por dia", "Cronograma para a semana de provas"]
  };

  let mode = "professor";
  let sending = false;
  let lastFocus = null;
  let cacheYear = null;
  let cacheData = null;

  const $ = (sel) => document.querySelector(sel);
  const el = (id) => document.getElementById(id);

  function isOpen() { const d = el("cativoTutor"); return !!d && !d.hidden; }
  function isDemoMode() { return !String(cfg.tutorEndpoint || "").trim(); }
  function user() { return App.getUser(); }
  function logged() { return App.isLoggedIn(); }

  async function yearData() {
    const year = App.getYear();
    if (cacheData && cacheYear === year) return cacheData;
    const data = await CativoCurriculum.getYearData(year);
    cacheYear = year;
    cacheData = data;
    return data;
  }

  function moduleList(data) {
    const out = [];
    (data.subjects || []).forEach((block) => {
      (block.modules || []).forEach((m) => out.push({ ...m, subjectId: block.subjectId, year: block.year }));
    });
    return out;
  }

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function findSubjectInText(text) {
    const t = norm(text);
    const subs = window.CativoSubjects ? CativoSubjects.subjects : [];
    return subs.find((s) => {
      const n = norm(s.name);
      if (t.includes(n)) return true;
      const first = n.split(/[\s/]+/)[0];
      return first.length >= 5 && t.includes(first);
    }) || null;
  }

  function scoreMatch(module, text) {
    const t = norm(text);
    const words = t.split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !["sobre", "como", "para", "onde", "porque", "minha", "meu", "uma", "voce", "pode", "quero", "preciso", "ajuda", "explica", "explique", "conteudo", "materia", "topico", "resumo", "resuma", "texto", "sobre"].includes(w));
    const hay = norm(module.title + " " + module.summary);
    let score = 0;
    words.forEach((w) => { if (hay.includes(w)) score += w.length >= 6 ? 2 : 1; });
    return score;
  }

  function pickBestModule(modules, text) {
    let best = null;
    let bestScore = 0;
    modules.forEach((m) => {
      const s = scoreMatch(m, text);
      if (s > bestScore) { best = m; bestScore = s; }
    });
    return bestScore >= 2 ? best : null;
  }

  function subjectName(id) {
    const s = window.CativoSubjects && CativoSubjects.byId(id);
    return s ? s.name : id;
  }

  function formatModuleExplanation(m, subjectId, yearLabel) {
    const subj = subjectName(subjectId || m.subjectId);
    const parts = [];
    parts.push(`**${m.title}** — ${subj} · ${yearLabel}`);
    parts.push(m.summary);
    if (m.formulas && m.formulas.length) parts.push("**Fórmulas e regras-chave**\n" + m.formulas.map((f) => `• ${f}`).join("\n"));
    if (m.examples && m.examples.length) parts.push("**Exemplo resolvido**\n" + m.examples.map((e) => `• ${e}`).join("\n"));
    if (m.keyPoints && m.keyPoints.length) parts.push("**Para guardar**\n" + m.keyPoints.map((k) => `• ${k}`).join("\n"));
    parts.push("Quer que eu crie um exercício sobre este tópico ou explique com outro exemplo?");
    return parts.join("\n\n");
  }

  function buildExercise(m, subjectId, index) {
    const ex = m.exercises && m.exercises[index];
    if (!ex) return null;
    const letters = ["A", "B", "C", "D", "E"];
    const opts = (ex.options || []).map((o, i) => `${letters[i]}) ${o}`).join("\n");
    return `**Exercício de fixação — ${m.title}** (${subjectName(subjectId)})\n\n${ex.prompt}\n\n${opts}\n\n**Gabarito comentado:** alternativa ${letters[ex.answer] || "?"}.\n${ex.explanation}`;
  }

  function matchBySubject(modules, subjectId) {
    const list = modules.filter((m) => m.subjectId === subjectId);
    return list.length ? list[Math.floor(Math.random() * list.length)] : null;
  }

  async function demoProfessor(message) {
    const data = await yearData();
    const modules = moduleList(data);
    const yearLabel = App.getYearLabel();
    if (!modules.length) return "Ainda não encontrei os módulos deste ano. Verifique sua conexão e tente abrir a aba Trilhas novamente.";
    const t = norm(message);
    const wantsExercise = /exerc|quest|teste|pratic|desafi|atividade/.test(t);
    const subject = findSubjectInText(message);
    let picked = pickBestModule(modules, message);

    if (!picked && subject) picked = matchBySubject(modules, subject.id);
    if (!picked && /prova|revis|estudar|rotina|planej/.test(t)) {
      const subs = (window.CativoSubjects ? CativoSubjects.subjects : []).map((s) => s.name);
      return `**Como estudar para a prova em ${yearLabel}**\n\n1. Escolha 2 ou 3 matérias por dia e alterne entre elas.\n2. Em cada bloco de 25 minutos: leia a teoria da trilha, explique em voz alta sem olhar e faça 2 exercícios.\n3. Anote os erros no Caderno e reveja no dia seguinte.\n4. Deixe o último dia apenas para revisão e descanso.\n\nMatérias do seu ano: ${subs.join(", ")}.\n\nDiga uma matéria ou um tópico (por exemplo: “explique funções do 1º grau”) e eu monto um plano mais específico.`;
    }
    if (!picked) {
      picked = modules[Math.floor(Math.random() * modules.length)];
    }
    if (wantsExercise) {
      const idx = Math.floor(Math.random() * Math.max(1, picked.exercises?.length || 0));
      const ex = buildExercise(picked, picked.subjectId, idx);
      if (ex) return `Vamos praticar! Tente resolver antes de olhar o gabarito.\n\n${ex}\n\nQuer outro exercício ou a explicação completa do tópico?`;
    }
    return formatModuleExplanation(picked, picked.subjectId, yearLabel);
  }

  async function demoAuxiliador(message) {
    const data = await yearData();
    const modules = moduleList(data);
    const t = norm(message);
    const cleaned = message.trim();

    // 1) Revisão de redação: texto longo enviado diretamente.
    const looksLikeEssay = cleaned.length >= 320 && cleaned.split(/\s+/).length >= 55;
    if (looksLikeEssay) {
      const words = cleaned.split(/\s+/).filter(Boolean).length;
      const paragraphs = cleaned.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p.length > 40);
      const n = norm(cleaned);
      const connectors = ["portanto", "alem disso", "dessa forma", "desse modo", "por isso", "em suma", "portanto", "assim", "contudo", "entretanto", "por outro lado", "diante disso", "logo"].filter((c) => n.includes(c));
      const hasThesis = /(deve|precisa|e necessario|e fundamental|e urgente|torna-se|e preciso)/.test(n);
      const proposalSignals = ["governo", "ministerio", "escola", "escolas", "campanha", "lei", "policia", "ong", "sociedade civil", "familia", "empresa", "midia", "secretaria", "estado", "municipio"].filter((c) => n.includes(c));
      const hasProposal = proposalSignals.length > 0 && /(deve|devem|precisa|precisam|promova|promover|crie|criar|amplie|ampliar|garanta|garantir|implemente|implementar|realize|realizar|ofereca|oferecer)/.test(n);
      const lines = [];
      lines.push("**Revisão guiada da sua redação (modo demonstração)**");
      lines.push(`Seu texto tem cerca de **${words} palavras** e **${paragraphs.length} ${paragraphs.length === 1 ? "parágrafo" : "parágrafos"}**. Uma dissertação-argumentativa costuma ter 4 parágrafos e entre 25 e 30 linhas (mais de 300 palavras).`);
      lines.push("**O que já aparece bem**\n" + [
        connectors.length ? `• Conectivos percebidos: ${[...new Set(connectors)].join(", ")}.` : "• Ainda não identifiquei conectivos claros entre ideias.",
        hasThesis ? "• Há marcas de posicionamento/tese." : "• A tese ainda não está explícita — deixe claro qual é o seu ponto de vista já na introdução.",
      ].join("\n"));
      lines.push("**O que revisar**\n" + [
        paragraphs.length < 4 ? "• Divida o texto em 4 parágrafos: introdução (tese + dois caminhos), dois desenvolvimentos e conclusão com proposta." : "• Estrutura de parágrafos adequada; verifique se cada desenvolvimento defende uma ideia diferente.",
        connectors.length < 3 ? "• Use conectivos variados no início dos parágrafos (Além disso, Dessa forma, Diante disso, Portanto)." : "• Amplie a variedade dos conectivos para não repetir os mesmos.",
        hasProposal ? `• Proposta de intervenção: agentes identificados (${[...new Set(proposalSignals)].slice(0, 3).join(", ")}). Confira se há ação, meio/modo, finalidade e detalhamento.` : "• Faltam elementos da proposta de intervenção: agente + ação + meio/modo + finalidade + detalhamento.",
      ].join("\n"));
      lines.push("**Próximo passo**\nReescreva um parágrafo por vez aplicando uma melhoria. Se o Nilo estiver conectado ao backend, o tutor faz a correção detalhada por competência; aqui, a análise é local e serve como roteiro.");
      return lines.join("\n\n");
    }

    // 2) Pedido de resumo de um texto colado.
    const wantsSummary = /resum|sintetiz|condens|tldr/.test(t);
    if (wantsSummary) {
      const body = cleaned.replace(/^[^:]*:\s*/, "");
      const topicPicked = pickBestModule(modules, cleaned);
      if (body.length > 120 && body !== cleaned || (body.length > 120 && topicPicked === null)) {
        const sentences = body.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 15);
        const key = sentences.slice(0, 4);
        return `**Resumo do texto enviado**\n\n${key.map((s) => `• ${s}`).join("\n")}\n\n**Ideia central:** ${key[0] || "não foi possível identificar."}\n\nDica: transforme cada tópico acima em uma pergunta e tente responder sem olhar o texto.`;
      }
      if (topicPicked) return `**Resumo de ${topicPicked.title}** (${subjectName(topicPicked.subjectId)})\n\n${topicPicked.keyPoints.map((k) => `• ${k}`).join("\n")}\n\n${topicPicked.summary.split("\n\n")[0]}`;
      return "Para resumir, cole o texto depois de “Resuma este conteúdo:” ou diga o nome do tópico (por exemplo: “Resuma fotossíntese”). Também posso explicar qualquer módulo das trilhas do seu ano.";
    }

    // 3) Pedido de resolução guiada de questão.
    const topicPicked = pickBestModule(modules, cleaned);
    const guide = [
      "**Resolução guiada em 5 passos**",
      "1. **Leia o comando** e sublinhe o que a questão pede (calcular, comparar, justificar, interpretar).",
      "2. **Liste os dados** e as restrições: unidades, palavras-chave, período histórico, trecho do texto.",
      "3. **Escolha a ferramenta**: fórmula, regra gramatical, conceito ou relação causa-consequência.",
      "4. **Resolva em voz alta** e registre cada passo — no Caderno, se quiser guardar.",
      "5. **Verifique a resposta** contra o comando e contra as alternativas. Se errar, escreva qual etapa falhou.",
    ];
    if (topicPicked) {
      guide.push(`Pelo que você escreveu, o tópico parece ser **${topicPicked.title}** (${subjectName(topicPicked.subjectId)}).\n\n${topicPicked.formulas?.length ? "**Ferramentas úteis**\n" + topicPicked.formulas.map((f) => `• ${f}`).join("\n") : ""}\n\n${topicPicked.keyPoints.slice(0, 3).map((k) => `• ${k}`).join("\n")}`);
    }
    guide.push("Envie o enunciado completo (ou o trecho) para eu adaptar o roteiro ao seu caso.");
    return guide.join("\n\n");
  }

  async function demoOrganizador(message) {
    const data = await yearData();
    const modules = moduleList(data);
    const t = norm(message);
    const dayMatch = t.match(/(\d+)\s*(dias?|semanas?)/);
    let days = 5;
    if (dayMatch) days = Math.max(1, Math.min(14, Number(dayMatch[1]) * (/semana/.test(dayMatch[2]) ? 7 : 1)));
    if (/semana de provas|provas/.test(t) && !dayMatch) days = 5;
    const minMatch = t.match(/(\d+)\s*(min|minutos?)/);
    const hourMatch = t.match(/(\d+)\s*(h|hora)/);
    let minutes = minMatch ? Number(minMatch[1]) : (hourMatch ? Number(hourMatch[1]) * 60 : 50);
    minutes = Math.max(20, Math.min(180, minutes));
    const blocks = Math.max(1, Math.min(4, Math.round(minutes / 25)));

    const bySubject = {};
    modules.forEach((m) => { (bySubject[m.subjectId] = bySubject[m.subjectId] || []).push(m); });
    const subjectIds = Object.keys(bySubject);
    // Prioriza as matérias citadas e completa com as demais do ano.
    const mentioned = (window.CativoSubjects ? CativoSubjects.subjects : []).filter((s) => t.includes(norm(s.name).split(/[\s/]+/)[0])).map((s) => s.id).filter((id) => bySubject[id]);
    const order = [...new Set([...mentioned, ...subjectIds])];
    const items = [];
    let cursor = 0;
    for (let d = 1; d <= days; d++) {
      const dayItems = [];
      for (let b = 0; b < blocks; b++) {
        const sid = order[cursor % order.length];
        const mods = bySubject[sid] || [];
        const mod = mods[Math.floor((cursor / order.length) % Math.max(1, mods.length))] || mods[0];
        if (!sid || !mod) continue;
        dayItems.push({
          subjectId: sid,
          subjectName: subjectName(sid),
          topic: mod.title,
          minutes: 25,
          technique: b === 0 ? "Teoria + resumo ativo" : (b === 1 ? "Exercícios comentados" : "Revisão rápida e flashcards")
        });
        cursor++;
      }
      if (d === days) {
        dayItems.push({ subjectId: "revisao", subjectName: "Revisão geral", topic: "Refaça os erros e explique cada tópico em voz alta", minutes: 20, technique: "Revisão espaçada" });
      }
      items.push({ day: `Dia ${d}`, blocks: dayItems });
    }
    const title = `Cronograma de ${days} ${days === 1 ? "dia" : "dias"} · ${App.getYearLabel()}`;
    const schedule = { title, items };
    let savedMsg;
    if (logged()) {
      App.addSchedule(schedule);
      savedMsg = user()?.demo
        ? "Salvo neste navegador (conta local de demonstração)."
        : "Salvo na sua conta — aparece também no histórico de cronogramas abaixo.";
    } else {
      savedMsg = "Você está como visitante: este cronograma NÃO foi salvo. Entre na sua conta e peça novamente para guardá-lo.";
    }
    const body = items.map((day) => `**${day.day}**\n` + day.blocks.map((b, i) => `${i + 1}. ${b.subjectName}: ${b.topic} (25 min — ${b.technique})`).join("\n")).join("\n\n");
    return `**${title}**\n\n${savedMsg}\n\n${body}\n\nA cada bloco de 25 minutos, faça 5 minutos de pausa. Se um dia não der, recomece no próximo sem culpa.`;
  }

  async function demoReply(message) {
    if (mode === "auxiliador") return demoAuxiliador(message);
    if (mode === "organizador") return demoOrganizador(message);
    return demoProfessor(message);
  }

  async function remoteReply(message, history) {
    const endpoint = String(cfg.tutorEndpoint || "").trim();
    const token = window.CativoAuth ? await CativoAuth.getAccessToken() : null;
    if (!token) throw new Error("login-needed");
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        mode,
        message,
        year: App.getYear(),
        yearLabel: App.getYearLabel(),
        history: history.slice(-10).map((m) => ({ role: m.role, content: m.content }))
      })
    });
    if (!res.ok) {
      let detail = "";
      try { const err = await res.json(); detail = err && err.message ? String(err.message) : ""; } catch (e) { /* corpo não-JSON */ }
      const error = new Error("http-" + res.status);
      error.detail = detail;
      throw error;
    }
    const data = await res.json();
    if (!data || typeof data.reply !== "string" || !data.reply.trim()) throw new Error("empty");
    return data.reply.trim();
  }

  /* ---------------- Interface ---------------- */
  function setStatus() {
    const status = el("tutorStatus");
    const note = el("tutorSaveNote");
    const yr = App.getYearLabel();
    if (el("tutorYearBadge")) el("tutorYearBadge").textContent = yr;
    status.classList.remove("demo", "visitor");
    if (isDemoMode()) {
      status.classList.add("demo");
      status.innerHTML = `<span aria-hidden="true">●</span> Modo demonstração: respostas guiadas locais. Conecte a Edge Function para usar IA real.`;
    } else {
      status.innerHTML = `<span aria-hidden="true">●</span> Nilo conectado${logged() ? "" : " — entre na conta para usar e salvar o histórico"}.`;
    }
    if (!logged()) {
      status.classList.add("visitor");
      note.textContent = "Modo visitante: você pode conversar, mas o histórico não será salvo. Entre para guardar suas conversas e cronogramas.";
    } else if (user() && user().demo) {
      note.textContent = "Conta local de demonstração: histórico e cronogramas ficam salvos apenas neste navegador.";
    } else {
      note.textContent = "Histórico salvo na sua conta. O Nilo pode errar: confira sempre com o material e o professor.";
    }
  }

  function renderQuick() {
    el("tutorQuick").innerHTML = (QUICK[mode] || []).map((q) => `<button type="button" class="cativo-quick-btn" data-quick="${App.esc(q)}">${App.esc(q.trim())}</button>`).join("");
  }

  function renderMessages() {
    const box = el("tutorMessages");
    const history = App.getState().chatHistory || [];
    const welcome = `<div class="cativo-msg assistant welcome"><span class="cativo-msg-role">Nilo · ${MODES[mode].label}</span><div class="cativo-msg-body"><p>Olá! Sou o <strong>Nilo</strong>. ${MODES[mode].intro}</p><p>Estou adaptado ao <strong>${App.esc(App.getYearLabel())}</strong>.</p></div></div>`;
    if (!history.length) {
      box.innerHTML = welcome;
    } else {
      box.innerHTML = history.map((m) => `<div class="cativo-msg ${m.role === "user" ? "user" : "assistant"}">
        <span class="cativo-msg-role">${m.role === "user" ? "Você" : `Nilo · ${MODES[m.mode]?.label || "Professor"}`}</span>
        <div class="cativo-msg-body">${App.rich(m.content)}</div>
      </div>`).join("");
    }
    box.scrollTop = box.scrollHeight;
  }

  function renderSchedulesList() {
    const box = el("tutorMessages");
    const schedules = App.getState().schedules || [];
    if (!schedules.length) return;
    const html = `<div class="cativo-schedules"><span class="cativo-msg-role">Meus cronogramas salvos</span>${schedules.slice(-5).reverse().map((s) => `<details><summary>${App.esc(s.title)}</summary>${(s.items || []).map((d) => `<p><strong>${App.esc(d.day)}</strong><br>${(d.blocks || []).map((b) => `${App.esc(b.subjectName)}: ${App.esc(b.topic)} (${b.minutes || 25} min)`).join("<br>")}</p>`).join("")}</details>`).join("")}</div>`;
    box.insertAdjacentHTML("beforeend", html);
    box.scrollTop = box.scrollHeight;
  }

  function setMode(next) {
    if (!MODES[next]) return;
    mode = next;
    document.querySelectorAll("[data-tutor-mode]").forEach((b) => {
      const active = b.dataset.tutorMode === mode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    const input = el("tutorInput");
    input.placeholder = mode === "professor" ? "Ex.: explique funções do 1º grau ou crie um exercício..."
      : mode === "auxiliador" ? "Cole sua redação ou peça um resumo / resolução guiada..."
      : "Ex.: cronograma de 5 dias com 50 minutos por dia...";
    renderQuick();
    renderMessages();
  }

  function open() {
    const drawer = el("cativoTutor");
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    drawer.removeAttribute("aria-hidden");
    el("tutorBackdrop").hidden = false;
    document.body.classList.add("drawer-open");
    el("cativoFab").setAttribute("aria-expanded", "true");
    setStatus();
    renderQuick();
    renderMessages();
    renderSchedulesList();
    setTimeout(() => el("tutorInput").focus(), 30);
  }

  function close() {
    const drawer = el("cativoTutor");
    if (!drawer) return;
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    el("tutorBackdrop").hidden = true;
    document.body.classList.remove("drawer-open");
    el("cativoFab").setAttribute("aria-expanded", "false");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function toggle() { if (isOpen()) close(); else open(); }

  function setSending(value) {
    sending = value;
    const btn = el("tutorSend");
    btn.disabled = value;
    btn.textContent = value ? "Pensando..." : "Enviar ↗";
    el("tutorInput").disabled = value;
  }

  async function handleSend(forcedText) {
    if (sending) return;
    const input = el("tutorInput");
    const message = String(forcedText !== undefined ? forcedText : input.value).trim();
    if (!message) { input.focus(); return; }
    const historyBefore = (App.getState().chatHistory || []).slice();
    App.pushChat({ role: "user", content: message, mode });
    if (forcedText === undefined) input.value = "";
    renderMessages();
    setSending(true);
    let reply;
    try {
      if (!isDemoMode() && logged() && window.CativoAuth && !(user() && user().demo)) {
        try {
          reply = await remoteReply(message, historyBefore);
        } catch (err) {
          if (cfg.tutorDemoFallback === false) throw err;
          const why = err.message === "login-needed" ? "entre na sua conta" : (err.detail || "verifique sua conexão");
          reply = `Não consegui falar com o Nilo agora (${why}). Respondendo em modo local:\n\n` + await demoReply(message);
        }
      } else {
        reply = await demoReply(message);
      }
    } catch (err) {
      reply = "Não consegui responder agora. Verifique sua conexão e tente novamente.";
    }
    App.pushChat({ role: "assistant", content: reply, mode });
    setSending(false);
    renderMessages();
    if (mode === "organizador") renderSchedulesList();
    el("tutorInput").focus();
  }

  function bind() {
    if (!el("cativoTutor")) return;
    el("tutorClose").addEventListener("click", close);
    el("tutorBackdrop").addEventListener("click", close);
    el("cativoFab").addEventListener("click", toggle);
    document.querySelectorAll("[data-tutor-mode]").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.tutorMode)));
    el("tutorForm").addEventListener("submit", (e) => { e.preventDefault(); handleSend(); });
    el("tutorInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); handleSend(); }
    });
    el("tutorQuick").addEventListener("click", (e) => {
      const b = e.target.closest("[data-quick]");
      if (!b) return;
      const q = b.dataset.quick;
      if (q.endsWith(": ")) { el("tutorInput").value = q; el("tutorInput").focus(); }
      else handleSend(q);
    });
    el("tutorClear").addEventListener("click", () => {
      const st = App.getState();
      if (!st.chatHistory.length) return;
      if (!confirm("Limpar a conversa com o Nilo?")) return;
      st.chatHistory = [];
      App.save();
      renderMessages();
      App.toast("Conversa limpa");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(); }
    });
    window.addEventListener("cativo:auth-applied", () => { setStatus(); if (isOpen()) { renderMessages(); renderSchedulesList(); } });
    window.addEventListener("cativo:year-change", () => { setStatus(); if (isOpen()) renderMessages(); });
    window.addEventListener("cativo:view", (e) => { if (e.detail && e.detail.name === "progresso") { /* resumo de módulos é da UI */ } });
    // API para a UI abrir em um modo específico.
    window.CativoTutor = {
      open(nextMode) { if (nextMode) setMode(nextMode); open(); },
      close, toggle, isOpen, setMode
    };
    setMode("professor");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
