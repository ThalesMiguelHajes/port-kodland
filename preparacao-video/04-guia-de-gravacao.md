# 04 · Guia de gravação

## Tabela de consulta (deixe aberta num segundo monitor, celular ou papel)

| Tempo | Janela na tela | Arquivo / lugar | Trecho em destaque | O que explicar | Pergunta ao aluno | Ação na tela | Resultado a mostrar |
|---|---|---|---|---|---|---|---|
| 0:00–0:30 | Navegador | Página, seção **Jogue AstroDash** | — | Apresentar o jogo | "Quem move a nave quando aperto →? A tecla?" | Jogar ~10 s | A nave desviando |
| 0:30–1:45 | Editor | `preparacao-video/02-prompt-didatico.md` (pré-visualização) | O bloco de texto do prompt | As 4 partes do prompt e o contraste com "faz um jogo de nave" | "O que a IA faria se eu não dissesse os limites?" | Apontar cada bloco com o cursor | A linha `PLAYER_SPEED = 250` no prompt |
| 1:45–2:15 | Editor | `js/game.js` | l. 103–114 (foco **l. 108**) | Evento: a função só anota `keys.right = true` | "O que essa linha faz? Ela move a nave?" | Ctrl+G → 103, selecionar a l. 108 | A tecla vira `true` |
| 2:15–2:30 | Editor | `js/game.js` | l. 92 e l. 118 | `keys` guarda o que está apertado agora; soltar volta para `false` | — | Ctrl+G → 92 | O objeto `keys` |
| 2:30–3:00 | Editor | `js/game.js` | l. 137–145 (foco **l. 140**; mostre 143–144) | Quem move é `updatePlayer`, ~60×/s: `x += velocidade × tempo` ≈ 4 px | "Então quem move a nave?" | Ctrl+G → 137 | A soma em `player.x` e as bordas |
| 3:00–3:15 | Editor → Navegador | `js/game.js` l. 317–343, depois a página, seção **Da ação ao resultado** | `drawPlayer` | Desenha no novo `x`; a tela é redesenhada a cada quadro | "Era o que você tinha pensado no começo?" | Começar partida, apertar → com a seção visível | Os 4 passos acendem; `player.x: 220 → …` |
| 3:15–3:35 | Navegador | Página, seção do jogo | — | Comportamento original | "Quanto tempo ela leva de uma ponta à outra?" | Atravessar a tela de ponta a ponta | ~1,8 s |
| 3:35–3:50 | Editor | `js/game.js` | **l. 29** `const PLAYER_SPEED = 250;` | É dessa constante que vem a velocidade | "Se eu mudar para 500, o que acontece?" | Ctrl+G → 29 | A constante |
| 3:50–4:10 | Editor | `js/game.js` l. 29 | — | **Hipótese com números**: metade do tempo (~0,9 s) e mais difícil parar | — | Trocar 250 → 500, **Ctrl+S** | Arquivo salvo (sem o ponto de "não salvo" na aba) |
| 4:10–4:40 | Navegador | Página, seção do jogo | — | Rodar de novo | — | **F5**, Começar partida, atravessar, jogar ~15 s | Bem mais rápida; dificuldade de parar |
| 4:40–5:00 | Navegador ou editor | — | l. 140 de novo | Comparar com a hipótese e explicar: ~8 px por quadro | "Sua hipótese bateu?" | — | Confirmações e surpresas |
| 5:00–5:30 | Editor | `js/game.js` l. 143–144 | as duas linhas das bordas | Desafio final e fechamento | "O que acontece se apagar essas duas linhas?" | Voltar l. 29 para **250**, Ctrl+S | Código original de volta |

---

## Preparação técnica no Arch Linux

### Ferramentas

```bash
sudo pacman -S --needed git python obs-studio
```

- **Editor:** VS Code (`visual-studio-code-bin` no AUR, ou `sudo pacman -S code` para a versão aberta) ou o editor que você já usa.
- **Navegador:** o seu (Brave, Chromium ou Firefox).
- **Câmera:** confira se aparece com `ls /dev/video*`. Na OBS: *Fontes → + → Dispositivo de captura de vídeo (V4L2)*.

### Baixar o projeto (se ainda não estiver na máquina)

```bash
git clone https://github.com/ThalesMiguelHajes/port-kodland.git ~/port-kodland
```

### Como abrir o jogo: **testado, com uma armadilha**

Testei três jeitos de abrir o jogo, editar o `PLAYER_SPEED` e recarregar:

| Jeito | Depois de editar e apertar F5 | Usar? |
|---|---|---|
| **A. Abrir o `index.html` direto** (`xdg-open ~/port-kodland/index.html`) | Pegou o valor novo (500) | **Sim, o mais simples** |
| **B. Servidor sem cache** (comando abaixo) | Pegou o valor novo (500) | Sim |
| C. `python -m http.server` comum | **Continuou em 250**: o navegador reaproveitou o arquivo antigo. Só um Ctrl+Shift+R pegou o 500 | **Não use** |

Não é obrigatório usar servidor: o jogo, o Laboratório e o diagrama ao vivo funcionam abrindo o arquivo direto.
Se preferir o servidor, use este comando (copie numa linha só), dentro de `~/port-kodland`:

```bash
python3 -c "import http.server as s; s.SimpleHTTPRequestHandler.end_headers = lambda self: (self.send_header('Cache-Control', 'no-store'), s.BaseHTTPRequestHandler.end_headers(self)); s.test(s.SimpleHTTPRequestHandler, port=8000, bind='127.0.0.1')"
```

e abra `http://127.0.0.1:8000`. **Rede de segurança:** se o F5 parecer não pegar a mudança, use **Ctrl+Shift+R**.

### O que deixar aberto

**No editor (abas, nesta ordem):**
1. `preparacao-video/02-prompt-didatico.md`, em pré-visualização (VS Code: **Ctrl+Shift+V**).
2. `js/game.js`, com zoom aumentado (**Ctrl+=** duas ou três vezes) e a numeração de linhas visível.

**No navegador (uma aba só):**
- A página do AstroDash, rolada até **Jogue AstroDash**. A seção **Da ação ao resultado** fica logo abaixo.

**Atalhos que você vai usar:**

| Atalho | Onde | Para quê |
|---|---|---|
| Ctrl+G | VS Code | Ir para a linha (103, 92, 137, 317, 29, 143) |
| Ctrl+S | VS Code | Salvar a mudança |
| F5 | Navegador | Recarregar |
| Ctrl+Shift+R | Navegador | Recarregar ignorando o cache (só se precisar) |
| Alt+Tab | Sistema | Trocar entre editor e navegador |

### Layout da tela (seu monitor é baixo)

- Grave em **tela cheia** e alterne entre editor e navegador com Alt+Tab. Dividir a tela num monitor pequeno deixa o código ilegível.
- No navegador, se o jogo não couber inteiro, use zoom de 90% (Ctrl+−).
- Câmera no **canto inferior direito**, pequena. No editor ela não cobre o código, porque as linhas são curtas.
  Na seção do jogo, confira se ela não cobre o painel de controles; se cobrir, mova para o canto superior direito.

### Áudio

- Grave 10 segundos de teste e ouça antes da aula valer.
- Desligue notificações (do sistema, de Discord etc.).
