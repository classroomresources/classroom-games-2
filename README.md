# classroom-games-2

Game files for [unblockedgamesclassroom.github.io](https://unblockedgamesclassroom.github.io),
batch 2 (started 2026-12-18 when classroom-games approached the ~800 MB target).
Served at `unblockedgamesclassroom.github.io/classroom-games-2/<slug>/`, iframe only.

Same tooling as classroom-games: `migrate.py`, `games-manifest.json`,
`.github/workflows/migrate.yml`, `.nojekyll`. Pages: deploy from `main`, root.
Rules: target <=800 MB per repo, single file <100 MB, never name a repo after a
site path. Play-test every game on its GitHub path before publishing its page.

Daily add 2026-12-18: highway-traffic (14 files, req_7d 339, local crawl
14/14 files 31.9/31.9 MB) + bouncy-basketball (22 files, req_7d 339, local
crawl 16/22 files 9.7/25.7 MB, core Unity files present). Superbike
(req_7d 373) skipped: source race scene reached but player input could not
be verified. Car vs Police / Brawl Stars / Spaceflight Simulator skipped:
crawler captures almost none of their files. Live GitHub play-test decides
publishing.
Update 2026-12-18: highway-traffic GitHub copy is domain-locked ("Invalid
domain" on SELECT MODE, driving never starts on github.io) so it will NOT be
published. Replaced by wave-rider (7 files, req_7d 340, local crawl 7/7
files 71.1/71.1 MB). Live GitHub play-test decides publishing.

Daily add 2026-12-19 candidates: sandbox (req_7d 335) + traffic-jam-3d (316) + oops-no-brakes (315) + 8-ball-pool (279 backup). Escape Road 3/Bus Simulator/Search for the Needle skipped today: 100MB+ total size. Live GitHub play-test decides which 2 publish.
Update 2026-12-19: sandbox stalled at full loading bar, oops-no-brakes black screen, 8-ball-pool Ruffle wasm chunk missing — none published. Traffic Jam 3D play-verified to cockpit gameplay. Next candidates added: boat-racing (284), chicken-royale (279), bloxorz (270), madalin-stunt-cars-2 (267).

Daily add 2026-12-20 candidates: super-star-car (req_7d 366) +
top-speed-3d (351) + rocket-soccer-derby (257) + 2-minute-football (251) +
burrito-bison-3 (250) + raccoon-racing (250). Higher-demand skips: horror
(five-nights/granny/amanda/murder), known stalls (temple-run-2/spelunky/
real-car-driving/sandbox/oops-no-brakes/8-ball-pool/boat-racing/
chicken-royale/madalin-stunt-cars-2/highway-traffic domain-locked),
crawler-poor (car-vs-police/brawl-stars/spaceflight), 100MB+ totals
(drift-hunters/minecraft-1-21/escape-road-3/bus-simulator etc.),
gambling/adult/obscure (dice-a-million/push-your-luck/bitlife/
windows-11-simulator/9007199254740992), red-vs-blue-4 shooter.
Live GitHub play-test decides which 2 publish.
Update 2026-12-20: top-speed-3d + rocket-soccer-derby play-verified to
gameplay on GitHub and published (catalog 112). super-star-car blank
white page, 2-minute-football stalled at 0%, burrito-bison-3 belt-splash
stall, raccoon-racing Ruffle wasm missing - none published.

Daily add 2026-12-21 candidates: funny-puzzles (req_7d 244) +
real-pool-3d (240) + basketball-legends (234) + stunt-dirt-bike (225) +
super-liquid-soccer (223) + bloons-td-5 (223). Higher-demand skips:
horror/gambling/obscure, known stalls/domain-locked/crawler-poor,
100MB+ totals, shooter/crime/simulator wrappers, slope-plus duplicate.
Live GitHub play-test decides which 2 publish.
Update 2026-12-21: super-liquid-soccer play-verified to gameplay.
funny-puzzles Unity gzip parse error, real-pool-3d splash stall,
basketball-legends/stunt-dirt-bike/bloons-td-5 Ruffle wasm missing -
none published. Next candidates: red-ball (222), car-ball-3d (221),
escape-road (221), golf-orbit (215), mx-offroad-mountain-bike (211),
scrap-metal-3 (204).
Update 2026-12-21: super-liquid-soccer + scrap-metal-3 play-verified
to gameplay and published (catalog 114). Round 2 stalls: red-ball
Ruffle wasm, car-ball-3d splash, escape-road input unresponsive,
golf-orbit Unity gzip, mx-offroad-mountain-bike loading stall.
