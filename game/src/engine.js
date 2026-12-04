// The rules of Last-Letter Vault, kept apart from the screen so they can be
// read (and tested) on their own: banking a word locks its last letter.
import { isBankWord, findHintWord } from './words.js';

export const WORDS_TO_WIN = 10;
export const MAX_STRIKES = 3;
export const ROUND_SECONDS = 150;
export const HINTS_PER_ROUND = 3;

export function createGame() {
  return {
    phase: 'start',
    bankedWords: [],
    lockedLetters: new Set(),
    strikes: 0,
    score: 0,
    secondsLeft: ROUND_SECONDS,
    hintsLeft: HINTS_PER_ROUND,
    message: '',
    messageKind: 'info',
    endReason: '',
  };
}

export function wordScore(word) {
  return word.length * 10 + (word.length >= 6 ? 20 : 0);
}

export function lockedLetterIn(word, lockedLetters) {
  return [...word].find((letter) => lockedLetters.has(letter)) ?? null;
}

// Returns what happened so the screen can show it: banked, rejected, or strike.
export function bankWord(game, rawWord) {
  const word = rawWord.trim().toUpperCase();
  if (game.phase !== 'playing') return { kind: 'ignored' };
  if (word.length < 3) {
    game.message = 'Words need at least 3 letters.';
    game.messageKind = 'warn';
    return { kind: 'rejected' };
  }
  const locked = lockedLetterIn(word, game.lockedLetters);
  if (locked) {
    game.strikes += 1;
    game.message = `Letter ${locked} is locked! Strike ${game.strikes} of ${MAX_STRIKES}.`;
    game.messageKind = 'bad';
    if (game.strikes >= MAX_STRIKES) endGame(game, 'alarm');
    return { kind: 'strike', letter: locked };
  }
  if (game.bankedWords.includes(word)) {
    game.strikes += 1;
    game.message = `${word} is already in the vault. Strike ${game.strikes} of ${MAX_STRIKES}.`;
    game.messageKind = 'bad';
    if (game.strikes >= MAX_STRIKES) endGame(game, 'alarm');
    return { kind: 'strike', letter: null };
  }
  if (!isBankWord(word)) {
    game.message = `${word} is not in the word bank. Try another word.`;
    game.messageKind = 'warn';
    return { kind: 'rejected' };
  }
  const lastLetter = word[word.length - 1];
  const points = wordScore(word);
  game.bankedWords.push(word);
  game.lockedLetters.add(lastLetter);
  game.score += points;
  game.message = `${word} banked: +${points} pts. The vault locks letter ${lastLetter}!`;
  game.messageKind = 'good';
  if (game.bankedWords.length >= WORDS_TO_WIN) endGame(game, 'cracked');
  return { kind: 'banked', letter: lastLetter, points };
}

export function useHint(game) {
  if (game.phase !== 'playing') return null;
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left.';
    game.messageKind = 'warn';
    return null;
  }
  const hint = findHintWord(game.lockedLetters, game.bankedWords);
  if (!hint) {
    game.message = 'No word in the bank fits the unlocked letters.';
    game.messageKind = 'warn';
    return null;
  }
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 10);
  game.message = `Hint: try ${hint} (-10 pts). It would lock letter ${hint[hint.length - 1]}.`;
  game.messageKind = 'info';
  return hint;
}

export function tickSecond(game) {
  if (game.phase !== 'playing') return;
  game.secondsLeft -= 1;
  if (game.secondsLeft <= 0) {
    game.secondsLeft = 0;
    endGame(game, 'time');
  }
}

export function endGame(game, reason) {
  game.phase = 'ended';
  game.endReason = reason;
  if (reason === 'cracked') game.score += game.secondsLeft * 2;
}

export function endHeadline(game) {
  if (game.endReason === 'cracked') return 'VAULT CRACKED!';
  if (game.endReason === 'alarm') return 'ALARM TRIPPED!';
  return 'TIME UP!';
}

export function endDetail(game) {
  if (game.endReason === 'cracked') {
    return `You banked ${WORDS_TO_WIN} words with ${game.secondsLeft} seconds to spare.`;
  }
  if (game.endReason === 'alarm') {
    return `Three strikes set off the alarm after ${game.bankedWords.length} banked words.`;
  }
  return `The clock ran out after ${game.bankedWords.length} banked words.`;
}
