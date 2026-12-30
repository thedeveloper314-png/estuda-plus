# Estuda+ — Cativo Estudos (Vol. 03)

**Site ao vivo:** https://thedeveloper314-png.github.io/estuda-plus/

Aplicação web estática em português (pt-BR), sem backend, sem dependências e sem etapa de build: funciona offline e guarda o progresso no `localStorage` do navegador (visitantes) ou sincronizado com Supabase (logados). Identidade editorial em preto e branco, com tipografia de revista (Instrument Serif, Manrope e IBM Plex Mono auto-hospedadas), temas claro e escuro, layout mobile-first e respeito a `prefers-reduced-motion`.

## Acervo (Vol. 03 — Cativo Estudos)

- **14 matérias com currículo BNCC-alinhado (112 combinações matéria × ano):**
  - Exatas: **Matemática** `#FACC15`, **Física** `#2DD4BF`, **Química** `#06B6D4`
  - Natureza: **Biologia** `#22C55E`
  - Humanas: **História** `#F97316`, **Geografia** `#9333EA`, **Filosofia e Sociologia** `#78350F`
  - Linguagens: **Português** `#DC2626`, **Redação** `#EF4444`, **Inglês** `#1E3A8A`, **Espanhol** `#F43F5E`
  - Complementares: **Ed. Tecnológica** `#64748B`, **Ed. Financeira** `#059669`, **Socioemocional/Projeto de Vida** `#6366F1`
- **224 módulos** (2 por matéria por ano): teoria explicada, fórmulas/regras, exemplos resolvidos, pontos-chave, 2 exercícios de fixação com 4 alternativas, gabarito comentado.
- **8 anos/séries**: 6º EF, 7º EF, 8º EF, 9º EF, 1º EM, 2º EM, 3º EM, Pré-Vestibular/ENEM — seletor dinâmico que filtra módulos/trilhas/contagens.
- **Legado mantido:** 80 resumos, 470 flashcards (Leitner), 334 questões de quiz — acessíveis nas abas Resumos, Flashcards, Quiz.

## Funcionalidades

### Núcleo (novo no Vol. 03)
- **Seletor de ano** (topbar + sidebar): `6ef`·`7ef`·`8ef`·`9ef`·`1em`·`2em`·`3em`·`prevest` — filtra módulos, trilhas e estatísticas.
- **Trilhas de Estudo** (`#view-trilhas`): grade de módulos por matéria, expansíveis, com barra de progresso, exercícios integrados, gabarito comentado e XP.
- **Cativo IA** (FAB flutuante + drawer): 3 modos — **Professor** (explica conceitos, resolve exercícios), **Auxiliador** (revisa redação/resumos, estudo guiado), **Organizador** (gera cronograma, metas, técnicas). Histórico salvo apenas logado; modo demo guiado sem chaves.
- **Contas & Progresso**: cadastro/login via Supabase Auth (e-mail/senha) — modo demo local (`demo-<hash>`) sem chaves configuradas. Visitantes exploram livremente; banner avisa que progresso não persiste. Logados: progresso (módulos, exercícios, chat IA, cronograma) sincronizado em `cativo_progress_v1_<uid>` + Supabase `progress` table (RLS).
- **Feedback** (menu lateral/rodapé): categoria, 1–5 estrelas, texto → Supabase `feedback` (anon insert) ou fila local.
- **Importação legada**: progresso `estuda_plus_v1` migrado uma vez no primeiro login (`prefs.legacyClaimed`).

### Legado (mantido do Vol. 02)
- **Painel**: meta diária, sequência de dias, XP, tarefas abertas, visão geral do acervo e acesso rápido.
- **Resumos**: biblioteca por matéria com busca, ideias-chave, tags e marcação de estudo.
- **Flashcards**: filtro de cartões devidos, embaralhar, atalhos de teclado, animação de virar (Leitner 1/3/7/14/30 dias).
- **Quiz**: múltipla escolha com explicação imediata, resultado em porcentagem, registro do melhor placar.
- **Pomodoro**: 25/5/15 min, som ao concluir, integração com meta diária.
- **Planejador**: tarefas com matéria, prazo e prioridade.
- **Caderno**: notas com salvamento automático e busca.
- **Progresso**: gráfico 28 dias, desempenho por matéria, backup/importação JSON.
- **Busca global**: procura em resumos, baralhos, quizzes e notas.
- **SEO/PWA**: meta tags, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `manifest.json`, service worker (`estuda-plus-v7`).

## Visualizar localmente

Abra `index.html` no navegador, ou sirva a pasta para testar o service worker:

```powershell
cd "D:\OneDrive\Documentos\Projeto Padrão\site-de-estudos"
python -m http.server 8765 --bind 127.0.0.1
```

Depois abra <http://127.0.0.1:8765/>.

## Publicação

- **Produção:** GitHub Pages no repositório `thedeveloper314-png/estuda-plus`, branch `main`, publicado em <https://thedeveloper314-png.github.io/estuda-plus/>.
- Alterações locais só vão ao ar com publicação explícita. Nunca grave tokens, senhas ou credenciais em arquivos do projeto.
- Ao alterar qualquer asset, incremente `CACHE` em `sw.js` para que os visitantes recebam a versão nova.
- **Domínio canônico:** `https://thedeveloper314-png.github.io/estuda-plus/` (presente em `index.html`, `sitemap.xml`, `robots.txt`, `manifest.json` e `sw.js`).
- **Arquivos de verificação do Google:** não remover `google1912a18c4429b10b.html`, `google27757a31194cb1bb.html` nem `ae827f3c60415b9d.txt`.

### Search Console (manual, com a conta do responsável)

1. Verifique a propriedade do site (arquivo HTML já disponível na raiz).
2. Em *Sitemaps*, envie `sitemap.xml`.
3. Em *Inspeção de URL*, solicite a indexação da página inicial.

## Backend (Supabase) — pronto para conectar

- `supabase/schema.sql`: tabelas `profiles`, `progress`, `chat_history`, `schedules`, `feedback` com RLS (own-user), trigger `handle_new_user`, grants.
- `supabase/functions/cativo-ia/index.ts`: Edge Function Deno (proxy IA, verifica JWT via `/auth/v1/user`, prompts por modo, CORS, secrets `AI_API_KEY`/`AI_API_URL`/`AI_MODEL`/`ALLOWED_ORIGIN`).
- `supabase/README.md`: passos de setup, tabela de comportamento demo vs. real.
- Configuração no front: `js/config.js` (preencher `SUPABASE_URL` e `SUPABASE_ANON_KEY` quando o responsável criar o projeto).

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura, SEO, JSON-LD, FAQ, metadados, views (incl. `#view-trilhas`), modais (auth, feedback), Cativo IA FAB/drawer |
| `styles.css` | Design editorial responsivo, temas claro/escuro, acessibilidade, **bloco Vol. 03** (seletor ano, banner visitante, sidebar conta, trilhas/módulos/exercícios, progresso módulo, Cativo IA FAB/drawer/chat, modais auth/feedback/estrelas, mobile ≤600px two-row topbar, `[hidden]{display:none!important}`, reduced-motion) |
| `app.js` | Lógica principal: navegação, estado, `CativoApp` bridge, auth listener, migração prefs/legado, `cativo:remote-progress`, eventos `cativo:view`/`cativo:year-change`/`cativo:open-trilha`, note status login prompt, `renderStats` com contagens de módulos |
| `js/config.js` | Configuração Supabase (URL, anon key), endpoints IA, chaves de storage, feature flags |
| `js/subjects.js` | 14 matérias: ids, rótulos, cores (claro/escuro), helper contraste AA automático, mapeamento `programacao`→`ed-tecnologica` |
| `js/auth.js` | `CativoAuth`: Supabase Auth REST + modo demo local (`demo-<hash>-<len>`, sem senha real), listener `onAuthChange`, `getUser()`, `signOut()`, `signUp()`/`signIn()` |
| `js/progress-store.js` | `CativoProgressStore`: cache por usuário `cativo_progress_v1_<uid>` + sincronização Supabase `progress`, merge remoto-mais-novo, evento `cativo:remote-progress` |
| `js/curriculum.js` | `CativoCurriculum`: carrega `manifest.json`, `getModulesForYear()`, `getModule()`, `getYearsForSubject()`, `getSubjectProgress()`, filtros dinâmicos por ano |
| `js/tutor.js` | `CativoTutor`: 3 modos (professor/auxiliador/organizador), chamada Edge Function `/functions/v1/cativo-ia`, fallback demo guiado, histórico salvo só logado |
| `js/feedback.js` | `CativoFeedback`: modal, validação (categoria + estrelas + texto), envio Supabase `feedback` (anon) ou fila local `cativo_feedback_queue` |
| `js/cativo-ui.js` | `CativoUI`: renderiza trilhas (grade, módulos, exercícios, gabarito), auth modal (signup/login), feedback modal (estrelas), atualiza UI ano/conta/notas, toasts |
| `data/curriculum/` | 14 pastas × 8 anos = **112 JSONs** (ex.: `matematica/1em.json`), IDs `mat-1em-01|02`, exercícios `mat-1em-01-ex1|-ex2`, 4 opções, `answer` 0–3, `summary` 130–220 palavras |
| `data/curriculum/manifest.json` | Índice gerado: 224 módulos, 448 exercícios, contagens por matéria/ano |
| `data/content-exatas.js`, `content-humanas.js`, `content-exatas-a-plus.js` | Base legada de resumos/flashcards/quiz (mantida para abas Resumos/Flashcards/Quiz) |
| `fonts/` | Fontes `.woff2` auto-hospedadas e licenças OFL |
| `sitemap.xml`, `robots.txt` | Indexação (lastmod `2026-12-29`) |
| `manifest.json`, `sw.js`, `favicon.svg` | PWA / offline / ícone (SW cache `estuda-plus-v7`, precache curriculum JSONs) |
| `supabase/schema.sql`, `supabase/functions/cativo-ia/index.ts`, `supabase/README.md` | Assets de backend prontos para deploy |
| `set-domain.ps1` | Script auxiliar (não versionado, mantido intacto) |
| `.tmp/validate-curriculum.js`, `.tmp/test-browser.js` | Scripts de validação e teste (não versionados) |