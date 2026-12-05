/*
  AstroDash Web — main.js
  ------------------------------------------------------------
  Tudo o que é da PÁGINA (não do jogo): abas dos conceitos,
  realce do código, diagrama "da ação ao resultado" e Laboratório.
  O jogo em si está em game.js.
*/
'use strict';

// =========================================================
// CONFIGURAÇÕES DA PÁGINA (edite aqui)
// =========================================================
const SITE = {
  // Repositório do código-fonte (botão "Ver o código no GitHub")
  sourceUrl: 'https://github.com/ThalesMiguelHajes/port-kodland',
  // Branch onde estão os arquivos .md (para os links de documentação)
  branch: 'main',
  // ID do vídeo da demonstração no YouTube (ex.: 'dQw4w9WgXcQ'). Vazio = "vídeo em breve".
  videoYoutubeId: '',
  // Videoaulas de Godot (opcional). Ex.: { title: 'Aula 1 · Introdução', url: 'https://...' }
  godotVideos: [],
};

// =========================================================
// Links do código-fonte e da documentação
// =========================================================
(function setupLinks() {
  const hasRepo = Boolean(SITE.sourceUrl);
  ['source-button', 'source-link'].forEach((id) => {
    const link = document.getElementById(id);
    if (!link) return;
    if (hasRepo) {
      link.href = SITE.sourceUrl;
    } else {
      link.closest('li') ? link.closest('li').remove() : link.remove();
    }
  });
  const label = document.getElementById('source-link-label');
  if (label && hasRepo) label.textContent = SITE.sourceUrl.replace(/^https?:\/\//, '');

  // Arquivos .md abrem no GitHub (lá aparecem formatados)
  if (hasRepo) {
    document.querySelectorAll('[data-repo-file]').forEach((link) => {
      link.href = SITE.sourceUrl + '/blob/' + SITE.branch + '/' + link.dataset.repoFile;
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }
})();

// =========================================================
// Vídeo da demonstração e videoaulas (opcionais)
// =========================================================
(function setupMedia() {
  if (SITE.videoYoutubeId) {
    const slot = document.getElementById('video-slot');
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(SITE.videoYoutubeId);
    iframe.title = 'Demonstração técnica do AstroDash Web';
    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    slot.replaceChildren(iframe);
  }
  if (SITE.godotVideos.length) {
    const box = document.getElementById('godot-videos');
    const list = document.getElementById('godot-list');
    SITE.godotVideos.forEach((video) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = video.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = video.title;
      li.append(a);
      list.append(li);
    });
    box.hidden = false;
  }
})();

// =========================================================
// Ao começar uma partida, a tela do jogo aparece inteira
// =========================================================
function showWholeGame() {
  const stage = document.querySelector('.play__stage');
  const box = stage.getBoundingClientRect();
  const fits = box.top >= 64 && box.bottom <= window.innerHeight;
  if (!fits) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }
}
document.getElementById('overlay-button').addEventListener('click', showWholeGame);

// =========================================================
// Trechos de código: realce de sintaxe
// Os trechos já vêm no HTML (cópias de game.js). Quando a página está
// publicada, eles são relidos do game.js para nunca ficarem desatualizados.
// =========================================================
const KEYWORDS = new Set(['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of',
  'while', 'new', 'true', 'false', 'null', 'undefined', 'this', 'typeof']);

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(code) {
  const pattern = /(\/\/.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*\b)/gm;
  let html = '';
  let last = 0;
  code.replace(pattern, (match, comment, string, number, word, offset) => {
    html += escapeHtml(code.slice(last, offset));
    if (comment) html += '<span class="t-com">' + escapeHtml(match) + '</span>';
    else if (string) html += '<span class="t-str">' + escapeHtml(match) + '</span>';
    else if (number) html += '<span class="t-num">' + match + '</span>';
    else if (KEYWORDS.has(word)) html += '<span class="t-key">' + match + '</span>';
    else if (/^[A-Z][A-Z0-9_]+$/.test(word)) html += '<span class="t-const">' + match + '</span>';
    else if (code[offset + word.length] === '(') html += '<span class="t-fn">' + match + '</span>';
    else html += escapeHtml(match);
    last = offset + match.length;
    return match;
  });
  return html + escapeHtml(code.slice(last));
}

function renderSnippets() {
  document.querySelectorAll('.snippet code').forEach((el) => {
    el.innerHTML = highlight(el.textContent);
  });
}

// Lê as regiões "// #region nome" ... "// #endregion" do game.js
function readRegions(source) {
  const lines = source.split('\n');
  const regions = {};
  let current = null;
  lines.forEach((line, index) => {
    const start = line.match(/^\s*\/\/ #region ([\w-]+)/);
    if (start) { current = { name: start[1], from: index + 2, lines: [] }; return; }
    if (/^\s*\/\/ #endregion/.test(line) && current) {
      regions[current.name] = { code: current.lines.join('\n'), from: current.from, to: index };
      current = null;
      return;
    }
    if (current) current.lines.push(line);
  });
  return regions;
}

function refreshSnippetsFromSource() {
  if (location.protocol === 'file:') return; // sem servidor, ficam as cópias do HTML
  fetch('js/game.js', { cache: 'no-cache' })
    .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
    .then((source) => {
      const regions = readRegions(source);
      document.querySelectorAll('.snippet[data-trecho]').forEach((figure) => {
        const region = regions[figure.dataset.trecho];
        const code = figure.querySelector('code');
        const lines = figure.querySelector('.snippet__lines');
        if (!region || !code) return;
        code.textContent = region.code;
        if (lines) lines.textContent = 'linhas ' + region.from + '–' + region.to;
      });
      renderSnippets();
    })
    .catch(() => { /* mantém as cópias do HTML */ });
}

renderSnippets();
refreshSnippetsFromSource();

// =========================================================
// Abas dos conceitos (acessíveis por teclado)
// =========================================================
(function setupTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab, false));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); select(next, true); }
    });
  });
})();

// =========================================================
// Da ação ao resultado: acende os 4 passos com valores reais
// =========================================================
(function setupFlow() {
  const { game, player, keys } = window.AstroDash;
  const steps = Array.from(document.querySelectorAll('.flow__step'));
  const out = {
    key: document.getElementById('live-key'),
    left: document.getElementById('live-left'),
    right: document.getElementById('live-right'),
    x: document.getElementById('live-x'),
    draw: document.getElementById('live-draw'),
  };
  const hint = document.getElementById('flow-hint');
  let timers = [];

  function light() {
    timers.forEach(clearTimeout);
    timers = [];
    steps.forEach((step) => step.classList.remove('is-on'));
    steps.forEach((step, i) => {
      timers.push(setTimeout(() => step.classList.add('is-on'), i * 140));
    });
    timers.push(setTimeout(() => steps.forEach((s) => s.classList.remove('is-on')), 1400));
  }

  function showMove(keyName) {
    const before = Math.round(player.x);
    out.key.textContent = keyName;
    out.left.textContent = String(keys.left);
    out.right.textContent = String(keys.right);
    light();
    // Espera alguns quadros para mostrar a posição depois do movimento
    setTimeout(() => {
      const after = Math.round(player.x);
      if (game.screen === 'jogando') {
        out.x.textContent = before + ' → ' + after;
        out.draw.textContent = String(after);
        hint.hidden = true;
      } else {
        out.x.textContent = 'parada (comece uma partida)';
        out.draw.textContent = '—';
      }
    }, 120);
  }

  window.addEventListener('keydown', (event) => {
    if (event.repeat || event.target.matches('input, textarea, select')) return;
    const k = event.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k.toLowerCase() === 'a' || k.toLowerCase() === 'd') {
      showMove(k === 'ArrowLeft' ? '←' : k === 'ArrowRight' ? '→' : k.toUpperCase());
    }
  });
  window.addEventListener('keyup', () => {
    out.left.textContent = String(keys.left);
    out.right.textContent = String(keys.right);
  });
  ['touch-left', 'touch-right'].forEach((id) => {
    document.getElementById(id).addEventListener('pointerdown', () => showMove(id === 'touch-left' ? '◀ (toque)' : '▶ (toque)'));
  });
})();

// =========================================================
// Laboratório de experimentação
// =========================================================
(function setupLab() {
  const { DEFAULTS, config, startGame } = window.AstroDash;
  const params = Array.from(document.querySelectorAll('.param'));
  const status = document.getElementById('lab-status');
  const hypothesis = document.getElementById('lab-hypothesis');
  const logList = document.getElementById('log-list');
  const logEmpty = document.getElementById('log-empty');
  const overlayHypothesis = document.getElementById('overlay-hypothesis');
  const labels = {
    playerSpeed: 'velocidade da nave',
    meteorSpeed: 'velocidade dos meteoros',
    initialLives: 'vidas iniciais',
    pointsPerMeteor: 'pontos por meteoro',
    meteorSpawnInterval: 'intervalo entre meteoros',
  };
  let experiment = null; // experimento em andamento
  let count = 0;

  function inputOf(param) { return param.querySelector('input'); }

  // Mostra o valor de cada slider e marca o que mudou
  function syncDisplay() {
    params.forEach((param) => {
      const name = param.dataset.param;
      const value = Number(inputOf(param).value);
      param.querySelector('[data-current]').textContent = value;
      param.querySelector('[data-default]').textContent = DEFAULTS[name];
      param.classList.toggle('is-changed', value !== DEFAULTS[name]);
    });
  }

  function readForm() {
    const values = {};
    params.forEach((param) => { values[param.dataset.param] = Number(inputOf(param).value); });
    return values;
  }

  function fillForm(values) {
    params.forEach((param) => { inputOf(param).value = values[param.dataset.param]; });
    syncDisplay();
  }

  function changesText(values) {
    const changed = Object.keys(values).filter((k) => values[k] !== DEFAULTS[k]);
    if (!changed.length) return 'valores originais';
    return changed.map((k) => labels[k] + ': ' + DEFAULTS[k] + ' → ' + values[k]).join(' · ');
  }

  function apply() {
    const values = readForm();
    Object.assign(config, values); // muda o objeto config que o game.js usa
    return values;
  }

  function say(text) { status.textContent = text; }

  params.forEach((param) => inputOf(param).addEventListener('input', syncDisplay));

  document.getElementById('lab-apply').addEventListener('click', () => {
    const values = apply();
    say('Aplicado: ' + changesText(values) + '. Velocidades, pontos e intervalo valem na hora; as vidas valem na próxima partida.');
  });

  document.getElementById('lab-start').addEventListener('click', () => {
    const values = apply();
    const guess = hypothesis.value.trim();
    experiment = { values, guess };
    if (guess) {
      overlayHypothesis.textContent = 'Sua hipótese: ' + guess;
      overlayHypothesis.hidden = false;
    } else {
      overlayHypothesis.hidden = true;
    }
    say(guess ? 'Experimento iniciado. Boa sorte!' : 'Experimento iniciado sem hipótese. Na próxima, tente prever antes!');
    startGame();
    showWholeGame();
  });

  document.getElementById('lab-reset').addEventListener('click', () => {
    fillForm(DEFAULTS);
    Object.assign(config, DEFAULTS);
    say('Valores originais restaurados.');
  });

  document.querySelectorAll('[data-idea]').forEach((chip) => {
    chip.addEventListener('click', () => { hypothesis.value = chip.dataset.idea; hypothesis.focus(); });
  });

  // Quando a partida termina, registra o resultado do experimento
  document.addEventListener('astrodash:fim', (event) => {
    if (!experiment) return;
    count += 1;
    const { score, timePlayed } = event.detail;
    const li = document.createElement('li');
    li.className = 'log__item';

    const head = document.createElement('p');
    head.className = 'log__head';
    head.textContent = 'Experimento ' + count + ' · ' + changesText(experiment.values);

    const result = document.createElement('p');
    result.className = 'log__result';
    result.textContent = score + ' pontos em ' + Math.round(timePlayed) + ' s';

    const guess = document.createElement('p');
    guess.className = 'log__guess';
    guess.textContent = experiment.guess ? 'Hipótese: ' + experiment.guess : 'Sem hipótese registrada.';

    const ask = document.createElement('div');
    ask.className = 'log__ask';
    const question = document.createElement('span');
    question.textContent = 'A hipótese se confirmou?';
    ask.append(question);
    ['Sim', 'Em parte', 'Não'].forEach((answer) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.textContent = answer;
      button.addEventListener('click', () => {
        ask.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      });
      button.setAttribute('aria-pressed', 'false');
      ask.append(button);
    });

    li.append(head, result, guess, ask);
    logList.prepend(li);
    logEmpty.hidden = true;
    // Na tela de fim, a hipótese aparece para comparar com o resultado
    if (experiment.guess) {
      overlayHypothesis.textContent = 'Compare com sua hipótese: ' + experiment.guess;
      overlayHypothesis.hidden = false;
    }
    experiment = null;
  });

  // Uma partida comum (sem passar pelo Laboratório) esconde a hipótese antiga
  document.getElementById('overlay-button').addEventListener('click', () => {
    if (!experiment) overlayHypothesis.hidden = true;
  });

  fillForm(DEFAULTS);
})();
