(function (global) {
  'use strict';

  const WORD_BANK = {
    A: ['BANANA', 'KOALA', 'PANDA', 'PIZZA', 'UMBRELLA'],
    B: ['CLUB', 'CRAB', 'ORB', 'WEB'],
    C: ['COMIC', 'MAGIC', 'MUSIC', 'PICNIC'],
    D: ['BIRD', 'CLOUD', 'GOLD', 'WORD'],
    E: ['APPLE', 'CASTLE', 'ORANGE', 'PUZZLE', 'TABLE'],
    F: ['CLIFF', 'LEAF', 'ROOF', 'WOLF'],
    G: ['FROG', 'KING', 'RING', 'SONG'],
    H: ['BEACH', 'FISH', 'LUNCH', 'WATCH'],
    I: ['BIKINI', 'KIWI', 'SAFARI', 'SUSHI', 'TAXI'],
    K: ['BOOK', 'MASK', 'PARK', 'ROCK'],
    L: ['ANGEL', 'HOTEL', 'LEVEL', 'PENCIL'],
    M: ['DREAM', 'MUSEUM', 'PROBLEM', 'STORM'],
    N: ['DRAGON', 'GARDEN', 'LION', 'MOON'],
    O: ['BANJO', 'HERO', 'PHOTO', 'PIANO', 'VOLCANO'],
    P: ['CAMP', 'CUP', 'MAP', 'SHIP'],
    R: ['DOOR', 'RIVER', 'STAR', 'TIGER'],
    S: ['BUS', 'COMPASS', 'FOCUS', 'GLASS'],
    T: ['BOAT', 'CAT', 'FOREST', 'ROCKET'],
    U: [
      'ADIEU', 'BAYOU', 'BUREAU', 'CARIBOU', 'ECU',
      'EMU', 'FLU', 'GNU', 'HAIKU', 'IMPROMPTU',
      'LIEU', 'MENU', 'MILIEU', 'SNAFU', 'TOFU',
    ],
    V: ['IMPROV', 'REV'],
    W: ['ARROW', 'MEADOW', 'SNOW', 'WINDOW'],
    X: ['BOX', 'FOX', 'INDEX', 'SIX'],
    Y: ['CITY', 'HAPPY', 'KEY', 'SKY'],
    Z: [
      'ABUZZ', 'BLITZ', 'BUZZ', 'CHINTZ', 'FIZZ',
      'GLITZ', 'JAZZ', 'KIBITZ', 'QUIZ', 'SPRITZ',
      'TOPAZ', 'WALTZ', 'WHIZ',
    ],
  };

  global.WORD_BANK = WORD_BANK;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WORD_BANK };
  }
})(typeof window !== 'undefined' ? window : globalThis);
