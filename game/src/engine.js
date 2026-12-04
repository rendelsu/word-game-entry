(function (global) {
  'use strict';

  const bank = global.WORD_BANK || {};
  const allWords = Object.keys(bank).flatMap((letter) => bank[letter]);
  const knownWords = new Set(allWords);

  function normalizeWord(word) {
    return String(word || '').trim().toUpperCase().replace(/[^A-Z]/g, '');
  }

  function endingLetter(word) {
    const clean = normalizeWord(word);
    return clean ? clean[clean.length - 1] : '';
  }

  function createGame() {
    return {
      score: 0,
      strikes: 0,
      hints: 3,
      banked: [],
      lockedLetters: [],
      status: 'playing',
      timeLeft: 150,
      message: 'Bank ten words before the vault seals.',
    };
  }

  function isKnownWord(word) {
    return knownWords.has(normalizeWord(word));
  }

  function finishIfNeeded(state) {
    if (state.banked.length >= 10) {
      state.status = 'won';
      state.message = 'VAULT CRACKED!';
    } else if (state.strikes >= 3) {
      state.status = 'lost';
      state.message = 'ALARM TRIPPED';
    } else if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.status = 'timeup';
      state.message = 'TIME UP';
    }
    return state;
  }

  function bankWord(state, word) {
    const clean = normalizeWord(word);
    if (state.status !== 'playing') return state;
    if (clean.length < 3 || !knownWords.has(clean)) {
      state.message = 'Unknown word.';
      return state;
    }
    if (state.banked.includes(clean)) {
      state.message = 'Already in the vault.';
      return state;
    }
    const letter = endingLetter(clean);
    if (state.lockedLetters.includes(letter)) {
      state.strikes += 1;
      state.message = 'That ending letter is locked.';
      return finishIfNeeded(state);
    }
    state.banked.push(clean);
    state.lockedLetters.push(letter);
    state.score += clean.length * 10;
    state.message = clean + ' banked. ' + letter + ' is locked.';
    return finishIfNeeded(state);
  }

  function findHintWord(state) {
    const candidates = allWords.filter((word) => {
      return !state.banked.includes(word) && !state.lockedLetters.includes(endingLetter(word));
    });
    if (!candidates.length) return null;
    const rarestCount = Math.min(...candidates.map((word) => bank[endingLetter(word)].length));
    return candidates
      .filter((word) => bank[endingLetter(word)].length === rarestCount)
      .sort((a, b) => b.length - a.length || a.localeCompare(b))[0];
  }

  function useHint(state) {
    if (state.status !== 'playing' || state.hints <= 0) {
      return { ok: false, hint: null, message: 'No hints left.' };
    }
    const hint = findHintWord(state);
    if (!hint) return { ok: false, hint: null, message: 'No hints left.' };
    state.hints -= 1;
    state.score = Math.max(0, state.score - 10);
    state.message = 'Hint: ' + hint;
    return { ok: true, hint, message: state.message };
  }

  function tick(state, seconds) {
    if (state.status !== 'playing') return state;
    state.timeLeft -= Math.max(0, Number(seconds) || 0);
    return finishIfNeeded(state);
  }

  const api = { createGame, normalizeWord, endingLetter, isKnownWord, bankWord, findHintWord, useHint, tick };
  global.LastLetterVault = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
