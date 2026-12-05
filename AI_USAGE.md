# Uso de inteligência artificial — AstroDash Web

> "A inteligência artificial deve atuar como uma parceira e uma ferramenta de desenvolvimento,
> não como substituta do pensamento crítico e da criatividade do estudante."

Este documento registra, com transparência, o que foi feito com auxílio de IA e o que foi feito
pelo candidato. Os campos marcados com **[A PREENCHER]** devem ser completados pelo candidato.

## 1. Ferramentas

| Etapa | Ferramenta |
|---|---|
| Elaboração do prompt geral do projeto | **ChatGPT** (OpenAI), com o candidato |
| Implementação do jogo, da página e da documentação | **Claude Code** (Anthropic) |

- **Data:** dezembro de 2026.

## 2. Contribuição inicial do candidato

O candidato concebeu o projeto e, com apoio do ChatGPT, elaborou o prompt geral, definindo:

- O objetivo: uma página educacional para o processo seletivo de Tutor de Code & Game da Kodland,
  com público de 13 a 17 anos.
- As tecnologias: HTML5, CSS3, JavaScript puro, Canvas e GitHub Pages, sem dependências.
- A identidade visual: espacial, escura, em azul e violeta, sem visual infantil.
- As mecânicas do jogo, os seis conceitos de programação, o diagrama "da ação ao resultado",
  o laboratório com hipóteses e as seções sobre IA, vídeo e outros projetos.
- As constantes de configuração e seus valores padrão.
- A estrutura de arquivos e os critérios de teste.
- O direcionamento pedagógico: aprendizagem prática, experimentação, perguntas orientadoras e hipóteses.

O jogo e a página foram gerados pelo Claude Code a partir desse prompt geral. O [PROMPT_JOGO.md](PROMPT_JOGO.md) reúne
apenas a parte que descreve o jogo, para ser reutilizada e mostrada no vídeo de demonstração.

## 3. O que a IA implementou

| Arquivo | Conteúdo gerado pela IA |
|---|---|
| `js/game.js` | O jogo inteiro: configuração, estado, entradas, movimento, meteoros, colisões, pontuação, vidas, início e fim, desenho e loop. |
| `js/main.js` | Abas dos conceitos, realce de sintaxe, diagrama ao vivo e Laboratório. |
| `index.html`, `css/style.css` | A página, os diagramas em SVG e o visual. |
| `README.md`, `AI_USAGE.md`, `PROMPT_JOGO.md`, `ROTEIRO_VIDEO.md` | A documentação (este arquivo inclusive, com campos pendentes para o candidato). |
| `preparacao-video/` | Materiais internos de preparação da videoaula: análise do código, prompt didático, roteiro, guia de gravação, experimento, perguntas e checklist. |

A imagem do Tirania (`assets/tirania.webp`) **não** foi gerada por IA: é a capa do jogo publicado pela turma do GameLab.

## 4. Testes feitos durante a geração

A IA rodou testes automáticos em um navegador real (Chromium), num servidor local:

- Movimento: 0,5 s com a seta → move cerca de 125 px a 250 px/s; a tecla A move para a esquerda.
- Limites: a nave para na borda da tela.
- Geração: com intervalo de 300 ms, nascem cerca de 3 meteoros por segundo.
- Pontuação: um meteoro que sai por baixo soma os pontos configurados.
- Colisão: tira 1 vida e remove o meteoro; o placar mostra os corações certos.
- Fim de jogo: com 0 vidas, aparece a pontuação final e o botão "Jogar de novo".
- Reinício: depois de 4 reinícios, a nave continua a 250 px/s e o jogo pede cerca de 60 quadros
  por segundo, o que mostra que não há loop nem evento duplicado.
- Laboratório: velocidade 500 move cerca de 200 px em 0,4 s; vidas, pontos e intervalo mudam o
  jogo; "Restaurar padrão" volta aos valores originais; o experimento entra no diário.
- Página: os trechos de código são idênticos ao `game.js`; abas funcionam por teclado; links
  internos levam a seções existentes; console sem erros nem avisos.
- Celular (390 px): sem rolagem lateral, botões de toque visíveis e funcionando.

Na preparação da videoaula, a IA também testou o experimento ao vivo numa **cópia** do projeto:
a travessia da tela levou ~1,76 s a 250 px/s e ~0,88 s a 500 px/s. O teste mostrou que, com o
`python -m http.server` comum, um F5 continua usando o `game.js` antigo; abrindo o `index.html` direto, ou com
um servidor sem cache, o F5 pega a mudança. O `js/game.js` do repositório não foi alterado nesse teste.

Durante esses testes, a IA encontrou e corrigiu um problema dela mesma: ao começar a partida, o
foco ia para o jogo e a página rolava sozinha. A correção foi usar `focus({ preventScroll: true })`.

## 5. Validação pessoal do candidato

**[A PREENCHER]** Descreva os testes que você fez pessoalmente (navegador, celular, o que observou).

| Data | O que testei | Resultado |
|---|---|---|
| [A PREENCHER] | | |

## 6. Alterações e correções feitas pelo candidato

**[A PREENCHER]** Liste cada mudança que você fez no código, por que fez e o que aprendeu.
Não registre aqui nada que ainda não tenha sido feito.

| Data | Arquivo e trecho | O que mudei | Por quê |
|---|---|---|---|
| [A PREENCHER] | | | |

## 7. Por que entender o código importa

Gerar código é rápido; responder por ele é outra coisa. Antes de apresentar este projeto, o candidato
deve conseguir explicar cada trecho mostrado na página, prever o efeito de mudar uma constante e
corrigir um erro sem pedir à IA. É esse o critério usado no vídeo de demonstração
([ROTEIRO_VIDEO.md](ROTEIRO_VIDEO.md)).

## 8. IA em outros projetos

- **Tirania** (GameLab, Sesc Araraquara, Godot e GDScript): desenvolvido sem a utilização de inteligência artificial generativa.
- Nos demais projetos educacionais, quando utilizada, a IA serviu exclusivamente como apoio à documentação.
