[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/lih186452-droid/makefun-stitchlands/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/lih186452-droid/makefun-stitchlands/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

# STITCHLANDS

The world is a torn quilt. Sew it back together.

![A tailor pulls red thread across the King's Road](screenshots/1-cover.jpg)

## How to play

Run `node serve.ts` with Node 22 or newer and open [the island](http://localhost:8080/). The game runs offline without a build step.

Start beside the King's Road with four of nine crosses in place. Hold **Space** until the ring fills. The thread loops, pulls taut and gathers the cloth. You can drive across each finished cross.

## What moves in v2

- **Tear Creep** widens unguarded gaps for up to 60 seconds. Pale cracks pulse along the edges. The countdown gives the time until the nearest growing tear reaches full width. Sewing stops its growth. A full-size gap takes 1.45 seconds to sew, up from 0.85 seconds.
- **World integrity** is the sewn share of total seam length. Each cross protects 110 m. Each open gap adds 110 m plus the growth on both edges. The down arrow shows that at least one gap is growing.
- **Fray-Mites** crawl from the tears toward the nearest cross. Ride within 100 units to scatter one. A bite shakes the cross and breaks your combo. Completed repairs stay safe. Look for the dashed danger ring and the dust from 36 sheep fleeing the rider and open tears.
- **Navigation** uses a compass bearing to a growing tear, pulsing X marks on the minimap and green checks for repaired ground. Finish the road or a border tear to flash the map and earn the Region Secured banner. The clock advances four game minutes per second during exploration. The atlas and pause menu stop time.

## Commissions

- **Mend the King's Road** — Finish the five remaining gaps between Spindle Mill and Buttonbury.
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
| R | Restart with four crosses sewn |

## Screenshots

Each link opens a frozen game state. Press a movement key to play from a scene or M to leave the atlas. The saved v2 previews use Cairo to replay the game's Canvas drawing commands. Browser font metrics and rasterization may differ.

1. [Cover](http://localhost:8080/?shot=cover) — Four crosses down, fifth in progress, three-stitch combo.
2. [Town](http://localhost:8080/?shot=town) — The fourth button at Buttonbury market.
3. [Falls](http://localhost:8080/?shot=falls) — Crossing the satin river with two border seams bound.
4. [Atlas](http://localhost:8080/?shot=atlas) — The finished quilt.

## Local checks

The v2 checks cover growth, atlas pause, sewing, mite bites and shooing, shot states, flock motion and victory. A 20-unit grid search at full creep reaches all eight open sewing sites while riding and all 13 remaining objectives on foot.

To check the source and build a local copy of the hand-in, run these commands from the entry directory.

```sh
for file in game/src/*.js; do node --check "$file" || exit 1; done
node test-v2.mjs
MAKEFUN_OUTPUT_DIR=/tmp/stitch-out2 node main.ts
wc -l game/src/*.js game/index.html
```
