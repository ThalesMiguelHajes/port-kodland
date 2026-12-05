# 02 · O prompt didático (para mostrar no vídeo)

Este é o prompt que **um estudante de 14 anos** poderia escrever para gerar uma primeira versão do AstroDash.
Ele é curto de propósito: cabe numa tela e dá para explicar em cerca de 1 minuto.

---

```text
RESULTADO ESPERADO
Quero um jogo simples de navegador chamado AstroDash: uma nave na parte de
baixo da tela desvia de meteoros que caem de cima.

FUNCIONALIDADES
- A nave anda para os lados com as setas ← e →.
- Meteoros caem de cima, em posições aleatórias.
- Se um meteoro bater na nave, perco 1 vida. Começo com 3.
- Cada meteoro que passa sem bater vale 10 pontos.
- Quando as vidas acabam, aparece "Fim de jogo" com a pontuação.

LIMITES TÉCNICOS
- Só HTML, CSS e JavaScript, usando <canvas>. Sem bibliotecas.
- A velocidade da nave fica numa constante no começo do código:
  const PLAYER_SPEED = 250; // pixels por segundo
- Código curto, com nomes claros e comentários em português, porque
  estou aprendendo.

FORMATO DA RESPOSTA
- Um único arquivo index.html completo, pronto para abrir no navegador.
- Depois do código, explique em 3 frases como apertar a seta faz a nave andar.
```

---

## Por que cada parte importa

| Parte | O que diz | Como muda o que a IA entrega |
|---|---|---|
| **Resultado esperado** | O que é o jogo, em uma frase | A IA entende o objetivo antes dos detalhes. Sem isso, ela pode fazer outro tipo de jogo ou algo complexo demais. |
| **Funcionalidades** | As regras, uma por linha, com números (3 vidas, 10 pontos) | Nada fica para a IA inventar, e cada linha vira um **teste**: "a nave anda com as setas? perde vida ao bater?". |
| **Limites técnicos** | O que pode e o que **não** pode usar, e o público ("estou aprendendo") | Evita bibliotecas que o aluno não conhece e força um código que ele consegue ler. A constante pedida é exatamente a que será mudada no experimento. |
| **Formato da resposta** | Como a resposta deve chegar | Um arquivo inteiro funciona na hora (nada de "o resto continua igual"). A explicação em 3 frases obriga a IA a explicar a mecânica, e o aluno pode conferir se entendeu. |

**Para mostrar o contraste no vídeo:** um prompt fraco seria *"faz um jogo de nave em JavaScript"*.
A IA escolheria sozinha as regras, talvez usasse uma biblioteca, e devolveria um código difícil de explicar.

**A ligação com o resto da aula:** a linha `const PLAYER_SPEED = 250;` do prompt é a mesma constante que você
vai mudar ao vivo. Isso mostra que um bom prompt já prepara o código para ser **experimentado**.

---

## Diferença entre os três prompts do projeto

| Prompt | Quem/como | Tamanho | Para quê |
|---|---|---|---|
| **Prompt geral do site** | Elaborado por você com apoio do ChatGPT; usado no Claude Code para implementar | Muito longo: a página inteira, Laboratório, seções, documentos e critérios de teste | Construir o **projeto completo** que está publicado |
| **`PROMPT_JOGO.md`** | Extraído do prompt geral; organizado nas 4 partes | Médio: o jogo com todas as regras técnicas (deltaTime, funções separadas, eventos registrados uma vez) | Reproduzir o **jogo** deste repositório com fidelidade |
| **Este prompt didático** | Escrito para o nível de um estudante de 14 anos | Curto: cabe numa tela | **Ensinar** a orientar uma IA; gera uma **versão simples**, não o AstroDash Web completo |

No vídeo, deixe isso claro numa frase: *"Este não é o prompt gigante que usei para montar o site inteiro. É o
prompt que eu ensinaria um aluno a escrever para começar."*

## Antes de gravar (recomendado)

Cole este prompt numa IA (ChatGPT ou Claude) e rode o resultado. Assim você sabe o que ele gera, e se um
aluno perguntar "e funciona?", você responde por experiência própria. Anote o que veio diferente do esperado:
isso rende um ótimo comentário sobre **validar** o que a IA entrega.
