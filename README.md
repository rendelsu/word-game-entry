# Last-Letter Vault

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rendelsu/word-game-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rendelsu/word-game-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)

A complete browser word game built for make.fun's "Build a Word Game People Want to Play" bounty: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8

## The twist

Every word you bank locks its last letter forever. Bank CAT and letter T is gone for the rest of the round. Bank 10 words to crack the vault before the 2:30 clock runs out; using a locked letter or repeating a word is a strike, and three strikes trip the alarm. The strategy is choosing endings you can afford to lose.

## Rules and controls

- Type a word of 3+ letters from the word bank, using only unlocked letters.
- Longer words score more (10 points per letter, +20 bonus at 6+ letters); a hint costs 10 points.
- Controls: type on your keyboard or tap the on-screen letters. Enter = bank, Backspace = delete. The Clear and Hint buttons work with mouse or touch.

Run the hand-in program with:

```sh
node main.ts
```

The static game lives in `game/`; open `game/index.html` through any static file server to play it locally.
