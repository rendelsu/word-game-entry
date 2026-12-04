(function () {
  'use strict';

  const engine = window.LastLetterVault;
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot') || 'start';
  let state = engine.createGame();
  let input = '';
  let started = shot !== 'start';

  const els = {
    howto: document.getElementById('howto'),
    score: document.getElementById('score'),
    timer: document.getElementById('timer'),
    strikes: document.getElementById('strikes'),
    hints: document.getElementById('hints'),
    progress: document.getElementById('progress'),
    message: document.getElementById('message'),
    input: document.getElementById('inputDisplay'),
    locked: document.getElementById('lockedLetters'),
    vault: document.getElementById('vaultList'),
    keyboard: document.getElementById('keyboard'),
  };

  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    return Math.floor(safe / 60) + ':' + String(safe % 60).padStart(2, '0');
  }

  function bankPreset(words) {
    words.forEach((word) => engine.bankWord(state, word));
  }

  function applyPreset() {
    if (shot === 'play') {
      bankPreset(['WOLF', 'SKY', 'BIRD', 'LION']);
      input = 'CASTLE';
      state.message = 'Four words banked. CASTLE is ready.';
    } else if (shot === 'strike') {
      bankPreset(['KING']);
      state.strikes = 1;
      input = 'FROG';
      state.message = 'That ending letter is locked.';
    } else if (shot === 'end') {
      bankPreset(['WOLF', 'SKY', 'CASTLE', 'IMPROV', 'JAZZ', 'MENU', 'BIRD', 'LION', 'MAP', 'STAR']);
      state.score = 568;
      state.status = 'won';
      state.message = 'VAULT CRACKED!';
    }
  }

  function render() {
    els.howto.style.display = started ? 'none' : 'block';
    els.score.textContent = String(state.score);
    els.timer.textContent = formatTime(state.timeLeft);
    els.strikes.textContent = String(state.strikes);
    els.hints.textContent = String(state.hints);
    els.progress.textContent = state.banked.length + '/10';
    els.message.textContent = state.message;
    els.input.textContent = input || 'Type a word';
    els.locked.textContent = state.lockedLetters.length ? state.lockedLetters.join(' ') : 'None yet';
    els.vault.innerHTML = '';
    state.banked.forEach((word) => {
      const item = document.createElement('li');
      item.textContent = word;
      els.vault.appendChild(item);
    });
  }

  function submitWord() {
    if (!started) started = true;
    engine.bankWord(state, input);
    input = '';
    render();
  }

  function addLetter(letter) {
    if (!started) started = true;
    if (state.status !== 'playing') return;
    input = (input + letter).slice(0, 12);
    render();
  }

  function buildKeyboard() {
    ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach((row) => {
      const line = document.createElement('div');
      line.className = 'key-row';
      row.split('').forEach((letter) => {
        const key = document.createElement('button');
        key.type = 'button';
        key.textContent = letter;
        key.addEventListener('click', () => addLetter(letter));
        line.appendChild(key);
      });
      els.keyboard.appendChild(line);
    });
  }

  document.getElementById('playButton').addEventListener('click', () => { started = true; render(); });
  document.getElementById('bankButton').addEventListener('click', submitWord);
  document.getElementById('backButton').addEventListener('click', () => { input = input.slice(0, -1); render(); });
  document.getElementById('hintButton').addEventListener('click', () => {
    const result = engine.useHint(state);
    state.message = result.message;
    if (result.ok) input = result.hint;
    render();
  });
  document.getElementById('restartButton').addEventListener('click', () => {
    state = engine.createGame();
    input = '';
    started = true;
    render();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submitWord();
    else if (event.key === 'Backspace') { input = input.slice(0, -1); render(); }
    else if (/^[a-zA-Z]$/.test(event.key)) addLetter(event.key.toUpperCase());
  });

  applyPreset();
  buildKeyboard();
  render();
  window.setInterval(() => {
    if (started && state.status === 'playing' && shot === 'start') {
      engine.tick(state, 1);
      render();
    }
  }, 1000);
})();
