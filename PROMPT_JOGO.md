# Prompt do jogo — AstroDash Web

Este é o prompt **específico do jogo**, separado do prompt geral que descreve a página. O jogo foi gerado
pelo Claude Code junto com a página, a partir do prompt geral que o candidato elaborou com apoio do ChatGPT;
aqui fica só a parte do jogo, pronta para reutilizar.
É o que aparece na parte 1 do vídeo de demonstração ([roteiro](ROTEIRO_VIDEO.md)).

O prompt está dividido nas quatro partes que todo bom prompt de programação precisa ter.

---

```text
1. RESULTADO ESPERADO
Quero um jogo simples chamado AstroDash, que roda no navegador. O jogador
controla uma nave na parte de baixo da tela e desvia de meteoros que caem.
Ele vai ser usado para ensinar programação a estudantes de 13 a 17 anos que
estão começando, então o código precisa ser fácil de ler e de explicar.

2. FUNCIONALIDADES NECESSÁRIAS
- Mover a nave para os lados com as setas ← → e com as teclas A e D.
- Botões na tela para jogar no celular (segurar = mover).
- Meteoros nascem acima da tela, em uma posição horizontal sorteada, a cada
  intervalo de tempo, e caem.
- Colisão entre a nave e um meteoro usando retângulos.
- 3 vidas: cada batida tira uma vida e remove o meteoro.
- Cada meteoro que sai por baixo da tela sem bater vale 10 pontos.
- Tela inicial, tela de fim de jogo com a pontuação final e botão para
  jogar de novo.

3. LIMITES TÉCNICOS
- JavaScript puro e HTML Canvas, sem bibliotecas, sem frameworks e sem
  baixar nada. Formas simples do Canvas para nave, meteoros e estrelas.
- Constantes de configuração no início do arquivo:
    const PLAYER_SPEED = 250;           // pixels por segundo
    const METEOR_SPEED = 150;           // pixels por segundo
    const INITIAL_LIVES = 3;
    const POINTS_PER_METEOR = 10;
    const METEOR_SPAWN_INTERVAL = 1000; // milissegundos
- Movimento com requestAnimationFrame e deltaTime (velocidade em pixels por
  segundo, igual em qualquer computador).
- Funções pequenas, uma responsabilidade cada: entradas, movimento,
  meteoros, colisões, pontuação, vidas, início e fim, desenho e loop.
- Nomes claros, comentários em português e poucas abstrações.
- Os eventos de teclado são registrados uma vez só: reiniciar a partida não
  pode duplicar eventos nem criar um segundo loop.

4. FORMATO DA RESPOSTA
- Entregue dois arquivos completos: index.html (com o <canvas>) e game.js.
  Nada de trechos soltos ou "o resto continua igual".
- Depois do código, explique em até 10 linhas como o jogo funciona, na
  ordem: entrada → estado → desenho.
- Termine com uma lista curta de testes para eu fazer: movimento, bordas da
  tela, colisão, perda de vida, pontos, fim de jogo e reinício.
```

---

## Por que este prompt funciona

| Parte | O que ela faz | Por que ajuda |
|---|---|---|
| **1. Resultado esperado** | Diz o que é o jogo e **para quem** é | A IA sabe o objetivo e ajusta o nível do código ao público. |
| **2. Funcionalidades** | Lista as regras **uma por uma**, com números | Nada fica para a IA adivinhar, e cada item vira algo que dá para testar. |
| **3. Limites técnicos** | Diz com o que fazer e **o que não usar** | O código fica simples, sem bibliotecas, e explicável linha por linha. |
| **4. Formato da resposta** | Diz **como** a resposta deve chegar | Arquivos completos, prontos para rodar, e uma lista de testes. |

Um prompt fraco seria só *"faz um jogo de nave em JavaScript"*: a IA escolheria sozinha as regras, as
bibliotecas e o formato, e o resultado seria difícil de explicar e de testar.
