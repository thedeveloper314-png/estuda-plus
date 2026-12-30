/* Cativo Estudos — autenticação (Supabase Auth via REST) com modo local de demonstração. */
(function () {
  "use strict";

  const SESSION_KEY = "cativo_auth_session_v1";
  const listeners = [];
  let session = null;
  let refreshTimer = null;

  const cfg = window.CATIVO_CONFIG || {};
  const hasSupabase = () => {
    const url = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
    return /^https?:\/\//i.test(url) && !!String(cfg.supabaseAnonKey || "").trim();
  };
  const baseUrl = () => String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const anonKey = () => String(cfg.supabaseAnonKey || "").trim();

  function readSession() {
    try {
      const raw = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      return raw && raw.user && raw.user.id ? raw : null;
    } catch (e) { return null; }
  }

  function writeSession(next) {
    session = next && next.user ? next : null;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* armazenamento indisponível */ }
  }

  function emit(reason) {
    const detail = { user: getUser(), reason: reason || "change", demo: isDemo() };
    listeners.forEach((fn) => { try { fn(detail); } catch (e) { console.warn("CativoAuth listener:", e); } });
    window.dispatchEvent(new CustomEvent("cativo:auth", { detail }));
  }

  function isDemo() { return !hasSupabase(); }
  function getUser() { return session && session.user ? session.user : null; }
  function getSession() { return session; }

  async function getAccessToken() {
    if (!session || session.demo) return null;
    const now = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - 60 > now) return session.access_token || null;
    if (session.refresh_token) {
      const ok = await refreshSession();
      if (ok) return session.access_token || null;
    }
    return session.access_token || null;
  }

  async function refreshSession() {
    if (!session || !session.refresh_token || !hasSupabase()) return false;
    try {
      const res = await fetch(`${baseUrl()}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: anonKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: session.refresh_token })
      });
      if (!res.ok) throw new Error("refresh falhou");
      const data = await res.json();
      if (!data.access_token) throw new Error("sessão inválida");
      writeSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || session.refresh_token,
        expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600)),
        user: data.user || session.user
      });
      scheduleRefresh();
      return true;
    } catch (e) {
      await signOut("expired");
      return false;
    }
  }

  function scheduleRefresh() {
    clearTimeout(refreshTimer);
    if (!session || session.demo || !session.expires_at) return;
    const ms = Math.max(15000, (session.expires_at - Math.floor(Date.now() / 1000) - 90) * 1000);
    refreshTimer = setTimeout(() => { refreshSession().then((ok) => { if (ok) emit("refresh"); }); }, ms);
  }

  function validate(email, password) {
    const e = String(email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { error: "Digite um e-mail válido." };
    if (String(password || "").length < 6) return { error: "A senha precisa ter pelo menos 6 caracteres." };
    return { email: e, password: String(password) };
  }

  function demoId(email) {
    let h = 0;
    for (let i = 0; i < email.length; i++) h = ((h << 5) - h + email.charCodeAt(i)) | 0;
    return "demo-" + Math.abs(h).toString(36) + "-" + email.length;
  }

  async function supaAuth(path, body) {
    const res = await fetch(`${baseUrl()}/auth/v1/${path}`, {
      method: "POST",
      headers: { apikey: anonKey(), "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    let data = {};
    try { data = await res.json(); } catch (e) { /* resposta vazia */ }
    if (!res.ok) {
      const msg = data.msg || data.error_description || data.error || data.message || "";
      if (/invalid login credentials/i.test(msg)) throw new Error("E-mail ou senha incorretos.");
      if (/already registered|already exists|user already/i.test(msg)) throw new Error("Este e-mail já tem conta. Faça login.");
      if (/email not confirmed/i.test(msg)) throw new Error("Confirme seu e-mail antes de entrar. Verifique a caixa de entrada.");
      if (/password/i.test(msg) && /least|short|6/i.test(msg)) throw new Error("A senha precisa ter pelo menos 6 caracteres.");
      throw new Error(msg || "Não foi possível concluir. Tente novamente.");
    }
    return data;
  }

  async function signUp(email, password) {
    const v = validate(email, password);
    if (v.error) throw new Error(v.error);
    if (isDemo()) {
      // Modo local: não há servidor nem envio de e-mail. Serve para testar o fluxo de conta.
      const user = { id: demoId(v.email), email: v.email, demo: true, created_at: new Date().toISOString() };
      writeSession({ user, demo: true, created_at: Date.now() });
      emit("signup");
      return { user, needsConfirmation: false, demo: true };
    }
    const data = await supaAuth("signup", { email: v.email, password: v.password });
    if (data.access_token && data.user) {
      writeSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || null,
        expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600)),
        user: data.user
      });
      scheduleRefresh();
      emit("signup");
      return { user: data.user, needsConfirmation: false, demo: false };
    }
    return { user: data.user || null, needsConfirmation: true, demo: false };
  }

  async function signIn(email, password) {
    const v = validate(email, password);
    if (v.error) throw new Error(v.error);
    if (isDemo()) {
      const user = { id: demoId(v.email), email: v.email, demo: true };
      writeSession({ user, demo: true, created_at: Date.now() });
      emit("signin");
      return { user, demo: true };
    }
    const data = await supaAuth("token?grant_type=password", { email: v.email, password: v.password });
    if (!data.access_token || !data.user) throw new Error("Não foi possível entrar. Tente novamente.");
    writeSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token || null,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600)),
      user: data.user
    });
    scheduleRefresh();
    emit("signin");
    return { user: data.user, demo: false };
  }

  async function signOut(reason) {
    clearTimeout(refreshTimer);
    const current = session;
    writeSession(null);
    if (current && !current.demo && current.access_token && hasSupabase()) {
      try {
        await fetch(`${baseUrl()}/auth/v1/logout`, {
          method: "POST",
          headers: { apikey: anonKey(), Authorization: `Bearer ${current.access_token}` }
        });
      } catch (e) { /* sair localmente mesmo sem rede */ }
    }
    emit(reason || "signout");
  }

  async function requestPasswordReset(email) {
    const e = String(email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new Error("Digite um e-mail válido.");
    if (isDemo()) throw new Error("A recuperação de senha só funciona com o Supabase configurado.");
    await supaAuth("recover", { email: e, redirect_to: location.origin + location.pathname });
    return { ok: true };
  }

  // Define uma nova senha usando a sessão de recuperação criada pelo link do e-mail.
  async function updatePassword(password) {
    const p = String(password || "");
    if (p.length < 6) throw new Error("A senha precisa ter pelo menos 6 caracteres.");
    if (!session || session.demo || !session.access_token) throw new Error("Link de recuperação inválido ou expirado. Peça um novo.");
    const res = await fetch(`${baseUrl()}/auth/v1/user`, {
      method: "PUT",
      headers: { apikey: anonKey(), Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ password: p })
    });
    let data = {};
    try { data = await res.json(); } catch (e) { /* resposta vazia */ }
    if (!res.ok) throw new Error(data.msg || data.message || "Não foi possível alterar a senha. Peça um novo link.");
    session.recovery = false;
    writeSession(session);
    scheduleRefresh();
    emit("password");
    return { ok: true };
  }

  // Lê os parâmetros que o Supabase envia no link de recuperação (#access_token=...&type=recovery).
  async function consumeRecoveryFromUrl() {
    if (!hasSupabase()) return false;
    const raw = String(location.hash || "").replace(/^#/, "");
    if (!raw || !/(^|&)type=recovery(&|$)/.test(raw)) return false;
    const params = new URLSearchParams(raw);
    const access_token = params.get("access_token");
    const refresh_token = params.get("refresh_token");
    if (!access_token) return false;
    try {
      const res = await fetch(`${baseUrl()}/auth/v1/user`, { headers: { apikey: anonKey(), Authorization: `Bearer ${access_token}` } });
      if (!res.ok) return false;
      const user = await res.json();
      if (!user || !user.id) return false;
      const expAt = Number(params.get("expires_at"));
      const expiresAt = expAt > 1000000000 ? expAt : Math.floor(Date.now() / 1000) + Number(params.get("expires_in") || 3600);
      writeSession({ access_token, refresh_token, expires_at: expiresAt, user, recovery: true });
      // Limpa os tokens da barra de endereço.
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ok */ }
      emit("recovery");
      return true;
    } catch (e) { return false; }
  }

  session = readSession();
  if (session && !session.demo) scheduleRefresh();

  window.CativoAuth = {
    hasSupabase, isDemo, getUser, getSession, getAccessToken, signUp, signIn, signOut,
    requestPasswordReset, refreshSession, updatePassword, consumeRecoveryFromUrl,
    isRecovery: () => !!(session && session.recovery),
    onChange(fn) { if (typeof fn === "function") listeners.push(fn); }
  };
})();
