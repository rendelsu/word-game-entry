// The screen of Last-Letter Vault: draws the game state, takes keyboard and
// mouse/touch input, and runs the round clock.
import {
  createGame, bankWord, useHint, tickSecond,
  endHeadline, endDetail, WORDS_TO_WIN, MAX_STRIKES, ROUND_SECONDS,
} from './engine.js';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const el = (id) => document.getElementById(id);
const wordText = el('word-text');
const wordDisplay = el('word-display');
const messageEl = el('message');
const keyboardEl = el('keyboard');
const alphabetEl = el('alphabet');
const bankedList = el('banked-list');
const bankedEmpty = el('banked-empty');
const progressEl = el('vault-progress');

let game = createGame();
let currentWord = '';
let clockTimer = null;

function buildKeyboard() {
  keyboardEl.innerHTML = '';
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'key-row';
    for (const letter of row) {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.textContent = letter;
      key.dataset.letter = letter;
      key.addEventListener('click', () => pressLetter(letter));
      rowEl.appendChild(key);
    }
    keyboardEl.appendChild(rowEl);
  }
}

function buildAlphabet() {
  alphabetEl.innerHTML = '';
  for (const letter of ALPHABET) {
    const cell = document.createElement('div');
    cell.className = 'letter';
    cell.textContent = letter;
    cell.dataset.letter = letter;
    alphabetEl.appendChild(cell);
  }
}

function buildProgress() {
  progressEl.innerHTML = '';
  for (let i = 0; i < WORDS_TO_WIN; i += 1) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.textContent = String(i + 1);
    progressEl.appendChild(slot);
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
}

function render() {
  wordText.textContent = currentWord;
  el('score').textContent = String(game.score);
  const timerEl = el('timer');
  timerEl.textContent = formatTime(game.secondsLeft);
  timerEl.classList.toggle('low', game.secondsLeft <= 20 && game.phase === 'playing');
  el('strikes').textContent = `${game.strikes} / ${MAX_STRIKES}`;
  el('hints').textContent = String(game.hintsLeft);
  const fill = el('time-fill');
  fill.style.width = `${(game.secondsLeft / ROUND_SECONDS) * 100}%`;
  fill.classList.toggle('low', game.secondsLeft <= 20);

  messageEl.textContent = game.message || 'Type a word, then press BANK WORD.';
  messageEl.className = game.messageKind;

  for (const key of keyboardEl.querySelectorAll('.key')) {
    key.classList.toggle('locked', game.lockedLetters.has(key.dataset.letter));
  }
  for (const cell of alphabetEl.querySelectorAll('.letter')) {
    cell.classList.toggle('locked', game.lockedLetters.has(cell.dataset.letter));
  }

  bankedList.innerHTML = '';
  for (const word of game.bankedWords) {
    const item = document.createElement('li');
    item.textContent = word;
    bankedList.appendChild(item);
  }
  bankedEmpty.style.display = game.bankedWords.length === 0 ? 'block' : 'none';

  [...progressEl.children].forEach((slot, index) => {
    slot.classList.toggle('filled', index < game.bankedWords.length);
    slot.textContent = index < game.bankedWords.length ? '✓' : String(index + 1);
  });
}

function showEnd() {
  el('end-headline').textContent = endHeadline(game);
  el('end-detail').textContent = endDetail(game);
  el('end-score').textContent = `Final score: ${game.score}`;
  const list = el('end-words');
  list.innerHTML = '';
  for (const word of game.bankedWords) {
    const item = document.createElement('li');
    item.textContent = word;
    list.appendChild(item);
  }
  el('end-overlay').classList.remove('hidden');
}

function stopClock() {
  if (clockTimer !== null) {
    clearInterval(clockTimer);
    clockTimer = null;
  }
}

function startClock() {
  stopClock();
  clockTimer = setInterval(() => {
    tickSecond(game);
    render();
    if (game.phase === 'ended') {
      stopClock();
      showEnd();
    }
  }, 1000);
}

function startRound() {
  game = createGame();
  game.phase = 'playing';
  currentWord = '';
  el('start-overlay').classList.add('hidden');
  el('end-overlay').classList.add('hidden');
  render();
  startClock();
}

function pressLetter(letter) {
  if (game.phase !== 'playing') return;
  if (currentWord.length >= 12) return;
  currentWord += letter;
  render();
}

function pressBackspace() {
  if (game.phase !== 'playing') return;
  currentWord = currentWord.slice(0, -1);
  render();
}

function pressBank() {
  if (game.phase !== 'playing') return;
  const result = bankWord(game, currentWord);
  if (result.kind === 'banked') {
    currentWord = '';
    wordDisplay.classList.add('flash');
    setTimeout(() => wordDisplay.classList.remove('flash'), 450);
  } else if (result.kind === 'strike' || result.kind === 'rejected') {
    wordDisplay.classList.add('shake');
    setTimeout(() => wordDisplay.classList.remove('shake'), 400);
  }
  render();
  if (game.phase === 'ended') {
    stopClock();
    showEnd();
  }
}

function pressHint() {
  if (game.phase !== 'playing') return;
  useHint(game);
  render();
}

document.addEventListener('keydown', (event) => {
  if (game.phase === 'start' && (event.key === 'Enter' || event.key === ' ')) {
    startRound();
    return;
  }
  if (game.phase === 'ended' && event.key === 'Enter') {
    startRound();
    return;
  }
  if (/^[a-zA-Z]$/.test(event.key)) pressLetter(event.key.toUpperCase());
  else if (event.key === 'Backspace') pressBackspace();
  else if (event.key === 'Enter') pressBank();
});

el('bank-button').addEventListener('click', pressBank);
el('clear-button').addEventListener('click', () => { currentWord = ''; render(); });
el('hint-button').addEventListener('click', pressHint);
el('play-button').addEventListener('click', startRound);
el('again-button').addEventListener('click', startRound);

// Screenshot presets: ?shot=play, ?shot=strike, ?shot=end load a fixed
// mid-round or finished state so the maker can photograph the real game.
function applyShotPreset(shot) {
  if (shot === 'play' || shot === 'strike') {
    startRound();
    stopClock();
    for (const word of ['WOLF', 'JAZZ', 'KIWI', 'MANGO']) bankWord(game, word);
    game.secondsLeft = 107;
    if (shot === 'play') {
      currentWord = 'CASTLE';
    } else {
      currentWord = 'FROG';
      bankWord(game, 'FROG');
      currentWord = 'FROG';
    }
    render();
  } else if (shot === 'end') {
    startRound();
    stopClock();
    for (const word of ['WOLF', 'JAZZ', 'KIWI', 'MANGO', 'CRAB', 'SYRUP', 'CASTLE', 'DRUM', 'SUN']) {
      bankWord(game, word);
    }
    game.secondsLeft = 64;
    bankWord(game, 'SKY');
    render();
    showEnd();
  }
}

buildKeyboard();
buildAlphabet();
buildProgress();
render();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShotPreset(shot);
