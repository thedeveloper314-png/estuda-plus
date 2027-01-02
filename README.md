# Kleen Academy (Vol. 04)

**Site ao vivo:** https://thedeveloper314-png.github.io/kleen-academy/

Aplicação web estática em português (pt-BR), sem backend, sem dependências e sem etapa de build: funciona offline e guarda o progresso no `localStorage` do navegador (visitantes) ou sincronizado com Supabase (logados). Identidade "Caderno vivo": azul-cobalto e coral, cartões macios, cantos arredondados, fundo pontilhado de caderno e tipografia amigável (Bricolage Grotesque, Manrope e IBM Plex Mono auto-hospedadas), temas claro e escuro, layout mobile-first, acessibilidade e respeito a `prefers-reduced-motion`.

## Acervo (Vol. 04 — Kleen Academy)

- **14 matérias com currículo BNCC-alinhado (112 combinações matéria × ano):**
  - Exatas: **Matemática** `#FACC15`, **Física** `#2DD4BF`, **Química** `#06B6D4`
  - Natureza: **Biologia** `#22C55E`
  - Humanas: **História** `#F97316`, **Geografia** `#9333EA`, **Filosofia e Sociologia** `#78350F`
  - Linguagens: **Português** `#DC2626`, **Redação** `#EF4444`, **Inglês** `#1E3A8A`, **Espanhol** `#F43F5E`
  - Complementares: **Ed. Tecnológica** `#64748B`, **Ed. Financeira** `#059669`, **Socioemocional/Projeto de Vida** `#6366F1`
- **448 módulos** (4 por matéria por ano): teoria explicada, fórmulas/regras, exemplos resolvidos, pontos-chave e 2 exercícios de fixação com 4 alternativas e gabarito comentado — **896 exercícios** no total.
- **8 anos/séries**: 6º EF, 7º EF, 8º EF, 9º EF, 1º EM, 2º EM, 3º EM, Pré-Vestibular/ENEM — seletor dinâmico que filtra módulos/trilhas/contagens.
- **Biblioteca**: **117 resumos**, **592 flashcards** (Leitner) e **454 questões** de quiz com explicação — acessíveis nas abas Resumos, Flashcards e Quiz.

## Funcionalidades

### Núcleo
- **Seletor de ano** (topbar + sidebar): `6ef`·`7ef`·`8ef`·`9ef`·`1em`·`2em`·`3em`·`prevest` — filtra módulos, trilhas e estatísticas.
- **Trilhas de Estudo** (`#view-trilhas`): grade de módulos por matéria, expansíveis, com barra de progresso, exercícios integrados, gabarito comentado e XP.
- **Nilo** (FAB flutuante + drawer): tutor com IA de verdade via Edge Function `/functions/v1/nilo` quando logado — 3 modos: **Professor** (explica conceitos, resolve exercícios), **Auxiliador** (revisa redação/resumos, estudo guiado), **Organizador** (gera cronograma, metas, técnicas). Visitantes e quedas de conexão usam respostas guiadas locais; histórico salvo só logado.
- **Contas & Progresso**: cadastro/login via Supabase Auth (e-mail/senha) — modo demo local (`demo-<hash>`) sem chaves configuradas. Visitantes exploram livremente; banner avisa que o progresso não persiste. Logados: progresso (módulos, exercícios, chat IA, cronograma) sincronizado em `cativo_progress_v1_<uid>` + Supabase `progress` (RLS).
- **Feedback** (menu lateral/rodapé): categoria, 1–5 estrelas, texto → Supabase `feedback` (insert anônimo) ou fila local.
- **Importação legada**: progresso `estuda_plus_v1` migrado uma vez no primeiro login (`prefs.legacyClaimed`).

### Estudo e organização
- **Painel**: meta diária, sequência de dias, XP, tarefas abertas, visão geral do acervo e acesso rápido.
- **Resumos**: biblioteca por matéria com busca, ideias-chave, tags e marcação de estudo.
- **Flashcards**: filtro de cartões devidos, embaralhar, atalhos de teclado, animação de virar (Leitner 1/3/7/14/30 dias).
- **Quiz**: múltipla escolha com explicação imediata, resultado em porcentagem e registro do melhor placar.
- **Pomodoro**: 25/5/15 min, som ao concluir, integração com a meta diária.
- **Planejador**: tarefas com matéria, prazo e prioridade.
- **Caderno**: notas com salvamento automático e busca.
- **Progresso**: atividade dos últimos 28 dias, desempenho por matéria, backup/importação JSON.
- **Busca global**: procura em resumos, baralhos, quizzes e notas.
- **SEO/PWA**: meta tags, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `manifest.json`, service worker (`estuda-plus-v13`).

## Visualizar localmente

Abra `index.html` no navegador, ou sirva a pasta para testar o service worker:

```powershell
cd "D:\OneDrive\Documentos\Projeto Padrão\site-de-estudos"
python -m http.server 8765 --bind 127.0.0.1
```

Depois abra <http://127.0.0.1:8765/>.

## Publicação

- **Produção:** GitHub Pages no repositório `thedeveloper314-png/kleen-academy`, branch `main`, publicado em <https://thedeveloper314-png.github.io/kleen-academy/>.
- Alterações locais só vão ao ar com publicação explícita. Nunca grave tokens, senhas ou credenciais em arquivos do projeto.
- Ao alterar qualquer asset, incremente `CACHE` em `sw.js` para que os visitantes recebam a versão nova.
- **Domínio canônico:** `https://thedeveloper314-png.github.io/kleen-academy/` (presente em `index.html`, `sitemap.xml`, `robots.txt` e `manifest.json`; o `sw.js` usa caminhos relativos).
- **Arquivos de verificação do Google:** não remover `google1912a18c4429b10b.html`, `google27757a31194cb1bb.html` nem `ae827f3c60415b9d.txt`.

### Search Console (manual, com a conta do responsável)

1. Verifique a propriedade do site (arquivo HTML já disponível na raiz).
2. Em *Sitemaps*, envie `sitemap.xml`.
3. Em *Inspeção de URL*, solicite a indexação da página inicial.

## Backend (Supabase) — conectado

- Projeto Supabase: `estuda-plus` (nome interno criado antes da renomeação; região São Paulo `sa-east-1`), tabelas `profiles`, `progress`, `chat_history`, `schedules`, `feedback` com RLS (own-user), trigger `handle_new_user` e grants aplicados via `supabase/schema.sql`.
- Auth: e-mail + senha com cadastro entrando direto (confirmação de e-mail desativada neste projeto); Site URL e Redirect URL configurados para `https://thedeveloper314-png.github.io/kleen-academy/`.
- `js/config.js`: já preenchido com a Project URL, a chave pública `sb_publishable_…` (segura para o navegador; a segurança vem do RLS) e o `tutorEndpoint` do Nilo.
- `supabase/functions/nilo/index.ts`: Edge Function Deno **publicada** (`/functions/v1/nilo`). Valida o login em `/auth/v1/user`, aplica limite por usuário e usa por padrão o provedor público gratuito Pollinations (sem chave); se `AI_API_KEY` estiver configurada nos secrets, usa qualquer provedor compatível com `/chat/completions` (OpenAI, Groq, OpenRouter etc.). Secrets opcionais: `AI_API_KEY`, `AI_API_URL`, `AI_MODEL`, `ALLOWED_ORIGIN`.
- `supabase/README.md`: passos de setup e tabela de comportamento demo vs. real.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura, SEO, JSON-LD, FAQ, metadados, views (incl. `#view-trilhas`), modais (auth, feedback), Nilo FAB/drawer |
| `styles.css` | Design "Caderno vivo" responsivo (Vol. 04): tokens cobalto/coral, temas claro/escuro, acessibilidade, mobile-first, reduced-motion e print |
| `app.js` | Lógica principal: navegação, estado, `CativoApp` bridge, auth listener, migração prefs/legado, `cativo:remote-progress`, eventos `cativo:view`/`cativo:year-change`/`cativo:open-trilha`, `renderStats` com contagens de módulos |
| `js/config.js` | Configuração pública (URL e chave publishable do Supabase, endpoint do Nilo, nome e edição) |
| `js/subjects.js` | 14 matérias: ids, rótulos, cores (claro/escuro), helper de contraste AA, mapeamento `programacao`→`ed-tecnologica` |
| `js/auth.js` | `CativoAuth`: Supabase Auth via REST + modo demo local (`demo-<hash>-<len>`, sem senha real), `onAuthChange`, recuperação de senha |
| `js/progress-store.js` | `CativoProgressStore`: cache por usuário `cativo_progress_v1_<uid>` + sincronização Supabase `progress`, merge remoto-mais-novo, evento `cativo:remote-progress` |
| `js/curriculum.js` | `CativoCurriculum`: carrega `manifest.json` e expõe `loadManifest()`, `getSubjectYear()`, `getYearData()`, `countFor()`, `totalModules()`, `findModule()`, filtros dinâmicos por ano |
| `js/tutor.js` | `CativoTutor`: 3 modos (professor/auxiliador/organizador), chamada à Edge Function `/functions/v1/nilo` (IA real), fallback guiado local, histórico salvo só logado |
| `js/feedback.js` | `CativoFeedback`: modal, validação (categoria + estrelas + texto), envio Supabase `feedback` (anônimo) ou fila local `cativo_feedback_queue` |
| `js/cativo-ui.js` | `CativoUI`: trilhas (grade, módulos, exercícios, gabarito), modais de conta e feedback, atualização de ano/conta/notas, toasts |
| `data/curriculum/` | 14 pastas × 8 anos = **112 JSONs** (ex.: `matematica/1em.json`), 4 módulos por matéria/ano, exercícios com 4 opções, `answer` 0–3, gabarito comentado |
| `data/curriculum/manifest.json` | Índice gerado: 448 módulos, 896 exercícios, contagens por matéria/ano |
| `data/content-*.js` | Biblioteca (resumos, baralhos de flashcards e quizzes): arquivos base + `-a-plus`/`-b-plus`/`-geral-plus` + `content-extra-a/b/c.js` (espanhol, ed. financeira, socioemocional, redação, filosofia-sociologia, português, inglês) |
| `fonts/` | Fontes `.woff2` auto-hospedadas (Bricolage Grotesque, Manrope, IBM Plex Mono) e licenças OFL |
| `sitemap.xml`, `robots.txt` | Indexação (lastmod `2027-01-01`) |
| `manifest.json`, `sw.js`, `favicon.svg` | PWA / offline / ícone (SW cache `estuda-plus-v13`, precache dos assets) |
| `supabase/schema.sql`, `supabase/functions/nilo/index.ts`, `supabase/README.md` | Backend Supabase (schema aplicado e Edge Function do Nilo) e guia de setup |
| `set-domain.ps1` | Script auxiliar (não versionado, mantido intacto) |
| `.tmp/validate-curriculum.js`, `.tmp/test-browser.js` | Scripts de validação e teste (não versionados) |
