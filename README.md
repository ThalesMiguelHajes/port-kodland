# AstroDash Web — Aprendendo programação através de jogos

Página web educacional com um jogo de nave em JavaScript e Canvas, criada para o processo seletivo de
**Tutor de Code & Game da Kodland** (público de 13 a 17 anos).

A página tem:
- o jogo, jogável no navegador e no celular;
- as mecânicas explicadas com diagramas;
- seis conceitos de programação (variáveis, eventos, condicionais, laços, funções e estado), cada um com um trecho real do código;
- o diagrama "da ação ao resultado", com valores ao vivo;
- um Laboratório para mudar as regras do jogo e testar hipóteses;
- uma seção sobre o uso de IA no desenvolvimento.

Projeto 100% estático: HTML5, CSS3, JavaScript puro e Canvas. Sem backend, sem banco de dados, sem bibliotecas,
sem fontes externas.

## Estrutura

```
├── index.html          página
├── css/style.css       visual
├── js/game.js          o jogo (todo o código explicado na página está aqui)
├── js/main.js          a página: abas, diagrama ao vivo, Laboratório e configurações
├── assets/             imagens (capa do Tirania)
├── AI_USAGE.md         o que foi feito com IA e o que foi feito pelo candidato
├── PROMPT_JOGO.md      o prompt específico para gerar o jogo
├── ROTEIRO_VIDEO.md    roteiro da demonstração técnica em vídeo (resumo)
├── preparacao-video/   materiais internos de preparação da videoaula
└── .nojekyll
```

## Rodar no computador

Abra o `index.html` no navegador. Para que os trechos de código sejam relidos do `game.js`, como acontece no
site publicado, use um servidor local na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

> **Editando o código?** Com esse servidor, o navegador pode continuar usando o `game.js` antigo depois de um F5.
> Para editar e recarregar, abra o `index.html` direto ou use **Ctrl+Shift+R**. Há um comando de servidor sem
> cache em [`preparacao-video/04-guia-de-gravacao.md`](preparacao-video/04-guia-de-gravacao.md).

## Publicar no GitHub Pages

1. Envie os arquivos para a branch `main` deste repositório, na raiz.
2. No GitHub: **Settings → Pages → Build and deployment**.
3. Em *Source*, escolha **Deploy from a branch**, depois a branch **`main`** e a pasta **`/ (root)`**, e clique em **Save**.
4. Em 1 a 2 minutos o site fica no ar em `https://thalesmiguelhajes.github.io/port-kodland/`.
5. Confira em uma janela anônima que a página abre sem login. O repositório precisa ser **público** para o
   GitHub Pages gratuito.

## Configurações rápidas

No início de `js/main.js`, no objeto `SITE`:

| Campo | Para quê |
|---|---|
| `sourceUrl` | Link do botão "Ver o código no GitHub" e dos arquivos `.md`. |
| `branch` | Branch usada nos links para os `.md`. |
| `videoYoutubeId` | ID do vídeo da demonstração; vazio mostra "vídeo em breve". |
| `godotVideos` | Lista opcional de videoaulas de Godot: `{ title: '...', url: '...' }`. |

As regras do jogo ficam no topo de `js/game.js` (`PLAYER_SPEED`, `METEOR_SPEED`, `INITIAL_LIVES`,
`POINTS_PER_METEOR`, `METEOR_SPAWN_INTERVAL`). Elas também são os valores originais do Laboratório.

## Trechos de código da página

Os trechos mostrados na página vêm das regiões marcadas no `game.js` com `// #region nome` e
`// #endregion`. A cópia que está no `index.html` é usada quando a página é aberta direto do arquivo.
No site publicado, o `main.js` relê o `game.js` e atualiza os trechos e o número das linhas sozinho.

## Pendências do candidato

- Preencher as seções 5 e 6 do [AI_USAGE.md](AI_USAGE.md): validação pessoal e alterações feitas por você.
- Gravar o vídeo seguindo o [ROTEIRO_VIDEO.md](ROTEIRO_VIDEO.md) e colocar o ID em `videoYoutubeId`.
- No card do Tirania: a descrição das **mecânicas** (o campo está escondido com `hidden` no `index.html` até ser preenchido).
- O card **"Alterações feitas pelo candidato"** (seção de IA) está escondido com `hidden`: preencha e apague o atributo quando houver alterações reais.
- Opcional: link público do código do Tirania e lista de videoaulas de Godot.
