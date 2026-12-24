# Chapter 1: Gameplay and goals

> Part of the game plan, chapter 1 of 9. Written 23 December 2026 by AI agents from the research notes, then reviewed by two critics and fact-checked against official sources. Status: draft for the owner to review.

This chapter covers what you do in the game, minute by minute and week by week: how you get rich, how the city grows, what the goals are, and how all 21 features fit together. Exact formulas belong to chapter 2 (Simulation and money), and the look belongs to chapter 3.

Words used below:
- **Core loop:** the few actions you repeat again and again, like "build, earn, spend".
- **Milestone:** a target that unlocks something new when you reach it.
- **Net worth:** everything you own, minus what you owe.
- **Upkeep:** the monthly running cost of a building or road.
- **Bump:** a moment when something new appears, so progress never feels like a flat grind.
- **Stake:** a share of something. You get that share of its profit.
- **Bond:** a loan the city takes.
- **Money sink:** something big to spend on, so money keeps mattering late in the game.
- **Colour map:** a view that colours the city by one thing, such as water or traffic. (Game makers call it an "overlay".)
- **Tier:** a population step with its own name, like Village or Town.
- **MMTS:** Hyderabad's suburban trains.

## 1. The fantasy

You build a new city in today's world, on land like Hyderabad's: the Musi river, lakes and giant balancing boulders on the Deccan plateau. You are its mayor. You are also a small business owner, starting with ₹50,000 of your own money and one chai stall. You lay roads and zones, and families move in and ask for water, schools and parks. Your stall grows into a tiffin centre, an Irani café, a biryani restaurant, a hotel full of tourists who came to see the Charminar you rebuilt, a mall, a Metro line and finally a share of the airport. Every tap does something you can see: a home grows a floor, coins fly to your wallet, and a citizen grumbles "Nakko, so much traffic!" until your Metro fixes it. It feels like Hyderabad because of the monsoon filling the lakes, kites at Sankranti, Bonalu drums, Ganesh immersion, Ramzan nights, Bathukamma flowers, autos on every road, and the real city's story told chapter by chapter as you rebuild its landmarks for everyone.

## 2. The two roles and how they connect

### The plain picture

You hold two wallets, shown as two pills in the top bar.

| Wallet | Colour | Belongs to | Money in | Money out |
|---|---|---|---|---|
| **City budget** | Blue | The city (you as mayor) | Taxes from homes, shops, offices and factories; business tax; city bus and train fares; city goal rewards | Upkeep; building public things; bond interest |
| **Tijori** (your fortune) | Gold | You as a business owner | Profits from your businesses and stakes; the mayor's salary; business goal rewards | Buying and upgrading businesses; gifts to the city; personal loan interest |

A new city starts with ₹10 lakh in the city budget (as in step 1) and ₹50,000 in your Tijori. Net worth is your Tijori cash, plus what your businesses and stakes are worth, minus your personal loans. The city budget is never part of your net worth, because it isn't yours.

**Shop zones and your businesses are different things.** Painted shop zones grow other people's small shops (a kirana store, a tailor). They pay tax to the city and meet the everyday shopping part of a home's basic needs. The Business tab places businesses you own, such as eateries, hotels and malls. Their profit goes to your Tijori. They are bigger, you choose where they go, and they don't compete with zoned shops for customers.

### How money moves between them

There are four honest links and no back doors.

1. **Business tax.** Your businesses pay the same business tax as everyone else (10% of profit to start; the mayor sets it between 0 and 20%). Raise it, and the city gets more while your own profit falls. There is no single right answer.
2. **The mayor's salary.** A small monthly payment from the city to your Tijori that rises with happiness and city size. A new neighbourhood at 75% happiness pays ₹750 a month; a big city at 90% pays about ₹2.7 lakh. It is never paid while the city budget is below zero.
3. **Investing in the city.** You can pay from your Tijori for public things.
   - **Gifts:** you fund a park, school or lake clean-up. The city owns it. You get a name plaque, happier citizens (so a higher salary) and more customers nearby. A gift lowers your net worth; the gift screen shows the customers it should bring.
   - **Stakes:** you build or buy into a tram line, a Metro line or the airport. You own your share, its fares or profit go to your Tijori, and the city budget pays nothing for your part.
4. **Loans** come from a made-up bank, never from one wallet to the other.
   - **City bonds:** cheaper, limited to about twice the city's yearly tax income.
   - **Personal loans:** dearer, limited to about half your net worth.
   - You can repay either at any time.

**What you can't do:** move city money into your Tijori except through the salary; exempt your own businesses from tax; sell public land to yourself. There are no bribes, no skimming and no corruption anywhere in the game. That keeps it cute and fair, and it also blocks money-printing loops.

### How the roles help each other

- **The mayor helps the owner.** A bigger, happier city means more customers. Businesses earn roughly ×0.7 when people are unhappy and up to ×1.3 when they're delighted. Landmarks bring tourists who fill your hotels, and a Metro station next to your mall brings shoppers.
- **The owner helps the mayor.** Your chai stall meets the Food need of nearby homes, so they upgrade and pay more tax. Your businesses create jobs. Your tram line takes cars off jammed roads.
- **Joint unlocks.** The biggest businesses need both a rich owner and a good city (see the ladder in section 4). You can't get rich by neglecting the city.

### For the builder

- Two balances, `economy.treasury` and `economy.tijori`, in whole rupees as plain `number`s. ₹100 crore is 1,000,000,000, far below `Number.MAX_SAFE_INTEGER`.
- Every price says who pays: `payer: 'city' | 'tijori'`. The only treasury-to-Tijori transfer is `salary`. Gifts go one way (`tijori → treasury`) with no refund. Stakes create an `OwnedAsset { kind, share, bookValue }`.
- The treasury may go below zero only through upkeep and interest. The salary is skipped (shown as "unpaid") while it is below zero. The Tijori may go below zero only through business losses; nothing can be bought until it is back above zero.
- One pure function, `settleMonth(state): MonthReport`, in `src/sim/economy.ts`. Round every line item with `Math.round`. Test that the change in treasury plus Tijori equals the sum of the report's lines, and that every balance stays a whole number.
- Chapter 2 owns the formulas: business income, salary curve, net-worth ageing, loan rates and limits.

## 3. The core loops

### The clock

**One game month lasts 60 seconds at normal speed, so a game year lasts 12 real minutes.** We keep the 60-second month because it gives a payday every minute, which matches the owner's "a café paying out every game month" and the money research. Everything below is timed from this clock. About 23 game years pass in a week of play at 40 minutes a day. The calendar just counts "Year 1, Year 2"; historic years appear only on story cards.

| Game month | What happens every year |
|---|---|
| January | Sankranti kites in the sky |
| February to May | Dry, hot season |
| June to September | Monsoon: lakes fill, streets can flood (light rain into October) |
| July | Bonalu |
| September | Ganesh immersion |
| October | Bathukamma, on the lakes |
| May, then moves | Ramzan nights, one month long, in May in years 1 to 3, then sliding one month earlier every 3 game years, as the real dates slide through the solar year |
| December | A one-line year-end card |

Each festival lasts one game month and brings decorations and a small boost. No festival ever makes anything worse. The two lake festivals each have a helper, an immersion pond for Ganesh immersion and the lake promenade for Bathukamma: with it nearby, the lake gets a "sparkling lake" bonus that month; without it, nothing changes (chapters 2 and 8). So that five festivals a year don't blur together, **each year from year 2 has one featured festival** that rotates: Bonalu in year 2, Ganesh immersion in year 3, Ramzan nights in year 4, Bathukamma in year 5, Sankranti in year 6, then round again. Year 1's Sankranti is a welcome only (kites, no goal), and the other festivals start at Village tier, so year 1 stays calm (chapter 8). The featured one gets a two-month lead-up (decorations go up, bookings rise), a goal and a bigger boost, so it lasts a season. **Year 1 is a gentle tutorial year:** the monsoon is drizzle only, so the lakes fill and nothing floods. Waterlogged streets can happen from Village tier, and real floods from Town tier. A bigger **City awards** screen comes every 5 game years (about an hour), not every December.

Chapter 2 restates every "per year" number (interest, how fast business values fall) for this 12-minute year. Real-world rates would make loans almost free.

### One minute: one game month

In a typical minute you drag a road, paint a few zones or place one business. You watch homes pop up and people walk in, read a thought bubble, and fix one small thing from the "what needs fixing" card. At the end of the month comes **payday**. Coins float from your three busiest businesses to the gold pill and taxes flow into the blue one, with a soft "ka-ching". Nothing needs tapping, because tapping 50 shops gets tiring.

### One phone session: 5 to 10 minutes

Phone sessions are short: research puts the typical one at about 4.5 to 6 minutes. So:

1. **Open:** a "While you were away" card shows what your businesses earned, plus one headline ("Bonalu is next month!").
2. **Look:** the goals card shows 3 pinned goals, and the fix card shows the single worst problem.
3. **Play** about 5 to 10 game months. You usually finish a goal or two and get at least one bump (see the bump table in section 4).
4. **Light business moments**, one tap each: a seasonal special (haleem at your café during Ramzan nights, kite stalls at Sankranti); a "busy corner" hint when a new station opens; or choosing which of two sites to open next.
5. **Once a game year or two**, glance at the city budget card: income, upkeep and the tax sliders.
6. **Stop at a natural point**, such as a milestone screen. The game autosaves all the time, and the goals card always says what's next ("Hotel unlocks at ₹50 lakh: you're 80% there").

### The first 10 minutes, step by step

The calendar stays paused until the first home stands: it starts on the tick after the first home finishes (chapter 7), so nobody feels rushed while learning. Roads and homes still go up before then.

1. **0:00 Welcome.** A green plain, the Musi, boulders and kites drifting overhead. A highway runs in from the map edge, with a small power substation beside it. "Name your city." The player taps **Start**.
2. **0:15 The advisor appears** (designed in chapter 4): "Welcome, Mayor! Let's build your first street." A glowing arrow runs from the highway.
3. **0:30 First road.** The player drags along the arrow. A see-through preview shows "8 tiles: ₹16,000". They lift their finger and tap the tick. The road pops in with a puff of dust and a soft "tok". The blue pill drops from ₹10.0 L to ₹9.84 L, and an undo arrow appears in the corner.
4. **1:00 First homes.** "Paint homes beside the road." The player zones 8 tiles. Little houses rise in 3 to 5 seconds each, lit by power the roads carry from the substation. A family walks in: "Hau! Nice place." The calendar starts: Year 1, January.
5. **1:30 First shops.** The demand bars show people want shops, so the player paints 4 shop tiles. The advisor: "These are the neighbourhood's own little shops. They pay tax to the city."
6. **2:00 First payday.** Taxes float into the blue pill (+₹4,200). The gold pill sparkles: "This is *your* money: your Tijori, ₹50,000."
7. **2:20 Your chai stall.** The player opens the **Business** tab and picks the chai stall (₹40,000). While they place it, a circle shows its 4-tile customer area and "about ₹3,900 profit a month". A small choice offers budget, standard or premium chai; standard is already picked. They put it on the busiest corner. Steam curls up, and the goal "Open your first chai stall" pays ₹10,000 to the Tijori.
8. **3:00 Second payday.** A profit label shows ₹3,900. A thin coin trail takes ₹390 of business tax to the city, and +₹3,510 flies to the gold pill. Then: "Mayor's pay +₹750 (happiness 75%)." The player learns how the wallets link by watching it happen.
9. **4:30 The first problem.** "Nakko! No water in my tap." The **What needs fixing** card slides in: "8 homes have no water. Why: no water tank is connected to your roads." **Show me** opens the water colour map with dry homes in red. **Fix** picks the water tank tool. The player places a tank by the lake, and the homes turn blue.
10. **6:00 The first upgrade.** Homes near the stall now have water, power and chai, so one grows into a two-storey house with a sparkle. The advisor: "Your stall helped this home grow. Good for the city, good for you." (+₹10,000 Tijori.)
11. **7:00 to 9:00 Growth.** The goals card ticks off "Give every home water". The player has about ₹47,000 in the Tijori and opens a second chai stall (₹42,800). It's June, so a drizzle starts and the lake shimmers a little higher. The year-1 monsoon never floods anything.
12. **About 9:30 First milestone: ₹1 lakh net worth.** A confetti screen says "Chai chain!" and unlocks the tiffin centre. The advisor opens **History chapter 1: "The city on the Musi"**, and a faded Charminar outline shows the long-term goal.
13. **10:00 A natural stopping point.** "Saved."

By now the player should feel: "I built a street, people moved in, my stall made money, and I fixed a problem myself."

### The first hour

Five game years go by in the first hour, one featured festival each.

| Minutes | What happens | New things |
|---|---|---|
| 0–10 (year 1) | The walk-through above | Roads, homes, shops, chai stall, water, first upgrade, ₹1 lakh |
| 10–20 | 300 people: **Village** tier. The advisor opens the city budget, and you move the home tax slider and watch the income and happiness preview change | School, clinic, police post, tiffin centre, the colour-map button that switches between maps, tax sliders |
| 18–24 (year 2) | First real monsoon: one street gets waterlogged. Featured festival: **Bonalu**, with drums and decorations | Storm drains |
| 20–30 | Bridge over the Musi earns history chapter 1's first star. ₹3 lakh and 10 level-2 homes: **Irani café** ("Ek pauna, do biscoot!") | Bridges, Charminar can be built |
| 30–40 (year 3) | Charminar opens and the first tourists arrive. Featured: **Ganesh immersion**, with a goal to build an immersion pond so the lake sparkles. History chapter 2 opens | Tourists, immersion pond |
| 40–50 (year 4) | Featured: **Ramzan nights** at about 0:40, an Old City night bazaar with haleem at your café. The substation is full, so the fix card asks for a power station | Power station, seasonal specials |
| 50–60 (year 5) | Featured: **Bathukamma** on the lake. ₹10 lakh: **biryani restaurant**. Town tier is close | Restaurant |

### A week, and beyond

At about 40 minutes a day, a week is about 4.5 hours of play.

| When | Play so far | What happens |
|---|---|---|
| Day 1 | 0–40 min | Most of the first hour |
| Day 2 | 40–80 min | ₹10 lakh restaurant; Town tier (city buses, factories, bonds); history chapter 3's scripted "Great Rain" |
| Day 3 | 1.3–2 h | ₹25 lakh cinema; ₹50 lakh hotel |
| Day 4 | 2–2.7 h | **Crorepati** (₹1 crore) and the mall: the first complete loop |
| Days 5–7 | 2.7–4.7 h | City tier, MMTS-style trains, film studio, history chapter 4 |
| Week 2 | 5–10 h | Your tram company, Metro rights, Big City tier, first Metro line |
| Weeks 3–5 | 10–25 h | Tech park, airport stake, Mahanagar tier, ₹100 crore projects |

## 4. Progression

### The fortune ladder

The owner's starting ladder had gaps of an hour or more, and research suggests a bump every 20 to 40 minutes. **What changed from your ladder, and why:**
- The chai stall comes at the start, so you own a business by minute 3.
- ₹1 lakh now opens a tiffin centre, a second food business close behind.
- New rungs at ₹3 lakh (Irani café), ₹25 lakh (cinema), ₹2.5 crore (film studio) and ₹25 crore (tech park) fill the long gaps.
- City buses belong to the mayor at Town tier, so the fix arrives before the jams. Your ₹5 crore rung becomes a tram or express-bus company.

| Net worth | Title | You can buy | Also needs from the city | Rough time |
|---|---|---|---|---|
| Start (₹50,000) | Chai stall owner | Chai stall, ₹40,000 | – | 0 |
| ₹1 lakh | Chai chain | Tiffin centre, ₹75,000 | – | ~10 min |
| ₹3 lakh | Café owner | Irani café, ₹2 lakh | 10 level-2 homes anywhere | ~25 min |
| ₹10 lakh | Restaurateur | Biryani restaurant, ₹6 lakh | Village tier | ~1 h |
| ₹25 lakh | Cinema owner | Cinema hall, ₹15 lakh | Town tier | ~1.5 h |
| ₹50 lakh | Hotelier | Hotel, ₹30 lakh | One tourist landmark built | ~2 h |
| ₹1 crore | Crorepati | Mall, ₹60 lakh | 50 level-3 homes anywhere | ~2.75 h |
| ₹2.5 crore | Studio boss | Film studio (made-up name), ₹1.5 crore | City tier | ~4 h |
| ₹5 crore | Transport boss | Tram or express-bus company | City tier | ~5.5 h |
| ₹10 crore | Metro builder | Elevated Metro line rights | City tier, and 20 or more road tiles jammed (or 40 or more busy) for 3 months | ~7.5 h |
| ₹25 crore | Tech-park developer | Tech park that rents to IT firms | 20 level-2 IT offices | ~11 h |
| ₹50 crore | Airport partner | A stake in the city's airport | Big City tier and one Metro line | ~16 h |
| ₹100 crore | City patron | A made-up landmark project, such as a Lakeside Sky Garden or a Deccan Innovation Dome | Mahanagar tier | ~25 h |

This table is the only place joint unlocks are defined; other sections refer back to it. The times are balancing targets, not promises. Early businesses pay for themselves in about 10 to 12 game months so the start feels quick; later ones take 15 to 20 once the city has grown enough to fill them. When its rung first opens, a later business pays back more slowly (chapter 2). Each extra business of the same type costs a little more (the second chai stall costs ₹42,800), so it pays to spread into new types rather than build 40 chai stalls.

**The first complete loop ends at the mall.** Everything up to ₹1 crore uses only the Mohalla, Village and Town tiers, with simple city buses as its only transport (one mode, no route editing; chapter 9), so it can be built, played and balanced first. Each later rung arrives together with its system (chapter 9). Until then it shows as "coming in a later update", never as a goal you can't reach.

**Heritage landmarks are never owned by the player.** Charminar, Golconda, the cable bridge and every religious site are built with city money, belong to the city and can't be bulldozed. The ₹100 crore projects are made-up modern places you pay for yourself.

### The transport ladder

| What | Who owns it | When |
|---|---|---|
| Autos | Nobody: they're just life on the roads | From the start |
| City buses | The city (fares go to the city budget) | Town |
| MMTS-style suburban trains | The city | City |
| Trams or express buses | You | ₹5 crore |
| Elevated Metro, like Hyderabad's | You | ₹10 crore |
| Underground Metro sections | You (about 3 times the cost) | Big City |
| Airport, stage 1 | The city builds it at the map edge | Big City |
| Airport stake and stage 2 terminal | You buy a share, which pays for stage 2 | ₹50 crore |
| International stage | Joint | Mahanagar |

Details are in chapter 2.

### City tiers

| Tier | People | Unlocks (city budget) |
|---|---|---|
| Mohalla (neighbourhood) | 0 | Roads, homes, shops, IT offices, water tank, parks (including the lake promenade) |
| Village | 300 | School, clinic, police post, tax sliders, colour-map button |
| Town | 2,000 | Fire station, city buses, factories, power station upgrades, city bonds |
| City | 8,000 | Hospital, college, MMTS-style station, storm-drain network |
| Big City | 25,000 | Flyovers, stadium, underground view, airport stage 1 |
| Mahanagar (metropolis) | 60,000 | Ring road, airport international stage |

**Do these fit the 64×64 map?** Roughly. About 300 of its 4,096 tiles are water and a few dozen are boulders. After roads (about a third of the land), shops, offices, services, businesses and the airport, about 1,300 tiles are left for homes. With 5, 12, 40 and 100 people per home tile at levels 1 to 4, an average of 46 gives about 60,000 people. That is why the top tier sits at 60,000 rather than the 1,50,000 an earlier draft suggested. Chapter 2 confirms this in the spreadsheet. Whether we ever add a second district is a question for chapters 7 and 9, because more tiles cost phone performance.

### Homes that upgrade (feature 4)

Every home has four levels: a small tiled house, a two-storey house, an apartment block and a tower. A home moves up a level when each of its **need groups** is "good enough". That idea comes from a well-known historical city builder: you don't need everything, and doing more earns a gold bonus.

| Need group | What meets it | How "near" is measured |
|---|---|---|
| Basics | Water and power (roads carry both) and a zoned shop nearby | Along roads |
| Food | Your eateries: chai stall, tiffin centre, café, restaurant | Within 4 tiles |
| Services | A school and a clinic | Along roads |
| Leisure | A park, clean lake, cinema or landmark | Within 6 tiles |
| Transport | A bus stop, tram stop, MMTS station or Metro station | Within 4 tiles |

- **Level 2** needs Basics and Food.
- **Level 3** also needs Services and Leisure.
- **Level 4** also needs Transport and happiness of at least 70%.

Upgraded homes hold more people, pay more tax, look nicer and unlock businesses (see the ladder). Shops and offices have 3 levels of their own (chapter 2).

### How eras work (feature 10)

**Decided by the owner on 23 December 2026: today's city, with five history chapters.** Chapters open in order as your city grows. Each one has a short story told by the advisor on 3 cards made from in-game pictures and text, 3 starred goals, that era's landmarks, and a building style. To keep the art small, the first version has one modern style plus the Old City style, used on landmarks and public buildings only. Home styles may come later. A chapter opens when its tier is reached **and** the previous chapter has at least one star. History chapter 2 also waits at least 15 game months after history chapter 1 opens, so it doesn't land in the busy tutorial stretch (chapter 8).

| Chapter | Opens at | Story years | Example goals (each gives a star) | Unlocks |
|---|---|---|---|---|
| 1. The city on the Musi | ₹1 lakh | 1518–1591 | Build a bridge over the Musi; build Charminar and ring its square with 6 shops; reach 300 people | Charminar (after the bridge goal), Golconda Fort (after the Charminar goal), the Old City style (after 300 people); Purana Pul-style bridge pieces, and the Qutb Shahi Tombs once Golconda is built (chapter 8) |
| 2. Pearls and palaces | Village, and 15 game months after history chapter 1 | 1687 to about 1900 | Build a bangle and pearl bazaar with 6 shops; build Chowmahalla, the clock-tower palace; keep 20 homes at level 2 | Chowmahalla Palace and Nizam-era trims for public buildings; after the first star, places of worship and the Secunderabad Clock Tower (chapter 8) |
| 3. After the Great Rain | Town | 1908 to the 1920s | Keep 3 out of 4 homes dry in a scripted heavy monsoon (you can retry); build twin reservoirs; drain 3 flooded streets | Reservoirs and a tamarind tree that saved lives (when it opens), the High Court (after the Great Rain), the Osman-era stone style for public buildings |
| 4. A new chapter | City | 1948–1990s | Run city buses with 2,000 riders a month; open your film studio; reach 15,000 people | The "Joining India" story card; two more places of worship and a boat jetty (chapter 8). MMTS-style trains arrive with City tier, not with this chapter |
| 5. Cyberabad | Big City | 1998–today | Open a Metro line; build the Cyber Quad, a glass IT tower (made-up name); build the cable bridge | The "A new state" story card; the Cyber Quad, the cable bridge and the glass style (chapter 8) |

Why this way: the tycoon fantasy is there from minute one; step 1 is already set in today's city; and your city ends up looking like the real one, with a heritage core and modern rings, which is lovely in a photo. Wording and sensitivities are chapter 8's job.

### Every bump in the first 10 hours

| Time | Bump |
|---|---|
| 0:03 | Your chai stall |
| 0:10 | ₹1 lakh, tiffin centre, history chapter 1 |
| 0:15 | Village tier, tax sliders |
| 0:19 | First featured festival (Bonalu) |
| 0:25 | Irani café |
| 0:30 | Charminar and tourists |
| 0:35 | History chapter 2, Ganesh immersion |
| 0:40 | Ramzan nights |
| 0:45 | Power station |
| 1:00 | Biryani restaurant |
| 1:15 | Town tier: buses, factories, bonds; history chapter 3 |
| 1:30 | The Great Rain; cinema |
| 2:00 | Hotel |
| 2:20 | Golconda; first level-4 tower |
| 2:45 | Crorepati and the mall |
| 3:30 | City tier: hospital, MMTS; history chapter 4 |
| 4:00 | Film studio |
| 4:45 | First MMTS line goal |
| 5:30 | Your tram company |
| 6:30 | Second City awards; tram line goal |
| 7:30 | Metro rights |
| 8:00 | Big City: underground view, airport stage 1, history chapter 5 |
| 9:00 | First Metro line opens; jams fall |
| 10:00 | First underground section |

No gap is longer than about 45 minutes, and festivals and endless goals fill the space between.

### For the builder

- Data in `src/data/milestones.ts` (`{ netWorth, titleKey, unlocks: BusinessId[], requires?: CityCondition }`), `src/data/tiers.ts` (`{ id, population, unlocks }`) and `src/data/chapters.ts` (`{ id, opensAt: CityCondition, prevStarsNeeded: 1, storyCards, goals, unlocks: { landmarks, styles } }`). `CityCondition` must be simulation state, never UI state (for example `jammedRoadTiles >= 20 for 3 months`, or chapter 2's 40 busy tiles).
- `BusinessDef`: `{ id, payer: 'tijori', baseCost, costGrowth, radius, capacity, spendPerVisit, upkeep, buildSeconds, footprint, levels }`. Chapter 2 sets the numbers. For reference, research found AdVenture Capitalist's businesses use cost growth of roughly 1.07 to 1.15.
- Footprints: chai stall 1×1; café, cinema and hotel 2×2; mall 3×3; tech park and stadium 4×4; airport stage 1 at 10×4 on a map edge; elevated Metro stations sit over roads.
- People per home tile by level: 5, 12, 40, 100 (chapter 2 tunes).
- Coverage: one `Uint8Array` per need group. Food, Leisure and Transport use straight-line radius; Basics and Services use road distance (breadth-first search). Recompute only when roads or buildings change. The upgrade check (`src/sim/growth.ts`, monthly) and the colour maps read the same arrays. Test with small fixed maps.
- `src/sim/progression.ts`: `checkUnlocks(state): Unlock[]` fires one celebration per unlock and records it in `state.unlocked` (a sorted array of ids; chapter 7).

## 5. Goals

### How goals work (feature 6)

- **The goals card:** up to 3 pinned goals, one tap away. The game suggests the next ones and the player can swap them. There are four kinds:
  - **Main:** the next milestone or tier, one at a time.
  - **City:** population, services, happiness.
  - **Business:** profits and openings.
  - **Requests:** a citizen's bubble you tap to accept ("Please, a park for the kids!").
- **Rewards go to the matching wallet:** city goals pay the city budget, and business goals pay your Tijori. Some unlock decorations instead, such as lamp posts, rangoli tiles or festival lights. Decorations are free to place and only make things look nicer.
- **Stars:** each history chapter has 3. One opens the next chapter; all three are for players who like to finish everything.
- **City awards:** every 5 game years, a short screen with "Cleanest lake", "Happiest mohalla" and the period's profit, plus a small decoration.
- **Endless goals:** when the written goals run out, the game makes new ones from fill-in-the-blank patterns ("Raise 20 homes in your lakeside mohalla to level 4"), so there is always a next step. The featured festival each year adds one of these.

### 20 example goals

| # | When | Goal | Reward |
|---|---|---|---|
| 1 | 0:30 | Lay a road from the highway into your land | ₹20,000 city |
| 2 | 2:20 | Open your first chai stall | ₹10,000 Tijori |
| 3 | 5:00 | Give every home water | ₹30,000 city |
| 4 | 6:00 | See a home upgrade thanks to your stall | ₹10,000 Tijori |
| 5 | 9:30 | Reach ₹1 lakh net worth | Tiffin centre; chapter 1 |
| 6 | ~15 min | Build a school and reach 300 people | Village tier |
| 7 | ~20 min | Upgrade 10 homes to level 2 | ₹20,000 city (one of the café's two conditions) |
| 8 | ~22 min | Build a bridge over the Musi | Star; Charminar can be built |
| 9 | ~30 min | Build Charminar | First tourists |
| 10 | ~35 min | Ganesh immersion: build an immersion pond near the lake, so the lake sparkles | ₹50,000 city, Ganesh immersion decorations |
| 11 | ~40 min | Ramzan nights: serve 600 plates of haleem from your café, or any eatery | ₹50,000 Tijori, Ramzan nights decorations |
| 12 | ~1:20 | Take a city bond and repay it | Advisor badge |
| 13 | ~1:30 | Keep 3 out of 4 homes dry in the Great Rain (or retry in a later heavy monsoon) | Star; "No flooded homes" becomes a badge for any monsoon |
| 14 | ~2:15 | Fill 40 hotel beds during Bonalu | Festival prize (Tijori; chapter 2 scales it), Bonalu decorations |
| 15 | ~2:45 | Become a crorepati (₹1 crore) | Mall |
| 16 | ~3 h | Keep happiness above 70% for 3 game years | Salary +10% for 3 game years |
| 17 | ~5 h | Clean a lake and hold Bathukamma on it | Festival prize (city; chapter 2 scales it), Bathukamma decorations |
| 18 | ~6:30 | Run a tram line with 1,000 riders a month | Tram colour choice |
| 19 | ~9 h | Open a Metro line with 3 stations and cut jams on its road by 30% | Metro colours |
| 20 | ~17 h | Own an airport stake and welcome 1 lakh tourists in a game year | Airport stage 2 decorations |

The festival goals (10, 11, 14 and 17) share one reward: a cash prize to the matching wallet (₹50,000 in the first five years; chapter 2 scales it after that) plus that festival's decoration set (chapter 8).

### The "what needs fixing" card (feature 7)

The card shows **one** problem at a time, the worst one right now:
- one line saying what's wrong ("38 homes can't reach a school");
- one line saying why ("The nearest school is across the river, with no bridge");
- **Show me:** moves the camera there and opens the matching colour map;
- **Fix:** picks the right tool.

The **‹** and **›** buttons show the next two problems (chapter 5; a swipe may come later, because it would fight the map's own gestures). When nothing is wrong it says something cheerful ("All good, Mayor. Chai?"). It never stacks up alerts.

### For the builder

- `GoalDef` in `src/data/goalDefs.ts` (chapter 7's name, so it doesn't share a name with the logic file): `{ id, kind, textKey, check: (s: State) => number /* 0..1 */, reward: { wallet?, amount?, unlock?, decoration? } }`. Logic in `src/sim/goals.ts`. Saves store goal ids and progress, never functions.
- The fix card scores problems every game day by `affectedPeople × severity × age`. The card shown changes only at payday and at mid-month, or at once when its problem is solved, so the water card can arrive at 4:30 (chapter 2). Each problem kind has `{ overlay, tool, textKey }`. Chapter 2 sets the weights.

## 6. Timers and pacing

**Allowed timers,** all short and none skippable for money:

| What | How long at normal speed |
|---|---|
| A zoned home or shop growing | 3–8 seconds |
| Your business being built | 5 s (chai stall) to 30 s (mall) |
| A Metro station | 20 s |
| A landmark | 1–2 game months (1–2 minutes) |
| Roads and city services (power, water, schools, clinics, police and the rest) | No timer: they work at once, even while paused |
| Payday | Every game month (60 s) |
| A featured festival | One season (3 game months, 3 minutes) |

**Game speed:** pause, ×1, ×2 and ×3, free and always there. ×1, ×2 and ×3 run 10, 20 and 30 fixed ticks a second, so fast-forward speeds up everything, including build timers, and a skip button has no reason to exist. While paused you can still build: things with a timer wait as plots and finish when the game runs again (chapter 7).

**Earnings while you're away:** only your businesses earn. The city is paused, so taxes, upkeep, salary and interest don't run, and nothing decays, burns or floods. The research suggested "50% rate for up to 8 hours", but that assumed real-time money; with 60-second months it would pay 240 months of profit. Instead, **you get about 1.5 months of your average profit for each hour away, up to 8 hours.** A night away pays about 12 months, roughly one good session: a nice welcome back, never better than playing. The card shows from 10 minutes away.

**Avoiding grind and boredom:**
- A bump every 20 to 45 minutes (see the bump table), and more often in the first hour.
- Costs rise with each extra business of a type, and each business has a limited customer area, so you have to grow the city to keep earning.
- Money sinks: landmarks, underground Metro, airport stages and upkeep that grows with the city.
- One featured festival a year, rotating, so each feels special and nothing is ever missed forever.
- Fixes unlock with problems: buses before the jams, drains before the floods.

### For the builder

- `src/sim/calendar.ts`: months, seasons, the festival table above, the featured rotation, Ramzan's slide, and the year-1 drizzle-only rule. A Vitest test checks it yields the months the tables in this chapter claim.
- `src/sim/offline.ts`: elapsed time clamped to 0–8 hours, negative clock jumps ignored. Store `lastSeenAt` on every autosave, on `visibilitychange` and on `pagehide`, because iPhone Safari can close a hidden tab without warning.
- Cap the frame step (at most 0.25 s of simulation per frame) so a long absence is handled only by `offline.ts`, never as a catch-up burst.
- Speeds `[0, 1, 2, 3]` run 0, 1, 2 or 3 times as many fixed 100 ms ticks, never a longer tick, so results never depend on speed (chapter 7). Payday coins come from at most 3 businesses as pooled sprites (chapter 3 sets the effects budget).
- Safari may delete a website's saved data after 7 days of Safari use without the player interacting with the site; a Home Screen app has its own count. Chapters 5 and 7 handle save export and the "Add to Home Screen" hint.

## 7. Failure and difficulty

**The gentle default has no game over and no bankruptcy.**

- **City budget below zero:** new public building stops and the salary goes unpaid, but services keep running. After 3 months in the red they work at half strength. The advisor offers three ways out: raise a tax a little, take a bond, or give from your Tijori. The bond limit is always visible.
- **Tijori below zero:** shown in red. Your businesses keep trading, but you can't buy anything until it's above zero. If a business loses money 6 months running, the advisor suggests selling it for 70% of its value.
- **Unhappy people:** bubbles first ("Kaiku no bus?"), then families move out and homes drop a level, which you can see. Your salary and customers fall. There are no riots, elections or disasters that destroy things.

**Challenge (feature 20, built later):**
- A **Challenge setting** for a new career city: half the starting money, tighter loans and stronger monsoons.
- **Short challenges** of 20 to 40 minutes, each with a clear win and loss. They reuse the normal map maker with a fixed starting map and money, so they're mostly data. Examples: "Keep 90% of homes dry through one monsoon with ₹30 lakh"; "Halve traffic on the IT corridor in 2 game years"; "Host the year's featured festival with every visitor happy", which rotates fairly through all five (chapter 9). Losing just means trying again, and wins unlock decorations for every city.

**Free-build (feature 18, built later, before challenges because it's mostly switches):** a separate kind of city chosen at "New city". It has unlimited money, everything unlocked and no build timers. Goals and milestones are off, and a "Free-build" badge shows in the top bar. It can never become a career city, so career milestones keep their meaning.

### For the builder

- Each save stores `mode: 'career' | 'freebuild' | 'challenge'` and `difficulty: 'relaxed' | 'challenge'`.
- `src/data/challenges.ts`: `{ seed, startState, win: Condition, lose: Condition, timeLimitMonths }`.

## 8. All 21 features in play

"When we build it" groups follow decisions.md; chapter 9 sets the exact steps.

| # | Feature | When and where it appears | Why it matters | When we build it |
|---|---|---|---|---|
| 1 | Homes, offices, factories growing, demand bars, pollution | Minute 1; factories at Town | The base loop; factories trade money for happiness | Core |
| 2 | Power and water carried by roads | Minute 1 (power), 4:30 (water) | Depth without laying pipes | Core |
| 3 | Schools, hospitals, police, fire along roads | Village, then Town | A placement puzzle feeding upgrades | Core; hospitals and fire stations come after 1.0, in step 22 (chapter 9) |
| 4 | Homes upgrade when needs are met | Minute 6; gates businesses | Makes "nicer" the reward | Core |
| 5 | Two wallets, loans, net-worth milestones | Minute 2; bonds at Town | The get-rich fantasy | Core |
| 6 | Goals | Minute 0, always pinned | Always a next step | Core |
| 7 | Colour maps, "why" tips, fix card | 4:30; map button at Village | The city explains itself | Core |
| 8 | Undo, price preview, autosave | Minute 0, everywhere | Trying things is safe | Core |
| 9 | Monsoon and lakes | Drizzle in year 1; floods from Town; history chapter 3 | The signature yearly challenge | Hyderabad layer |
| 10 | Eras, 1591 to today | Five history chapters | Mid-term goals and styles | Hyderabad layer |
| 11 | Landmarks that do something | Charminar ~30 min, Golconda ~2 h | Links mayor and owner through tourists | Hyderabad layer |
| 12 | Festivals | Sankranti welcome kites at minute 0; one featured each year from year 2 | Rhythm and charm, no fear of missing out | Hyderabad layer |
| 13 | Autos, buses, MMTS, Metro | Autos from start; buses at Town; MMTS at City; Metro at ₹10 crore | A problem, then a fix you own | Hyderabad layer |
| 14 | Thought bubbles | Minute 1 | Feedback with a face | Charm |
| 15 | Friendly advisor | Minute 0 | Teaches through small tasks | Charm |
| 16 | Day and night, rain, animation, sound, music in five styles | From the first build (chapters 3, 6); two music styles first, the others as the city grows | Mood and life | Charm |
| 17 | The city looks nicer the better you run it | Home levels, decorations | Beauty is the reward | Charm |
| 18 | Free-build mode | "New city" menu | Pure creativity | Later |
| 19 | Photo mode | Menu and milestone screens | Sharing on WhatsApp | Later |
| 20 | Short challenges | After Town tier | Bite-sized tension | Later |
| 21 | Telugu and Hindi | Language picker on the first screen | Reaches local players | Later |

## 9. What we keep and what changes from step 1

**We keep:**
- The 64×64 map, the 1591 seed, the 2:1 diamond tiles and the river, lakes and boulders. Saves store the tiles themselves, not just the seed, so a map looks the same on every device (chapter 7).
- The three zones: homes, shops, IT offices.
- Step 1's prices: road ₹2,000 a tile, zone ₹500, bulldoze ₹200, clearing boulders ₹5,000. Building is cheap; growth and upkeep are where money matters.
- `START_MONEY` of ₹10 lakh, which becomes the city budget.
- `formatRupees` with Indian digit grouping, and the friendly refusal messages.
- The `City.check()` before `City.apply()` pattern, which grows into the price preview.

**What changes:**
- **One wallet becomes two.** `City.cash` splits into `treasury` and `tijori`, and the out-of-money message names the wallet ("The city budget is short" or "Your Tijori is short").
- **Short money labels.** A small `formatShort()` for the top bar: ₹10.0 L, ₹1.25 Cr. Modern browsers can make "10L" with `Intl.NumberFormat('en-IN', { notation: 'compact' })`, but our own helper gives the exact look we want, with fixed decimals and spacing, the same on every phone, including older Android ones.
- **Preview, then confirm.** Step 1 builds each tile as the finger drags over it. Now a drag shows a see-through preview with the total price for the whole stroke, and building happens only when you tap the tick, all or nothing.
- **Undo (new).** You can undo anything since the last payday, refunded to the wallet that paid. Loans and gifts can't be undone; you repay a loan instead. The controls are chapter 5's job.
- **Autosave and load (new, chapter 7).**
- **A highway and bridges (new).** The map gets a highway entry at its edge with a small power substation, and a rule that homes must connect to it. Step 1 refuses roads on water ("Bridges come later"); bridges now arrive with history chapter 1.
- **A Business tab** in the toolbar (`src/ui/hud.ts`). Chapter 5 sets the layout.
- **New simulation modules** next to `city.ts`, with no Phaser code inside: `economy.ts`, `growth.ts`, `calendar.ts`, `goals.ts`, `progression.ts`, `offline.ts` (chapter 7).
- **GAME_DESIGN.md is updated.** "Sandbox: no fail state, no timer" becomes "gentle career with goals and short honest timers; free-build is separate". The roadmap moves to chapter 9, and the core loop gains "open businesses, get rich".

### For the builder

The save must hold: `formatVersion`, `mode`, `difficulty`, calendar month, random-number state, tile layers, both wallets, owned businesses with per-type purchase counts, stakes, loans, the `unlocked` list (a sorted array of ids, chapter 7, so celebrations don't repeat after loading), goal progress and pinned goals, chapter stars, and `lastSeenAt`.

## 10. Decisions for the owner

1. **How should eras work?**
   - **Today's city with history chapters:** you play in a modern city from minute one, and history arrives as stories, landmarks and styles.
   - **A city that travels through time:** you start as a small 1591 town and the whole city moves through eras, as in an island-ruler game with four eras. Malls, the Metro and the airport wait until the last era, hours in.
   - **Separate history maps:** short stand-alone scenarios set in each era, next to a modern career city. They need much more art and many more maps.
   - **Recommended: today's city with history chapters.** The get-rich fun starts at once, and it needs far less art (our rough guess) because there's only one city and the styles go on landmarks and public buildings.
   - **Decided on 23 December 2026: today's city with history chapters.**
2. **How hands-on are your businesses?**
   - **Light:** you place a business, upgrade it, pick a price level (budget, standard or premium) and tap the odd seasonal special. It runs itself.
   - **Medium:** you also choose staff and opening hours, which change costs and customers.
   - **Deep:** you set menus, prices per item and stock.
   - **Recommended: light.** It keeps one-finger play simple and the mayor's job in view, and more depth can come later without breaking saves.

## 11. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Your fortune grows so big that the mayor's job stops mattering | Profits depend on happiness; big unlocks need city conditions; the salary rewards good running |
| The clock makes festivals and yearly rules feel wrong | One clock (60 s months, 12-minute years), one featured festival a year, awards every 5 years, chapter 2 restates yearly rates |
| A mid-game grind between ₹1 and 10 crore | Film studio at ₹2.5 crore, tram company at ₹5 crore, City tier, history chapter 4, MMTS goals |
| Loans become an always-right move with 12-minute years | Chapter 2 sets rates against business payback; borrowing limits and limited customer areas cap the gain |
| Too much money late in the game | Rising costs, upkeep that grows with the city, big sinks |
| Population tiers don't fit the map | Tiers set from a capacity check (top tier 60,000); chapter 2 confirms in the spreadsheet |
| Too many systems for a beginner on a phone | One new system per unlock, taught by one advisor task; one fix card |
| Away earnings breaking the balance | 1.5 months per hour, capped at 8 hours, clamped clock, frame-step cap |
| Timers that feel like a paywall | Every build under 30 s except landmarks (2 minutes at most); free fast-forward; no skip button exists |
| History art taking over the project | Two styles on landmarks and public buildings only; story cards from in-game pictures |
| Big systems (transport, tourism) stall the project | The first complete loop ends at the mall and keeps both small: simple city buses and tourists from two landmarks; every other mode comes after 1.0 (chapter 9) |
| Upsetting people | Heritage and religious sites are never owned, harmed or bulldozable; all five festivals treated equally; neutral captions; made-up brand and title names (chapter 8) |
| The money numbers are guesses | Model the ladder in a free spreadsheet, then let a test bot play 3 hours with no screen and check ₹1 crore lands at 2.5 to 3 hours |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Typical phone game sessions last about 5 to 6 minutes | Corrected: about 4.5 to 6 minutes, depending on the report | [GameDev Reports summary](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks), [GameAnalytics Q1 2024](https://gameanalytics.com/reports/mobile-games-benchmarks-q1-2024) |
| Hyderabad founded on the Musi in 1591; Charminar dates from 1591 | Confirmed (some say finished 1592; fine for a story card) | [Telangana Tourism: Charminar](https://telanganatourism.gov.in/partials/destinations/heritage-spots/hyderabad/charminar.html) |
| 1948: Hyderabad joins India; 2014: capital of the new state of Telangana | Confirmed; it was the shared capital with Andhra Pradesh until 2 June 2024 (for chapter 8) | [Telangana Tourism: Formation Day](https://telanganatourism.gov.in/blog/Telangana_Formation_Day.html), [The News Minute](https://www.thenewsminute.com/telangana/day-year-how-hyderabad-became-part-union-india-88407) |
| The monsoon brings rain from June to October | Confirmed: mainly June to September, withdrawing about mid-October | [Telangana Today](https://telanganatoday.com/monsoon-begins-withdrawal-from-telangana) |
| The great Musi flood and the reservoirs that followed | Corrected: the story card says "1908" with no exact day | [Telangana Today: 1908 flood](https://telanganatoday.com/hyderabads-1908-musi-flood-how-a-disaster-transformed-the-city) |
| Sankranti kites in mid-January; Bonalu in Ashada; Bathukamma on lakes during Navratri | Corrected: Bonalu is about July, not July to August | [Incredible India: Kite Festival](https://www.incredibleindia.gov.in/en/festivals-and-events/telangana/international-kite-sweet-festival), [Incredible India: Bonalu](https://www.incredibleindia.gov.in/en/festivals-and-events/telangana/bonalu), [Telangana Tourism: Bathukamma](https://telanganatourism.gov.in/bathukamma/about-bathukamma.html) |
| Ganesh immersion falls about September | Confirmed (25 December 2026): the Hussain Sagar immersion was set for 6 September in 2025 and 25 September in 2026; it follows the lunar calendar, so the date moves | [Telangana Today 2025](https://telanganatoday.com/ganesh-idol-immersion-in-hyderabad-to-be-held-on-september-6-at-hussain-sagar), [Telangana Today 2026](https://telanganatoday.com/ganesh-bids-adieu-amid-drums-dances-and-devotion-in-hyderabad) |
| Ramzan's dates slide earlier through the solar year | Confirmed (25 December 2026): the lunar year is about 11 days shorter, so Ramzan comes about 10 to 11 days earlier each year, a full cycle in about 33 years | [IslamQA](https://islamqa.info/en/answers/170701/why-does-ramadan-change-every-year) |
| The Nizams' rule of Hyderabad dates from 1724 | Confirmed in chapter 8, which owns history: "From 1724 the Nizams ruled the region on their own" | [Chapter 8](08-the-hyderabad-layer.md) |
| "Hau", "nakko" and "kaiku" mean yes, no and why in Dakhni | Confirmed | [Hyderabad History Project](https://medium.com/@hyderabadhistoryproject/not-urdu-not-hyderabadi-hindi-it-s-dakhni-understanding-our-spoken-language-7520ff4ced06) |
| Irani cafés and "Ek pauna, do biscoot" | Confirmed; the phrase is fading, so it's a nostalgic touch | [The News Minute](https://www.thenewsminute.com/article/ek-pauna-do-biscoot-why-hyderabads-irani-cafes-are-disappearing-115625) |
| Hyderabad's Metro is elevated and opened in November 2017 | Confirmed | [L&T Metro Rail](https://www.ltmetro.in/media/36018/press-release-29th-november-2017-honourable-prime-minister-narendra-modi-flags-off-hyderabad-metro-rail-operations-commence.pdf) |
| Cyber Towers opened in 1998; the cable bridge opened in 2020 | Confirmed | [L&T: Durgam Cheruvu bridge](https://www.larsentoubro.com/pressreleases/2020/2020-09-25-lt-built-iconic-durgam-cheruvu-cable-stay-bridge-dedicated-to-the-people-of-hyderbad), [The Hans India](https://www.thehansindia.com/posts/index/Andhra-Pradesh/2013-11-23/Hi-Tec-City-completes-15-yrs-Naidu-pays-visit/77666) |
| Charminar holds a mosque; other active places of worship need protecting | Confirmed | [Siasat](https://www.siasat.com/for-prayers-in-charminars-mosque-seek-permission-from-asi-delhi-asi-telangana-2106382/), [Incredible India: Birla Temple](https://www.incredibleindia.gov.in/en/telangana/hyderabad/birla-temple) |
| Business costs grow by a fixed rate per copy owned | Corrected: 1.07 is AdVenture Capitalist's first business; its others run to about 1.15, which is not a general design rule | [The Math of Idle Games, Part I](https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i) |
| A timer-and-paid-skip phone city builder was criticised; a timer-free one was praised | Confirmed | [Gamezebo](https://www.gamezebo.com/reviews/simcity-buildit-review-the-waiting-game/), [TouchArcade](https://toucharcade.com/2018/07/31/pocket-city-review/) |
| Other tycoon games keep a personal fortune apart from the company or treasury | Corrected: one judges by personal net worth in some scenarios only; another's personal fund is fed by skimming, which we don't copy | [Gamepressure](https://www.gamepressure.com/tropico-6/the-broker/z9c006), [Giant Bomb](https://www.giantbomb.com/games/3030-10886/) |
| Interest-only loans with low starting rates | Corrected: interest-only confirmed; "repay any time" is our own rule | [OpenTTD wiki](https://wiki.openttd.org/en/Archive/Manual/Settings/Initial%20interest) |
| Homes upgrade when each need group passes a threshold, not every need; extra gives a gold bonus | Confirmed | [Anno Union devblog](https://www.anno-union.com/?p=20803) |
| A city builder moves the whole city through four eras | Confirmed | [Gamepressure: Tropico 6 eras](https://www.gamepressure.com/tropico-6/eras/z6c003) |
| Endless generated goals after the campaign | Corrected: confirmed that they exist; the reason given in the research is not confirmed | [Steam discussions](https://steamcommunity.com/app/2185060/discussions/0/594018181914318634) |
| Another city builder locks transit far behind the traffic problem | Confirmed (25 December 2026): a review says TheoTown locks buildings and infrastructure until a population level, and the city needed transit well before any was offered | [148Apps: TheoTown review](https://www.148apps.com/reviews/theotown-review/) |
| JavaScript holds whole numbers exactly up to about 9 × 10^15 | Confirmed | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) |
| `Intl.NumberFormat('en-IN')` can't give lakh and crore labels | Corrected: compact notation does give "10L" and "1.3Cr"; we write our own helper for the exact look and older phones | [MDN: Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat) |
| Free-build modes are usually separate cities with goals off | Still not confirmed (searched 25 December 2026); it is our design choice either way | – |
| Safari deletes site data after 7 days without a visit | Corrected (25 December 2026): only days of Safari use count, and the player must not interact with the site; Home Screen apps have their own count and aren't expected to lose data | [WebKit blog: Full Third-Party Cookie Blocking and More](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) |

## Review notes

- One clock now runs the whole chapter: 60-second months and 12-minute years, with a season table, a gentle year 1, one featured festival a year, and City awards every 5 game years. The first-hour, week and feature tables were re-timed to match.
- All five festivals are in the yearly rhythm and the goals, including Ganesh immersion and Ramzan nights, and Ramzan slides through the year.
- Joint unlocks are defined only in the ladder. The water map, Charminar and the colour-map button each arrive at one moment, and power comes from a starting substation by the highway.
- The ladder lists what changed from the owner's version. A film studio at ₹2.5 crore and a bump table show something new every 20 to 45 minutes, and a transport ladder says who builds the airport.
- Population tiers were cut to a top of 60,000 after a capacity check of the 64×64 map, with people-per-level numbers.
- The walk-through numbers now add up (₹3,900 profit, ₹390 tax, ₹3,510 to the Tijori). The early salary is smaller than the stall's profit, and the mayor's tax sliders appear at Village tier.
- Formulas moved to chapter 2. The builder boxes keep data shapes and rules: rounding, no salary while the budget is in the red, undo since the last payday, the save fields, and iPhone pause handling.
- A first complete loop that ends at the mall was added. Features 18 to 21 are marked "Later", history styles are cut to two on landmarks and public buildings, and titles are neutral.
- Updated on 24 December 2026 to match chapters 2, 7 and 8: speeds run more fixed ticks, roads and services have no timer while things with one wait as plots when paused, the calendar starts after the first home finishes, year 1's Sankranti is a welcome only, Ramzan nights comes at about 0:40, history chapter 2 waits 15 months after history chapter 1, Ganesh immersion never dirties the lake, goals 10, 11, 13, 14 and 17 follow chapters 2 and 8 with one shared festival reward, the Metro rung also accepts 40 busy tiles, tram stops count for Transport, the fix card refreshes at payday and mid-month, later businesses pay back slowly at their rung, the lake promenade is a park, and the goals data file is `goalDefs.ts`.

## Sources

Research notes:
- [Money design](../../research/topics/money-design.md)
- [Hyderabad](../../research/topics/hyderabad.md)
- [Extras](../../research/topics/extras.md)
- [Simulation](../../research/topics/simulation.md)
- [Transport](../../research/topics/transport.md)
- [Controls, app stores and sound](../../research/topics/controls-app-stores-and-sound.md)
- [Talks, player trends and process](../../research/topics/talks-player-trends-and-process.md)
- [Pocket City 2](../../research/games/pocket-city-2.md)
- [Mobile city builders](../../research/games/mobile-city-builders.md)
- [Idle Miner Tycoon and AdVenture Capitalist](../../research/games/idle-miner-tycoon-and-adventure-capitalist.md)
- [Anno 117](../../research/games/anno-117.md)
- [Railroad Tycoon and OpenTTD](../../research/games/railroad-tycoon-and-openttd.md)
- [Tropico 6](../../research/games/tropico-6.md)
- [Two Point Hospital and Museum](../../research/games/two-point-hospital-and-museum.md)
- [TheoTown](../../research/games/theotown.md)

Step 1 code and docs read: `src/sim/city.ts`, `src/sim/format.ts`, `src/sim/terrain.ts`, `src/config.ts`, `docs/GAME_DESIGN.md`, `docs/memory/decisions.md`.

External sources: the links in the Checked facts table above.
