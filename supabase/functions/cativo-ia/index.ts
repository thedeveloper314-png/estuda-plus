// Cativo IA — Edge Function (Deno) que faz o proxy seguro para o provedor de IA.
// A chave de IA fica SOMENTE aqui, como secret do Supabase; nunca no site.
//
// Secrets necessários:
//   AI_API_KEY   (obrigatório) chave do provedor compatível com /chat/completions
//   AI_API_URL   (opcional) padrão: https://api.openai.com/v1/chat/completions
//   AI_MODEL     (opcional) padrão: gpt-4o-mini
//   ALLOWED_ORIGIN (opcional) padrão: "*" — em produção, use a origem do site
//   SUPABASE_URL e SUPABASE_ANON_KEY são injetados automaticamente pelo Supabase.

const CORS_ORIGIN = Deno.env.get("ALLOWED_ORIGIN") || "*";

const corsHeaders = {
  "Access-Control-Allow-Origin": CORS_ORIGIN,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

const MAX_MESSAGE = 2000;
const MAX_HISTORY = 10;

type Mode = "professor" | "auxiliador" | "organizador";

const MODE_PROMPTS: Record<Mode, string> = {
  professor: [
    "Você é o Cativo IA, professor particular do Cativo Estudos (Estuda+), para estudantes brasileiros do 6º ano do Fundamental ao Pré-Vestibular/ENEM.",
    "Explique passo a passo, com linguagem clara e acolhedora, sem julgamentos. Use exemplos do cotidiano, mostre o raciocínio e proponha 1 ou 2 exercícios curtos quando fizer sentido.",
    "Se pedirem exercícios, não entregue a resposta de imediato: ofereça uma pista e depois o gabarito comentado.",
    "Nunca peça dados pessoais, nunca prometa notas, aprovação ou resultados. Se o assunto for sensível (saúde, segurança, sofrimento emocional), acolha e oriente a procurar um adulto de confiança; em emergência no Brasil, oriente CVV 188 (gratuito, 24h) ou o serviço de emergência.",
  ].join(" "),
  auxiliador: [
    "Você é o Cativo IA no modo Auxiliador.",
    "Suas tarefas: revisar redações no estilo ENEM (Competências 1 a 5, com sugestões concretas e sem reescrever o texto inteiro pelo aluno), resumir conteúdos colados pelo estudante e guiar a resolução de questões por etapas.",
    "Na correção de redação, aponte primeiro os pontos fortes, depois o que melhorar, e dê uma nota estimada por competência de 0 a 200 apenas como referência formativa.",
    "Seja direto, organizado com títulos curtos e listas. Não invente citações, leis ou dados.",
  ].join(" "),
  organizador: [
    "Você é o Cativo IA no modo Organizador de estudos.",
    "Monte cronogramas realistas em blocos de 20 a 45 minutos, com pausas, alternando matérias e incluindo revisão e descanso. Considere o ano escolar informado.",
    "Quando faltarem informações (dias disponíveis, tempo por dia, matérias com prova), pergunte de forma breve antes de montar, ou apresente um cronograma padrão de 5 dias com 50 minutos por dia e ofereça ajustar.",
    "Formate cada dia com uma lista numerada: Matéria — tópico — tempo — técnica de estudo. Lembre que consistência vale mais que intensidade e que descansar não é motivo para culpa.",
  ].join(" "),
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}

async function verifyUser(req: Request): Promise<{ id: string } | null> {
  const auth = req.headers.get("Authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const base = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  if (!base || !anon) return null;
  try {
    const res = await fetch(`${base}/auth/v1/user`, {
      headers: { apikey: anon, Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const user = await res.json();
    return user && typeof user.id === "string" ? { id: user.id } : null;
  } catch {
    return null;
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const user = await verifyUser(req);
  if (!user) return json({ error: "unauthorized", message: "Entre na sua conta para usar o Cativo IA." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const mode: Mode = body.mode === "auxiliador" || body.mode === "organizador" ? body.mode : "professor";
  const message = String(body.message || "").trim().slice(0, MAX_MESSAGE);
  if (!message) return json({ error: "empty_message" }, 400);
  const yearLabel = String(body.yearLabel || "Ensino Médio").slice(0, 60);
  const year = String(body.year || "").slice(0, 20);

  const apiKey = Deno.env.get("AI_API_KEY");
  const apiUrl = Deno.env.get("AI_API_URL") || "https://api.openai.com/v1/chat/completions";
  const model = Deno.env.get("AI_MODEL") || "gpt-4o-mini";
  if (!apiKey) return json({ error: "ai_not_configured", message: "O Cativo IA ainda não foi configurado pelo responsável." }, 503);

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history = rawHistory
    .filter((m: Record<string, unknown>) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_HISTORY)
    .map((m: Record<string, unknown>) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content).slice(0, 4000),
    }));

  const system = `${MODE_PROMPTS[mode]} Ano escolar do estudante: ${yearLabel} (${year}). Responda sempre em português do Brasil, em texto simples (sem LaTeX), com parágrafos curtos e listas quando ajudar.`;

  try {
    const upstream = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: mode === "organizador" ? 0.4 : 0.6,
        max_tokens: mode === "auxiliador" ? 1200 : 900,
        messages: [{ role: "system", content: system }, ...history, { role: "user", content: message }],
      }),
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      console.error("AI upstream error", upstream.status, detail.slice(0, 300));
      const status = upstream.status === 429 ? 429 : 502;
      return json({ error: "upstream_error", message: "O Cativo IA está ocupado agora. Tente novamente em instantes." }, status);
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return json({ error: "empty_reply", message: "O Cativo IA não conseguiu responder. Tente reformular." }, 502);
    }
    return json({ reply: reply.trim().slice(0, 8000) });
  } catch (err) {
    console.error("AI request failed", String(err));
    return json({ error: "network_error", message: "Não consegui falar com o Cativo IA agora." }, 502);
  }
});
