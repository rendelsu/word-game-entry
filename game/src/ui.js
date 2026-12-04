// Last-Letter Vault screen wiring. The engine owns every rule and state
// change; this module only draws that state and forwards player input.
import {
  MAX_HINTS,
  MAX_STRIKES,
  MAX_WORD_LENGTH,
  ROUND_SECONDS,
  WORDS_TO_WIN,
  bankWord,
  createGame,
  endDetail,
  endHeadline,
  tickSecond,
  useHint,
} from './engine.js';

const progressEl = document.querySelector('#progress');
const scoreEl = document.querySelector('#scoreValue');
const timeEl = document.querySelector('#timeValue');
const strikesEl = document.querySelector('#strikesValue');
const hintsEl = document.querySelector('#hintsValue');
const timerFillEl = document.querySelector('#timerFill');
const currentWordEl = document.querySelector('#currentWord');
const messageEl = document.querySelector('#message');
const keyboardEl = document.querySelector('#keyboard');
const lockedLettersEl = document.querySelector('#lockedLetters');
const vaultWordsEl = document.querySelector('#vaultWords');
const vaultEmptyEl = document.querySelector('#vaultEmpty');
const bankButton = document.querySelector('#bankButton');
const clearButton = document.querySelector('#clearButton');
const hintButton = document.querySelector('#hintButton');
const overlayEl = document.querySelector('#overlay');
const dialogTitleEl = document.querySelector('#dialogTitle');
const startContentEl = document.querySelector('#startContent');
const endContentEl = document.querySelector('#endContent');
const endDetailEl = document.querySelector('#endDetail');
const finalScoreEl = document.querySelector('#finalScore');
const endWordsEl = document.querySelector('#endWords');
const primaryButton = document.querySelector('#primaryButton');

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const PRESET_WORDS = ['WOLF', 'JAZZ', 'KIWI', 'MANGO'];
const END_PRESET_WORDS = ['CRAB', 'SYRUP', 'CASTLE', 'DRUM', 'SUN', 'SKY'];

let game = createGame();
let currentWord = '';
let timerId = null;

function buildProgress() {
  progressEl.replaceChildren();
  for (let index = 0; index < WORDS_TO_WIN; index += 1) {
    const item = document.createElement('li');
    item.textContent = String(index + 1);
    progressEl.append(item);
  }
}

function buildKeyboard() {
  keyboardEl.replaceChildren();
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'keyboard-row';
    for (const letter of row) {
      const button = document.createElement('button');
      button.className = 'key-button';
      button.type = 'button';
      button.dataset.letter = letter;
      button.textContent = letter;
      button.setAttribute('aria-label', `Add letter ${letter}`);
      button.addEventListener('click', () => addLetter(letter));
      rowEl.append(button);
    }
    keyboardEl.append(rowEl);
  }
}

function buildLockedLetters() {
  lockedLettersEl.replaceChildren();
  for (const letter of ALPHABET) {
    const item = document.createElement('span');
    item.className = 'locked-letter';
    item.dataset.letter = letter;
    item.textContent = letter;
    lockedLettersEl.append(item);
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${remainder}`;
}

function renderProgress() {
  [...progressEl.children].forEach((item, index) => {
    const done = index < game.bankedWords.length;
    item.classList.toggle('done', done);
    item.textContent = done ? '✓' : String(index + 1);
  });
}

function renderKeyboard() {
  keyboardEl.querySelectorAll('.key-button').forEach((button) => {
    const locked = game.lockedLetters.has(button.dataset.letter);
    button.classList.toggle('locked', locked);
    button.disabled = locked || game.phase !== 'playing';
  });
}

function renderLockedLetters() {
  lockedLettersEl.querySelectorAll('.locked-letter').forEach((item) => {
    item.classList.toggle('locked', game.lockedLetters.has(item.dataset.letter));
  });
}

function renderVault() {
  vaultWordsEl.replaceChildren();
  for (const word of game.bankedWords) {
    const chip = document.createElement('span');
    chip.className = 'vault-word';
    chip.textContent = word;
    vaultWordsEl.append(chip);
  }
  vaultEmptyEl.hidden = game.bankedWords.length > 0;
}

function renderOverlay() {
  if (game.phase === 'playing') {
    overlayEl.hidden = true;
    return;
  }

  overlayEl.hidden = false;
  if (game.phase === 'ended') {
    dialogTitleEl.textContent = endHeadline(game);
    startContentEl.hidden = true;
    endContentEl.hidden = false;
    endDetailEl.textContent = endDetail(game);
    finalScoreEl.textContent = `Final score: ${game.score}`;
    endWordsEl.replaceChildren();
    for (const word of game.bankedWords) {
      const chip = document.createElement('span');
      chip.className = 'end-word';
      chip.textContent = word;
      endWordsEl.append(chip);
    }
    primaryButton.textContent = 'Play Again';
    return;
  }

  dialogTitleEl.textContent = 'How to play';
  startContentEl.hidden = false;
  endContentEl.hidden = true;
  primaryButton.textContent = 'Play';
}

function render() {
  scoreEl.textContent = String(game.score);
  timeEl.textContent = formatTime(game.secondsLeft);
  strikesEl.textContent = `${game.strikes} / ${MAX_STRIKES}`;
  hintsEl.textContent = String(game.hintsLeft);
  timerFillEl.style.width = `${(game.secondsLeft / ROUND_SECONDS) * 100}%`;
  currentWordEl.textContent = currentWord;
  messageEl.textContent = game.message;
  messageEl.className = `message ${game.messageKind}`.trim();
  bankButton.disabled = game.phase !== 'playing';
  clearButton.disabled = game.phase !== 'playing';
  hintButton.disabled = game.phase !== 'playing';
  renderProgress();
  renderKeyboard();
  renderLockedLetters();
  renderVault();
  renderOverlay();
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    tickSecond(game);
    if (game.phase === 'ended') stopTimer();
    render();
  }, 1000);
}

function startGame() {
  game = createGame();
  game.phase = 'playing';
  currentWord = '';
  startTimer();
  render();
}

function addLetter(letter) {
  if (game.phase !== 'playing') return;
  if (currentWord.length >= MAX_WORD_LENGTH) return;
  currentWord += letter;
  render();
}

function bankCurrentWord() {
  if (game.phase !== 'playing') return;
  const result = bankWord(game, currentWord);
  if (result.kind === 'banked') currentWord = '';
  if (game.phase === 'ended') stopTimer();
  render();
}

function clearCurrentWord() {
  if (game.phase !== 'playing') return;
  currentWord = '';
  render();
}

function requestHint() {
  if (game.phase !== 'playing') return;
  useHint(game);
  render();
}

function bankPresetWords(words) {
  for (const word of words) bankWord(game, word);
}

function applyShotPreset(shot) {
  if (!['play', 'strike', 'end'].includes(shot)) {
    game = createGame();
    currentWord = '';
    render();
    return;
  }

  stopTimer();
  game = createGame();
  game.phase = 'playing';
  bankPresetWords(PRESET_WORDS);
  game.secondsLeft = 107;

  if (shot === 'play') {
    currentWord = 'CASTLE';
  } else if (shot === 'strike') {
    currentWord = 'FROG';
    bankWord(game, currentWord);
  } else {
    bankPresetWords(END_PRESET_WORDS);
    game.secondsLeft = 64;
    game.score = 568;
    currentWord = '';
  }

  render();
}

primaryButton.addEventListener('click', startGame);
bankButton.addEventListener('click', bankCurrentWord);
clearButton.addEventListener('click', clearCurrentWord);
hintButton.addEventListener('click', requestHint);

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (game.phase !== 'playing') {
    if (event.key === 'Enter') {
      event.preventDefault();
      startGame();
    }
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    bankCurrentWord();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    currentWord = currentWord.slice(0, -1);
    render();
  } else if (/^[a-z]$/i.test(event.key)) {
    addLetter(event.key.toUpperCase());
  }
});

buildProgress();
buildKeyboard();
buildLockedLetters();
applyShotPreset(new URLSearchParams(window.location.search).get('shot'));
