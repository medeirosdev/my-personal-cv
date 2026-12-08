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

## Como editar as abas do perfil

O conteúdo das abas (Experiência, Artigos e Palestras, Projetos, Prêmios, Competências, Formação,
Certificações, Voluntariado e Aprovações) fica em `profile-data.js`, na lista `PROFILE_TABS`. A fonte
principal é o currículo (`cv.pdf`); o LinkedIn complementa o que o CV não traz.

- Cada texto pode ser uma string simples ou `{ en: '...', pt: '...' }` para trocar com o botão de idioma.
- Datas no formato `'YYYY-MM'` (use `end: 'present'` para algo em andamento). O que começa no futuro
  ganha automaticamente o selo "Em breve".
- Experiências aceitam `category` (filtros por área), `highlights` (números de destaque), `bullets`
  (tópicos) e `media` (documentos/fotos que abrem num visualizador).
- Os campos disponíveis estão documentados no topo do arquivo.

### Anexando documentos e fotos

Coloque as imagens em `media/docs/` (documentos) ou `media/photos/` (fotos), com uma versão `-thumb.jpg`
menor para a miniatura, e referencie no item:

```js
media: [{ src: 'media/photos/evento.jpg', thumb: 'media/photos/evento-thumb.jpg', kind: 'image',
          caption: { en: '...', pt: '...' } }]
```

**O repositório é público.** Antes de anexar um documento, cubra dados pessoais (RA, data de nascimento,
número de passaporte, endereço) — publique uma imagem da página já com a tarja, nunca o PDF original.

## Página de Experiências (`experiences.html`)

A aba **Experiências** do menu abre um mural com um card quadrado por cargo, do mais recente para o mais
antigo, agrupado por ano. Clicar num card abre a página dedicada daquela experiência
(`experiences.html#<id>`, dá para compartilhar o link), com texto, resultados, documentos/fotos em tamanho
grande, habilidades, links e navegação para a experiência anterior/seguinte.

Não há conteúdo duplicado: tudo vem da aba `experience` de `profile-data.js` (o mesmo dado da página
inicial). Campos opcionais que só afetam esse mural:

- `cover` (no item ou no cargo): foto de capa do card, ex. `cover: 'media/photos/sirius.jpg'`. Sem `cover`,
  o card usa a primeira foto de `media`; se só houver documentos, mostra o documento inclinado; se não
  houver nada, mostra a sigla da organização sobre a cor da área.
- `mark` (no item): sigla exibida quando não há imagem (o padrão é calculado a partir do nome).
- `id` (no cargo): endereço fixo da página dedicada. O padrão é `<organização>-<início>`, ex.
  `cnpem-2026-02`; se você mudar o nome ou a data, o link antigo deixa de funcionar, então use `id` nos
  links que já tiver compartilhado.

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
