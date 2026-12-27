# Estuda+ — Site de Estudos

**Site ao vivo:** https://thedeveloper314-png.github.io/estuda-plus/

Aplicação web estática em português (pt-BR), sem backend e sem dependências: funciona offline e guarda o progresso no `localStorage` do navegador. Layout editorial inspirado em `ouiwill.com`.

## Funcionalidades
- **Painel**:meta diária, sequência de dias, XP, tarefas abertas e acesso rápido.
- **Resumos**: biblioteca por matéria com busca, ideias-chave e marcação de estudo.
- **Flashcards**: repetição espaçada (caixas de Leitner: 1/3/7/14/30 dias), filtro de cards devidos, embaralhar e atalhos de teclado.
- **Quiz**: múltipla escolha com explicação imediata e registro de melhor resultado.
- **Pomodoro**: 25/5/15 min, som ao concluir e integração com a meta diária.
- **Planejador**: tarefas com matéria, prazo e prioridade.
- **Caderno**: notas com salvamento automático e busca.
- **Progresso**: gráfico de 28 dias, desempenho por matéria e backup/importação JSON.
- **SEO/PWA**: meta tags, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `manifest.json` e service worker.

## Visualizar localmente
Abra `index.html` no navegador, ou sirva a pasta para testar o service worker:

```powershell
cd "D:\OneDrive\Documentos\Projeto Padrão\site-de-estudos"
npx serve .
```

## Publicar e indexar no Google Search
1. **Publique sem precisar de conta**: abra <https://app.netlify.com/drop> e arraste a pasta `site-de-estudos` (ou um ZIP dela). Você recebe um link público estável `https://<nome>.netlify.app`.
   - Alternativas: GitHub Pages, Vercel, Cloudflare Pages.
2. **Ajuste o domínio no SEO** (substitui `https://seu-dominio.exemplo` em `index.html`, `sitemap.xml` e `robots.txt`):
   ```powershell
   .\set-domain.ps1 "https://SEU-LINK-PUBLICO"
   ```
   Depois reenvie a pasta atualizada ao mesmo deploy.
3. **Verifique o site na sua conta Google**:
   - Acesse <https://search.google.com/search-console> → *Adicionar propriedade* → cole a URL do site.
   - Escolha *Arquivo HTML*: baixe o arquivo `googleXXXX.html`, coloque-o na raiz desta pasta e reenvie o deploy; clique em *Verificar*.
4. **Envie o sitemap**: Search Console → *Sitemaps* → informe `sitemap.xml` → *Enviar*.
5. **Solicite indexação**: Search Console → *Inspeção de URL* → cole a URL inicial → *Solicitar indexação*.
6. Acompanhe em *Páginas* e *Desempenho*. Indexação costuma levar de algumas horas a poucos dias.

> A publicação no Netlify Drop não exige login; já a verificação e a solicitação de indexação no Google exigem o login na **sua** conta Google. Faça login no navegador do OpenCode e eu concluo esses passos por você.

## Arquivos
| Arquivo | Função |
|---|---|
| `index.html` | Estrutura, SEO e metadados |
| `styles.css` | Design responsivo, claro/escuro |
| `app.js` | Toda a lógica do app |
| `data/content-exatas.js` | Conteúdo de Matemática, Física, Química e Programação |
| `data/content-humanas.js` | Conteúdo de Português, História, Geografia, Biologia e Inglês |
| `sitemap.xml`, `robots.txt` | Indexação |
| `manifest.json`, `sw.js`, `favicon.svg` | PWA / offline / ícone |
