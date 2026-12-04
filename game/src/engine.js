// The rules of Last-Letter Vault. The screen (ui.js) draws the state this
// module owns and forwards input to it; nothing here touches the DOM, so
// the whole game can be play-tested headlessly.
import { WORD_BANK, ALL_WORDS } from './words.js';

export const WORDS_TO_WIN = 10;
export const MAX_STRIKES = 3;
export const ROUND_SECONDS = 150;
export const MAX_HINTS = 3;
export const HINT_COST = 10;
export const MIN_WORD_LENGTH = 3;
export const MAX_WORD_LENGTH = 12;

const BANK_SET = new Set(ALL_WORDS);

export function createGame() {
  return {
    phase: 'start',
    outcome: null,
    score: 0,
    secondsLeft: ROUND_SECONDS,
    strikes: 0,
    hintsLeft: MAX_HINTS,
    lockedLetters: new Set(),
    bankedWords: [],
    message: '',
    messageKind: '',
  };
}

function setMessage(game, text, kind) {
  game.message = text;
  game.messageKind = kind;
}

function endGame(game, outcome) {
  game.phase = 'ended';
  game.outcome = outcome;
}

function usesLockedLetter(game, word) {
  for (const letter of word) {
    if (game.lockedLetters.has(letter)) return letter;
  }
  return null;
}

function addStrike(game, text) {
  game.strikes += 1;
  setMessage(game, `${text} Strike ${game.strikes} of ${MAX_STRIKES}.`, 'bad');
  if (game.strikes >= MAX_STRIKES) endGame(game, 'strikes');
  return { kind: 'strike' };
}

export function bankWord(game, rawWord) {
  if (game.phase !== 'playing') return { kind: 'rejected' };
  const word = String(rawWord || '').trim().toUpperCase();
  if (word.length < MIN_WORD_LENGTH || word.length > MAX_WORD_LENGTH || !/^[A-Z]+$/.test(word)) {
    setMessage(game, `Words need ${MIN_WORD_LENGTH} to ${MAX_WORD_LENGTH} letters.`, 'warn');
    return { kind: 'rejected' };
  }
  if (!BANK_SET.has(word)) {
    setMessage(game, `${word} is not in the word bank.`, 'warn');
    return { kind: 'rejected' };
  }
  if (game.bankedWords.includes(word)) {
    return addStrike(game, `${word} is already in the vault.`);
  }
  const locked = usesLockedLetter(game, word);
  if (locked !== null) {
    return addStrike(game, `Letter ${locked} is locked.`);
  }
  const lastLetter = word[word.length - 1];
  game.bankedWords.push(word);
  game.lockedLetters.add(lastLetter);
  game.score += word.length * 10;
  setMessage(game, `${word} banked. Letter ${lastLetter} is locked.`, 'good');
  if (game.bankedWords.length >= WORDS_TO_WIN) endGame(game, 'won');
  return { kind: 'banked' };
}

// A hint spends the ending the player can most afford to lose: the word
// whose last-letter group is rarest in the bank, so banking it locks a
// letter few other words need. Ties go to the longer word, then to the
// alphabetically first. Locked letters and banked words are avoided.
export function findHintWord(game) {
  let best = null;
  for (const [letter, words] of Object.entries(WORD_BANK)) {
    if (game.lockedLetters.has(letter)) continue;
    for (const word of words) {
      if (game.bankedWords.includes(word)) continue;
      if (usesLockedLetter(game, word) !== null) continue;
      const candidate = { word, groupSize: words.length };
      if (
        best === null ||
        candidate.groupSize < best.groupSize ||
        (candidate.groupSize === best.groupSize && candidate.word.length > best.word.length) ||
        (candidate.groupSize === best.groupSize &&
          candidate.word.length === best.word.length &&
          candidate.word < best.word)
      ) {
        best = candidate;
      }
    }
  }
  return best === null ? null : best.word;
}

export function useHint(game) {
  if (game.phase !== 'playing') return null;
  if (game.hintsLeft <= 0) {
    setMessage(game, 'No hints left.', 'warn');
    return null;
  }
  const word = findHintWord(game);
  if (word === null) {
    setMessage(game, 'No hint available.', 'warn');
    return null;
  }
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  setMessage(game, `Hint: try ${word}.`, 'warn');
  return word;
}

export function tickSecond(game) {
  if (game.phase !== 'playing') return;
  game.secondsLeft = Math.max(0, game.secondsLeft - 1);
  if (game.secondsLeft === 0) endGame(game, 'timeout');
}

export function endHeadline(game) {
  if (game.outcome === 'won') return 'VAULT CRACKED!';
  if (game.outcome === 'strikes') return 'ALARM TRIPPED';
  if (game.outcome === 'timeout') return 'TIME UP';
  return '';
}

export function endDetail(game) {
  if (game.outcome === 'won') {
    return `You banked ${game.bankedWords.length} words with ${game.secondsLeft} seconds to spare.`;
  }
  if (game.outcome === 'strikes') {
    return 'Three strikes tripped the alarm.';
  }
  if (game.outcome === 'timeout') {
    return `Time ran out with ${game.bankedWords.length} of ${WORDS_TO_WIN} words banked.`;
  }
  return '';
}
