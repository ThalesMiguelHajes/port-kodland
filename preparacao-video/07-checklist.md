# 07 · Checklist

## Dias antes

- [ ] Li o [01-analise-do-codigo.md](01-analise-do-codigo.md) com o `js/game.js` aberto ao lado.
- [ ] Respondi as [perguntas de preparação](06-perguntas-de-preparacao.md) (e conferi as respostas).
- [ ] Testei o [prompt didático](02-prompt-didatico.md) numa IA e rodei o que ela gerou. Anotei o que veio diferente.
- [ ] Fiz o experimento 250 → 500 sozinho, do jeito que vou gravar, e voltei para 250.
- [ ] Fiz o desafio das linhas 143–144 sozinho, para saber o que acontece, e desfiz.
- [ ] Ensaiei a aula **uma vez em voz alta**, cronometrando.

## No dia, antes de gravar

**Ambiente**
- [ ] `js/game.js` está com `const PLAYER_SPEED = 250;` na linha 29.
- [ ] As linhas 143–144 estão no lugar.
- [ ] `git status` sem mudanças pendentes (ou só as que eu quero).
- [ ] O jogo está aberto pelo **arquivo direto** ou pelo **servidor sem cache** (nunca o `http.server` comum).
- [ ] Dei F5 e o jogo abriu normal; o Laboratório mostra **Original: 250**.

**Tela**
- [ ] Editor: `02-prompt-didatico.md` em pré-visualização e `js/game.js` com zoom e números de linha visíveis.
- [ ] Navegador: uma aba só, com a página na seção **Jogue AstroDash**.
- [ ] Notificações desligadas; nada pessoal visível (abas, área de trabalho).

**Gravação**
- [ ] OBS: captura da tela inteira + câmera no canto + microfone.
- [ ] Gravei 10 segundos de teste e ouvi o áudio.
- [ ] Copo de água por perto.

## Durante

- [ ] Abri com a pergunta "quem move a nave?" e **não respondi** logo.
- [ ] Mostrei as 4 partes do prompt.
- [ ] Segui a tecla: `handleKeyDown` (l. 108) → `keys` (l. 92) → `updatePlayer` (l. 140) → `drawPlayer` (l. 317).
- [ ] Mostrei os 4 passos acendendo na seção "Da ação ao resultado".
- [ ] Disse a hipótese **com números antes** de rodar.
- [ ] **Salvei** (Ctrl+S) antes do F5.
- [ ] Comparei com sinceridade: o que confirmou e o que surpreendeu.
- [ ] Deixei o desafio das linhas 143–144 **sem responder**.
- [ ] Voltei a linha 29 para **250** e salvei.

## Depois

- [ ] Assisti ao vídeo inteiro uma vez (áudio, câmera, código legível).
- [ ] Enviei o vídeo para a pasta pedida ou publiquei como **não listado** e enviei o link.
- [ ] `js/game.js` de volta com 250 (`git diff` vazio).
- [ ] Atualizei o `AI_USAGE.md` (seções 5 e 6) **só com o que fiz de verdade**: os testes que rodei, as mudanças
      que fiz no código (inclusive a do vídeo, se eu mantiver registro) e o que aprendi.
- [ ] Se quiser o vídeo na página: preenchi `videoYoutubeId` em `js/main.js`.
