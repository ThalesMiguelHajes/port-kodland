/*
  AstroDash Web — game.js
  ------------------------------------------------------------
  Um jogo pequeno para aprender programação:
  você controla uma nave e desvia dos meteoros que caem.

  O arquivo está dividido em partes, na ordem em que o jogo pensa:
    1. Configuração   — os números que definem o jogo
    2. Estado         — tudo o que muda durante a partida
    3. Entradas       — teclado e botões de celular
    4. Movimentação   — a nave anda
    5. Meteoros       — criar e mover meteoros
    6. Colisões       — a nave bateu em algum meteoro?
    7. Pontuação e vidas
    8. Início e fim da partida
    9. Desenho no Canvas
   10. Loop do jogo   — repete tudo cerca de 60 vezes por segundo

  As marcações "#region" e "#endregion" separam os trechos
  que aparecem explicados na página.
*/
'use strict';

// =========================================================
// 1. CONFIGURAÇÃO
// =========================================================

// #region configuracao
const PLAYER_SPEED = 250;           // velocidade da nave (pixels por segundo)
const METEOR_SPEED = 150;           // velocidade dos meteoros (pixels por segundo)
const INITIAL_LIVES = 3;            // vidas no começo da partida
const POINTS_PER_METEOR = 10;       // pontos ganhos por meteoro desviado
const METEOR_SPAWN_INTERVAL = 1000; // tempo entre um meteoro e outro (milissegundos)
// #endregion

const GAME_WIDTH = 480;   // largura do jogo (pixels)
const GAME_HEIGHT = 640;  // altura do jogo (pixels)
const HITBOX_MARGIN = 6;  // deixa as caixas de colisão um pouco menores que o desenho

// Valores usados de verdade durante a partida.
// Começam iguais às constantes acima; o Laboratório da página pode mudá-los.
// #region config
const config = {
  playerSpeed: PLAYER_SPEED,
  meteorSpeed: METEOR_SPEED,
  initialLives: INITIAL_LIVES,
  pointsPerMeteor: POINTS_PER_METEOR,
  meteorSpawnInterval: METEOR_SPAWN_INTERVAL,
};
// #endregion

// =========================================================
// 2. ESTADO
// =========================================================

// #region estado
const game = {
  screen: 'inicio',        // em que tela estamos: 'inicio', 'jogando' ou 'fim'
  score: 0,                // pontuação atual
  lives: INITIAL_LIVES,    // vidas restantes
  meteors: [],             // lista com todos os meteoros na tela
  timeSinceLastMeteor: 0,  // milissegundos desde o último meteoro criado
  timePlayed: 0,           // segundos de partida
  bestScore: 0,            // recorde desta visita
  hitFlash: 0,             // segundos de "tela piscando" depois de uma batida
};

const player = {
  x: GAME_WIDTH / 2 - 20,  // posição horizontal (lado esquerdo da nave)
  y: GAME_HEIGHT - 90,     // posição vertical (a nave não sobe nem desce)
  width: 40,
  height: 48,
};
// #endregion

// Estrelas do fundo: só decoração, criadas uma vez.
const stars = [];
for (let i = 0; i < 90; i++) {
  stars.push({
    x: Math.random() * GAME_WIDTH,
    y: Math.random() * GAME_HEIGHT,
    size: Math.random() * 1.6 + 0.4,
    speed: Math.random() * 30 + 10,
  });
}

// =========================================================
// 3. ENTRADAS (teclado e botões de celular)
// =========================================================

// Guarda quais direções estão apertadas AGORA.
const keys = { left: false, right: false };

function isLeftKey(key) {
  return key === 'ArrowLeft' || key === 'a' || key === 'A';
}

function isRightKey(key) {
  return key === 'ArrowRight' || key === 'd' || key === 'D';
}

// #region eventos
function handleKeyDown(event) {
  // Ignora o teclado enquanto a pessoa digita em um campo de texto
  if (event.target.matches('input, textarea, select')) return;

  if (isLeftKey(event.key)) keys.left = true;
  if (isRightKey(event.key)) keys.right = true;

  // Durante a partida, as setas movem a nave em vez de rolar a página
  if (game.screen === 'jogando' && (isLeftKey(event.key) || isRightKey(event.key))) {
    event.preventDefault();
  }
}

function handleKeyUp(event) {
  if (isLeftKey(event.key)) keys.left = false;
  if (isRightKey(event.key)) keys.right = false;
}
// #endregion

// Botões na tela para celular: apertar = tecla pressionada, soltar = tecla solta.
function connectTouchButton(button, direction) {
  const press = (event) => { event.preventDefault(); keys[direction] = true; };
  const release = () => { keys[direction] = false; };
  button.addEventListener('pointerdown', press);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointerleave', release);
  button.addEventListener('pointercancel', release);
}

// =========================================================
// 4. MOVIMENTAÇÃO DA NAVE
// =========================================================

// #region movimento
function updatePlayer(deltaTime) {
  // distância = velocidade × tempo
  if (keys.left) player.x -= config.playerSpeed * deltaTime;
  if (keys.right) player.x += config.playerSpeed * deltaTime;

  // Não deixa a nave sair da tela
  if (player.x < 0) player.x = 0;
  if (player.x > GAME_WIDTH - player.width) player.x = GAME_WIDTH - player.width;
}
// #endregion

// =========================================================
// 5. METEOROS
// =========================================================

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// #region criar-meteoro
function createMeteor() {
  const size = randomBetween(26, 54);
  game.meteors.push({
    x: randomBetween(0, GAME_WIDTH - size), // posição horizontal sorteada
    y: -size,                               // nasce logo acima da tela
    width: size,
    height: size,
    speed: config.meteorSpeed * randomBetween(0.8, 1.3), // uns caem mais rápido
    rotation: 0,
    spin: randomBetween(-2, 2),             // quanto gira por segundo
  });
}
// #endregion

// #region geracao
function spawnMeteors(deltaTime) {
  game.timeSinceLastMeteor += deltaTime * 1000; // soma o tempo em milissegundos

  if (game.timeSinceLastMeteor >= config.meteorSpawnInterval) {
    game.timeSinceLastMeteor = 0;
    createMeteor();
  }
}
// #endregion

// #region lacos
function updateMeteors(deltaTime) {
  // Percorremos a lista de trás para frente porque vamos remover itens dela
  for (let i = game.meteors.length - 1; i >= 0; i--) {
    const meteor = game.meteors[i];
    meteor.y += meteor.speed * deltaTime;
    meteor.rotation += meteor.spin * deltaTime;

    // Saiu por baixo da tela: o jogador desviou!
    if (meteor.y > GAME_HEIGHT) {
      game.meteors.splice(i, 1);
      addScore();
    }
  }
}
// #endregion

// =========================================================
// 6. COLISÕES
// =========================================================

// #region colisao
// Dois retângulos se encostam quando se sobrepõem na horizontal E na vertical
function isColliding(a, b) {
  return a.x < b.x + b.width &&
         a.x + a.width > b.x &&
         a.y < b.y + b.height &&
         a.y + a.height > b.y;
}
// #endregion

// Caixa de colisão um pouco menor que o desenho, para o jogo ser justo
function hitbox(object) {
  return {
    x: object.x + HITBOX_MARGIN,
    y: object.y + HITBOX_MARGIN,
    width: object.width - HITBOX_MARGIN * 2,
    height: object.height - HITBOX_MARGIN * 2,
  };
}

// #region condicionais
function checkCollisions() {
  for (let i = game.meteors.length - 1; i >= 0; i--) {
    const meteor = game.meteors[i];

    if (isColliding(hitbox(player), hitbox(meteor))) {
      game.meteors.splice(i, 1); // o meteoro que bateu some
      loseLife();
    }
  }
}
// #endregion

// =========================================================
// 7. PONTUAÇÃO E VIDAS
// =========================================================

// #region pontuacao
function addScore() {
  game.score += config.pointsPerMeteor;
}
// #endregion

// #region vidas
function loseLife() {
  game.lives -= 1;
  game.hitFlash = 0.35; // a tela pisca por 0,35 segundo

  if (game.lives <= 0) {
    endGame();
  }
}
// #endregion

// =========================================================
// 8. INÍCIO E FIM DA PARTIDA
// =========================================================

// #region inicio
function startGame() {
  game.score = 0;
  game.lives = config.initialLives;
  game.meteors = [];
  game.timeSinceLastMeteor = 0;
  game.timePlayed = 0;
  game.hitFlash = 0;
  player.x = GAME_WIDTH / 2 - player.width / 2;
  keys.left = false;
  keys.right = false;

  game.screen = 'jogando';
  hideOverlay();
  updateHud();
}
// #endregion

// #region fim
function endGame() {
  game.screen = 'fim';
  keys.left = false;
  keys.right = false;

  if (game.score > game.bestScore) {
    game.bestScore = game.score;
  }

  showGameOver();
  // Avisa a página (o Laboratório usa isso para registrar o experimento)
  document.dispatchEvent(new CustomEvent('astrodash:fim', {
    detail: { score: game.score, timePlayed: game.timePlayed },
  }));
}
// #endregion

// =========================================================
// 9. DESENHO NO CANVAS
// =========================================================

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function drawBackground() {
  ctx.fillStyle = '#060a1f';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = '#cfd8ff';
  for (const star of stars) {
    ctx.globalAlpha = star.size / 2;
    ctx.fillRect(star.x, star.y, star.size, star.size);
  }
  ctx.globalAlpha = 1;
}

// #region desenhar-nave
function drawPlayer() {
  const { x, y, width, height } = player;

  // Chama do motor (pisca um pouco a cada quadro)
  const flame = 10 + Math.random() * 8;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(x + width * 0.35, y + height - 6);
  ctx.lineTo(x + width / 2, y + height + flame);
  ctx.lineTo(x + width * 0.65, y + height - 6);
  ctx.fill();

  // Corpo da nave: um triângulo
  ctx.fillStyle = '#7dd3fc';
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y);       // ponta de cima
  ctx.lineTo(x + width, y + height);  // canto direito
  ctx.lineTo(x, y + height);          // canto esquerdo
  ctx.closePath();
  ctx.fill();

  // Janela da cabine
  ctx.fillStyle = '#4c1d95';
  ctx.beginPath();
  ctx.arc(x + width / 2, y + height * 0.55, 6, 0, Math.PI * 2);
  ctx.fill();
}
// #endregion

function drawMeteor(meteor) {
  const radius = meteor.width / 2;
  const centerX = meteor.x + radius;
  const centerY = meteor.y + radius;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(meteor.rotation);

  // Pedra
  ctx.fillStyle = '#8b6b4a';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Crateras
  ctx.fillStyle = '#6b4f35';
  ctx.beginPath();
  ctx.arc(-radius * 0.35, -radius * 0.2, radius * 0.28, 0, Math.PI * 2);
  ctx.arc(radius * 0.3, radius * 0.35, radius * 0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawHitFlash() {
  if (game.hitFlash <= 0) return;
  ctx.fillStyle = 'rgba(244, 63, 94, ' + game.hitFlash + ')';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
}

// #region renderizacao
function draw() {
  drawBackground();
  for (const meteor of game.meteors) {
    drawMeteor(meteor);
  }
  if (game.screen === 'jogando') drawPlayer();
  drawHitFlash();
}
// #endregion

// =========================================================
// Interface em HTML (placar e telas de início e fim)
// =========================================================

const hud = {
  score: document.getElementById('hud-score'),
  lives: document.getElementById('hud-lives'),
  best: document.getElementById('hud-best'),
};
const overlay = document.getElementById('game-overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayText = document.getElementById('overlay-text');
const overlayButton = document.getElementById('overlay-button');

function updateHud() {
  hud.score.textContent = game.score;
  hud.best.textContent = game.bestScore;
  // Um coração cheio por vida restante
  hud.lives.textContent = '♥'.repeat(Math.max(game.lives, 0)) || '—';
  hud.lives.setAttribute('aria-label', game.lives + (game.lives === 1 ? ' vida' : ' vidas'));
}

function hideOverlay() {
  overlay.hidden = true;
  canvas.focus({ preventScroll: true }); // o teclado vai para o jogo, sem rolar a página
}

function showGameOver() {
  updateHud();
  overlayTitle.textContent = 'Fim de jogo';
  overlayText.textContent = 'Você fez ' + game.score + ' pontos em ' +
    Math.round(game.timePlayed) + ' segundos. Recorde: ' + game.bestScore + '.';
  overlayButton.textContent = 'Jogar de novo';
  overlay.hidden = false;
  overlayButton.focus({ preventScroll: true });
}

// =========================================================
// 10. LOOP DO JOGO
// =========================================================

let lastTime = 0;

// #region loop
function update(deltaTime) {
  // Estrelas e "tela piscando" funcionam em qualquer tela
  for (const star of stars) {
    star.y += star.speed * deltaTime;
    if (star.y > GAME_HEIGHT) star.y = 0;
  }
  if (game.hitFlash > 0) game.hitFlash -= deltaTime;

  if (game.screen !== 'jogando') return; // fora da partida, nada mais se move

  game.timePlayed += deltaTime;
  updatePlayer(deltaTime);
  spawnMeteors(deltaTime);
  updateMeteors(deltaTime);
  checkCollisions();
  updateHud();
}

function gameLoop(currentTime) {
  // deltaTime = segundos desde o quadro anterior (no máximo 0,05 s,
  // para o jogo não "pular" quando a aba volta do segundo plano)
  const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.05);
  lastTime = currentTime;

  update(deltaTime);
  draw();

  requestAnimationFrame(gameLoop); // pede o próximo quadro
}
// #endregion

// =========================================================
// INICIALIZAÇÃO (roda uma única vez)
// =========================================================

function init() {
  // Deixa o desenho nítido em telas de alta densidade (celulares, Retina)
  const scale = window.devicePixelRatio || 1;
  canvas.width = GAME_WIDTH * scale;
  canvas.height = GAME_HEIGHT * scale;
  ctx.scale(scale, scale);

  // Os eventos são registrados só aqui: reiniciar a partida não duplica nada
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', () => { keys.left = false; keys.right = false; });
  connectTouchButton(document.getElementById('touch-left'), 'left');
  connectTouchButton(document.getElementById('touch-right'), 'right');
  overlayButton.addEventListener('click', startGame);

  updateHud();
  lastTime = performance.now();
  requestAnimationFrame(gameLoop); // o loop começa uma vez e nunca é duplicado
}

init();

// O que a página (main.js) pode usar para o Laboratório e os diagramas
window.AstroDash = {
  DEFAULTS: Object.freeze({
    playerSpeed: PLAYER_SPEED,
    meteorSpeed: METEOR_SPEED,
    initialLives: INITIAL_LIVES,
    pointsPerMeteor: POINTS_PER_METEOR,
    meteorSpawnInterval: METEOR_SPAWN_INTERVAL,
  }),
  config,
  game,
  player,
  keys,
  startGame,
};
