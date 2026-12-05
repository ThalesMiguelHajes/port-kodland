# 03 · Roteiro da aula (≈ 5 a 6 minutos)

Não é um texto para decorar. São os **momentos** da aula, com a ideia central de cada um e frases de apoio.
Fale com o aluno, não para a câmera, como se ele estivesse do seu lado olhando a tela.

**O fio condutor:** *"Quem move a nave?"*. A aula abre com essa pergunta e só responde no meio.

---

## 1. Abertura: a pergunta (≈ 0:00 – 0:30)

**Ação:** jogue uns 10 segundos, desviando de alguns meteoros.

> "Esse é o AstroDash, um joguinho que eu fiz com ajuda de IA. Uma pergunta antes de tudo:
> quando eu aperto a seta para a direita, **quem move a nave**? A tecla?"

Deixe a pergunta no ar por um segundo. **Não responda.**

> "Guarda a sua resposta. A gente vai descobrir no código."

*(Metodologia em ação: pergunta orientadora e hipótese do aluno antes da explicação.)*

---

## 2. Como pedir isso para uma IA (≈ 0:30 – 1:45)

**Ação:** mostre o [prompt didático](02-prompt-didatico.md).

> "Pedir código para uma IA funciona melhor quando você diz quatro coisas."

Aponte cada bloco, **uma frase por bloco**:
- **Resultado esperado:** "primeiro, o que eu quero, em uma frase."
- **Funcionalidades:** "depois as regras, uma por linha. Cada linha eu consigo testar depois."
- **Limites técnicos:** "o que pode e o que não pode. Repara nessa linha: `PLAYER_SPEED = 250`. Já pedi a velocidade
  numa constante, porque daqui a pouco a gente vai mexer nela."
- **Formato da resposta:** "e como eu quero receber: um arquivo inteiro, que roda, e uma explicação curta."

> "Se eu escrevesse só 'faz um jogo de nave', a IA ia decidir tudo sozinha. E eu ia ter um código que
> não sei explicar. A IA escreve rápido, mas quem precisa entender sou eu."

Se perguntar sobre o projeto real: *"Para o site completo eu usei um prompt bem maior, mas a ideia é a mesma."*

---

## 3. Investigando o código: seguindo a tecla (≈ 1:45 – 3:15)

**Ação:** abra o `js/game.js`. Siga a tecla de função em função. Antes de mostrar cada passo, pergunte.

**3.1 · O evento: `handleKeyDown` (l. 103–114, foco na l. 108)**
> "Quando eu aperto a tecla, o navegador avisa o jogo. Isso se chama **evento**, e o jogo chama esta função."
> "O que essa linha faz?" (pausa) "Ela não move nada. Só anota: `keys.right = true`, 'direita apertada'."

**3.2 · O estado: `keys` (l. 92)**
> "Esse objeto é o 'papelzinho' com o que está apertado **agora**. Quando eu solto, `handleKeyUp` (l. 118) volta para `false`."

**3.3 · Quem move de verdade: `updatePlayer` (l. 137–145, foco na l. 140)**
> "Então quem move? Esta função. Ela roda umas 60 vezes por segundo, chamada pelo loop do jogo."
> "Ela olha o papelzinho: se `keys.right` é `true`, soma em `player.x`."
> "`player.x += velocidade × deltaTime`: é distância igual a velocidade vezes tempo. 250 vezes um sexagésimo
> de segundo dá uns **4 pixels por quadro**."

**3.4 · O que você vê: `drawPlayer` (l. 317–343)**
> "E aqui o jogo desenha a nave no `x` novo. A cada quadro ele repinta a tela inteira e desenha de novo:
> é tipo animação, muitos desenhos parados bem rápidos."

**3.5 · Juntando tudo (página, seção "Da ação ao resultado")**
**Ação:** com uma partida rodando, aperte → e mostre os 4 passos acendendo com `player.x: antes → depois`.
> "Tecla → evento → a variável muda → o desenho mostra. Então, respondendo a pergunta do começo:
> **a tecla não move a nave, ela muda uma variável. Quem move é o loop.** Era o que você tinha pensado?"

**Pergunta extra, se der tempo:**
> "Por que não mover a nave direto dentro do `handleKeyDown`?" (resposta curta: o teclado repete a tecla com
> um atraso; o movimento ficaria travado e diferente em cada computador.)

---

## 4. Experimento ao vivo: 250 → 500 (≈ 3:15 – 5:00)

Siga as 8 etapas do [experimento](05-experimento-pratico.md):

1. **Comportamento original:** "Olha quanto ela demora para ir de uma ponta à outra." Atravesse a tela.
2. **Onde está no código:** linha 29, `const PLAYER_SPEED = 250;`.
3. **Pergunta:** "Se eu mudar para 500, o que acontece? Não só 'fica mais rápida': quanto mais rápida? Fica mais fácil ou mais difícil jogar?"
4. **Hipótese (em voz alta, com números):**
   > "A nave anda 440 pixels de uma ponta à outra. A 250, leva uns 1,8 segundo. A 500, deve levar
   > **metade, uns 0,9**. Acho que fica mais fácil fugir, mas mais difícil parar no lugar certo."
5. **Alterar:** troque 250 por 500 e **salve** (Ctrl+S).
6. **Rodar:** volte ao navegador, **F5**, comece uma partida.
7. **Comparar:** atravesse a tela e jogue uns 15 s.
   > "Atravessou bem mais rápido, então isso confirmou. E deu para sentir que eu passo do ponto: tem que dar
   > toques mais curtos." (Fale o que **você** sentir de verdade, inclusive se a hipótese errar.)
8. **Por quê:** "A conta é a mesma, `velocidade × tempo`. Dobrei a velocidade, então a cada quadro ela anda
   uns 8 pixels em vez de 4. Mudei um número e mudou o jogo inteiro."

**Ação final:** volte para **250**, salve e dê F5.

---

## 5. Desafio para o aluno e fechamento (≈ 5:00 – 5:30)

> "Desafio para você: as linhas 143 e 144 impedem a nave de sair da tela. **O que acontece se apagar as duas?**
> Antes de testar, escreva sua hipótese. Uma dica: pensa também nos meteoros."

> "Resumindo: um bom prompt tem resultado, funcionalidades, limites e formato. A tecla muda uma variável e o
> loop move a nave. E mudar uma regra é um experimento: prever, rodar e comparar. A IA me ajudou a escrever;
> entender, prever e testar é com a gente."

---

## Se o tempo apertar, corte nesta ordem

1. A pergunta extra do 3.5.
2. O detalhe de `deltaTime` (fique em "uns 4 pixels por vez").
3. A medição da travessia (mantenha só "parece mais rápida, e eu passo do ponto?").

**Nunca corte:** a pergunta inicial e sua resposta, as 4 partes do prompt, e a hipótese **antes** de rodar.
