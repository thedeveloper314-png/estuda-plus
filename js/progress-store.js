/* Cativo Estudos — persistência de progresso por usuário (cache local + Supabase). */
(function () {
  "use strict";

  const PREFIX = "cativo_progress_v1_";
  const FEEDBACK_QUEUE = "cativo_feedback_queue_v1";
  const cfg = window.CATIVO_CONFIG || {};
  const baseUrl = () => String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const anonKey = () => String(cfg.supabaseAnonKey || "").trim();
  const hasRemote = () => !!(window.CativoAuth && window.CativoAuth.hasSupabase && window.CativoAuth.hasSupabase());

  const remoteTimers = new Map();
  let lastSyncError = "";

  function keyFor(userId) { return PREFIX + String(userId || "anon"); }

  function readLocal(userId) {
    try {
      const raw = JSON.parse(localStorage.getItem(keyFor(userId)) || "null");
      if (!raw || !raw.state || typeof raw.state !== "object") return null;
      return { state: raw.state, updatedAt: Number(raw.updatedAt) || 0 };
    } catch (e) { return null; }
  }

  function writeLocal(userId, state, updatedAt) {
    try {
      localStorage.setItem(keyFor(userId), JSON.stringify({ state, updatedAt }));
      return true;
    } catch (e) {
      window.dispatchEvent(new CustomEvent("cativo:sync-error", { detail: { message: "Sem espaço para salvar neste navegador." } }));
      return false;
    }
  }

  function headers(token) {
    return {
      apikey: anonKey(),
      Authorization: `Bearer ${token || anonKey()}`,
      "Content-Type": "application/json"
    };
  }

  async function userToken() {
    if (!window.CativoAuth) return null;
    try { return await window.CativoAuth.getAccessToken(); } catch (e) { return null; }
  }

  function dispatchSyncError(message) {
    if (!message || message === lastSyncError) return;
    lastSyncError = message;
    window.dispatchEvent(new CustomEvent("cativo:sync-error", { detail: { message } }));
    setTimeout(() => { lastSyncError = ""; }, 15000);
  }

  function load(userId) {
    const local = readLocal(userId);
    if (hasRemote() && userId && !String(userId).startsWith("demo-")) {
      fetchRemote(userId, local).catch(() => {});
    }
    return local;
  }

  async function fetchRemote(userId, local) {
    const token = await userToken();
    if (!token) return null;
    const res = await fetch(`${baseUrl()}/rest/v1/progress?user_id=eq.${encodeURIComponent(userId)}&select=data,updated_at`, {
      headers: headers(token)
    });
    if (!res.ok) return null;
    const rows = await res.json();
    const row = Array.isArray(rows) ? rows[0] : null;
    if (!row || !row.data) {
      window.dispatchEvent(new CustomEvent("cativo:remote-empty", { detail: { userId } }));
      return null;
    }
    const remoteTs = Date.parse(row.updated_at) || 0;
    if (local && local.updatedAt >= remoteTs) return local;
    writeLocal(userId, row.data, remoteTs || Date.now());
    window.dispatchEvent(new CustomEvent("cativo:remote-progress", { detail: { userId, state: row.data, updatedAt: remoteTs } }));
    return { state: row.data, updatedAt: remoteTs };
  }

  async function pushRemote(userId, state, updatedAt) {
    if (!hasRemote() || !userId || String(userId).startsWith("demo-")) return false;
    const token = await userToken();
    if (!token) { dispatchSyncError("Sessão expirada. Entre novamente para sincronizar."); return false; }
    const res = await fetch(`${baseUrl()}/rest/v1/progress?on_conflict=user_id`, {
      method: "POST",
      headers: { ...headers(token), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ user_id: userId, data: state, updated_at: new Date(updatedAt).toISOString() })
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) dispatchSyncError("Não foi possível sincronizar. Entre novamente na sua conta.");
      else dispatchSyncError("Progresso salvo neste aparelho; sincronização pendente.");
      return false;
    }
    lastSyncError = "";
    window.dispatchEvent(new CustomEvent("cativo:sync-ok", { detail: { userId, updatedAt } }));
    return true;
  }

  function save(userId, state, immediate) {
    if (!userId) return false;
    const updatedAt = Date.now();
    const ok = writeLocal(userId, state, updatedAt);
    if (!hasRemote() || String(userId).startsWith("demo-")) return ok;
    clearTimeout(remoteTimers.get(userId));
    const delay = immediate ? 10 : 900;
    remoteTimers.set(userId, setTimeout(() => {
      remoteTimers.delete(userId);
      // Reconsulta o estado mais recente no cache para não enviar uma versão antiga.
      const latest = readLocal(userId);
      pushRemote(userId, latest ? latest.state : state, latest ? latest.updatedAt : updatedAt).catch(() => {
        dispatchSyncError("Progresso salvo neste aparelho; sincronização pendente.");
      });
    }, delay));
    return ok;
  }

  async function recordChat(userId, entry) {
    if (!hasRemote() || !userId || String(userId).startsWith("demo-")) return false;
    const token = await userToken();
    if (!token) return false;
    try {
      const res = await fetch(`${baseUrl()}/rest/v1/chat_history`, {
        method: "POST",
        headers: { ...headers(token), Prefer: "return=minimal" },
        body: JSON.stringify({
          user_id: userId,
          mode: String(entry.mode || "professor").slice(0, 20),
          role: String(entry.role || "user").slice(0, 20),
          content: String(entry.content || "").slice(0, 8000),
          year: String(entry.year || "").slice(0, 20)
        })
      });
      return res.ok;
    } catch (e) { return false; }
  }

  async function saveScheduleRemote(userId, schedule) {
    if (!hasRemote() || !userId || String(userId).startsWith("demo-")) return false;
    const token = await userToken();
    if (!token) return false;
    try {
      const res = await fetch(`${baseUrl()}/rest/v1/schedules`, {
        method: "POST",
        headers: { ...headers(token), Prefer: "return=minimal" },
        body: JSON.stringify({
          user_id: userId,
          title: String(schedule.title || "Cronograma de estudos").slice(0, 160),
          year: String(schedule.year || "").slice(0, 20),
          items: schedule.items || []
        })
      });
      return res.ok;
    } catch (e) { return false; }
  }

  function queueFeedbackLocal(payload) {
    try {
      const q = JSON.parse(localStorage.getItem(FEEDBACK_QUEUE) || "[]");
      q.push({ ...payload, queued_at: new Date().toISOString() });
      localStorage.setItem(FEEDBACK_QUEUE, JSON.stringify(q.slice(-50)));
      return true;
    } catch (e) { return false; }
  }

  async function submitFeedback(payload) {
    const user = window.CativoAuth ? window.CativoAuth.getUser() : null;
    const row = {
      category: String(payload.category || "sugestao").slice(0, 40),
      rating: Math.max(1, Math.min(5, Math.round(Number(payload.rating) || 5))),
      message: String(payload.message || "").trim().slice(0, 1200),
      page: String(payload.page || "").slice(0, 80),
      user_id: user && !user.demo ? user.id : null
    };
    if (!row.message) throw new Error("Escreva sua mensagem antes de enviar.");
    if (!hasRemote()) {
      queueFeedbackLocal(row);
      return { mode: "local" };
    }
    try {
      const token = (await userToken()) || anonKey();
      const res = await fetch(`${baseUrl()}/rest/v1/feedback`, {
        method: "POST",
        headers: { ...headers(token), Prefer: "return=minimal" },
        body: JSON.stringify(row)
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return { mode: "remote" };
    } catch (e) {
      queueFeedbackLocal(row);
      return { mode: "queued" };
    }
  }

  window.CativoProgressStore = {
    load, save, recordChat, saveScheduleRemote, submitFeedback,
    peek(userId) {
      if (hasRemote() && userId && !String(userId).startsWith("demo-")) fetchRemote(userId, readLocal(userId)).catch(() => {});
      return readLocal(userId);
    },
    clearLocal(userId) { try { localStorage.removeItem(keyFor(userId)); } catch (e) {} },
    hasRemote
  };
})();
