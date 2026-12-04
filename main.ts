import fs from 'node:fs';
import path from 'node:path';

process.umask(0o022);

const outDir = process.argv[2] || '/output';
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });

const dossier = {
  title: 'Last-Letter Vault',
  slug: 'u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01',
  summary: 'A two-and-a-half-minute word game about banking words before their ending letters lock.',
  rules: [
    'Bank ten words before time runs out.',
    'Each banked word locks its final letter for the rest of the round.',
    'A word ending in a locked letter costs one strike; three strikes trip the alarm.',
    'Unknown words and words shorter than three letters are rejected without a strike.',
    'Three hints are available. A successful hint costs ten points, never below zero.',
    'Hints choose the rarest ending letter in the word bank, then the longest word, then alphabetical order.',
  ],
  wordBank: {
    grouping: 'by final letter',
    minimumWordLength: 3,
    maximumWordLength: 12,
    highlightedGroups: { U: 15, V: 2, Z: 13 },
    openingHint: 'IMPROV',
  },
  round: {
    seconds: 150,
    targetWords: 10,
    strikesAllowed: 3,
    hints: 3,
    hintCost: 10,
  },
  screenshotPresets: {
    start: 'How to play is visible before the round begins.',
    play: 'Four words are banked and CASTLE is in the input.',
    strike: 'One strike is shown and FROG is in the input.',
    end: 'VAULT CRACKED! with score 568 and ten banked words.',
  },
};

const outFile = path.join(outDir, 'dossier.json');
fs.writeFileSync(outFile, JSON.stringify(dossier, null, 2) + '\n', { mode: 0o644 });
fs.chmodSync(outFile, 0o644);
