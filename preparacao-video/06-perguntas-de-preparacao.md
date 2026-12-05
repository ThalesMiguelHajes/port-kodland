# 06 · Perguntas de preparação

Responda **sem olhar o código primeiro**. Depois confira no `js/game.js` e no [01-analise-do-codigo.md](01-analise-do-codigo.md).
As respostas **não** estão aqui de propósito. Se quiser, mande suas respostas e eu corrijo uma por uma.

Marque ✅ (acertei de primeira), 🔁 (acertei depois de conferir) ou ❌ (preciso estudar de novo).

---

## Parte A · O caminho da tecla

1. Em qual função o jogo fica sabendo que você apertou a seta para a direita? E em qual linha `keys.right` vira `true`?
2. `handleKeyDown` altera `player.x`? Se não, quem altera?
3. O que acontece com `keys.right` quando você solta a tecla? Qual função faz isso?
4. Quantas vezes por segundo, mais ou menos, `updatePlayer` é chamada? De onde vem esse número?
5. Escreva de memória a sequência de funções desde "apertei →" até "vi a nave mais à direita".
6. Onde os eventos de teclado são registrados? Por que isso é feito numa função que roda **uma vez só**?

## Parte B · Variáveis e números

7. Qual é o valor inicial de `player.x`? De onde vem esse número?
8. Por que a nave para em x = 440 e não em x = 480?
9. Qual a diferença entre `PLAYER_SPEED` e `config.playerSpeed`? Quem pode mudar cada um?
10. O que é `deltaTime`, em que unidade está, e por que existe o `Math.min(…, 0.05)` na linha 453?
11. A 250 px/s e 60 quadros por segundo, quantos pixels a nave anda por quadro? E num monitor de 144 Hz? A velocidade **por segundo** muda?
12. Por que `player.y` nunca muda?

## Parte C · Comportamentos ("o que acontece se…")

13. …eu apertar ← e → ao mesmo tempo?
14. …eu segurar → e trocar de aba no meio da partida?
15. …eu mudar a linha 29 para 500 e **não** recarregar a página?
16. …eu mudar o `config` da linha 44 em vez da linha 29? O jogo muda? O que o Laboratório mostraria como "Original"?
17. …eu trocar a linha 140 por `player.x += 4;` (sem `deltaTime`)? O jogo ainda funcionaria? O que seria diferente?
18. …eu apagar as linhas 143 e 144? (É o desafio final: responda antes de ler o arquivo 05.)
19. …eu colocar `PLAYER_SPEED = 0`? E um número negativo, como `-250`?

## Parte D · O experimento

20. Qual é a sua hipótese **numérica** para o tempo de travessia a 500 px/s? Mostre a conta.
21. Por que, a 500, fica mais difícil parar no lugar certo? Responda com um número.
22. Por que um F5 comum pode não mostrar a mudança, e como você evita isso na gravação?

## Parte E · O prompt

23. Quais são as 4 partes do prompt didático, e o que cada uma evita?
24. Por que o prompt já pede a velocidade numa constante?
25. Qual a diferença entre o prompt didático, o `PROMPT_JOGO.md` e o prompt geral do site?

---

## Simulação: perguntas de um aluno de 14 anos

Responda em voz alta, como se fosse na aula, em no máximo 3 frases cada.

1. "Mas por que não é só mover a nave quando aperta a tecla? Parece mais fácil."
2. "O que é esse `deltaTime`? Não dava para somar 4 direto?"
3. "Se a IA fez o código, você precisa saber tudo isso?"
4. "Por que a tela não fica cheia de naves, se ela é desenhada 60 vezes?"
5. "Dá para fazer a nave andar para cima também? O que eu teria que mudar?"
6. "Se eu colocar a velocidade em 10.000, o que acontece?"
7. "Por que tem que apertar F5? O jogo não percebe sozinho?"
8. "Esse `===` é igual ao `=`?"
9. "Por que o loop é de trás para frente lá nos meteoros?" (pergunta fora do tema: como você trazeria de volta para a movimentação?)
10. "Eu posso usar a IA para fazer meu trabalho da escola?"

---

## Autoavaliação antes de gravar

- [ ] Consigo explicar a sequência tecla → evento → estado → desenho **sem olhar o código**.
- [ ] Sei de cabeça as linhas 29, 92, 108, 140, 143–144 e 317.
- [ ] Consigo fazer a conta da hipótese (440 ÷ 250 e 440 ÷ 500) em voz alta.
- [ ] Respondi pelo menos 20 das 25 perguntas com ✅ ou 🔁.
- [ ] Respondi as 10 perguntas do aluno sem travar.
