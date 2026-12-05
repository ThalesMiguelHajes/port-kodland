# Roteiro do vídeo — demonstração técnica do AstroDash Web

**Duração sugerida:** 5 a 7 minutos.
**Para quem você está falando:** imagine um estudante de 14 anos que já jogou videogame, mas nunca programou.
Fale devagar, use exemplos do jogo e faça perguntas antes de responder.

**Antes de gravar**
- Abra três janelas: a página publicada, o `js/game.js` no editor e o [PROMPT_JOGO.md](PROMPT_JOGO.md).
- Para rodar o jogo localmente com o código editado, abra um terminal na pasta do projeto e rode
  `python3 -m http.server 8000`, depois acesse `http://localhost:8000`. (Abrir o `index.html` direto também funciona.)
- Aumente o zoom do editor para o código ficar legível no vídeo.

---

## 1. O prompt usado para gerar o jogo (≈ 45 s)

- Mostre o [PROMPT_JOGO.md](PROMPT_JOGO.md) na tela.
- Fala sugerida: *"Eu usei o Claude para gerar este jogo. Mas eu não pedi só 'faz um jogo de nave'.
  Eu escrevi exatamente o que queria: para quem é, quais regras o jogo tem e como o código deve ser organizado."*

## 2. O que torna esse prompt adequado (≈ 45 s)

Aponte três coisas no prompt:
1. **O público** (13 a 17 anos, iniciantes): por isso o código tem nomes claros e comentários em português.
2. **As regras uma por uma** e **os números com unidade** (250 pixels por segundo): nada fica para a IA adivinhar.
3. **O pedido de validação** no final: *"IA erra. Eu sempre testo o que ela gera."*

## 3. A lógica de movimentação da nave (≈ 1 min)

- Abra `js/game.js` na função `updatePlayer`.
- Pergunte antes de explicar: *"Se a nave anda 250 pixels por segundo, quanto ela anda em meio segundo?"* (125)
- Explique a linha `player.x += config.playerSpeed * deltaTime`: **distância = velocidade × tempo**.
  `deltaTime` é o tempo desde o último quadro, mais ou menos 0,016 segundo; então a nave anda uns 4 pixels por quadro.
- Mostre os dois `if` que não deixam a nave sair da tela.

## 4. Da entrada ao resultado visual (≈ 1 min)

Mostre na página a seção **"Da ação ao resultado"** e, com uma partida rodando, aperte → para os passos acenderem.
Explique a sequência no código:

1. **Entrada:** você aperta →.
2. **Evento:** o navegador chama `handleKeyDown`, que faz `keys.right = true`.
3. **Estado:** a cada quadro, `updatePlayer` vê `keys.right` e aumenta `player.x`.
4. **Resultado visual:** `drawPlayer` desenha a nave na nova posição `x`.

Frase para fechar: *"O teclado não move a nave. Ele só muda uma variável. Quem move a nave é o loop, 60 vezes por segundo."*

## 5. Mudar a velocidade ao vivo: de 250 para 500 (≈ 30 s)

- No topo do `js/game.js`, mude:

  ```js
  const PLAYER_SPEED = 250;
  ```
  para
  ```js
  const PLAYER_SPEED = 500;
  ```
- **Ainda não salve nem rode.**

## 6. Prever o resultado antes de executar (≈ 45 s)

- Pergunte em voz alta e responda como hipótese: *"O que vai acontecer? Eu acho que a nave vai andar o dobro.
  A tela tem 480 pixels; antes ela levava quase 2 segundos para cruzar a tela, agora vai levar menos de 1.
  Também acho que vai ficar mais difícil parar no lugar certo."*
- Se quiser, escreva a hipótese no campo do **Laboratório** da página.

## 7. Executar e comparar com a hipótese (≈ 1 min)

- Salve, recarregue a página e jogue uns 20 segundos.
- Compare em voz alta: o que confirmou a hipótese (mais rápida) e o que surpreendeu (por exemplo, passar do ponto).
- Mostre que o mesmo experimento pode ser feito **sem editar o código**, no Laboratório da página.
- **Volte o valor para 250** e salve.
- Fechamento sugerido: *"A IA me ajudou a escrever o código mais rápido. Mas entender, prever e testar é trabalho meu.
  É isso que eu quero ensinar: usar a IA como parceira, sem deixar de pensar."*

---

## Depois de gravar

1. Publique o vídeo (YouTube como "não listado" funciona bem).
2. Em `js/main.js`, preencha `videoYoutubeId` com o ID do vídeo (o trecho depois de `v=` no link).
3. Registre no [AI_USAGE.md](AI_USAGE.md) qualquer mudança que você fez no código durante a gravação.
