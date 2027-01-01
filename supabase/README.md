# Cativo Estudos — backend opcional (Supabase)

O site já está conectado ao projeto Supabase **`estuda-plus`** (organização `Estuda+`,
região São Paulo `sa-east-1`): contas reais, sincronização de progresso, histórico do
tutor, cronogramas e feedback estão ativos. Sem `supabaseUrl`/`supabaseAnonKey` em
`js/config.js`, o app volta sozinho ao modo de demonstração local. Para recriar o backend
ou ativar o Cativo IA com IA de verdade, um adulto responsável deve seguir os passos
abaixo. **Nunca** grave chaves secretas (`sb_secret_…`, `service_role`, chave de IA ou
senha do banco) em arquivos do site.

## 1. Criar o projeto e as tabelas
1. Crie um projeto no Supabase (região mais próxima, ex.: São Paulo).
2. Abra **SQL Editor → New query**, cole todo o conteúdo de `supabase/schema.sql` e execute.
   Isso cria `profiles`, `progress`, `chat_history`, `schedules` e `feedback`, com RLS
   (cada conta só enxerga os próprios dados; feedback aceita envio de visitantes).
3. Em **Authentication → Providers**, mantenha **Email** ativo. Em
   **Authentication → URL Configuration**, use como Site URL
   `https://thedeveloper314-png.github.io/estuda-plus/` e adicione essa URL em
   *Redirect URLs* (confirmação de e-mail e recuperação de senha).

## 2. Ligar o site ao Supabase
Em **Project Settings → API Keys**, copie a **Project URL** (`https://SEU-PROJETO.supabase.co`) e a **Publishable key** (`sb_publishable_…`; a antiga `anon public` também funciona) e preencha `js/config.js`:

```js
window.CATIVO_CONFIG = {
  supabaseUrl: "https://SEU-PROJETO.supabase.co",
  supabaseAnonKey: "sb_publishable_SUA_CHAVE_PUBLICA",
  tutorEndpoint: "https://SEU-PROJETO.supabase.co/functions/v1/cativo-ia",
  tutorDemoFallback: true,
  siteName: "Estuda+",
  edition: "VOL. 04"
};
```

A chave publishable/anon é pública por design (a segurança vem do RLS). **Nunca** use a
`sb_secret_…`/`service_role` no site. Em **Authentication → Sign In / Providers → Email**,
**Confirm email** pode ficar desligado para o cadastro entrar direto (sem depender do
e-mail de confirmação, que tem limite baixo no SMTP padrão do Supabase). Troque `CACHE`
em `sw.js` e o `?v=` dos assets em `index.html` sempre que alterar qualquer asset do site.

## 3. Cativo IA com IA real (Edge Function)
A função `supabase/functions/cativo-ia/index.ts` valida o login do estudante e conversa
com um provedor compatível com `/chat/completions` (OpenAI, OpenRouter, Groq etc.).
A chave fica apenas nos secrets do Supabase.

Com a [CLI do Supabase](https://supabase.com/docs/guides/cli) instalada e logada:

```powershell
supabase link --project-ref SEU_REF
supabase secrets set AI_API_KEY="SUA_CHAVE_SECRETA" AI_MODEL="gpt-4o-mini"
supabase secrets set ALLOWED_ORIGIN="https://thedeveloper314-png.github.io"
supabase functions deploy cativo-ia --no-verify-jwt
```

`--no-verify-jwt` é necessário porque o navegador envia o JWT do usuário diretamente e a
própria função faz a verificação em `/auth/v1/user` antes de responder. Sem
`AI_API_KEY`, a função responde `ai_not_configured` e o site continua no modo
demonstração com respostas guiadas locais.

Alternativa opcional: `AI_API_URL` aponta para outro endpoint compatível.

## 4. Como o app se comporta
| Situação | Conta | Progresso | Cativo IA | Feedback |
|---|---|---|---|---|
| Sem Supabase em `js/config.js` | Conta local de demonstração (só neste navegador, sem senha real) | Salvo só neste navegador, apenas logado | Respostas guiadas locais | Guardado neste aparelho |
| Com Supabase, visitante | — | Não é salvo em lugar nenhum | Consulta bloqueada até entrar | Enviado para `feedback` |
| Com Supabase, logado | Conta real (e-mail + senha) | `progress` + cache local | Edge Function com IA real (ou fallback guiado) | Enviado para `feedback` com vínculo |
| Legado do Estuda+ Vol. 02 | Importado uma vez no primeiro login | `estuda_plus_v1` → conta | — | — |

## 5. Verificação rápida
- Crie uma conta de teste, confirme o e-mail e entre.
- Abra as **Trilhas**, responda um exercício, conclua um módulo e recarregue a página:
  o progresso deve permanecer.
- Saia da conta e confira que o banner de visitante aparece e nada novo é salvo.
- Envie um feedback e veja a linha em **Table Editor → feedback**.
- Se a Edge Function estiver configurada, peça uma explicação no Cativo IA e confira a
  resposta; se não estiver, deve aparecer o aviso de modo demonstração.
