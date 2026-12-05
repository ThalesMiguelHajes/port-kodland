# Prompt do jogo — AstroDash Web

Este é o prompt **específico do jogo**, separado do prompt geral que descreve a página. O jogo foi gerado
junto com a página, a partir do prompt geral do candidato; aqui fica só a parte do jogo, pronta para reutilizar.
É o que deve aparecer na demonstração em vídeo (passos 1 e 2 do [roteiro](ROTEIRO_VIDEO.md)).

---

```text
Crie um jogo chamado AstroDash Web em JavaScript puro, usando HTML Canvas,
sem bibliotecas nem dependências externas. Ele vai ser usado para ensinar
programação a estudantes de 13 a 17 anos que estão começando.

O jogo
- O jogador controla uma nave na parte de baixo da tela e desvia de meteoros
  que caem de cima.
- Movimento horizontal com as setas ← → e com as teclas A e D.
- Botões na tela para jogar no celular (segurar = mover).
- Meteoros nascem acima da tela em uma posição horizontal sorteada, em
  intervalos regulares, e caem com velocidade própria.
- Detecção de colisão entre nave e meteoro usando retângulos (sobreposição
  na horizontal e na vertical).
- Três vidas. Cada colisão tira uma vida e remove o meteoro.
- Cada meteoro que sai pela parte de baixo da tela sem bater vale pontos.
- Tela inicial, tela de fim de jogo com a pontuação final e botão para
  jogar de novo.
- Desenhe a nave, os meteoros e as estrelas com formas simples do Canvas.

O código
- Constantes de configuração no início do arquivo, com estes valores:
    const PLAYER_SPEED = 250;          // pixels por segundo
    const METEOR_SPEED = 150;          // pixels por segundo
    const INITIAL_LIVES = 3;
    const POINTS_PER_METEOR = 10;
    const METEOR_SPAWN_INTERVAL = 1000; // milissegundos
- Velocidades em pixels por segundo, usando requestAnimationFrame e deltaTime.
- Um objeto de estado da partida (tela atual, pontos, vidas, meteoros).
- Funções pequenas, cada uma com uma responsabilidade: entradas, movimento,
  criação de meteoros, atualização dos meteoros, colisões, pontuação,
  vidas, início e fim da partida, desenho e loop principal.
- Nomes claros, comentários em português e poucas abstrações: o código
  precisa ser explicável linha por linha para um estudante iniciante.
- Registre os eventos de teclado uma única vez. Reiniciar a partida não pode
  duplicar eventos nem criar um segundo loop.

Validação
- Explique como testar: movimento, limites da tela, colisão, perda de vida,
  pontuação, fim de jogo, reinício e ausência de erros no console.
```

---

## Por que este prompt funciona

| O que o prompt faz | Por que ajuda |
|---|---|
| Diz **para quem** é o jogo (iniciantes de 13 a 17 anos) | A IA ajusta o nível do código e dos comentários ao público. |
| Lista as mecânicas **uma por uma** | Nada fica implícito, e cada item vira algo que dá para testar. |
| Dá os **valores das constantes** e as **unidades** (px/s, ms) | O comportamento fica previsível e fácil de experimentar depois. |
| Pede `requestAnimationFrame` e `deltaTime` | O jogo anda na mesma velocidade em qualquer computador. |
| Pede **funções pequenas com uma responsabilidade** | Cada conceito pode ser ensinado olhando uma função só. |
| Proíbe dependências e pede **poucas abstrações** | O estudante consegue ler tudo sem conhecer frameworks. |
| Avisa sobre **eventos e loops duplicados** | Evita um erro comum de quem reinicia jogos chamando a inicialização de novo. |
| Termina pedindo **como validar** | Lembra que código gerado precisa ser testado antes de ser confiado. |
