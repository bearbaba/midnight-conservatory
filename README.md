# The Midnight Conservatory

[![make.fun competition](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/bearbaba/midnight-conservatory/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/bearbaba/midnight-conservatory/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

Entered in the make.fun bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

A complete one-room escape game that plays offline in a desktop browser from static files — no network requests, no build step. Open `game/index.html` and click to inspect.

Single self-contained HTML file; no network calls, no API keys, no wallet required.

Locked in a moonlit conservatory, you must open **three locks** before dawn:

1. **The drawer** — something glints where the fern drinks.
2. **The safe** — crank the little planets awake, then read the clue hiding in plain sight: the gardener's numbered stars feed a three-digit keypad.
3. **The steam grate** — a folded rhyme orders three painted valve dials (leaf, sky, ember).

An inventory bar tracks everything you find; the exit door wants a moonstone in its socket and a heavy iron key. Timer, three hints, WebAudio chimes, keyboard shortcuts (1–8 inspect, H hint, Esc close), and a dawn ending with a rank.

Original idea, art (hand-drawn SVG scene), sounds and names. Built for the make.fun "best escape room game" bounty.

## Run

```sh
node serve.ts   # then open http://localhost:8080
# or simply open game/index.html in Chrome
```

`main.ts` (Node 22) hands the game in: it copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` via `vendor/makefun-game.ts`.

## License

MIT — see `LICENSE`.
