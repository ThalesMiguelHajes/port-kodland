# 08 · Roteiro resumido (para olhar durante a gravação)

**Fio condutor:** *quem move a nave?*

## 1 · Abertura (0:00–0:30) · navegador
- Jogar ~10 s.
- **Pergunta:** "Quando aperto →, quem move a nave? A tecla?" → **não responder**.

## 2 · Prompt (0:30–1:45) · `02-prompt-didatico.md`
- 4 partes: **resultado · funcionalidades · limites · formato**.
- Apontar `PLAYER_SPEED = 250`: "já pensando no experimento".
- Contraste: "faz um jogo de nave" → a IA decide tudo.
- "A IA escreve rápido; quem precisa entender sou eu."

## 3 · Código (1:45–3:15) · `js/game.js`
- **l. 108** `handleKeyDown`: só anota `keys.right = true`. *"Ela move a nave?"*
- **l. 92** `keys`: o papelzinho. **l. 118**: soltou → `false`.
- **l. 140** `updatePlayer`: ~60×/s, `x += 250 × 0,016` ≈ **4 px**. *"Então quem move?"*
- **l. 143–144**: as bordas (só mostrar).
- **l. 317** `drawPlayer`: repinta e desenha no novo `x`.
- Página → **Da ação ao resultado** → apertar → → 4 passos acendem.
- **Resposta:** *"A tecla muda uma variável. Quem move é o loop."*

## 4 · Experimento (3:15–5:00)
1. Atravessar a tela: **~1,8 s**.
2. **l. 29** `PLAYER_SPEED = 250`.
3. *"E se for 500?"*
4. **Hipótese:** 440 ÷ 500 ≈ **0,9 s**; mais fácil fugir, mais difícil parar.
5. 250 → 500 · **Ctrl+S**.
6. **F5** · Começar partida.
7. Comparar: tempo e controle.
8. Por quê: **~8 px por quadro** em vez de 4 (l. 140).
- **Voltar para 250 · Ctrl+S · F5.**

## 5 · Desafio e fechamento (5:00–5:30)
- *"Apaga as linhas 143 e 144. O que acontece? E os meteoros?"* → **não responder**.
- Resumo: prompt com 4 partes · tecla muda variável, loop move · mudar regra = prever, rodar, comparar.
- "A IA ajudou a escrever; entender, prever e testar é com a gente."

---

**Se travar:** Ctrl+Shift+R · Ctrl+G para ir à linha · respire e volte para a pergunta "quem move a nave?".
