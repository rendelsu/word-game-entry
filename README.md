# Last-Letter Vault

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rendelsu/word-game-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rendelsu/word-game-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=rkkz4bh8)

Last-Letter Vault is a fast word game built for make.fun. Bank ten words in two and a half minutes, but every word you bank locks its final letter for the rest of the round.

## How to play

- Type a word from the vault bank and press Enter.
- The word's final letter locks. Later words ending in that letter cost a strike.
- Three strikes trip the alarm. Unknown words and words under three letters are rejected without a strike.
- Hints choose the rarest ending letter still available, then the longest matching word. A successful hint costs ten points.

## Word bank

Words are grouped by final letter. The bank highlights the tightest endings: U has 15 words, Z has 13 words, and V has only IMPROV and REV, making IMPROV the opening hint.

## Screenshot presets

- `game/index.html` shows the How to play start screen.
- `game/index.html?shot=play` banks four words and places CASTLE in the input.
- `game/index.html?shot=strike` shows one strike with FROG in the input.
- `game/index.html?shot=end` shows VAULT CRACKED! with score 568 and ten banked words.

## Run record

The entry program writes `dossier.json` describing the game rules, word-bank highlights, round settings, and screenshot presets.
