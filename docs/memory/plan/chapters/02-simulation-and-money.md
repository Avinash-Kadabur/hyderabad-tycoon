# Chapter 2: Simulation and money

> Part of the game plan, chapter 2 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by two critics and fact-checked against official sources. Status: draft for the owner to review.

This chapter turns chapter 1's game into numbers and rules: how the city "thinks", how money moves, and how we check that the fortune ladder works. Chapter 7 decides how the code is organised. This chapter gives the rules and their order.

Words used below:
- **Simulation (sim):** the part of the game that works out what happens. It draws nothing.
- **Number map:** a grid with one number per tile, such as "how polluted is this tile". A colour map is a number map painted on screen.
- **Step (tick):** one small slice of simulation work. The game runs 10 a second.
- **Breadth-first search (BFS):** finding every road tile within N steps of a building by spreading out one step at a time, like a ripple.
- **Seed:** a starting number for the dice, so the same seed always gives the same rolls.
- **Payback time:** how many game months a business takes to earn back its price, after business tax.
- **Catchment:** the area a stop or shop draws people from.
- **Run-off:** rain that runs over the ground instead of soaking in. **Outfall:** where a drain empties into a lake or the river.
- **Flow field:** a map that tells every road tile which way leads to the nearest job, shop or exit.
- **Command queue:** a list of the player's actions, each applied at the start of the next step.
- **Headless:** run with no screen, as inside a test.

## 1. The plain picture

The city is a stack of number maps on the 64×64 grid: who lives where, where power reaches, how busy each road is, how pleasant each street feels and how deep the rainwater stands. Each map is updated a small slice at a time, so no moment is heavy and a cheap phone never stutters. Homes are counts, not little people ("this home holds 12 people"). A few cute walkers, autos and buses are drawn where the maps say the city is busy (chapter 4), so what you see matches the numbers. Once a game month (60 seconds) everything is added up: taxes, upkeep, profits, upgrades, happiness and the "what needs fixing" card.

The classic SimCity worked this way: its open version, Micropolis, scans one eighth of the map per phase of a 16-phase cycle. We borrow its ideas, never its code or name. The code is GPL-licensed, so copying it would put our whole game under that licence, and "Micropolis" is now a trademark.

**What the first loop needs.** Chapter 1's first complete loop ends at the mall and uses only the Mohalla, Village and Town tiers. So this chapter tags every system. Chapter 9 orders the work.

| First loop (build first) | Later (with its own step) |
|---|---|
| Clock and tick, number maps, demand and growth, power and water, schools, clinics and police, happiness, your businesses and payday, fix card, lakes, waterlogging and floods, tourists from Charminar and Golconda, a simple traffic count, simple city buses (one mode, no route editing; chapter 9 settled this) | Bus line editing, express buses, MMTS, trams, Metro, airport, fires, hospital, college, stadium, a separate crime map (police coverage stands in for crime at first), a separate noise map (folded into pollution at first) |

## 2. The clock and the tick

**The plain version.** At normal speed the simulation takes 10 steps a second. A game day is 2 seconds (20 steps), so a 30-day month is 60 seconds, as in chapter 1. Each step of the day does one fixed job, such as "check a tenth of the empty lots". Fast-forward runs more steps a second; it never makes one step do more work. When you build something, the power, water and service maps update at once, even while paused, so the homes turn blue the moment you place a tank. Roads and city services (tanks, power, parks, schools and the rest) have no build timer, so they work at once, even while paused. Things that do have one (growing zones, your businesses, stations and landmarks) wait as plots while paused and start when you unpause (chapters 1 and 7).

| When | What updates |
|---|---|
| Every frame | Drawing only: movers, animations, tints. They read the maps and change nothing. |
| After every confirmed action (also when paused) | Road networks, power and water, service and need coverage, previews, goals, tiers and unlocks |
| Every game day (2 s) | Demand and growth; happiness and upgrades for a thirtieth of the lots; rain and floods; business visits; goals and tiers; fix-card scores |
| Every game week (7 days, 14 s) | Traffic, pollution and pleasantness, each rebuilt a slice a day |
| Every game month (60 s) | Payday, lakes, salary, interest, value ageing, the jam count |

**Speeds:** pause runs no steps, but you can still build, preview and undo. ×1, ×2 and ×3 run 10, 20 and 30 steps a second, and build timers speed up with them. If the phone falls behind, the game runs slower for a moment instead of catching up in a burst.

**Same start, same city.** Every dice roll comes from one seeded random stream, saved with the city, so the same map and actions give the same city on every phone. Looks never use the rules' dice. Looks that must survive a reload, such as which windows light up, come from a hash of the city's seed and the tile; short-lived ones, such as where an auto drives, may use plain randomness (chapter 7). So looks can never change the outcome. Player actions go through a queue stamped with the step number, so a replay applies them at exactly the same moment.

**Tiers never go down.** Tiers, unlocks and history chapters use the highest population ever reached. Homes being repaired after a fire still count.

### For the builder

- `src/sim/tick.ts`: `STEPS_PER_DAY = 20`, `DAYS_PER_MONTH = 30`. The sim has no clock: the accumulator is chapter 7's `src/host/clock.ts` (`TICK_MS = 100`), which caps simulation time at 0.25 s a frame (chapter 1), so **at most 3 steps a frame**; the rest is dropped, not banked.
- **Commands.** The main thread never changes simulation state directly. Every action is one of chapter 7's commands, such as `{ t: 'build', tool, tiles }` or `{ t: 'placeBusiness', defId, x, y, facing }`, pushed to a queue and applied at the start of the next step, or at once when paused (still through the queue). Replays and tests log each as `{ tick, seq, cmd }`. `preview(state, cmd)` stays synchronous and changes nothing; `apply(state, cmd, out)` carries the command out, writes events and returns an undo record. The bot, the replay test, undo and any later Worker all use this queue. Undo (`{ t: 'undo' }`) plays the undo record back with a full refund. It is refused once a payday has counted the thing, which matches chapter 1's "undo anything since the last payday". Later effects stay: homes left without a road get "not connected".
- After each applied command, recompute every affected network and coverage map (each BFS is about 4,096 cells: roughly 2 to 6 ms for all of them on a cheap phone, once per action).
- `step(state)` runs `DAY_SLOTS[tick % 20]`. Slots: 0 demand and daily growth budgets; 1–10 growth for empty lots with `i % 10 === slot − 1`; 11 happiness, then upgrade or decline, for lots with `i % 30 === dayOfMonth`; 12 rain and floods; 13 traffic slice; 14 pollution slice; 15 pleasantness slice; 16 business visits; 17 goals, tiers, unlocks and fix-card scores; 18 festivals and (from Town) fires; 19 spare. Payday runs in the last step of day 30.
- Weeks count from a global `dayCount` (`dayCount % 7`), not from the day of the month.
- Keep step 1's mulberry32, but make `createRng` return `{ next(), state }` so it can be saved. One stream, `rngSim`, for the rules. Looks use `lookHash(seed, tile, salt)`, a pure function that needs no saved state (chapter 7).
- **Banned in sim code:** `Math.random`, `sin`, `cos`, `tan`, `atan2`, `hypot`, `pow`, `**`, `exp`, `log`. Their results can differ between phones. Use squared integer distances, and build cost tables by repeated multiplication. Loop over arrays by index, never over object keys.
- People, jobs, rupees and map values are whole numbers. Each money line is rounded once (chapter 1).
- **A save can happen at any step boundary** (chapter 7 saves after actions, at payday and when the page hides). On top of chapter 1's save list, a save holds: `tick` and `dayCount`, the random stream's state, the command queue, the day's remaining growth budgets, `missingMonths`, `rollsLost`, flood depth, lake fill and cleanliness, pollution and pleasantness, the live traffic map plus its half-built copy and cursor, fire repair timers, problem ages, `profitHistory[3]` and `highestPopulation`. Networks and coverage are rebuilt on load, because they are always fully up to date. That is about 150 to 200 KB, which is fine for IndexedDB (chapter 7).

## 3. The number maps

**The plain version.** The city keeps about 20 grids of numbers. Each one says one thing about every tile: is there power here, how busy is this road, how deep is the water. The simulation reads them to decide what grows and what people feel. The colour maps paint exactly these numbers, so what the colour map shows is what the game uses. A road-distance service area is never drawn as a circle.

| Map | What it says | Updated | Read by |
|---|---|---|---|
| Tile layers | Kind, level, owner and building on each tile | When you build | Everything |
| Height | How high the ground is (invisible: the map looks flat, as chapter 3 decided) | Once, when the city is made | Floods, low-ground warnings |
| Road networks | Which connected road group a tile belongs to | After each action | Power and water pools, "not connected" |
| Power, water | None, short or OK | After each action | Basics need, growth, colour maps |
| Need coverage (5) | How well Basics-shop, Food, Services, Leisure and Transport reach a tile | After each action | Upgrades, happiness, colour maps |
| Service coverage (5) | School, clinic, hospital, police and fire: strength and nearest building | After each action | Services need, crime, fires |
| Traffic | Commuters a day on each road tile, and how full it is | Weekly | Jams, noise, movers, transit |
| Pollution | Smoke and noise (one map in the first loop) | Weekly | Happiness, pleasantness, lakes |
| Crime (later) | Density and unhappiness minus police | Monthly | Happiness, business income |
| Pleasantness | 0 to 100: chapter 3's tired, normal and lovely bands | Weekly | Art bands, upgrades, premium prices |
| Happiness | 0 to 100 on each home | Daily, a thirtieth at a time | Upgrades, salary, businesses, fix card |
| Flood depth | Standing water in cm | Daily while water stands | Roads, puddles (chapter 3), happiness |

Lakes and drainage blocks are small records, not grids (section 7).

### For the builder

- `src/sim/maps.ts` allocates every layer once. Index `y * 64 + x`, as in step 1. Pollution, noise and crime use 2×2 blocks (32×32): `(y >> 1) * 32 + (x >> 1)`.
- Types: tile kind, level and owner `Uint8Array`; building id, network label and nearest-service id `Uint16Array`; **traffic `Uint32Array`** (a busy highway passes 65,535 commuters a day); jam percentage, coverage, pollution, pleasantness, happiness and flood depth `Uint8Array`. **Every write to a `Uint8` map goes through `clamp255()`**: a test pours 300 cm into a dip and reads 255, not 44.
- Flow fields: 5 `Int8Array` direction maps (shop jobs, office jobs, factory jobs, highway exit, landmarks).
- Each map has a `version` counter; the renderer redraws a colour map only when it changes.
- Everything together is about 200 KB.
- Test each builder on small text maps, like step 1's `cityFrom()`.

## 4. Demand and growth

**The plain version.** People move in when there are jobs. Shops open when there are shoppers. IT firms come when there are educated workers. Half of all residents work. Some jobs are outside the city, reached by the highway, so a small mohalla can grow before it has many jobs of its own. Without schools, IT firms stay small and the city stalls before Town tier, so the school has a clear job.

| Bar | What the city wants | Bar (−100 to +100) |
|---|---|---|
| Homes | Jobs that exist: grown shop, office and factory jobs, plus outside jobs (100, plus a quarter of workers, plus 500 per MMTS station) | 100 × (jobs − workers) ÷ max(workers, 50) |
| Shops | Shop jobs: 12 for highway travellers + residents ÷ 8 + office jobs ÷ 20 + tourists a month ÷ 20 | 100 × (wanted − have) ÷ max(have, 10) |
| IT offices | Office jobs: 30 + 55% of workers × education (the share of homes a school covers, at least 0.3), + 1,000 once the Cyber Quad stands (chapter 8) | same |
| Factories (Town) | Factory jobs: 30% of workers | same |

- Home tax moves the homes bar: −3 per point above 10%, +2 per point below. Business tax moves the other three bars the same way. City happiness above 60 adds half a point per point to the homes bar.
- **Why the city keeps growing:** before Town, jobs per worker come to 0.5 + 0.55 × education, plus a fixed 142. With schools everywhere that is just over one job per worker, so homes keep wanting to grow (the bar is about +19 at 2,000 people). With schools covering only 60% of homes, growth stops near 1,700 people, short of Town's 2,000. Factories at Town add plenty of jobs.

**Growth.** Each day, each bar becomes a **growth budget**: how many lots may grow that day. For homes, that is the job gap × 2 ÷ 5 (people per level-1 home); for shops, the gap ÷ 3; for offices, ÷ 6; for factories, ÷ 15. It is at least 1 while the bar is above zero and at most 12 a day. Empty lots are then checked in a seeded random order until the budget runs out. A lot grows if it touches a road, its network has power that isn't short, and its bar is above zero. Its chance is 25% plus half the bar. A lot that has lost two rolls wins the third. Its first check comes a day after painting, and the build animation takes a second, so every lot appears **3 to 7 seconds** after painting, inside chapter 1's 3 to 8.

**Chapter 1's first minutes, checked.** At 1:00, 8 homes are painted. Jobs are the 100 outside jobs, so the homes bar is at +100 and all 8 grow (40 people). At 1:30, shops want 12 + 40 ÷ 8 = 17 jobs. The budget is 6 lots, so all 4 painted shop tiles grow (12 jobs). The shop bar then sits at +42, so the shops never decline.

**Upgrades** are checked once a month per lot, each lot on its own day, so the city never flips all at once. Homes use chapter 1's need groups. Shops, offices and factories:

| Zone | Level 2 needs | Level 3 needs |
|---|---|---|
| Shops | Basics; 150 residents within 6 tiles | Transport; 600 residents within 6 tiles; pleasantness 50 |
| IT offices | Basics; Services | Transport; Leisure; pleasantness 50 |
| Factories | Basics; a power station on its network | – (2 levels) |

- **Gold homes** meet all five need groups at any level: +10% tax and +3 happiness (chapter 1's gold bonus).
- **Decline is slow and fair.** A building drops one level after 3 months in a row of happiness under 35, or of missing a need group that its level requires. A level-1 lot empties after 3 months with its bar under −30. **Flood and waterlogging penalties are left out of the decline check**, so one flood can never cost a level. A power shortage blocks growth and upgrades and costs happiness, but it never counts as a missing need, so a short network never drops a whole city a level.
- **Merged lots** (chapter 3's question) come later: four level-3 lots in a square may become one 2×2 tower with the same people per tile, so balance doesn't change.

| Per tile | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|
| Homes (people) | 5 | 12 | 40 | 100 |
| Shops (jobs) | 3 | 10 | 30 | – |
| IT offices (jobs) | 6 | 25 | 80 | – |
| Factories (jobs) | 15 | 40 | – | – |

**Chapter 1's capacity check: not quite.** Step 1's map (seed 1591) has 276 water tiles (river 148, lakes 98 and 30), 266 tree tiles and 58 boulder tiles. Only 3,496 tiles are open grass. Trees can be built over (step 1 already lets you zone on them). We keep the boulders, because they are chapter 3's Deccan scenery and they add pleasantness. That leaves 3,762 usable tiles. Take away about 60 for lake monsoon edges, 1,250 for roads (a third) and 1,150 for shops, offices, factories, services, parks, landmarks, your businesses, the airport and rail. That leaves about **1,300 home tiles**. A realistic end mix (15% level 1, 30% level 2, 25% level 3, 30% level 4) averages 44.4 people a tile: about **57,700 people**, short of Mahanagar's 60,000. Jobs fit: about 28,900 workers, 7,300 outside jobs and room for about 24,000 city jobs. Decision 1 (section 13) asks you how to close the gap.

### For the builder

- `src/sim/demand.ts`: `computeDemand(state)` returns four bars and four daily budgets. `src/sim/growth.ts`: `checkLot(state, i)`, `checkUpgrade(state, i)`. Data in `src/data/zones.ts`: `{ zone, level, people | jobs, powerUnits, waterUnits, needs }`.
- A `Uint8Array missingMonths` per lot holds the 3-month grace, and `rollsLost` holds the growth floor.
- Unit tests: "8 home tiles and 4 shop tiles all grow and survive 6 months"; "200 zoned lots with demand for 10 grow about 10"; "a flooded home at 45 happiness doesn't lose a level".

## 5. Services and utilities

**The plain version.** Roads carry power and water, as chapter 1 promised. Each power source or tank feeds the road network it touches, up to its capacity. Schools, clinics, police and fire stations serve homes along their roads, up to a distance and a number of people. When too many people depend on one building, the homes nearest to it are still served, and the farthest ones are told "overcrowded school". Nothing fails all at once.

| Building | Opens | Price | Upkeep a month | Reach | Capacity |
|---|---|---|---|---|---|
| Substation (by the highway) | Start | – | ₹1,000 | Its network | 500 power units |
| Gas power station, 2×2 | Village | ₹8 lakh | ₹25,000 | Its network | 3,000 units; pollution 60 at the source, −15 a tile |
| Lakeside water tank (within 2 tiles of water) | Start | ₹50,000 | ₹1,000 | Its network | 800 water units; half if its lake is under 25% |
| Borewell tank (anywhere) | Start | ₹30,000 | ₹800 | Its network | 250; half in April and May |
| Twin reservoirs (history chapter 3) | Town | ₹30 lakh | ₹40,000 | Whole city | 20,000 units |
| School, 2×2 | Village | ₹1.5 lakh | ₹12,000 | 10 road tiles | 400 pupils (serves 2,000 residents) |
| Clinic | Village | ₹1 lakh | ₹10,000 | 8 road tiles | 1,500 residents |
| Police post | Village | ₹80,000 | ₹6,000 | 8 road tiles | 2,000 residents |
| Fire station, 2×2 | Town | ₹3 lakh | ₹15,000 | 12 road tiles | 5,000 residents |
| Hospital, 3×3 (also a clinic) | City | ₹20 lakh | ₹80,000 | 20 road tiles | 15,000 residents |
| College, 3×3 | City | ₹50 lakh | ₹1.5 lakh | 20 road tiles | 10,000 residents; education ×1.2 for offices in reach |
| Sewage plant, 2×2 | City | ₹1 crore | ₹2 lakh | Its network | Stops sewage reaching lakes from 30,000 residents |
| Storm drain (under a road) | With the Rain map, in the May before the first monsoon at Village tier (about minute 17), or at once if Village comes during one (chapter 9) | ₹3,000 a tile + ₹20,000 outfall | ₹30 a tile | Must connect to a lake or river outfall | See section 7; trunk drains at City |
| Park | Start | ₹15,000 | ₹300 | Leisure within 6 tiles | – |
| Wetland park (on a lake edge) | Village | ₹1 lakh | ₹1,000 | Leisure within 6 tiles | +2 lake cleanliness a month |
| Lake promenade (on shore and lake-edge tiles) | Start | ₹20,000 a tile | ₹300 a tile | Leisure within 6 tiles | A park; Bathukamma's helper (section 7) |
| Immersion pond, 2×2 (on a lake edge or near a lake) | Year 3 (Ganesh immersion) | ₹1 lakh | ₹1,000 | Leisure within 6 tiles | A park; Ganesh immersion's helper (section 7) |
| Small heritage pieces (chapter 8): clock tower in its park, Parade Ground, tamarind tree, boat jetty | With their history chapter | ₹1 lakh each; Parade Ground ₹2 lakh | ₹1,000 | Leisure within 6 tiles | Count as parks and are protected; the jetty adds tourist appeal 50; the reservoir dams come with the twin reservoirs |

- **Basics** needs a zoned shop within 6 road tiles, plus power and water.
- **Power units:** homes 1, 2, 4 and 8 by level; shops 1, 3 and 8; offices 2, 6 and 16; factories 6 and 12; services and your businesses 1 to 20. **Water units:** people plus half the jobs. With these, the substation is close to full at about 1,100 to 1,300 people, around minute 45: chapter 1's "substation full".
- **Wages rise with the city.** From Town, all service upkeep and your businesses' staff costs are ×1.25; from City ×1.5; Big City ×1.75; Mahanagar ×2.
- **City budget below zero for 3 months:** every service works at half capacity (chapter 1).

| Missing | What happens (gently) |
|---|---|
| Power | The network shares the shortfall. Only the homes farthest from the source go short, and only enough of them to cover it. They can't grow or upgrade and lose 10 happiness. The card says "Power short by 70 units: 18 homes at the far end". Nothing goes dark at random. |
| Water | New homes manage for 3 months ("we brought water cans"), then lose 15 happiness. Homes zoned at 1:00 run out of grace at the 4:00 payday. The card, which refreshes at mid-month, shows "8 homes have no water" at about 4:30, as in chapter 1. |
| School or clinic | No level 3; −5 happiness each for level-2 and higher homes; without schools, IT demand falls. |
| Police | Crime rises: up to −10 happiness, and businesses in high-crime blocks earn up to 20% less. |
| Fire station (Town on) | After 6 game months of grace from when the fire station unlocks, with an advisor task and a fix-card heads-up first (chapter 9), fires can start: 0.2% per building a month, or 0.02% with fire cover. The building is "being repaired" for a month (no tax, residents still counted for tiers), then reopens at the same level. Nothing is destroyed. Religious sites and landmarks never catch fire. |

### For the builder

- `src/sim/networks.ts`: label networks by BFS, then sum supply and demand per network. A lot belongs to a network if one of its 4 neighbours is a road on it. Ration a shortfall by road distance, farthest first.
- `src/sim/coverage.ts`: one multi-source BFS per service type, recording distance and nearest building. `strength = 255 × (1 − dist ÷ (2 × reach))` for `dist ≤ reach`, so the last tile gets 128 and counts. Then each building serves homes in order of distance until its capacity runs out; the rest get strength 0 and the "overcrowded" problem. A need counts as met at 128. Straight-line groups (Food, Leisure, Transport) stamp a disc using squared integer distance. Data in `src/data/services.ts`.
- `previewCoverage(state, def, tile): Uint8Array` uses the same code, so the build preview equals what the building will really do.
- Tests: "short by 1 unit makes exactly the farthest home short"; "a school at twice its capacity still serves its nearest 2,000 residents".

## 6. Traffic and transport

**The plain version.** We never move every car. Once a game week, each home sends its workers along the shortest roads to jobs, its shoppers to the nearest shops, and tourists head for landmarks. Each road tile counts how many pass. A tile carrying more than it can hold is **jammed**. Office workers travel to the office district and factory workers to the factories, so an IT corridor really does fill its roads. Buses, trains, trams and the Metro take commuters off the roads before they are counted, which is how they fix traffic.

1. Five flow fields (one BFS each) point every road tile towards the nearest shop jobs, office jobs, factory jobs, the highway exit and landmarks.
2. Each home's workers (half its people, minus transit riders) split by the city's job mix: shop, office, factory or outside jobs. Each group follows its field for up to 40 steps, adding itself to every tile it passes, and fills the job tiles it reaches. Workers who find those jobs full take a second pass that skips full job tiles (two passes at most). Shoppers (a fifth of residents) go to the nearest shops, up to 12 steps.
3. Highway through-traffic is 2,000 a day at the start and 1,000 more at each tier. Out-of-town workers use the highway too, so its entrance gets busy at City tier and can jam at Big City, until MMTS stations take out-of-town workers off it or the ring road arrives.

| Road | Price a tile | Upkeep | Capacity (commuters a day) |
|---|---|---|---|
| Lane (step 1's road) | ₹2,000 | ₹50 | 250 |
| Main road (Village) | ₹6,000 | ₹120 | 750 |
| Highway (on the map from the start) | – | ₹200 | 8,000 |
| Flyover (Big City) | ₹40,000 | ₹400 | 1,200, over a junction |
| Ring road (Mahanagar) | ₹10,000 | ₹300 | 8,000; takes half the through-traffic |
| Bridge (history chapter 1) | ₹50,000 | ₹500 | As its road type |

**Busy** is 70% to 99% of capacity; **jammed** is 100% or more. Waterlogged tiles have half capacity, and flooded tiles close, so trips route round them. **"20 or more road tiles jammed for 3 months"** (chapter 1's Metro rung) means the jam count from the latest finished weekly traffic map was 20 or more at each of the last three paydays. **One change to chapter 1:** a mayor who builds good roads might never reach 20 jams and would be locked out of the Metro. So the rung also accepts 40 or more busy tiles for 3 months. Movers (chapter 4) appear in proportion to the load on visible tiles.

**Who rides.** Every stop and station has a **4-tile catchment**, as chapter 1's Transport need says. Tram stops count for Transport too, which is an addition to chapter 1. A worker rides only if **both** ends of the trip are served: the home is within 4 tiles of a stop, and the job they are heading to is within 4 tiles of another stop on the same line.

**Riders from a home = its workers whose job lies near the same line × mode choice**, capped by the line's capacity. Riders are taken off every road tile of their trip. An **auto stand** (₹10,000, upkeep ₹200, from Town) next to a stop or station lets it reach 1 tile further (chapter 8): its catchment becomes 5 tiles, for riders and for the Transport need. Only one stand per stop counts.

**Mode choice** = base (bus 0.25, express bus 0.3, tram 0.35, MMTS 0.4, Metro 0.6) × fare (cheap ×1.2, normal ×1, premium ×0.75) × jams (1 + half last week's jam ratio along the trip, at most ×1.5) × wealth (level-4 homes ×0.7), at most 0.9. MMTS trains share track with goods and express trains, so their choice is ×0.7. "Riders a month" means people who ride regularly that month, matching chapter 1's goals.

| Mode | Owner | Opens | What you build | Each vehicle |
|---|---|---|---|---|
| City bus | City | Town | Depot ₹5 lakh; stop ₹20,000 | ₹12 lakh |
| MMTS-style train | City | City | Station ₹40 lakh on the edge-to-edge rail line | Leased |
| Tram | You | ₹5 crore | Depot ₹50 lakh; track ₹30,000 a tile; stop ₹2 lakh | ₹30 lakh |
| Express bus | You | ₹5 crore (instead of trams) | Depot ₹40 lakh; stop ₹1 lakh | ₹20 lakh |
| Elevated Metro | You | ₹10 crore | Rights ₹1 crore; deck ₹2 lakh a tile; station ₹25 lakh | ₹50 lakh |
| Underground Metro | You | Big City | Deck ₹6 lakh a tile; station ₹75 lakh | ₹50 lakh |

| Mode | Riders per vehicle | Running cost a month | Fare per regular rider a month |
|---|---|---|---|
| City bus | 400 | ₹40,000 | ₹200 (to the city) |
| MMTS | 1,500 | ₹2 lakh | ₹300 (to the city); each station adds 500 outside jobs |
| Tram | 600 | ₹60,000 | ₹700 |
| Express bus | 500 | ₹50,000 | ₹500 |
| Metro | 2,000 | ₹1.5 lakh | ₹600 + ₹50 per tile of average trip |

**Heritage views.** The elevated deck can't pass within 2 tiles (diagonals included) of a heritage monument: Charminar, Golconda, the Qutb Shahi Tombs, Chowmahalla and the High Court. Underground sections can (chapter 8). The line preview marks the blocked tiles.

A starter Metro line (8 tiles, 4 stations, 2 trains) costs ₹1 crore + ₹16 lakh + ₹1 crore + ₹1 crore = **₹3.16 crore**. On a jammed corridor at Big City size it carries about 1,900 regular riders at about ₹800 each: ₹15.2 lakh, minus ₹3 lakh running costs, is about ₹12 lakh a month. That pays back in about 26 months before tax (29 after). All transport numbers are first guesses for the bot to tune when that step is built (chapter 9).

### For the builder

- `src/sim/traffic.ts`: on week-day 0, build the flow fields and clear a **back buffer**. On days 1 to 6, walk a sixth of the homes into the back buffer. At the end of day 6, swap it with the live map, so nothing reads a half-built map. Pollution and pleasantness slices rebuild whole rows at a time, so they don't need a back buffer.
- A home that can't reach any job within 40 steps gets the "can't reach jobs" problem.
- `src/sim/transit.ts`: `Line { id, mode, owner, stations, vehicles, fare }`. Riders are worked out during the walk, once each group's job tile is known. Mode choice reads **last week's** jam map, so riders and jams don't depend on each other in the same pass.
- Bot check: on seed 1591's scripted city, a Metro along the worst corridor cuts its jammed tiles by 30% or more (chapter 1's goal 19).

## 7. Monsoon and water (feature 9)

**The plain version.** Rain falls mostly from June to October and runs downhill into the lakes and the Musi. Lakes fill in the monsoon and drop through the dry months as tanks draw water and the sun dries them, so a low lake in May means thin water. On a heavy-rain day, water gathers in the city's few **hollows**: low spots the land drains slowly. Without drains, the streets there get waterlogged, and from Town tier they can flood. Clean lakes make people happy and host Bathukamma. Floods are a nuisance you fix with drains. No home is destroyed, nobody is hurt, and religious sites and landmarks always stay dry.

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Rain (mm) | 8 | 9 | 17 | 30 | 34 | 110 | 158 | 205 | 147 | 119 | 21 | 4 |
| Chance of a heavy-rain day that month | – | – | – | – | – | 25% | 35% | 40% | 35% | 10% | – | – |

The year totals 862 mm, the official long-term average for Hyderabad airport, and August is the wettest month. October really is wet. To keep chapter 1's "light rain into October", its rain falls mostly on ordinary days, with only a 10% chance of a heavy one.

- **How a month's rain falls.** At most one heavy day a month (two in July and August from City tier), drawn from `rngSim`. Ordinary days share the month's rain evenly and never leave standing water. A heavy day comes on top of the month's total.
- **Year 1:** rain ×0.4, no heavy days, nothing floods. Lakes start at 70%, dip to about 45% in May and are about 95% full by October, so you watch them shrink and refill.
- **Village tier:** heavy days of 60 to 100 mm, and standing water is capped at 29 cm: waterlogging only.
- **Town tier on:** heavy days of 80 to 140 mm, so floods are possible.
- **History chapter 3:** one scripted 250 mm day in the first August at least 3 game months after the chapter opens, announced ahead (chapter 8 sets when), with chapter 8's star "keep 3 out of 4 homes dry" ("no flooded homes" becomes a badge for any later heavy monsoon). It is just above Hyderabad's highest official 24-hour rainfall, 241.5 mm on 24 August 2000. Chapter 8 writes the story.

**Lakes.**
- Each lake's **full-tank area** is its step-1 water tiles plus a 1-tile monsoon edge, ranked by height. The wet share matches the lake's fill. At 100% the edge is under water; below about 70% the outer tiles show chapter 3's cracked lake bed. The edge takes only parks (the wetland park among them), the lake promenade and the immersion pond, never zones, so no home is ever in the lake.
- **Fill each month,** in percentage points: + rain (mm) × the lake's `fillPerMm` (set when the map is made, from its catchment, so that a normal monsoon refills it), with any overflow passing on to the river; − evaporation (4 points a month from November to February, 7 from March to May, none from June to October); − 0.3 points per 100 people its tanks serve. A Town of 2,000 on one lake ends May near 40%. Twice that drains it under 25% by April, and its lakeside tanks halve. The twin reservoirs fix that.
- **Cleanliness (0 to 100) each month:** +2 (+4 in the monsoon); − pollution reaching the shore; − 1 per 500 residents draining in, until the City-tier sewage plant; +2 with a wetland park. A clean-up (a gift or a city project, ₹2 lakh per 50 lake tiles) adds 30.
- **Festivals at the lake are treated alike, and never harm it** (chapter 8). Two festivals are held at lakes: Ganesh immersion (September) and Bathukamma (October). Each has a helper: an immersion pond for Ganesh immersion, the lake promenade for Bathukamma. With its helper within 6 tiles, the lake gets chapter 8's "sparkling lake" bonus that month (+5 cleanliness), the same for both. Without it, nothing gets worse. Chapter 8 owns the wording.
- **Clean (70 or more):** Leisure within 6 tiles, a clear-blue tint and birds. Like every festival's, Bathukamma's boost doesn't depend on the lake (chapter 8). **Murky (under 40):** no Leisure, and −5 pleasantness nearby.

**Heavy-rain days.**
1. When the city is made, the map is cut into 256 blocks of 4×4 tiles. A short standard method called Priority-Flood gives each block a downhill neighbour, ending at a lake, the river or the map edge. It also finds the **hollows**: blocks that sit in a dip. The height generator makes 6 to 12 of them, some on good building land.
2. Each block makes run-off: rain (mm) × its tiles' run-off share (roads and buildings 0.9, grass 0.35, parks and trees 0.2) × tiles. The unit is "mm-tiles".
3. Blocks pass water downhill, highest first. Ordinary blocks pass everything. **A hollow can only pass 320 mm-tiles a day** (20 mm over its 16 tiles), **plus 4,000 for each drain line through it** (at most two lines; a City-tier trunk drain counts 8,000). Lakes take water until full; the river takes the rest. A month with more than 250 mm in total floods the low river banks.
4. Water a hollow can't pass stands evenly on its open tiles: **depth in cm = standing mm-tiles ÷ open tiles ÷ 10**. Religious sites and landmarks stand on raised plinths. Their share drains away and is never moved onto the neighbours.
5. Bands: **puddle** 1–4 cm (looks only), **waterlogged** 5–29 cm, **flooded** 30 cm or more. Streets dry by 10 cm a day, or 30 cm with a drain, so they clear in 1 to 4 game days.

**Worked example.** A built-up hollow with two built-up blocks above it collects 48 tiles of run-off. On a Village heavy day of 100 mm, that is 100 × 0.9 × 48 = 4,320 mm-tiles. It passes 320, so 4,000 stands: 4,000 ÷ 16 ÷ 10 = **25 cm, waterlogged**. One drain line passes it all. On a Town day of 140 mm: 6,048 − 320 = 5,728 → **36 cm, flooded**. With one drain line it is 11 cm, waterlogged. In the Great Rain of 250 mm, two drain lines bring it down to 15 cm, so "no flooded homes" can be won.

| | Waterlogged (Village on) | Flooded (Town on) |
|---|---|---|
| Roads | Half capacity | Closed until drained |
| Homes | −5 happiness | −15 happiness, fading over 3 months; no tax or upgrade that month |
| Your businesses | Normal | Closed on flooded days (shown on the payday card) |

**Never:** buildings destroyed, levels lost, people hurt, families leaving over a flood, or religious sites and landmarks wet. The build preview warns "low ground" on hollows, and the Rain colour map (chapter 5) shows each block's depth for a 100 mm day, so you can lay drains before the rain.

### For the builder

- `src/sim/water.ts`: `generateHeight(tiles, rng)` (integer value noise, saved), `buildDrainage(height)` (Priority-Flood on 16×16 blocks), `rainDay(state, mm)`, `drainDay(state)`, `monthLakes(state)`. `Lake { tiles: number[] /* by height */, fill: 0..1000, clean: 0..100, fillPerMm }`.
- About 256 block updates per rain day; no water maths runs outside rain.
- Tests on a 12×12 text map with a hollow: it waterlogs at 100 mm and floods at 140 mm at Town; a drain line prevents the flood; a temple tile in the hollow stays at 0 cm and its neighbours are no deeper than without it; it dries in 1 to 4 days; 300 cm reads 255. A seed-1591 test pins year 1 (70% → about 45% in May → about 95% in October) and a Town of 2,000 ending May between 30% and 45%.

## 8. Money in numbers

### City taxes

From Village, two sliders run from 0% to 20%, both at 10% by default (chapter 1).
- **Home tax** taxes residents.
- **Business tax** taxes zoned shops, offices and factories **and** your own businesses' profit, at one rate. You can't cut tax for yourself without cutting it for everyone, as chapter 1 requires.

| A month at 10% | Per unit | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|
| Homes | ₹60 per resident | ₹300 | ₹720 | ₹2,400 | ₹6,000 |
| Shops | ₹150 per job | ₹450 | ₹1,500 | ₹4,500 | – |
| IT offices | ₹200 per job | ₹1,200 | ₹5,000 | ₹16,000 | – |
| Factories | ₹250 per job | ₹3,750 | ₹10,000 | – | – |
| Your businesses | 10% of monthly profit | | | | |

**What the business slider changes, at about one hour.** Zoned shops and offices pay about ₹1.1 lakh a month and your businesses about ₹5,000. Moving 10% to 15% gives the city about ₹57,000 more a month and takes about ₹2,500 from your Tijori. It also lowers the shop, office and factory bars by 15, so the city grows more slowly. It is a real mayor's choice, not a trick for your own fortune.

Chapter 1's first payday checks out: 40 people give ₹2,400 and 4 shops (12 jobs) give ₹1,800, so **₹4,200**. Payday counts what stands at payday. A business open by then earns a full month, which keeps chapter 1's walk-through simple; build timers stop the worst abuse, because a mall takes 30 seconds to build.

### Your businesses

**Profit a month = visits × spend × price level × happiness multiplier × (1 − supplies) − staff (× wages for the tier).**
- **Local eateries** (chai stall, tiffin centre, Irani café) serve the people within reach: residents plus half the jobs, × visits per person. Where two of your eateries of the same kind reach the same homes, they split those people.
- **Highway travellers** stop for chai and tiffin. The eatery nearest the highway entrance gets 400 stop-offs a month for chai (300 for tiffin), the next one along gets 80% of that, the third 80% again, and no more after three. That's why chapter 1's first stall goes "on the busiest corner".
- **Whole-city businesses** (restaurant, cinema, mall) draw from everyone. The first one reaches 90% of the city; each extra copy adds 5%, and copies share the crowd. A second restaurant only pays once the city has grown.
- **Tourists** add visits to cafés near a landmark, restaurants and malls, and fill hotels.
- **Happiness multiplier** = 0.7 + 0.6 × (local happiness − 30) ÷ 70, from ×0.7 to ×1.3 (chapter 1).
- **Price level:** budget (spend ×0.8, visits ×1.25, +2 happiness nearby, Food reach 5 tiles instead of 4); standard; premium (spend ×1.35, visits ×0.8, −2 happiness nearby; with pleasantness under 50 nearby, visits fall a further third). *Example:* a full chai stall on a normal street makes ₹4,249 at premium against ₹3,883 at standard, but its neighbours lose 2 happiness. On a tired street, premium makes only ₹2,517. Budget earns the same as standard while the stall isn't full, and it helps nearby homes upgrade.
- **Upgrades** (chapter 3's three looks): look 2 costs 1.5 × the base price, and look 3 costs a further 3 ×. Capacity rises ×1.7 and then ×2.7, and staff ×1.4 and then ×2. A chai kiosk with enough customers makes ₹7,658 instead of ₹4,381, which pays back its ₹60,000 in about 20 months.
- **Food need:** any of your eateries within 4 tiles (chapter 1), whatever its customer reach.

| Business | Price | Each extra | Size | Capacity a month | Profit when full | Payback when full |
|---|---|---|---|---|---|---|
| Chai stall | ₹40,000 | ×1.07 | 1×1 | 520 visits | ₹4,381 | 10 months |
| Tiffin centre | ₹75,000 | ×1.08 | 1×1 | 350 | ₹6,860 | 12 |
| Irani café | ₹2 lakh | ×1.10 | 2×2 | 400 | ₹15,240 | 15 |
| Biryani restaurant | ₹6 lakh | ×1.10 | 2×2 | 350 | ₹37,250 | 18 |
| Cinema hall | ₹15 lakh | ×1.12 | 2×2 | 1,000 | ₹92,790 | 18 |
| Hotel, 40 rooms | ₹30 lakh | ×1.12 | 2×2 | 250 stays | ₹1.69 lakh | 20 |
| Mall | ₹60 lakh | ×1.15 | 3×3 | 2,000 | ₹3.64 lakh | 18 |

"When full" assumes standard prices, 75% happiness and that tier's wages. **When full, every business matches chapter 1's paybacks** (10 to 12 months early, 15 to 20 later). **At the moment its rung opens, a later business is not yet full**, so its first copy pays back more slowly and improves as the city grows. These figures come from the rough model in section 9, at chapter 1's city size:

| At its rung | City then | How full | Profit | Payback |
|---|---|---|---|---|
| Chai stall, 0:03 | 40 people | 90% | ₹3,883 | 11 months |
| Tiffin centre, 0:10 | 150 | Full | ₹6,860 | 12 |
| Irani café near Charminar, 0:32 | 700 | 87% | ₹12,870 | 17 |
| Restaurant, 1:00 | 1,500 | 83% | ₹28,390 | 24 |
| Cinema, 1:30 | 2,600 | 73% | ₹57,770 | 29 |
| Hotel, 2:00 (Charminar only) / 2:20 (with Golconda) | 3,700 / 4,400 | 45% / 90% | ₹35,000 / ₹1.45 lakh | 95 / 23 |
| Mall, 2:45 | 5,500 | 79% | ₹2.62 lakh | 25 |

**This departs from chapter 1 on purpose.** Chapter 1 says later businesses pay back in 15 to 20 months. When the rough model made them that good from the moment they opened, ₹1 crore arrived at about 1 h 50, an hour early. So they reach 15 to 20 months only as the city fills them.

**Chai check at 3:00:** 46 people in reach (40 residents and half of 12 jobs) × 1.5 visits + 400 highway stop-offs = 469 visits × ₹15 × 1.086 × 0.6 − ₹700 staff = **₹3,883** (chapter 1 rounds this to ₹3,900; the tax is ₹388).

**Each extra copy** costs the previous price × its growth, rounded to ₹100 at each step. Chai: ₹40,000, **₹42,800**, ₹45,800, ₹49,000, ₹52,400 … the tenth is ₹73,500.

**Tourists a month** = Σ landmark appeal × (0.5 + city happiness ÷ 100) × festival (×1.3 in a festival month; ×1.6 for the featured one and ×1.3 in its two lead-up months) × airport (stage 1 ×2.5, stage 2 ×4, international ×5). Charminar alone at 75% happiness brings 300 × 1.25 = 375 a month. 30% of tourists take a hotel stay (45% in festival months) if a room is free ("Tourists turned away: no rooms!"). Each tourist also pays the city a ₹50 ticket.

**Festivals in numbers.** Every festival month gives +5 happiness city-wide (+8 for the featured one), plus the tourist boost above. A one-tap **seasonal special** (haleem at your café in Ramzan nights, kite-day chai at Sankranti) gives the matching business ×2 visits and ×1.5 capacity that month. All five festivals get the same size of boost, and boosts never stack: the bigger one applies. **Year 1 has no festival boosts.** Its Sankranti is a welcome only: kites fill the sky, but there is no happiness or tourist boost, special or goal. Festivals that aren't featured start at Village tier (chapter 8). **The shared reward** for a featured goal (chapter 8) goes to the matching wallet: ₹50,000 in years 1 to 5, then 5 months of the mayor's salary at 75% happiness for the current tier, never under ₹50,000 (₹60,000 at Town, ₹2.5 lakh at City, ₹9.5 lakh at Big City, ₹20 lakh at Mahanagar). It is the same for all five festivals and comes with that festival's decoration set. Chapter 8 writes what each looks like.

| Landmark (city money, never yours) | Price | Build | Upkeep | Tourist appeal | Leisure reach |
|---|---|---|---|---|---|
| Charminar | ₹5 lakh | 1 month | ₹5,000 | 300 | 6 |
| Golconda Fort | ₹25 lakh | 2 months | ₹20,000 | 300 | 6 |
| Qutb Shahi Tombs | ₹20 lakh | 2 months | ₹15,000 | 200 | 6 |
| Chowmahalla Palace (the clock-tower palace) | ₹40 lakh | 2 months | ₹30,000 | 200 | 6 |
| Each place of worship: Mecca Masjid, Ujjaini Mahankali Temple, St. Mary's Basilica, Birla Mandir, Buddha statue | ₹5 lakh | 1 month | ₹5,000 | 0, never counted | 6 |
| Twin reservoirs | ₹30 lakh | 2 months | ₹40,000 | 100 | 6 |
| High Court (on the Musi bank) | ₹30 lakh | 2 months | ₹25,000 | 100 | 6 |
| Cyber Quad (the glass IT tower; made-up name) | ₹2 crore | 2 months | ₹1 lakh | 150 | – |
| Cable bridge | ₹5 crore | 2 months | ₹2 lakh | 200 | 6 |
| Stadium (Big City, 4×4; a city building, not one of chapter 8's protected landmarks) | ₹10 crore | 2 months | ₹10 lakh | 150 | 10 |

The five places of worship share one row on purpose (chapter 8): the same price, build time, upkeep and effect whatever their footprint, and no tourists, tickets or income. Like every landmark, each adds +8 pleasantness within 6 tiles (section 10). The Cyber Quad also raises IT-office demand (section 4).

| Later rungs (first guesses for the bot to tune) | Price | Income rule | Payback |
|---|---|---|---|
| Film studio, ₹2.5 crore rung | ₹1.5 crore | About ₹6 lakh a month at 10,000 people, rising with the city; appeal 100 | About 28 months |
| Tram company, ₹5 crore rung | About ₹1.6 crore for 12 tiles, 6 stops, 3 trams | About 1,500 riders × ₹700 − ₹1.8 lakh | About 20 |
| Express-bus company (the alternative) | About ₹1.5 crore for a depot, 6 stops, 5 buses | About 2,000 riders × ₹500 − ₹2.5 lakh | About 22 |
| Metro starter line, ₹10 crore rung | ₹3.16 crore | Section 6 | About 26 |
| Tech park, ₹25 crore rung | ₹15 crore, 4×4, room for 3,000 IT jobs | ₹2,500 per job let, − ₹15 lakh upkeep | About 25 when full |
| Airport stake, ₹50 crore rung | ₹50 crore for 40% (pays for stage 2) | Airport profit = ₹10,000 per air traveller (half the tourists, plus 1 per 20 residents) − ₹1 crore; you get 40% | About 25 |
| City patron project, ₹100 crore rung | ₹100 crore (a Lakeside Sky Garden) | About ₹1.5 crore a month in tickets; appeal 250 | About 70: a trophy, not an investment |

Pollution sources: factories 40 at the source, falling 10 a tile; the gas power station 60, falling 15; busy roads 10 per 1,000 commuters a day; the airport 80, falling 10.

### The mayor's salary

**Salary = tier base × (happiness − 40) ÷ 35**, with the factor kept between 0 and 1.5. It starts at the second payday, once happiness has a month of history (which is why chapter 1's first payday leaves the Tijori at ₹50,000). It is never paid while the city budget is below zero.

| Tier | Mohalla | Village | Town | City | Big City | Mahanagar |
|---|---|---|---|---|---|---|
| At 75% happiness | ₹750 | ₹2,500 | ₹12,000 | ₹50,000 | ₹1.9 lakh | ₹4 lakh |
| At 90% | ₹1,071 | ₹3,571 | ₹17,143 | ₹71,429 | **₹2.71 lakh** | ₹5.71 lakh |

Each tier is a visible pay rise. In the rough model the salary is about a fifth of your income in the first minutes (₹750 beside one stall's ₹3,883), then 5% to 15% from Village to City. It matters most early and in the middle game, on purpose: a thank-you for running the city well, never a way to get rich.

### Gifts, stakes, loans and values

- **Gifts** cost the price shown; the city owns them and pays their upkeep; your net worth falls by the price. The gift screen previews the extra customers. *Example:* a ₹15,000 park gifted beside your café gives 30 nearby homes Leisure. Within about 3 months, 10 of them can reach level 3, adding about 280 residents in the café's reach: about 170 more visits a month, or about ₹7,700 more profit while it has room.
- **Stakes:** tram and Metro lines are 100% yours. The airport stake is 40%. A stake is worth your share of its book value.
- **Net worth** = Tijori + book value of businesses + stakes − personal loans. **Book value** is what you paid (including upgrades), falling **1% a game month** (about 11% a 12-minute year), rounded each payday, to a floor of 50%. Selling pays 70% of book value. A business whose own profit is below zero for 6 paydays in a row brings the advisor's "sell it?" tip (chapter 1).
- **Your company tower** (chapter 3) grows a stage at ₹1 crore, ₹10 crore and ₹100 crore of net worth.

| Loans | City bonds | Personal loans |
|---|---|---|
| Opens | Town tier | ₹3 lakh net worth |
| Limit | 2 × the last 12 months' tax income | Half your net worth (at least ₹50,000) |
| Interest, charged at payday | **1% a game month** (12% a 12-minute year) | **2.5% a game month** (30% a 12-minute year), counted as a business cost |
| Repay | Any time; interest only. The advisor warns if interest passes 25% of monthly income | Same |

A real-world 7% a year would be 0.6% a month here: almost free next to businesses that return 4% to 10% a month. At 2.5% a month, borrowing pays only for a business that pays back in under 40 months, and after the first half hour, customers rather than cash are what holds you back. Counting personal-loan interest as a business cost keeps chapter 1's rule that the Tijori goes below zero only through business losses.

**Earnings while away** = 1.5 × hours away (from 10 minutes, at most 8) × average monthly business profit after tax over the last 3 months, including your stakes and transit lines, never below zero. An average of ₹1 lakh and a night away pays ₹12 lakh.

### For the builder

- `src/data/balance.ts` holds every constant above (step 1's map constants stay in chapter 7's `src/data/config.ts`). `BusinessDef` (chapter 1) gains `visitsPerPerson`, `reach: { tiles, mode: 'local' | 'city' | 'tourists' }`, `highwayStops`, `touristShare`, `supplyShare`, `staff`, `capacity`, `growth`, plus a precomputed `copyPrices[]` built by repeated multiplication.

| Constant | Chai | Tiffin | Café | Restaurant | Cinema | Hotel | Mall |
|---|---|---|---|---|---|---|---|
| Visits per person a month | 1.5 | 0.5 | 0.6 | 0.15 | 0.25 | – | 0.22 |
| Reach | 4, local | 4, local | 5, local | City | City | Tourists | City |
| Highway stop-offs or tourist share | 400 | 300 | 0.5 of tourists at a landmark within 6 | 0.1 | – | 0.3 stay | 0.3 |
| Spend per visit | ₹15 | ₹40 | ₹70 | ₹250 | ₹200 | ₹1,500 a stay | ₹450 |
| Supplies | 40% | 45% | 40% | 45% | 40% | 40% | 50% |
| Staff a month (before wages) | ₹700 | ₹1,500 | ₹3,000 | ₹15,000 | ₹30,000 | ₹60,000 | ₹1 lakh |

- `src/sim/businesses.ts` (chapter 7's name): daily visits in slot 16; profit at payday. `previewBusiness(state, def, tile, priceLevel): { visits, profit, paybackMonths }` uses the same code as payday. Test: the preview at placement equals the next payday's profit when nothing else changes.
- `src/sim/economy.ts`: `settleMonth(state): MonthReport`, in this order: taxes, upkeep, fares and running costs, business profits and business tax, interest, salary (skipped below zero), value ageing, rewards. The save keeps `profitHistory[3]` for `offline.ts`.

## 9. Balance: does the ladder work?

### The first ten minutes, worked by hand

| Time | Tijori | What happened |
|---|---|---|
| 0:00 | ₹50,000 | Start (city budget ₹10 lakh) |
| 2:00 | ₹50,000 | First payday: the city gets ₹4,200 in taxes, minus ₹1,400 upkeep |
| 2:20 | ₹20,000 | Chai stall −₹40,000; goal +₹10,000 |
| 3:00 | ₹24,245 | Profit ₹3,883 − tax ₹388 + salary ₹750 |
| 4:00 | ₹28,490 | The same again |
| 5:00 | ₹32,735 | The same; the water tank went in at about 4:40 with city money |
| 6:00 | ₹46,980 | The same, plus ₹10,000 for "see a home upgrade" (a home's upgrade, so nothing to buy) |
| 7:00 | ₹8,425 | Payday to ₹51,225, then a second stall (−₹42,800) further along the highway |
| 8:00 | ₹15,118 | Stall 1 ₹3,883 + stall 2 ₹2,720 (320 stop-offs and a few neighbours), − tax ₹660, + salary ₹750 |
| 9:00 | ₹21,811 | The same again |

Net worth at 9:00 = ₹21,811 + the stalls' book values (₹37,283 after 7 paydays and ₹41,948 after 2) = **₹1,01,042**. So ₹1 lakh lands at the 9:00 payday, close to chapter 1's 9:30. The city budget is about ₹9.5 lakh, after more roads, zones, the ₹50,000 tank and ₹50,000 of goal rewards.

### The first hour, from the rough model

The rough model is a short script written for this chapter. It is not yet in the repository and is not the real simulation. It follows chapter 1's population (150 people at 10 minutes, 300 at 15, 700 at 30, 1,500 at 1 h, 2,000 at 1 h 15, 3,700 at 2 h, 5,500 at 2 h 45), assumes 75% happiness, opens Charminar at 30 minutes and Golconda at 2 h 20, pays chapter 1's Tijori goal rewards, and uses the constants above. A "normal" buyer buys whatever pays back fastest, if that is within 24 months. The city budget column is a rough hand estimate.

| Time | People | Tier | City budget | Tijori | Net worth | What you own |
|---|---|---|---|---|---|---|
| 0:10 | 150 | Mohalla | ₹9.5 lakh | ₹35,000 | ₹1.1 lakh | 2 chai stalls; tiffin centre unlocked |
| 0:20 | 420 | Village | ₹3.5 lakh (school, clinic, police post, bridge) | ₹50,000 | ₹2.4 lakh | 3 chai, 1 tiffin |
| 0:30 | 700 | Village | ₹1.5 lakh (just paid ₹5 lakh for Charminar) | ₹1.5 lakh | ₹4.8 lakh | 3 chai, 3 tiffin; café unlocked at 0:24 |
| 0:40 | 970 | Village | ₹6 lakh | ₹3.1 lakh | ₹8.4 lakh | + Irani café by Charminar (0:32) |
| 0:50 | 1,230 | Village | ₹3.5 lakh (power station ₹8 lakh at about 0:47) | ₹8.3 lakh | ₹13 lakh | Saving for the restaurant |
| 1:00 | 1,500 | Village | ₹5 lakh | ₹7.1 lakh | ₹17.4 lakh | 4 chai, 3 tiffin, 1 café, 1 restaurant: ₹51,500 a month |

At one hour, city taxes are about ₹2.2 lakh a month against about ₹1.1 lakh of upkeep. The first hour is easy for the city on purpose; decision 2 sets how tight it gets from Town.

### The first three hours

| Rung | Chapter 1 target | Cautious buyer (≤ 18 months) | Normal (≤ 24) | Eager (≤ 30) | Normal, gifting spare cash |
|---|---|---|---|---|---|
| ₹1 lakh | ~10 min | 9 min | 9 min | 9 min | 9 min |
| ₹3 lakh | ~25 min | 24 min | 24 min | 24 min | 24 min |
| ₹10 lakh | ~1 h | 45 min | 44 min | 44 min | 44 min |
| ₹25 lakh | ~1.5 h | 1 h 16 | 1 h 11 | 1 h 09 | 1 h 26 |
| ₹50 lakh | ~2 h | 1 h 46 | 1 h 40 | 1 h 35 | 1 h 51 |
| ₹1 crore | ~2.75 h | 2 h 20 | 2 h 09 | 2 h 03 | 2 h 19 |

What this shows, honestly:
- **The early ladder lands on target.** ₹1 lakh and ₹3 lakh come within a minute or two of chapter 1. Every business type up to the restaurant is bought within 16 minutes of its rung. The cinema comes 24 minutes after its rung (it waits for Town), the hotel waits for Golconda at 2 h 20, and the mall comes at 2 h 52, when its "50 level-3 homes" condition is met.
- **The middle comes 15 to 35 minutes early,** and ₹1 crore at about 2 h 10 to 2 h 20 instead of 2 h 45. The early food businesses keep earning more as the city grows. The knobs to try first, in this order: wages from Village ×1.15; the café's tourist share 0.5 → 0.3; tiffin visits 0.5 → 0.4. We stop tuning here, because this model can't see a real city layout or the customers that gifts bring. The scripted bot decides.
- **After about 1 h 30 the Tijori fills with cash** that nothing pays back within 24 months: about ₹1.6 crore of idle cash at 2 h 45 for the normal buyer. That is dull. The game answers it with things to spend on that help the city: gifts that preview their customers, the three looks of each business, and the next rung's big price. The bot gifts, and the test below checks that the cash doesn't simply pile up.
- **Loans aren't an always-right move:** after the first half hour, the limit is customers, not cash.
- **The cautious buyer never buys the hotel or the mall,** because their payback at their rung is over 18 months. That's acceptable for a careful player; the goals card nudges them.

### How we test balance

1. **The rough model becomes real code.** It moves into `tools/balance-model.ts`, reading `src/data/balance.ts` and run through Vitest, so it needs no extra tool (recent Vitest versions no longer include vite-node, and chapter 7 pins every tool). Until then, the table above is labelled "rough estimate".
2. **A free spreadsheet** (LibreOffice Calc or Google Sheets) never keeps its own copy of the constants. `npm run balance:csv` exports `balance.ts`'s constants and the bot's month-by-month log as CSV files. The spreadsheet charts net worth against the ladder, both wallets, people per tier and payback per business, and redoes section 4's capacity check.
3. **A scripted bot inside a unit test** (`src/sim/balance.test.ts`, `{ timeout: 120_000 }`; 3 game hours is 108,000 steps; chapter 7 runs its first game hour on every pull request as `npm run balance:short`, and the full 3 hours by hand as `npm run balance` before each roadmap step ships). It isn't a city-building AI. It follows a hand-written build order for seed 1591 (`{ tick, cmd }` entries in chapter 7's command shape: roads, zones, the tank, services, drains, Charminar and Golconda at chapter 1's times), a fixed 10% tax policy and a simple buyer: the best preview payback within 24 months, then gifting the fix card's cheapest public building when Tijori cash is over 6 months of profit. It checks:
   - ₹1 lakh before 12 minutes, and ₹1 crore between 2 h 30 and 3 h (chapter 1's target);
   - each business type bought within 15 minutes of its rung or its city condition, whichever is later;
   - Town by 1 h 30, and no bump gap over 45 minutes;
   - the city budget never below zero for more than 3 months in a row;
   - after the first hour, Tijori cash is under 6 months of profit at least half the time (a target: the rough model fails it without gifts);
   - the same seed and commands give the same state hash, with or without a save and load at a day boundary halfway.
4. Every balance pull request shows the bot's rung times before and after the change.

**Chapter 1's goals, checked against these numbers.**

| Goal | Check |
|---|---|
| 3, 7 (water, 10 level-2 homes) | Fine: section 4's growth and section 5's tank |
| 10 (build an immersion pond; chapter 8) | Fine: the pond gives the sparkling-lake bonus (section 7) |
| 11 (Ramzan nights: 2,000 plates of haleem from your café) | **Changed to 600 plates.** One café holds 400 visits; the special raises that to 600. 2,000 isn't reachable at 45 minutes |
| 13 (Great Rain: keep 3 out of 4 homes dry, or retry in a later heavy monsoon; chapter 8) | Fine with two drain lines through each hollow (section 7), which also keeps the "no flooded homes" badge winnable |
| 14 (40 hotel beds during Bonalu, ~2:15) | Fine: Bonalu is the featured festival in year 12 (2:12 to 2:24), and festival tourists stay more |
| 18 (tram, 1,000 riders a month) | Fine with 2 trams on a corridor at about 10,000 people |
| 19 (Metro, jams cut by 30%) | A bot check (section 6) |
| 20 (1 lakh tourists in a game year, ~17 h) | Fine: appeal of 1,750 from 9 landmarks and the boat jetty × 1.3 (80% happiness) × 4 (stage-2 airport), with festivals, gives about 1,31,000 a year |
| History chapter 4 (2,000 city-bus riders) | Reachable at about 12,000 people with buses covering most homes |

## 10. Happiness and the "what needs fixing" card

**The plain version.** Every home has a happiness from 0 to 100. It starts hopeful, rises for each need met and falls for each annoyance. The city's happiness is the average over all residents. It drives upgrades (level 4 needs 70%), the salary, your businesses' multiplier, families moving in or out, and every home's "why" tip.

| Part | Effect |
|---|---|
| Start | 60, plus "neighbourly mohalla" +5, fading from +5 at 200 people to 0 at 400 (no sudden drop at Village tier) |
| Power OK / short | +5 / −10 |
| Water missing (after the 3-month grace) | −15 |
| Food, Services, Leisure, Transport met | +5, +5, +8, +5; gold home +3 |
| Pleasantness band | Lovely +5, tired −5 |
| Pollution, noise, crime | Up to −20, −10, −10 |
| Jams on its road | Busy −3, jammed −8 |
| Home tax | −2 per point above 10%; +1 per point below (at most +5) |
| Your prices nearby | Budget +2, premium −2 |
| Floods | Waterlogged −5; flooded −15, fading over 3 months (left out of the decline check) |
| Festivals | +5 city-wide (+8 featured), the same for all five |

Chapter 1's 3:00 payday: 60 + 5 (neighbourly) + 5 (power) + 5 (Food, from the new chai stall) = **75%**, giving the ₹750 salary. Water isn't missed yet, thanks to the grace.

**Pleasantness** (chapter 3's bands), weekly per tile: 50, + parks and trees within 3 tiles (+3 each, at most +15), + a boulder pile within 3 (+3), + a clean lake within 4 (up to +10), + a landmark within 6 (+8), + decorations (+2 each, at most +10), + a fifth of (nearby happiness − 50), − pollution (up to 25), − noise (up to 15), − crime (up to 10), − a recent flood (−10, fading). Chapter 3's renderer adds its 10-point hysteresis so bands don't flicker.

**The fix card.** Every game day, each problem gets **score = people affected × severity × age**. Age starts at 1 and adds 0.25 per unsolved month, up to 2. The card shows the top score, and its ‹ and › buttons show the next two (chapter 5). To avoid flicker, the shown card changes only at payday and at mid-month, or at once when its problem is solved. This is a small change from chapter 1's "once a month", made so that the water card can arrive at 4:30. With no score over 50, the card says something cheerful instead.

| Problem | Severity |
|---|---|
| City budget below zero (everyone affected) | 5 |
| No water; power short; not connected to the highway | 4 |
| Flooded homes this month | 3 |
| Can't reach a school or clinic (homes ready for level 3); jammed roads (commuters crossing them); heavy pollution or crime | 2 |
| Waterlogged streets; no Food nearby; overcrowded school or clinic; murky lake; home tax over 14% | 1 |

Chapter 1's 4:30 example, "8 homes have no water", scores 40 × 4 = 160 and comes top.

### For the builder

- `src/sim/happiness.ts`: `homeHappiness(state, i): { value, parts: { key, delta }[] }`. The parts feed the "why" tip, so tip and number can't disagree. `declineHappiness` is the same sum without the flood parts.
- `src/sim/fixcard.ts`: `rankProblems(state): Problem[]`, each `{ kind, affected, severity, ageMonths, tile, overlay, tool, textKey }`; weights in `src/data/problems.ts`.

## 11. The simulation's performance budget

A 64×64 map is small: one full road search takes well under a millisecond, and all the maps fit in about 200 KB.

| On a cheap 2 to 3 GB Android phone | Target |
|---|---|
| One step | Under 0.6 ms on average |
| Simulation per frame | Under 2 ms on average (out of about 33 ms at 30 fps); under 4 ms in the worst frame at ×3 |
| Recompute after an action | Under 6 ms, once |
| Payday | Under 4 ms; if it measures more, split it over slot 19 of the month's last 3 days |
| Map | 64×64. 128×128 is 4 times the work; that's for chapters 7 and 9 |

**When a Web Worker** (a background thread, so heavy maths can't freeze touch) **is worth it:** start without one. Move the simulation into one only when chapter 7's budget table (its section 8) says so: on the test phone in `?stress` at ×3, more than 4 ms of simulation per frame for a whole minute, or a single tick over 16 ms, even after slicing. The command queue and the pure typed-array code make the move possible. Worker messages copy or transfer data. GitHub Pages can't send the headers that `SharedArrayBuffer` needs, so we don't use it. Chapter 7 decides how. A `?simprof` view shows milliseconds per slot.

## 12. What we keep and what changes from step 1's code

**We keep:**
- Checking before applying, and the friendly refusals, now as chapter 7's `preview(state, cmd)` and `apply(state, cmd, out)`; `COSTS`, `START_MONEY` (now the city budget), `formatRupees`, `DIR` and `neighbourMask()`; mulberry32; tests that draw small maps as text.
- `generateTerrain(64, 1591)` unchanged, so the map stays the same. It uses `Math.sin`, `Math.atan2` and `Math.hypot`, which is fine because it runs only when a city is made and saves store the tiles (chapter 1). Its exact-count test could in theory fail on another engine. If that ever happens, the test should compare saved tiles instead.

**What changes:**
- `tiles: TileKind[]` (strings) becomes `Uint8Array` layers (kind, level, owner) plus a `Uint16Array` of building ids. The `TileKind` names stay as a lookup. `cash` splits into `treasury` and `tijori`.
- The UI no longer changes state at once: it pushes a command, which `apply()` carries out at the next step. Step 1's `onChange` callbacks become chapter 7's events, drained once a frame. `createRng` exposes its state, and there are two streams.
- New saved terrain data: height, hollows, lakes with full-tank tiles, and drainage blocks. A `water` tile now means "wet right now".
- New pure modules beside `city.ts`: `tick`, `commands`, `maps`, `demand`, `growth`, `networks`, `coverage`, `traffic`, `transit`, `water`, `environment` (pollution, noise, crime, pleasantness), `happiness`, `businesses`, `economy`, `fixcard`, plus chapter 1's `calendar`, `goals`, `progression` and `offline`. Constants live in `src/data/`.

## 13. Decisions for the owner

The monsoon's strength is not a decision. Feature 9 and chapter 1 already settled it: waterlogging from Village, floods from Town, nothing destroyed, and stronger monsoons only in the Challenge setting. This chapter just puts that into numbers.

**Decision 1: The top tier doesn't quite fit the map. What should we do?**
- (A) Lower Mahanagar from 60,000 to **50,000** people. The map reaches it with about a quarter of homes at level 4 while keeping the boulders and parks.
- (B) Keep 60,000, and let level-4 towers hold 120 people a tile instead of 100 (about 65,500 at most).
- (C) Keep 60,000 and 100 people a tile, so only a near-perfect city reaches the top tier.
- *Recommended: A.* A top tier you can only reach by filling every tile with towers feels like a grind, and B makes the late game richer than we have tested. If a second district ever comes (chapters 7 and 9), the number can rise. Chapter 1's tier table would change to match.

**Decision 2: How tight should the city budget feel?**
- (A) Comfortable: taxes about 1.6 times upkeep. Money worries are rare, and bonds are optional.
- (B) Balanced: about 1.3 times from Town tier on (the first hour is easier on purpose, about 2 times). Around Town and City tiers you'll want a small bond, a tax tweak or a gift for the next big thing.
- (C) Tight: about 1.1 times. Every service is a careful choice.
- *Recommended: B.* It keeps the mayor's job interesting next to getting rich (chapter 1's biggest risk is the fortune making the city stop mattering) without feeling stressful. It also gives your spare Tijori cash a reason to become gifts. It is one number, the upkeep multiplier, so it's easy to change later.

## 14. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Copying Micropolis code or its name puts the game under the GPL or breaks a trademark | Reimplement from described rules; never copy code; never use the name |
| The money numbers are wrong | One constants file; the model committed and rerunnable; a spreadsheet fed from it; a scripted 3-hour bot with rung-time checks |
| The fortune outruns the ladder, or cash piles up with nothing to do | Businesses not full at their rung; shared customers; gifts that preview customers; an idle-cash check in the bot |
| Loans become always right | 2.5% a month against customer-limited income; limits; interest counted as a cost |
| No jams, so no Metro rung, or jams with no fix | Job-type trips that load the IT corridor; the "40 busy tiles" alternative; a bot check that a Metro cuts jams by 30% |
| Floods feel cruel or touch religious sites | Flood effects left out of decline; nothing destroyed; raised plinths whose water drains away; no zones on lake edges; low-ground warnings |
| Festivals treated unequally | Same-sized boosts for all five; both lake festivals get a helper and the same rule |
| The simulation stutters on a cheap phone | Fixed slices, at most 3 steps a frame, back-buffered traffic, `?simprof`, chapter 7's Worker rule |
| Different phones grow different cities | Integer maths, banned `Math` functions, saved random state, a command queue, a same-hash test |
| Numbers overflow silently | `Uint32` traffic, `clamp255()` on every `Uint8` write, overflow tests |
| Growth stalls with no clear reason | The homes bar names its cause ("Not enough jobs: build offices or a school"); the bot checks Town by 1 h 30 |
| A beginner builds transit before the core loop works | The "first loop or later" table; chapter 9 orders the steps |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Micropolis is the GPL-3 release of the original SimCity; copying its code would put our game under the GPL | Confirmed. Its licence also gives no rights to EA's names, and "Micropolis" is now a registered trademark, so we use neither the code nor the name | [Debian copyright file](https://sources.debian.org/copyright/license/micropolis-activity/0.0.20071228-9), [Micropolis README](https://github.com/SimHacker/micropolis), [Micropolis Public Name License](https://raw.githubusercontent.com/graememcc/micropolisJS/main/MicropolisPublicNameLicense.md) |
| Micropolis runs a 16-phase cycle, scanning part of the map per phase | Confirmed: phases 1 to 8 each scan an eighth of the map; the others do census, tax, decay and other scans | [s_sim.c](https://sources.debian.org/src/micropolis-activity/0.0.20071228-9/src/sim/s_sim.c/) |
| Micropolis shares power per network and adds traffic from short trips | Corrected: power is one city-wide pool; traffic is a random walk of up to 30 steps on a half-resolution map. Our per-network power is our own design | [s_power.c](https://sources.debian.org/src/micropolis-activity/0.0.20071228-9/src/sim/s_power.c/), [s_traf.c](https://sources.debian.org/src/micropolis-activity/0.0.20071228-9/src/sim/s_traf.c/) |
| SimCity (2013) simulated every car and person, and kept its cities small | Corrected: the small plots as a performance trade-off of the agent engine are confirmed; the gridlock stories are not confirmed by a primary source | [PC Gamer](https://pcgamer.com/sim-city-size-restriction-explained), [PC Gamer](https://pcgamer.com/simcity-maxis-exploring-the-possibility-of-offline-mode-confirm-city-size-wont-increase) |
| Cities: Skylines removes vehicles stuck in gridlock | Confirmed, by a mod's documentation only | [TM:PE wiki](https://github.com/CitiesSkylinesMods/TMPE/wiki/Toggle-Despawn) |
| OpenTTD's station catchment is 3 tiles for road stops and 4 for rail | Confirmed, with its "realistic catchment" setting on (4 for all otherwise). We use 4 for every stop, as chapter 1 does | [OpenTTD wiki](https://wiki.openttd.org/en/Manual/Catchment%20area), [Modified catchment](https://wiki.openttd.org/en/Archive/Manual/Settings/Modified%20catchment) |
| In SimCity 4 a transit trip needs a stop at both ends | Corrected: player sources only, and parking garages relax the home end. Our both-ends rule is our own design | [Apolyton](https://apolyton.net/forum/other-games/other-games-aa/152579-simcity-rh-game-4?p=5404089), [Quarter to Three](https://forum.quartertothree.com/t/simcity-4-question/32182?page=2) |
| Hyderabad averages about 860 mm of rain a year, mostly June to October | Confirmed: about 862 mm; the month table now follows the official normals (August wettest) | [JMA/WMO normals](https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=43128), [Siasat](https://www.siasat.com/hyderabad-monsoon-ends-with-27-pc-rainfall-deficit-in-2026-3550649/amp/) |
| The 1908 Musi flood led to Osman Sagar (about 1920) and Himayat Sagar (about 1927) | Confirmed (news and encyclopaedia sources) | [Wikipedia](https://en.wikipedia.org/wiki/Great_Musi_Flood_of_1908), [Gulf News](https://gulfnews.com/world/asia/india/india-hyderabads-historic-reservoirs-dry-despite-heavy-rain-1.73308719), [The Better India](https://www.thebetterindia.com/115487/mokshagundam-visvesvaraya-hyderabad-flood-engineer-day/) |
| Hyderabad's 24-hour rain record | Corrected: 241.5 mm fell on 24 August 2000 (not October 2020). We quote no 1908 total, because sources disagree | [IMD Hyderabad](https://mausam.imd.gov.in/hyderabad/mcdata/tlngextwx.htm), [Deccan Chronicle](https://www.deccanchronicle.com/nation/current-affairs/260919/record-132mm-rain-sinks-hyderabad-southwest-monsoon-to-clear-out-by-o.html) |
| Ganesh immersion adds pollution, and the city sets up immersion ponds | Confirmed: about 72 to 74 ponds; we model it gently and treat both lake festivals alike | [Telangana Today](https://telanganatoday.com/water-quality-dips-during-ganesh-idol-immersions-in-hussain-sagar-tgpcb-report), [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/ghmc-sets-up-74-artificial-ponds-for-ganesh-idol-immersion-1900263) |
| Hussain Sagar is polluted by sewage and run-off | Confirmed (secondary sources) | [ThePrint](https://theprint.in/opinion/hyderabad-heart/why-insist-on-immersing-ganpati-idols-in-hussain-sagar-hyderabad-has-other-options/3050437/), [Telangana Today](https://telanganatoday.com/water-quality-in-hussain-sagar-yet-to-return-to-pre-idol-immersion-levels-tgpcb) |
| MMTS shares track with goods and express trains, which causes delays | Corrected: the delays are confirmed, but the fall in riders is mostly due to the Metro and free bus travel for women. We give only the shared-track reason | [The Hans India](https://thehansindia.com/news/cities/hyderabad/delays-dog-city-mmts-services-suburban-commuters-hit-hard-897465), [Telangana Today](https://telanganatoday.com/hyderabad-mmts-losing-ridership) |
| mulberry32 gives the same numbers everywhere; `Math.sin` and similar functions may differ | Confirmed; `Math.atan2` (used by step 1's terrain) may differ too | [MDN: Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math) |
| Worker messages copy or transfer data; `SharedArrayBuffer` needs headers GitHub Pages can't set | Confirmed | [MDN: SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer), [GitHub discussion](https://github.com/orgs/community/discussions/13309) |
| Priority-Flood fills dips and finds drainage on a grid | Confirmed | [Barnes et al.](https://arxiv.org/pdf/1511.04463) |
| A fixed step with frame time capped at 0.25 s avoids catch-up spirals | Confirmed | [Fix Your Timestep!](https://gafferongames.com/post/fix_your_timestep/) |
| Each extra copy costs base × growth^owned (1.07 for the first business) | Confirmed | [The Math of Idle Games](https://gamedeveloper.com/design/the-math-of-idle-games-part-i) |
| Seed 1591's map: 276 water, 266 trees, 58 boulders | Confirmed by a port of `terrain.ts`; only 3,496 tiles are open grass, so the capacity check now says which tiles it counts | Local check |
| Ladder times from the rough model | Not confirmed yet: our own unpublished estimate, rebuilt for this version | – |

## Review notes

- Chapter 1's walk-through now works end to end. Shop demand has a base of 12 jobs, so all 4 of chapter 1's shops grow and survive. The water card arrives at 4:30. Chai profit, salary and ₹1 lakh at the 9:00 payday are worked out step by step.
- One business-tax rate now covers zoned businesses and yours, so the mayor can't exempt their own businesses. Every stop has chapter 1's 4-tile catchment.
- The flood model now works. Ordinary land drains, and only hollows hold water, with clear units, drain lines and plinths for religious sites. One flood can never cost a level. Both lake festivals are treated alike.
- Traffic sends office and factory workers to their own districts in two passes, and mode choice reads last week's jams. The traffic map is `Uint32` and is built in a back buffer. A "40 busy tiles" alternative keeps the Metro rung reachable.
- Service and power maps update straight after each action, through a command queue. The save list, tiers that never go down, preview functions and undo rules are now written down.
- Balance was redone with a rerunnable model, which found that chapter 1's ladder and paybacks pull against each other. Later businesses now fill up as the city grows. The table gives three buyer styles honestly, and the test is now a scripted build order, not a city-building AI.
- Numbers were added for later rungs, landmarks, festivals and tourists, and goals 11 and 20 were checked (goal 11 drops to 600 plates). The capacity check now keeps the boulders and says "not quite", which became decision 1.
- Rainfall now follows the official monthly normals, the 250 mm story day is tied to IMD's real record, and the MMTS wording is neutral.
- Cross-checked on 24 December 2026 against chapters 1, 3, 7 and 8 and updated to match them: chapter 8's places of worship, Qutb Shahi Tombs, High Court, small heritage pieces, lake promenade, festival reward, auto stand, Metro view rule and Cyber Quad now have numbers, year 1 has only the Sankranti welcome, commands follow chapter 7's shape with `preview()` and `apply()`, the lake's monsoon edge takes only parks, the promenade and the immersion pond, and things with no build timer, such as tanks, work at once even while paused.

## Sources

Research notes:
- [Simulation](../../research/topics/simulation.md)
- [Money design](../../research/topics/money-design.md)
- [Transport](../../research/topics/transport.md)
- [Hyderabad](../../research/topics/hyderabad.md)
- [Engine and open source](../../research/topics/engine-and-open-source.md)
- [Pocket City 2](../../research/games/pocket-city-2.md)
- [Idle Miner Tycoon and AdVenture Capitalist](../../research/games/idle-miner-tycoon-and-adventure-capitalist.md)
- [Railroad Tycoon and OpenTTD](../../research/games/railroad-tycoon-and-openttd.md)
- [Cities: Skylines](../../research/games/cities-skylines.md)
- [TheoTown](../../research/games/theotown.md)
- [Timberborn](../../research/games/timberborn.md)
- [Anno 117](../../research/games/anno-117.md)
- [Tropico 6](../../research/games/tropico-6.md)

Other chapters and decisions: [01-gameplay-and-goals.md](01-gameplay-and-goals.md), [03-the-look.md](03-the-look.md), [../../decisions.md](../../decisions.md).

Step 1 code read: `src/sim/city.ts`, `src/sim/rng.ts`, `src/sim/terrain.ts`, `src/config.ts`.

External sources: the links in the Checked facts table above.
