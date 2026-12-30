/*
 * Configuração pública do Cativo Estudos / Estuda+.
 * Preencha com os dados PÚBLICOS do seu projeto Supabase (Project URL e anon key).
 * NUNCA coloque aqui service_role key, senha de banco ou chave de IA.
 * A chave de IA fica somente na Edge Function (supabase/functions/cativo-ia).
 */
window.CATIVO_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  // Ex.: "https://SEU-PROJETO.supabase.co/functions/v1/cativo-ia"
  tutorEndpoint: "",
  // "demo" usa respostas guiadas locais quando não há endpoint configurado.
  tutorDemoFallback: true,
  siteName: "Estuda+",
  edition: "VOL. 03"
};
