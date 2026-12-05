# Roteiro do vídeo — demonstração técnica (Kodland)

> **Versão mais completa:** a preparação definitiva da aula está na pasta [`preparacao-video/`](preparacao-video/)
> (roteiro, guia de gravação, experimento testado, perguntas e checklist). Este arquivo fica como resumo.

O vídeo segue as três partes pedidas, nessa ordem:

1. **O prompt:** mostrar o prompt e o que faz dele um bom prompt.
2. **A mecânica no código:** apertar a tecla → evento → mudança de estado → o que você vê.
3. **Mudança ao vivo:** velocidade da nave de 250 para 500, com previsão antes e comparação depois.

**Duração:** 5 a 7 minutos. **Público imaginado:** um estudante de 14 anos que já jogou videogame, mas nunca programou.
**Regra de ouro:** claro e prático vale mais do que impressionar. Fale devagar, pergunte antes de responder,
e use números do próprio jogo.

---

## Antes de gravar (checklist)

- [ ] Gravador de tela pronto (ex.: OBS Studio), com o microfone testado.
- [ ] **Câmera ligada** num canto da tela (é um diferencial). Na OBS: fonte "Dispositivo de captura de vídeo".
- [ ] Três coisas abertas:
  - o `PROMPT_JOGO.md`;
  - o `js/game.js` no editor (VS Code), com zoom aumentado (Ctrl + `+`);
  - o jogo rodando no navegador.
- [ ] Para o jogo usar o código que você vai editar, rode na pasta do projeto `python3 -m http.server 8000` e abra
  `http://localhost:8000` (ou abra o `index.html` direto).
- [ ] Confira que `PLAYER_SPEED` está em **250** antes de começar.
- [ ] Feche notificações e abas com coisas pessoais.

---

## Abertura (≈ 20 s)

> "Oi! Eu sou o Thales. Hoje vou mostrar como um joguinho de nave funciona por dentro: o AstroDash.
> Eu fiz ele com ajuda de IA, e vou mostrar três coisas: como pedir o jogo para a IA, como uma tecla
> faz a nave andar, e o que acontece quando a gente muda uma regra do jogo."

Jogue 5 segundos para mostrar o jogo funcionando.

---

## Parte 1 · O prompt (≈ 1 min 30 s)

Mostre o [PROMPT_JOGO.md](PROMPT_JOGO.md).

> "Pedir código para uma IA é parecido com pedir um lanche: se você só fala 'quero um lanche', pode vir
> qualquer coisa. Se você fala o pão, o recheio e que não quer cebola, vem do jeito certo.
> Meu prompt tem quatro partes:"

Aponte cada parte na tela, uma frase para cada:

1. **Resultado esperado:** *"Primeiro eu digo o que eu quero e para quem: um jogo de nave para ensinar quem está começando."*
2. **Funcionalidades:** *"Depois, as regras uma por uma: setas e A/D, meteoros, 3 vidas, 10 pontos por meteoro, tela de fim. Cada regra eu consigo testar depois."*
3. **Limites técnicos:** *"Aqui eu digo o que pode e o que não pode: só JavaScript e Canvas, sem bibliotecas, velocidade em pixels por segundo, funções pequenas e comentários em português."*
4. **Formato da resposta:** *"E no fim, como eu quero receber: arquivos completos, uma explicação curta e uma lista de testes."*

Feche com o contraste:
> "Se eu escrevesse só 'faz um jogo de nave', a IA ia inventar as regras, talvez usar coisas que eu não
> conheço, e eu não ia conseguir explicar o código. E tem mais uma coisa: a IA erra. Por isso o prompt já pede
> a lista de testes."

---

## Parte 2 · A mecânica: da tecla até a tela (≈ 2 min)

Abra o `js/game.js`. Faça uma pergunta antes de cada passo e responda em seguida.

**Passo 1, a ação:** *"O que você faz? Aperta a seta para a direita."*

**Passo 2, o evento (`handleKeyDown`):**
> "Quando você aperta uma tecla, o navegador avisa o programa. Isso é um **evento**. O programa chama esta função."

Mostre a linha `if (isRightKey(event.key)) keys.right = true;`
> "Repara: a função **não move a nave**. Ela só anota 'a tecla da direita está apertada', mudando uma variável
> para `true`. Quando você solta, `handleKeyUp` volta para `false`."

**Passo 3, a mudança de estado (`updatePlayer`):**
> "Agora o jogo, umas 60 vezes por segundo, olha essa anotação. Se `keys.right` é `true`, ele soma na posição `x`."

Mostre `player.x += config.playerSpeed * deltaTime;`
> "É a fórmula da física: **distância = velocidade × tempo**. A velocidade é 250 pixels por segundo, e entre um
> quadro e outro passa mais ou menos 0,016 segundo. 250 vezes 0,016 dá uns 4 pixels. Então a cada quadro a
> nave anda 4 pixels."

Mostre também os dois `if` das bordas: *"E aqui o jogo não deixa a nave sair da tela."*

**Passo 4, o que você vê (`drawPlayer`):**
> "Por último, o jogo apaga a tela e desenha a nave de novo, agora no novo `x`. Como isso acontece 60 vezes por
> segundo, parece que ela está deslizando."

**Resumo em uma frase (mostre a seção "Da ação ao resultado" da página, apertando → com o jogo rodando):**
> "Tecla → evento → a variável muda → o desenho mostra. O teclado não move a nave: ele muda uma variável, e
> quem move a nave é o loop do jogo."

---

## Parte 3 · Mudança ao vivo: velocidade 250 → 500 (≈ 2 min)

**1. Medir antes (opcional, mas forte):** jogue e atravesse a tela de uma borda à outra.
> "A nave tem 40 pixels e a tela 480, então ela anda 440 pixels de uma ponta à outra. A 250 pixels por segundo,
> isso leva 440 ÷ 250 ≈ **1,8 segundo**."

**2. Mudar o código:** no topo do `js/game.js`:
```js
const PLAYER_SPEED = 250;
```
→
```js
const PLAYER_SPEED = 500;
```
**Não salve ainda.**

**3. Previsão (antes de rodar):**
> "Antes de rodar, minha hipótese: dobrei a velocidade, então a nave anda o dobro. Em vez de 4 pixels por quadro,
> uns 8. Para atravessar a tela, deve levar uns **0,9 segundo**, metade do tempo. Também acho que vai ficar mais
> fácil fugir dos meteoros, mas mais difícil parar exatamente onde eu quero."

(Se quiser, escreva a hipótese no campo "Sua hipótese" do Laboratório da página.)

**4. Rodar e comparar:** salve, recarregue (F5) e jogue uns 20 segundos.
> "Atravessou bem mais rápido, então isso confirmou. E deu para sentir a outra parte: às vezes eu passo do ponto."

Diga com sinceridade o que confirmou e o que surpreendeu. Errar a previsão também é ótimo: *"eu esperava X,
aconteceu Y, e o motivo é..."*

**5. Mostrar o Laboratório:**
> "Dá para fazer o mesmo experimento sem mexer no código: aqui no Laboratório eu mudo a velocidade, escrevo a
> hipótese, jogo, e o resultado fica registrado."

**6. Voltar para 250** e salvar.

---

## Fechamento (≈ 20 s)

> "Então: um bom prompt diz o resultado, as regras, os limites e o formato. Uma tecla não move a nave, ela muda
> uma variável. E mudar uma regra é um experimento: prever, rodar e comparar. A IA me ajudou a escrever mais
> rápido, mas entender, prever e testar é trabalho meu, e é isso que eu quero ensinar."

---

## Depois de gravar

1. Envie o vídeo para a pasta pedida ou publique no YouTube como **não listado** e envie o link.
2. Em `js/main.js`, preencha `videoYoutubeId` com o ID do vídeo (o trecho depois de `v=`): ele aparece na página.
3. Registre no [AI_USAGE.md](AI_USAGE.md) qualquer mudança que você fez no código durante a gravação.
