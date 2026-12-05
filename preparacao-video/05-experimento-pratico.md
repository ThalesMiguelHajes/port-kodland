# 05 · Experimento prático: `PLAYER_SPEED` 250 → 500

## O que muda

| | Antes | Depois |
|---|---|---|
| Arquivo | `js/game.js` | `js/game.js` |
| Linha | 29 | 29 |
| Código | `const PLAYER_SPEED = 250;` | `const PLAYER_SPEED = 500;` |

**Mude a linha 29, não o objeto `config` da linha 44.** A constante alimenta tanto o jogo (`config`, l. 44) quanto
os "valores originais" do Laboratório (`DEFAULTS`, l. 492). Assim tudo fica coerente com o que você mostrar.

**Por que a mudança na constante e não no Laboratório?** O enunciado pede para mudar ao vivo, e editar o código
mostra a ligação direta entre a linha de código e o comportamento. Se quiser, comente no fim que o
Laboratório da página faz o mesmo sem editar código.

---

## As 8 etapas

| # | Etapa | O que fazer / dizer |
|---|---|---|
| 1 | **Comportamento original** | Comece uma partida e leve a nave de uma ponta à outra: "uns 2 segundos". |
| 2 | **Onde está no código** | Ctrl+G → 29: "a velocidade vem daqui: 250 pixels por segundo". |
| 3 | **Pergunta ao aluno** | "Se eu colocar 500, o que muda? Quanto mais rápida? Fica mais fácil ou mais difícil?" |
| 4 | **Hipótese** | "A nave anda 440 px (480 da tela − 40 da nave). A 250, leva 440 ÷ 250 ≈ **1,8 s**. A 500, deve levar **≈ 0,9 s**. Mais fácil de fugir, mais difícil de parar no lugar certo." |
| 5 | **Alterar** | Troque 250 por 500 e salve (**Ctrl+S**). |
| 6 | **Executar** | No navegador, **F5** e Começar partida. |
| 7 | **Comparar** | Atravesse a tela e jogue ~15 s. Diga o que confirmou e o que surpreendeu. |
| 8 | **Explicar** | "`player.x += config.playerSpeed * deltaTime` (l. 140): dobrei a velocidade, então cada quadro anda ~8 px em vez de ~4." |

**Depois:** volte para 250, salve e dê F5. O repositório tem que ficar com 250.

---

## Resultado do teste que eu fiz (Chromium, numa cópia do projeto)

| Medida | 250 px/s | 500 px/s |
|---|---|---|
| Travessia de 440 px (3 medições) | 1,74 s · 1,76 s · 1,76 s | 0,87 s · 0,88 s · 0,88 s |
| Toque de 0,1 s na seta | 25 px | 50 px |
| Pixels por quadro (a 60 quadros por segundo) | ~4,2 | ~8,3 |

**Conclusão:** a hipótese quantitativa (metade do tempo) se confirma com precisão. A parte qualitativa
("mais difícil parar") vem dos 50 px por toque: o dobro, então você erra mais o alvo. Esse é o tipo de
consequência que só aparece jogando, e é ótimo para a comparação.

O teste foi feito numa **cópia** do projeto. O `js/game.js` do repositório continua com **250**.

---

## O que pode impedir a mudança de aparecer (verificado)

| Possível problema | Acontece? | O que fazer |
|---|---|---|
| **Cache do navegador** com `python -m http.server` | **Sim, confirmado:** depois do F5 o jogo continuou em 250 | Abra o `index.html` direto **ou** use o servidor sem cache do guia (04). Se travar, **Ctrl+Shift+R**. |
| Esquecer de salvar | Possível | Confira se a aba do editor não mostra o ponto de "não salvo" antes do F5. |
| Laboratório "segurando" outro valor | **Não**: o Laboratório não salva nada; ao recarregar, tudo vem do código | — |
| Editar `config.playerSpeed` (l. 44) em vez da l. 29 | Funciona no jogo, mas o Laboratório mostraria "Original: 250" | Edite a l. 29. |
| Mudar sem recarregar | A constante só é lida quando a página carrega | Sempre F5 depois de salvar. |
| Trechos de código na página | Abrindo o arquivo direto, a página mostra a cópia com 250; com servidor, ela relê o `game.js` | Não afeta o jogo; no vídeo, o código é mostrado no editor. |

Depois do F5, o Laboratório mostra **Original: 500 · Atual: 500**. Isso é esperado, porque ele lê a constante.
Rende um bom comentário: *"até o laboratório entendeu que o padrão mudou"*.

---

## Desafio final: apagar as linhas 143–144 (testado)

As linhas:
```js
  if (player.x < 0) player.x = 0;
  if (player.x > GAME_WIDTH - player.width) player.x = GAME_WIDTH - player.width;
```

O que aconteceu no teste, sem essas linhas:
- Segurando → por 1,5 s, a nave foi até **x = 675**: saiu da tela, que vai até 480, e sumiu.
- Parada fora da tela por **8 s**, com um meteoro a cada 150 ms: **3 vidas → 3 vidas** e **340 pontos**.
  Ela fica **invencível e ganhando pontos**, porque os meteoros só nascem entre x = 0 e 480 − tamanho (l. 160).
- Segurando ←, ela **volta** para a tela.

**Use como desafio, sem contar a resposta.** Peça ao aluno uma hipótese ("e os meteoros?") e deixe que ele
descubra o "bug": uma regra de duas linhas é o que impede um jeito de ganhar trapaceando. **Não faça isso ao vivo
no vídeo**: é o dever de casa.
