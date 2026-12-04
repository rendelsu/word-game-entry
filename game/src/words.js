// The word bank of Last-Letter Vault, grouped by each word's last letter.
// Banking a word locks that letter, so the group a word sits in is the
// price of playing it. Every word is 3-12 letters, appears once, and ends
// with its group's letter. Letters J and Q have no group: no common
// English word ends with them. The V group holds only IMPROV and REV,
// which makes V the rarest ending in the bank.
export const WORD_BANK = {
  A: ['BANANA', 'PANDA', 'KOALA', 'PIZZA', 'DRAMA', 'ARENA'],
  B: ['CRAB', 'CLUB', 'LAMB', 'WEB', 'TUB', 'VERB'],
  C: ['MUSIC', 'MAGIC', 'PICNIC', 'GARLIC', 'TRAFFIC', 'ATOMIC'],
  D: ['BREAD', 'CLOUD', 'FIELD', 'GOLD', 'HAND', 'ISLAND'],
  E: ['CASTLE', 'APPLE', 'TABLE', 'BRIDGE', 'ORANGE', 'PUZZLE', 'ADVENTURE'],
  F: ['WOLF', 'LEAF', 'ROOF', 'CHIEF', 'GULF', 'SCARF'],
  G: ['FROG', 'KING', 'RING', 'SONG', 'EGG', 'SPRING'],
  H: ['BEACH', 'FISH', 'LUNCH', 'WATCH', 'BRUSH', 'TOOTH'],
  I: ['KIWI', 'CHILI', 'SAFARI', 'TAXI', 'YETI', 'ALIBI'],
  K: ['BOOK', 'DUCK', 'MILK', 'PARK', 'ROCK', 'DESK'],
  L: ['BALL', 'BELL', 'COAL', 'GIRL', 'PEARL', 'TRAVEL'],
  M: ['DRUM', 'DREAM', 'FARM', 'GYM', 'MUSEUM', 'STORM'],
  N: ['SUN', 'MOON', 'RAIN', 'LION', 'GARDEN', 'BUTTON'],
  O: ['MANGO', 'PIANO', 'PHOTO', 'POTATO', 'TOMATO', 'VOLCANO'],
  P: ['SYRUP', 'CAMP', 'CUP', 'MAP', 'SHEEP', 'SHOP'],
  R: ['RIVER', 'TIGER', 'WATER', 'DOCTOR', 'FLOWER', 'HAMMER'],
  S: ['GLASS', 'GRASS', 'BUS', 'DRESS', 'FOCUS', 'OCTOPUS'],
  T: ['CAT', 'BOAT', 'FRUIT', 'LIGHT', 'NIGHT', 'RABBIT'],
  U: [
    'MENU', 'TOFU', 'HAIKU', 'GURU', 'EMU', 'FLU', 'GNU', 'BAYOU',
    'CARIBOU', 'IMPROMPTU', 'TUTU', 'JUJU', 'ZULU', 'KUDU', 'BANTU',
  ],
  V: ['IMPROV', 'REV'],
  W: ['SNOW', 'WINDOW', 'ARROW', 'GLOW', 'SHADOW', 'YELLOW'],
  X: ['BOX', 'FOX', 'MIX', 'SIX', 'TAX', 'INDEX'],
  Y: ['SKY', 'BABY', 'CANDY', 'HAPPY', 'MONEY', 'VALLEY'],
  Z: [
    'JAZZ', 'BUZZ', 'FIZZ', 'WHIZ', 'QUIZ', 'BLITZ', 'WALTZ', 'TOPAZ',
    'CHINTZ', 'ERSATZ', 'KIBITZ', 'SPRITZ', 'FEZ',
  ],
};

// Every banked word in one flat list, for membership checks.
export const ALL_WORDS = Object.values(WORD_BANK).flat();
