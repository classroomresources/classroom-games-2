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
