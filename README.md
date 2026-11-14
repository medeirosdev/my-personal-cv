# my-personal-cv

Site pessoal para visualizar e baixar meu currículo, publicado no GitHub Pages.

## Como atualizar o currículo

1. Substitua o arquivo `cv.pdf` na raiz do repositório pelo novo PDF (mantenha o nome `cv.pdf`).
2. Commit e push para `main`:
   ```bash
   git add cv.pdf
   git commit -m "Atualiza currículo"
   git push
   ```
3. Pronto. A GitHub Action (`.github/workflows/deploy.yml`) publica o site automaticamente e atualiza
   a data "Atualizado em" com base no último commit que alterou `cv.pdf` — nada mais precisa ser editado.

## Como editar a agenda semanal

Os compromissos fixos ficam no arquivo `schedule-data.js` (não no HTML). Edite a lista `SCHEDULE_EVENTS`
seguindo os comentários do próprio arquivo (dia, hora de início/fim em formato 24h, texto e cor), depois
commit e push normalmente. A grade (segunda a domingo, 06h-00h) é montada automaticamente pelo `script.js`.

## Como editar as abas do perfil (LinkedIn)

O conteúdo das abas Experiência, Formação, Projetos, Publicações, Prêmios, Certificações, Voluntariado e
Provas fica em `profile-data.js`, na lista `PROFILE_TABS`. Cada texto pode ser uma string simples ou
`{ en: '...', pt: '...' }` para trocar com o botão de idioma. Datas no formato `'YYYY-MM'` (use
`end: 'present'` para algo em andamento) — o site formata conforme o idioma. Os campos disponíveis estão
documentados no topo do arquivo.

## Configuração inicial do GitHub Pages (uma única vez)

No repositório, em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
Depois do primeiro push, o site fica disponível em `https://<usuario>.github.io/<repo>/`.

## Rodando localmente

Como o site busca `last-updated.json` via `fetch`, abrir o `index.html` direto no navegador (`file://`)
não carrega esse arquivo (a data cai no fallback "ver PDF"). Para testar igual ao ambiente real, suba um
servidor local na pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

## Stack

Apenas HTML, CSS e JavaScript puro — sem build step. O fundo animado usa Three.js (via CDN). O visualizador
de PDF usa o viewer nativo do navegador dentro de um `<iframe>`.
