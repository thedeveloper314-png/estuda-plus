# Estuda+ — Caderno de Estudos

**Site ao vivo:** https://thedeveloper314-png.github.io/estuda-plus/

Aplicação web estática em português (pt-BR), sem backend, sem dependências e sem etapa de build: funciona offline e guarda o progresso no `localStorage` do navegador. Identidade editorial em preto e branco, com tipografia de revista (Instrument Serif, Manrope e IBM Plex Mono auto-hospedadas), temas claro e escuro, layout mobile-first e respeito a `prefers-reduced-motion`.

## Acervo (Vol. 02 — Edição Ampliada)
- **11 matérias:** Matemática, Física, Química, Programação, Português, Redação, História, Geografia, Biologia, Inglês, Filosofia e Sociologia.
- **80 resumos** com ideias-chave, tags e marcação de estudo.
- **35 baralhos** com **470 flashcards** e repetição espaçada (caixas de Leitner: 1/3/7/14/30 dias).
- **34 quizzes** com **334 questões** de múltipla escolha e explicação imediata.

## Funcionalidades
- **Painel**: meta diária, sequência de dias, XP, tarefas abertas, visão geral do acervo e acesso rápido.
- **Resumos**: biblioteca por matéria com busca, ideias-chave, tags e marcação de estudo.
- **Flashcards**: filtro de cartões devidos, embaralhar, atalhos de teclado e animação de virar.
- **Quiz**: múltipla escolha com explicação imediata, resultado em porcentagem e registro do melhor placar.
- **Pomodoro**: 25/5/15 min, som ao concluir e integração com a meta diária.
- **Planejador**: tarefas com matéria, prazo e prioridade.
- **Caderno**: notas com salvamento automático e busca.
- **Progresso**: gráfico de 28 dias, desempenho por matéria e backup/importação JSON.
- **Busca global**: procura em resumos, baralhos, quizzes e notas.
- **SEO/PWA**: meta tags, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `manifest.json` e service worker.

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

## Arquivos
| Arquivo | Função |
|---|---|
| `index.html` | Estrutura, SEO, JSON-LD e metadados |
| `styles.css` | Design editorial responsivo, temas claro/escuro e acessibilidade |
| `app.js` | Lógica do app: navegação, renderização, progresso, quizzes, flashcards etc. |
| `data/content-exatas.js` | Base de Matemática, Física, Química e Programação |
| `data/content-humanas.js` | Base de Português, História, Geografia, Biologia e Inglês |
| `data/content-exatas-a-plus.js` | Expansão de Matemática e Programação |
| `data/content-exatas-b-plus.js` | Expansão de Física e Química |
| `data/content-humanas-a-plus.js` | Expansão de Português, Redação (nova matéria) e História |
| `data/content-humanas-b-plus.js` | Expansão de Geografia e Biologia |
| `data/content-geral-plus.js` | Expansão de Inglês e Filosofia e Sociologia (nova matéria) |
| `fonts/` | Fontes `.woff2` auto-hospedadas e licenças OFL |
| `sitemap.xml`, `robots.txt` | Indexação |
| `manifest.json`, `sw.js`, `favicon.svg` | PWA / offline / ícone |
