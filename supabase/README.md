# Kleen Academy — backend opcional (Supabase)

O site (Kleen Academy) já está conectado ao projeto Supabase **`estuda-plus`** (nome
interno criado antes da renomeação; região São Paulo `sa-east-1`): contas reais, sincronização de progresso, histórico do
tutor, cronogramas e feedback estão ativos. Sem `supabaseUrl`/`supabaseAnonKey` em
`js/config.js`, o app volta sozinho ao modo de demonstração local. Para recriar o backend
ou trocar o provedor de IA do Nilo por um com chave própria, um adulto responsável deve
seguir os passos abaixo. **Nunca** grave chaves secretas (`sb_secret_…`, `service_role`, chave de IA ou
senha do banco) em arquivos do site.

## 1. Criar o projeto e as tabelas
1. Crie um projeto no Supabase (região mais próxima, ex.: São Paulo).
2. Abra **SQL Editor → New query**, cole todo o conteúdo de `supabase/schema.sql` e execute.
   Isso cria `profiles`, `progress`, `chat_history`, `schedules` e `feedback`, com RLS
   (cada conta só enxerga os próprios dados; feedback aceita envio de visitantes).
3. Em **Authentication → Providers**, mantenha **Email** ativo. Em
   **Authentication → URL Configuration**, use como Site URL
   `https://thedeveloper314-png.github.io/kleen-academy/` e adicione essa URL em
   *Redirect URLs* (confirmação de e-mail e recuperação de senha).

## 2. Ligar o site ao Supabase
Em **Project Settings → API Keys**, copie a **Project URL** (`https://SEU-PROJETO.supabase.co`) e a **Publishable key** (`sb_publishable_…`; a antiga `anon public` também funciona) e preencha `js/config.js`:

```js
window.CATIVO_CONFIG = {
  supabaseUrl: "https://SEU-PROJETO.supabase.co",
  supabaseAnonKey: "sb_publishable_SUA_CHAVE_PUBLICA",
  tutorEndpoint: "https://SEU-PROJETO.supabase.co/functions/v1/nilo",
  tutorDemoFallback: true,
  siteName: "Kleen Academy",
  edition: "VOL. 04"
};
```

A chave publishable/anon é pública por design (a segurança vem do RLS). **Nunca** use a
`sb_secret_…`/`service_role` no site. Em **Authentication → Sign In / Providers → Email**,
**Confirm email** pode ficar desligado para o cadastro entrar direto (sem depender do
e-mail de confirmação, que tem limite baixo no SMTP padrão do Supabase). Troque `CACHE`
em `sw.js` e o `?v=` dos assets em `index.html` sempre que alterar qualquer asset do site.

## 3. Nilo com IA real (Edge Function)
A função `supabase/functions/nilo/index.ts` já está publicada em
`https://wpbadhneaodwatylwsce.supabase.co/functions/v1/nilo`. Ela valida o login do
estudante em `/auth/v1/user`, aplica um limite de mensagens por minuto e responde em
português usando os prompts dos 3 modos (Professor, Auxiliador e Organizador).

- **Sem chave (padrão atual):** usa o provedor público gratuito Pollinations
  (`https://text.pollinations.ai/openai`, modelo `openai`). É IA de verdade, mas pode
  ficar lenta ou instável em horários de pico; nesse caso o site cai nas respostas
  guiadas locais.
- **Com chave (recomendado quando houver conta):** configure `AI_API_KEY` nos secrets
  para usar qualquer provedor compatível com `/chat/completions` (OpenAI, Groq,
  OpenRouter etc.). A chave fica apenas no Supabase, nunca no site.

Pode ser publicada pelo painel (**Edge Functions → Deploy a new function → Via Editor**,
colando o `index.ts`) ou pela [CLI do Supabase](https://supabase.com/docs/guides/cli):

```powershell
supabase link --project-ref SEU_REF
supabase secrets set AI_API_KEY="SUA_CHAVE_SECRETA" AI_MODEL="gpt-4o-mini"
supabase secrets set ALLOWED_ORIGIN="https://thedeveloper314-png.github.io"
supabase functions deploy nilo --no-verify-jwt
```

`--no-verify-jwt` é recomendado porque o navegador envia o JWT do usuário diretamente e a
própria função faz a verificação em `/auth/v1/user` antes de responder.

Alternativa opcional: `AI_API_URL` aponta para outro endpoint compatível com chave, e
`AI_FREE_URL`/`AI_FREE_MODEL` trocam o provedor gratuito sem chave.

## 4. Como o app se comporta
| Situação | Conta | Progresso | Nilo | Feedback |
|---|---|---|---|---|
| Sem Supabase em `js/config.js` | Conta local de demonstração (só neste navegador, sem senha real) | Salvo só neste navegador, apenas logado | Respostas guiadas locais | Guardado neste aparelho |
| Com Supabase, visitante | — | Não é salvo em lugar nenhum | Consulta bloqueada até entrar | Enviado para `feedback` |
| Com Supabase, logado | Conta real (e-mail + senha) | `progress` + cache local | Edge Function com IA real (ou fallback guiado) | Enviado para `feedback` com vínculo |
| Legado do Estuda+ Vol. 02 (chave antiga) | Importado uma vez no primeiro login | `estuda_plus_v1` → conta | — | — |

## 5. Verificação rápida
- Crie uma conta de teste e entre (com **Confirm email** desligado, o cadastro entra direto).
- Abra as **Trilhas**, responda um exercício, conclua um módulo e recarregue a página:
  o progresso deve permanecer.
- Saia da conta e confira que o banner de visitante aparece e nada novo é salvo.
- Envie um feedback e veja a linha em **Table Editor → feedback**.
- Se a Edge Function estiver configurada, peça uma explicação no Nilo e confira a
  resposta; se não estiver, deve aparecer o aviso de modo demonstração.
