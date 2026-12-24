[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/lih186452-droid/makefun-stitchlands/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/lih186452-droid/makefun-stitchlands/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

# STITCHLANDS

The world is a torn quilt. Sew it back together.

![A tailor pulls red thread across the King's Road](screenshots/1-cover.jpg)

## How to play

Run `node serve.ts` with Node 22 or newer and open [the island](http://localhost:8080/). The game runs offline without a build step.

Start at the brass eyelets on the King's Road. Hold **Space** until the ring fills. A red cross marks a section you can drive across.

Watch for loose threads blowing across the road. The wind tugs at one torn edge at a time. Its threads grow longer until you draw them back in with a stitch. Once sewn, that stretch stays safe.

## Commissions

- **Mend the King's Road** — Close all nine gaps between Spindle Mill and Buttonbury.
- **The Missing Buttons** — Follow the narrow trails to five gold buttons. Park at the junction and walk up to each one. It counts as soon as you pick it up.
- **Bind the Border** — Look for three more tears near the northwest, eastern and southern edges of the island.

Finish all three to see the whole quilt and earn the **World Mended** stamp. Keep exploring after the camera returns. Progress lasts until you restart or reload.

## Controls

| Input | Action |
| --- | --- |
| WASD or arrows | Ride or walk |
| Hold Space | Sew the nearest tear |
| E | Dismount or climb back on nearby |
| Q | Call the parked tricycle |
| M | Open or close the atlas |
| Click the landscape, minimap or atlas | Set a destination pennant |
| P | Pause and see controls |
| R | Restart from zero |

## Screenshots

The saved Chromium captures predate the wind animation. Each link opens the corresponding scene in the current game. Press a movement key to play from a scene or M to leave the atlas.

1. [Cover](http://localhost:8080/?shot=cover) — Six crosses down, the seventh in progress.
2. [Town](http://localhost:8080/?shot=town) — The fourth button at Buttonbury market.
3. [Falls](http://localhost:8080/?shot=falls) — Crossing the satin river with two border seams bound.
4. [Atlas](http://localhost:8080/?shot=atlas) — The finished quilt.

## Local checks

The initial Node simulation completed nine stitches, five pickups and three seams, triggered victory, recalled the tricycle and remounted. A separate 20-pixel grid search from spawn reached all 12 sewing sites while riding and all 17 objectives on foot.

To check the source and build a local copy of the hand-in, run these commands from the entry directory.

```sh
for file in game/src/*.js; do node --check "$file" || exit 1; done
MAKEFUN_OUTPUT_DIR=/tmp/stitch-out2 node main.ts
wc -l game/src/*.js game/index.html
```
