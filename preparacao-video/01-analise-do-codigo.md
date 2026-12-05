# 01 · Análise do código: a movimentação da nave

Material interno de preparação. Todos os números de linha se referem ao `js/game.js` **atual** (503 linhas,
commit `c975bde`). Se o arquivo mudar, as linhas mudam: confira com **Ctrl+G** no editor.

---

## 1. Por que a movimentação (e não outra mecânica)

O enunciado pede a sequência **ação do usuário → evento/entrada → mudança de estado → o que o usuário vê**.

| Mecânica | Começa com uma ação do usuário? | Experimento ao vivo |
|---|---|---|
| **Movimentação** | **Sim:** a tecla | `PLAYER_SPEED` 250 → 500: visível, mensurável e com uma consequência que não é óbvia |
| Pontuação | Não: o meteoro sai da tela sozinho (l. 191–193) | `POINTS_PER_METEOR`: previsão óbvia |
| Vidas | Não: quem dispara é a colisão | `INITIAL_LIVES`: previsão óbvia |
| Colisões | Não; exige entender 4 comparações (l. 205–210) | `HITBOX_MARGIN`: efeito sutil, difícil de ver |
| Geração de meteoros | Não: é um cronômetro (l. 172–179) | `METEOR_SPAWN_INTERVAL`: muito visível (2.º lugar) |
| Encerramento | Indireta (vidas = 0) | Pouco a mudar |

**Motivo principal:** é a única mecânica em que a sequência pedida acontece de verdade, e ela traz uma
descoberta que contraria a intuição. A tecla **não** move a nave: ela muda uma variável, e quem move
é o loop. Separar *evento* de *loop* é o conceito central de qualquer jogo, e cabe em 4 funções curtas.

---

## 2. Onde está cada peça

Tudo fica em **`js/game.js`**. O `js/main.js` só lê esses valores para a página (diagrama ao vivo e Laboratório).

| Linha(s) | O que é | Tipo |
|---|---|---|
| 29 | `const PLAYER_SPEED = 250;` | constante de configuração (px/s) |
| 36 | `const GAME_WIDTH = 480;` | largura do jogo |
| 43–49 | `const config = { playerSpeed: PLAYER_SPEED, … }` | valores usados **durante** a partida |
| 68–73 | `const player = { x, y, width: 40, height: 48 }` | estado da nave |
| 92 | `const keys = { left: false, right: false };` | estado das teclas ("o que está apertado agora") |
| 94–100 | `isLeftKey(key)`, `isRightKey(key)` | aceitam setas **e** A/D |
| 103–114 | `handleKeyDown(event)` | evento: tecla apertada |
| 116–119 | `handleKeyUp(event)` | evento: tecla solta |
| 123–130 | `connectTouchButton(button, direction)` | os botões ◀ ▶ do celular fazem o mesmo que as teclas |
| 137–145 | `updatePlayer(deltaTime)` | **mudança de estado**: soma ou subtrai em `player.x` |
| 304–306 | `drawBackground()` | pinta o fundo inteiro (apaga o quadro anterior) |
| 317–343 | `drawPlayer()` | **o que o usuário vê**: desenha a nave em `player.x` |
| 378–385 | `draw()` | desenha tudo; a nave só aparece se `game.screen === 'jogando'` (l. 383) |
| 432–448 | `update(deltaTime)` | chama `updatePlayer` na linha 443 |
| 450–460 | `gameLoop(currentTime)` | calcula `deltaTime`, chama `update` e `draw`, pede o próximo quadro |
| 467–485 | `init()` | registra os eventos **uma vez** (l. 475–476) e inicia o loop (l. 484) |

---

## 3. As variáveis e quem as modifica

| Variável | Valor inicial | Quem lê | Quem modifica |
|---|---|---|---|
| `PLAYER_SPEED` | 250 (l. 29) | `config` (l. 44) e `DEFAULTS` (l. 492) | só você, editando o código |
| `config.playerSpeed` | `PLAYER_SPEED` | `updatePlayer` (l. 139–140) | o Laboratório (`main.js`, l. 315 e 345) |
| `keys.left` / `keys.right` | `false` (l. 92) | `updatePlayer` (l. 139–140) | `handleKeyDown` (l. 107–108), `handleKeyUp` (l. 117–118), botões de toque, `blur` (l. 477), `startGame` (l. 270–271), `endGame` (l. 282–283) |
| `player.x` | 220 (l. 69: 480/2 − 20) | `drawPlayer` (l. 318), `checkCollisions` via `hitbox` | `updatePlayer` (l. 139–144) e `startGame` (l. 269, volta ao centro) |
| `deltaTime` | — | `updatePlayer` | calculado a cada quadro em `gameLoop` (l. 453) |

---

## 4. A ordem de execução

**Uma vez, ao abrir a página:** `init()` (l. 487 chama a função da l. 467)
1. Registra `keydown → handleKeyDown` e `keyup → handleKeyUp` (l. 475–476).
2. Pede o primeiro quadro: `requestAnimationFrame(gameLoop)` (l. 484).

**Quando você aperta → (a qualquer momento):**
1. O navegador chama `handleKeyDown(event)` com `event.key === 'ArrowRight'`.
2. Linha 108: `keys.right = true`. **Só isso.** A nave ainda não se moveu.

**A cada quadro (≈ 60 vezes por segundo), em `gameLoop` (l. 450–460):**
1. L. 453: `deltaTime` = segundos desde o quadro anterior (≈ 0,016 s, no máximo 0,05 s).
2. L. 456: `update(deltaTime)` → se a partida está rolando (l. 440), l. 443: `updatePlayer(deltaTime)`.
3. L. 140: como `keys.right` é `true`, `player.x += 250 × 0,016 ≈ 4 px`.
4. L. 144: se passou da borda (x > 480 − 40 = 440), volta para 440.
5. L. 457: `draw()` → `drawBackground()` cobre tudo de azul-escuro → meteoros → l. 383: `drawPlayer()`.
6. L. 317–343: o triângulo é desenhado a partir do novo `x`.
7. L. 459: pede o próximo quadro, e tudo se repete.

**Quando você solta a tecla:** `handleKeyUp` → l. 118: `keys.right = false` → no próximo quadro a linha 140
não soma mais nada → a nave para.

```
[tecla →] → handleKeyDown (l.108) → keys.right = true
              ┊ (o evento termina aqui)
[a cada quadro] gameLoop (l.450) → update (l.443) → updatePlayer (l.140): player.x += config.playerSpeed × deltaTime
              → draw (l.383) → drawPlayer (l.317): desenha em player.x → [você vê a nave mais à direita]
```

---

## 5. Explicação técnica (para você, desenvolvedor)

- **Entrada desacoplada da simulação.** O handler de evento só grava *intenção* (`keys`), e a simulação
  consome essa intenção no passo de update. Assim o movimento não depende da repetição automática de tecla
  do sistema operacional, que tem um atraso inicial e uma frequência que varia de máquina para máquina.
  Com isso, segurar a tecla dá um movimento contínuo e duas teclas podem ficar ativas ao mesmo tempo.
- **Movimento por tempo, não por quadro.** `config.playerSpeed * deltaTime` faz a velocidade valer em px/s:
  a 60 Hz anda ~4,2 px por quadro, a 144 Hz anda ~1,7 px por quadro, e o resultado por segundo é o mesmo.
  O limite de 0,05 s (l. 453) evita um "salto" quando a aba volta do segundo plano.
- **Clamp das bordas.** As linhas 143–144 restringem `player.x` a `[0, GAME_WIDTH − player.width]`.
- **Renderização imediata.** O Canvas não guarda objetos: a cada quadro o fundo é repintado (l. 305–306) e a
  nave é redesenhada do zero na posição atual. "Mover" é desenhar em outro lugar no quadro seguinte.
- **Constante × config.** `PLAYER_SPEED` é lida **uma vez**, ao carregar o script, para montar `config` e
  `DEFAULTS`. Mudar a constante só tem efeito depois de recarregar a página; mudar `config` (pelo
  Laboratório) tem efeito no quadro seguinte.
- **Eventos registrados uma vez.** `init()` é o único lugar com `addEventListener` de teclado; `startGame`
  (l. 262–276) só zera o estado. Por isso reiniciar não duplica eventos nem loops.

## 6. A mesma coisa, para um aluno de 14 anos

1. "Quando você aperta a seta, o navegador avisa o jogo: *apertaram a seta da direita*. Isso é um **evento**."
2. "O jogo **não** move a nave nessa hora. Ele só anota num papelzinho: `keys.right = true`, 'direita apertada'."
3. "O jogo tem um coração que bate umas 60 vezes por segundo, o **loop**. A cada batida ele lê o papelzinho:
   se está escrito 'direita apertada', soma uns 4 pixels na posição da nave, o `x`."
4. "Depois ele apaga a tela e desenha tudo de novo, com a nave no `x` novo. Como isso acontece 60 vezes por
   segundo, parece que ela desliza, igual a um desenho animado feito de muitos desenhos parados."
5. "Quando você solta, o papelzinho volta para `false`, a soma para e a nave para."

**A frase para fixar:** *a tecla não move a nave; ela muda uma variável. Quem move é o loop.*

## 7. Dúvidas prováveis de um estudante

- "Por que não mover a nave direto quando aperta a tecla?" (repetição de tecla do sistema, duas teclas ao mesmo tempo)
- "O que é `deltaTime`? Por que não somar 4 direto?" (computadores com taxas de quadros diferentes)
- "Por que a nave não sai da tela?" (linhas 143–144)
- "E se eu apertar ← e → juntos?" (as duas linhas rodam: soma e subtrai o mesmo valor, e a nave fica parada)
- "Por que o `y` nunca muda?" (só existe código mexendo em `x`)
- "Se eu mudar o 250, por que tenho que recarregar?" (a constante só é lida quando a página carrega)
- "O que acontece se eu segurar a tecla e trocar de aba?" (o `blur` da l. 477 solta as teclas)
- "60 vezes por segundo é sempre?" (depende da tela: `requestAnimationFrame` acompanha a taxa do monitor)
