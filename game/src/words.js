// The vault's word bank: common English words grouped by their last letter,
// because the last letter of every banked word is the one the vault locks.
export const WORDS_BY_ENDING = {
  A: ['sofa', 'tuna', 'yoga', 'villa', 'cobra', 'panda', 'zebra', 'opera', 'drama', 'pizza', 'llama', 'koala', 'salsa', 'tiara', 'arena'],
  B: ['crab', 'club', 'bulb', 'herb', 'web', 'rib', 'cub', 'snob', 'blob', 'grub', 'limb', 'tomb', 'verb', 'dumb'],
  C: ['music', 'magic', 'picnic', 'attic', 'comic', 'topic', 'panic', 'fabric', 'garlic', 'heroic', 'public', 'traffic', 'elastic'],
  D: ['word', 'gold', 'hand', 'bird', 'road', 'cloud', 'bread', 'island', 'friend', 'diamond', 'sword', 'field', 'world', 'sound', 'proud', 'wizard', 'lizard', 'leopard', 'orchard'],
  E: ['apple', 'brave', 'dance', 'house', 'mouse', 'flame', 'stone', 'bridge', 'castle', 'jungle', 'turtle', 'eagle', 'whale', 'snake', 'smile', 'grape', 'cheese', 'breeze', 'palace', 'voyage', 'pirate', 'candle', 'puzzle', 'bottle', 'cookie', 'orange', 'purple', 'circle', 'square', 'triangle', 'adventure'],
  F: ['wolf', 'leaf', 'roof', 'chef', 'cliff', 'dwarf', 'belief', 'golf', 'surf', 'scarf', 'wharf', 'turf'],
  G: ['dog', 'king', 'song', 'frog', 'ring', 'wing', 'egg', 'flag', 'morning', 'evening', 'spring', 'strong', 'young', 'swing', 'sting', 'pudding', 'lightning'],
  H: ['fish', 'beach', 'peach', 'watch', 'tooth', 'month', 'north', 'south', 'earth', 'birth', 'torch', 'branch', 'lunch', 'bench', 'arch', 'coach', 'march', 'clash', 'flash', 'brush'],
  I: ['kiwi', 'taxi', 'sushi', 'chili', 'safari', 'bikini', 'salami', 'broccoli', 'confetti', 'spaghetti'],
  K: ['book', 'park', 'dark', 'rock', 'duck', 'shark', 'clock', 'brick', 'truck', 'milk', 'silk', 'work', 'bank', 'tank', 'wink', 'spark', 'snack', 'track', 'block', 'check', 'thank', 'drank', 'blank', 'stork', 'fork'],
  L: ['owl', 'bell', 'ball', 'hill', 'girl', 'pearl', 'coral', 'metal', 'pedal', 'royal', 'jewel', 'towel', 'snail', 'trail', 'camel', 'tunnel', 'barrel', 'crystal', 'signal', 'animal', 'festival', 'carnival', 'hospital', 'capital'],
  M: ['drum', 'storm', 'dream', 'cream', 'farm', 'warm', 'poem', 'rhythm', 'blossom', 'kingdom', 'mushroom', 'freedom', 'wisdom', 'problem', 'system', 'custom', 'random', 'album', 'museum', 'stadium'],
  N: ['sun', 'moon', 'lion', 'rain', 'train', 'brain', 'ocean', 'lemon', 'melon', 'garden', 'kitten', 'button', 'cotton', 'ribbon', 'cabin', 'robin', 'violin', 'canyon', 'lantern', 'dragon', 'wagon', 'penguin', 'dolphin', 'captain', 'mountain', 'fountain', 'curtain', 'napkin', 'pumpkin'],
  O: ['mango', 'piano', 'photo', 'radio', 'video', 'tomato', 'potato', 'volcano', 'tornado', 'casino', 'bamboo', 'igloo', 'studio', 'hero', 'zero', 'flamingo', 'avocado', 'cuckoo', 'kangaroo'],
  P: ['map', 'cup', 'ship', 'lamp', 'camp', 'soup', 'jump', 'sheep', 'tulip', 'syrup', 'gallop', 'bishop', 'ketchup', 'setup', 'workshop', 'friendship', 'leadership'],
  R: ['tiger', 'water', 'river', 'flower', 'summer', 'winter', 'spider', 'silver', 'thunder', 'feather', 'ladder', 'hammer', 'mirror', 'pepper', 'harbor', 'sailor', 'doctor', 'author', 'anchor', 'cedar', 'caterpillar', 'volunteer', 'computer'],
  S: ['glass', 'grass', 'dress', 'kiss', 'bus', 'lens', 'cactus', 'octopus', 'walrus', 'circus', 'tennis', 'chess', 'boss', 'moss', 'iris', 'atlas', 'focus', 'bonus', 'virus', 'princess', 'compass', 'business', 'darkness', 'kindness'],
  T: ['cat', 'boat', 'night', 'light', 'heart', 'fruit', 'plant', 'forest', 'rabbit', 'carrot', 'rocket', 'basket', 'jacket', 'magnet', 'comet', 'planet', 'sunset', 'artist', 'secret', 'velvet', 'elephant', 'restaurant', 'apartment', 'instrument', 'government'],
  U: ['menu', 'tofu', 'guru', 'haiku', 'emu', 'flu', 'juju', 'impromptu', 'bayou', 'caribou', 'tiramisu', 'sudoku', 'kudzu', 'zulu', 'tutu'],
  V: ['improv', 'rev'],
  W: ['snow', 'window', 'shadow', 'rainbow', 'meadow', 'pillow', 'arrow', 'follow', 'yellow', 'sparrow', 'burrow', 'willow', 'swallow', 'scarecrow', 'tomorrow'],
  X: ['fox', 'box', 'six', 'mix', 'wax', 'relax', 'climax', 'prefix', 'matrix', 'phoenix', 'toolbox', 'sandbox'],
  Y: ['sky', 'fly', 'happy', 'sunny', 'honey', 'monkey', 'valley', 'journey', 'mystery', 'butterfly', 'dragonfly', 'firefly', 'library', 'victory', 'melody', 'harmony', 'candy', 'cherry', 'berry', 'puppy', 'discovery', 'treasury'],
  Z: ['jazz', 'buzz', 'quiz', 'fizz', 'topaz', 'waltz', 'blitz', 'quartz', 'chintz', 'spritz', 'glitz', 'blintz', 'ersatz'],
};

export const WORD_BANK = new Set(
  Object.values(WORDS_BY_ENDING).flat().map((word) => word.toUpperCase()),
);

export function isBankWord(word) {
  return WORD_BANK.has(word.toUpperCase());
}

export function findHintWord(lockedLetters, bankedWords) {
  // A hint should spend a letter the bank can afford to lose: prefer the
  // word whose last letter ends the fewest bank words, so banking the hint
  // locks a rare ending (Z, X, Y) instead of a common one (T, N) that
  // would shut many other words out of the round.
  const endingCounts = {};
  for (const [letter, words] of Object.entries(WORDS_BY_ENDING)) {
    endingCounts[letter] = words.length;
  }
  const candidates = [];
  for (const word of WORD_BANK) {
    if (bankedWords.includes(word)) continue;
    if ([...word].some((letter) => lockedLetters.has(letter))) continue;
    candidates.push(word);
  }
  candidates.sort((a, b) =>
    endingCounts[a[a.length - 1]] - endingCounts[b[b.length - 1]] ||
    b.length - a.length ||
    a.localeCompare(b));
  return candidates[0] ?? null;
}
