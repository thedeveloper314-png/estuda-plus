/* Cativo Estudos — modal de feedback (sugestões, bugs e avaliação). */
(function () {
  "use strict";

  let rating = 5;
  let lastFocus = null;
  let sending = false;
  const $ = (id) => document.getElementById(id);

  function isOpen() { const m = $("feedbackModal"); return !!m && !m.hidden; }

  function paintStars() {
    document.querySelectorAll("#feedbackStars .star-btn").forEach((b) => {
      const n = Number(b.dataset.star);
      const on = n <= rating;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-checked", String(n === rating));
      b.setAttribute("tabindex", n === rating ? "0" : "-1");
    });
  }

  function resetForm() {
    const form = $("feedbackForm");
    if (form) form.reset();
    rating = 5;
    paintStars();
    $("feedbackCounter").textContent = "0/1200";
    $("feedbackError").textContent = "";
    $("feedbackForm").classList.remove("hidden");
    $("feedbackSuccess").classList.add("hidden");
  }

  function open() {
    const modal = $("feedbackModal");
    if (!modal) return;
    lastFocus = document.activeElement;
    resetForm();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const dialog = modal.querySelector(".modal");
    setTimeout(() => { if (dialog) dialog.focus(); }, 20);
  }

  function close() {
    const modal = $("feedbackModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    const message = $("feedbackMessage").value.trim();
    const error = $("feedbackError");
    error.textContent = "";
    if (message.length < 10) {
      error.textContent = "Escreva pelo menos 10 caracteres para enviar.";
      $("feedbackMessage").focus();
      return;
    }
    sending = true;
    const btn = $("feedbackSubmit");
    btn.disabled = true;
    btn.textContent = "Enviando...";
    try {
      const category = $("feedbackCategory").value;
      const result = await CativoProgressStore.submitFeedback({
        category, rating, message, page: location.pathname + location.hash
      });
      $("feedbackForm").classList.add("hidden");
      $("feedbackSuccess").classList.remove("hidden");
      const text = $("feedbackSuccessText");
      const emoji = rating >= 4 ? "Que bom saber!" : "Obrigado pela sinceridade — isso ajuda a melhorar.";
      if (result.mode === "remote") text.textContent = `${emoji} Seu feedback foi registrado com segurança no banco de dados da plataforma.`;
      else if (result.mode === "queued") text.textContent = `${emoji} O envio remoto falhou agora, então guardamos sua mensagem neste aparelho para não perder nada.`;
      else text.textContent = `${emoji} Guardamos seu feedback neste aparelho (modo local de demonstração). Com o Supabase configurado, ele é enviado direto para a equipe.`;
      $("feedbackDone").focus();
    } catch (err) {
      error.textContent = err && err.message ? err.message : "Não foi possível enviar agora. Tente novamente.";
    } finally {
      sending = false;
      btn.disabled = false;
      btn.textContent = "Enviar feedback";
    }
  }

  function bind() {
    if (!$("feedbackModal")) return;
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-feedback]");
      if (trigger) { e.preventDefault(); open(); }
    });
    $("feedbackClose").addEventListener("click", close);
    $("feedbackDone").addEventListener("click", close);
    $("feedbackModal").addEventListener("click", (e) => { if (e.target === $("feedbackModal")) close(); });
    $("feedbackStars").addEventListener("click", (e) => {
      const b = e.target.closest("[data-star]");
      if (!b) return;
      rating = Number(b.dataset.star);
      paintStars();
    });
    $("feedbackStars").addEventListener("keydown", (e) => {
      const keys = ["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      let next = rating;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(5, rating + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(1, rating - 1);
      if (e.key === "Home") next = 1;
      if (e.key === "End") next = 5;
      rating = next;
      paintStars();
      const target = document.querySelector(`#feedbackStars [data-star="${rating}"]`);
      if (target) target.focus();
    });
    $("feedbackMessage").addEventListener("input", (e) => {
      $("feedbackCounter").textContent = `${e.target.value.length}/1200`;
    });
    $("feedbackForm").addEventListener("submit", submit);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(); } });
    window.CativoFeedback = { open, close };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
