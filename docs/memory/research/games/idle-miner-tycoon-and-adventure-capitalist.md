# Idle Miner Tycoon (Kolibri Games) and AdVenture Capitalist (Hyper Hippo)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Idle Miner Tycoon (Kolibri Games, Germany, 2016) and AdVenture Capitalist (Hyper Hippo, Canada, 2014) are two of the biggest 'idle' or 'tycoon' phone games, with over 150 million and over 50 million downloads. You buy something that makes money, use the money to buy more, and hire managers so the money keeps coming even while the game is closed. In Idle Miner Tycoon you watch little miners dig, an elevator lift the ore and workers carry it to sell, and you upgrade whichever step is slowest. AdVenture Capitalist starts you with a lemonade stand and takes you up to businesses on the Moon and Mars. Both were made quickly by tiny teams in Unity, then improved every week. Their success comes from simple maths: costs rise faster than income, regular bonuses feel like treats, and coming back after time away pays off. Critics found them shallow, and players dislike long ads, loot boxes and lost saves. Lessons for our game: make the city's slowest part easy to see and fix; reward coming back with a friendly 'while you were away' summary; and keep the game rules in plain code, separate from the drawing code, so they can be tested and balanced.

## At a glance

| | |
|---|---|
| Developer | IDLE MINER TYCOON (IMT): Kolibri Games, Berlin. Founded 2016 as Fluffy Fairy Games by five people (four started in a student apartment near Frankfurt, with no outside funding). Renamed Kolibri Games in October 2018 and moved to Berlin in January 2018. Ubisoft bought 75% in February 2020 at a reported EUR 160M valuation. Other games: Idle Factory Tycoon (2018), then Farm, Pirate, Restaurant, Firefighter, School, Mail, Taxi and Bank Tycoon (2020-22). ADVENTURE CAPITALIST (AdCap): Hyper Hippo Productions/Entertainment (later 'Hyper Hippo Games'), British Columbia, Canada. Founded by the creator of Club Penguin; sources give the founding year as 2012 or 2014. Kongregate published the iOS version, and a Kongregate producer (author of 'The Math of Idle Games') was lead producer on the mobile version. Spin-offs: AdVenture Communist (Steam early access in August 2016; iOS/Android in November 2017) and AdVenture Ages. |
| Released | IMT: July 2016 (iOS/Android); the store listing was at version 5.72.1 in December 2026 and the game was still updated roughly weekly (160+ updates by about 2021). AdCap: browser (Kongregate) 30 May 2014; Android December 2014; iOS 18 February 2015; Windows/OS X 30 March 2015; Linux 24 July 2015; PS4 (North America) 16 August 2016. A Steam relaunch in late 2026 drew backlash (GamingHQ, 17 December 2026). |
| Platforms | IMT: iOS and Android phones (portrait, one-handed). The App Store listing is 318 MB, rated 13+ and says it 'contains loot boxes and advertising'. AdCap: browser (first on Kongregate), Android, iOS, Steam (Windows/Mac/Linux) and PS4; 'six platforms' by 2020. |
| Engine and tech | Both are made in Unity (C#). IMT: Kolibri's blog (February 2019) describes a Model-View-Controller (MVC) setup. Models (game logic and data) and controllers are plain C#. Only the View is a Unity MonoBehaviour on a small prefab, so logic can be unit-tested with 'fake views' and runs without a scene. They use Unity's asset store and Unity's built-in unit testing, analytics and performance reporting. Art is painted in Photoshop and set up in Unity, including music, animations and particles; builds are managed with Git. They built their own A/B-testing framework and data platform (from 2020). AdCap: Unity. The designer was given 'a couple of weeks to learn Unity and build a prototype'. Giant Bomb's description implies an early Flash version on Kongregate, but this is unconfirmed. |
| Team and development time | IMT: about 4 people built it in about 8 weeks to launch (Wikipedia and Kolibri). Their stated process: concept, then a simple prototype (no 3D art, IAP, social features, localisation, ad mediation, long-term goals or cloud save), then about 8 weeks of internal tests and about 4 weeks of external tests, then scale up. Kolibri had 100+ staff by about 2021, 120+ in 12 teams (Ubisoft studio spotlight, about 2022) and 115 in 2024 (Wikipedia). Each weekly event mine is made by about 3 remote artists. AdCap: built in a six-month 'make anything you want' window after Hyper Hippo's previous game (Mech Mice) failed. Two people pitched it (a designer and a producer), with a part-time artist and no UI/UX designer at first. Features and marketing were planned on sticky notes. Hyper Hippo cut 13 staff (about 27% of the studio) in November 2023. |
| Business model | Both are free-to-play with rewarded ads and in-app purchases. IMT: 'pay-or-wait' design ('You can't lose an idle game'). Rewarded ads reportedly make up about 60% of revenue, with about 8 ads per session per day and 52% ad engagement. The same source gives IAP as about 60% too, so both splits are approximate (GameAnalytics). App Store prices in December 2026: Super Cash from $1.99 to $19.99, Starter Package $4.99, Double Cash $6.99, Premium Pass $9.99, plus chest and event offers. Chests are random loot boxes. A season pass that boosts event-mine rewards was 'huge for our revenue'. Weekend event mines 'often doubled revenue'. A 2020 player review mentions a $15 ad-removal purchase that is no longer listed. AdCap: Gold (premium currency, bought or earned in small amounts; can buy angel investors without resetting, or a day of idle income instantly). MegaBucks (from events, ads and Earth milestones; can be bought with in-game money at rising prices, starting at 1 decillion). Golden tickets (10 MegaBucks) multiply one business by 7.77x. Rewarded video ads came with a studio rule that the benefit must be obvious, so 15-30 seconds of watching is an easy trade. On Steam, players reportedly must pay premium currency for boosts that mobile players get from ads (2026). |

## Reception

Both games are hugely popular with players but got lukewarm reviews from critics. IMT: 150M+ downloads by September 2022 ('more than any other mobile idle title', per Ubisoft); 4.7/5 from 871K App Store ratings and 4.5 from 5.8M Google Play reviews (December 2026). Early D1 retention was about 63-81% (about 75% cited at Quo Vadis 2019), against about 40% for top games. Average sessions are about 10 minutes, mostly in Europe and the Americas. AdCap: about 25,000 new users a day on Kongregate at launch, and about 3M downloads at once from App Store featuring. 55M+ mobile downloads by January 2020 and 50M+ cited in 2021; Hyper Hippo's games have 80M+ installs overall. Critics: Pocket Gamer gave 3/10 (1.5 stars, February 2015), 148Apps 3.5/5 (good as a satire of capitalism, otherwise a 'waste of time'), Push Square 7/10 (PS4, 2016). Steam was 'Very Positive' (about 38K English reviews; an aggregator counts about 87.6% positive of about 60K) before the late-2026 relaunch backlash.

**Praised**

- IMT: a production chain you can read at a glance on one portrait screen (mine, carry, sell, upgrade), built to pick up 'on a 10-minute train journey'
- IMT: managers and offline earnings; players say it 'completely taken over my life'
- IMT: constant fresh content, with weekly themed event mines (127+ by November 2020, e.g. a cheese mine) and seasonal and cause events (Pride, Green Game Jam)
- AdCap: satirical tone and a distinctive brand, with a 1950s monocle-and-top-hat tycoon on a lime-green background that stood out among store icons
- AdCap: the fantasy of going from a lemonade stand to the Moon and Mars, with progress you can always see
- Both: rewarded ads seen as optional and worth it (AdCap players on Steam call them 'optional and rewarding')
- AdCap: some strategy in balancing upgrade cost against return, and in min-maxing angels and multipliers for mid-core players
- Both: relaxing, no-fail progress; some players find the grind calming

**Criticised**

- AdCap (Pocket Gamer 2015): 'little reward for progress', 'zero imagination regarding achievements', 'run-of-the-mill'; the IAPs make you feel 'part of the joke, rather than being in on it'
- AdCap (148Apps): as a plain clicker it is a 'waste of time'
- Both: grind and burnout; players say the game 'gets old after a while endlessly trying to upgrade mines' (IMT Google Play review)
- IMT: ads 'super long'; a season pass felt not worth $9.99 because of few rare chests; Super Cash chest prices too high; random loot-box chests and managers
- AdCap (Steam): ads appearing too often, failing to load or giving no reward; an aggregator calls the monetisation 'predatory' (weak source)
- AdCap Steam relaunch (December 2026): save and cloud-sync rollbacks, missing premium currency, businesses stopping income, frozen buttons and loading screens, Steam players forced to restart with no carried-over progress, a boost screen that spent premium currency without clear confirmation, suspicious leaderboards, and no meaningful compensation
- IMT: some 'pay to win' complaints (only from a weak AI-generated source, unconfirmed)

## Core loop and progression

IMT, minute to minute: the mine is a vertical stack of shafts in portrait view. Miners in each shaft dig ore into a container. An elevator carries loads to the surface. Ground transporters carry them to the warehouse, where they become cash. Kolibri describes the core loop as Mine, Transport, Sell, Upgrade, all on one screen, with a deliberate choke point between each stage. The player taps each stage to work it until a manager is hired, then spends cash levelling up whichever stage is the bottleneck. A guide example: the elevator needs about level 10 to keep up with a level-5 shaft. Shafts deeper down give more valuable ore but cost exponentially more, and a barrier must be cleared with money and real-world waiting time before each one. Managers come in Junior, Senior and Executive tiers, hired at a rising cost and assigned at random. Their perks are boosts you trigger yourself, e.g. a 40% (Junior) to 80% (Executive) upgrade discount, or faster walking or loading. Selling a manager refunds 50% of its price, or 100% if you watch an ad.

IMT, in one session (about 10 minutes): collect idle cash, fix the bottleneck, trigger perks, watch an optional ad boost (about 8 ad views per session per day on average), open new shafts, and check on the event mine.

IMT, over weeks: mines on several continents, each with its own colour-coded cash (Normal yellow, Ice blue, Fire red, Dawn pink, Dusk purple, Ancient blue-green). Prestige can be done up to about 5 times per mine (from a guide; may be out of date), and later mines give bigger multipliers. Movable Super Managers (2.0 rework) can be placed in any shaft, elevator or warehouse. Added over time: a world map, expeditions (co-op, where more teammates means faster rewards), skill trees, research, an 8-league system, Tesseract, Chrono Mine and pets. Weekly limited-time event mines and a season pass round it out. There is no failure: 'You can't lose an idle game'. Kolibri added features in order of complexity: first a shop, then events, then social features over two years ('do the right things at the right time').

AdCap, minute to minute: you start on Earth with one lemonade stand. Tap a business to start its progress bar and collect money when it fills. Buy more of the same business (in bulk: x1, x10, x100 or max) and buy more types of business, from Lemonade Stand up through ones like hockey teams and oil companies (the ten-business list was not checked). Hiring a manager automates a business, including while you are offline. Upgrades multiply profit. Milestones double speed and stack: 25 and 50 Lemonade Stands each give x2.

AdCap, mid and long term: 100 trillion dollars on Earth unlocks a new world (Moon, Mars). Prestige ('angel investors') is earned from lifetime earnings and resets the run, with a revenue bonus per angel. Angels can also be spent on angel upgrades (not checked). Weekly multi-day events with their own businesses have run since October 2015. MegaBucks and golden tickets give extra goals beyond the main game. The team balances every progress interval by hand, so that returning after 20 minutes or a day both feel rewarding. Like IMT, there is no fail state.

## Economy and simulation

There are no agents in a real sense in either game. Both are deterministic rate maths with visual stand-ins.

AdCap formulas (Kongregate's 'Math of Idle Games', October 2016, by the AdCap mobile lead producer). Next cost = base x growth^owned. Lemonade Stand: growth 1.07, base cost about 4 (3.738), base output 1.67/s; at 10 owned the next one costs 7.87 and total output is 16.7/s. Output = base x owned x multipliers, so output grows linearly while cost grows exponentially. That gap is the built-in 'energy system without an energy currency' (GDC 2016 'Idle Chatter'). Bulk cost for n more = b x r^k x (r^n - 1)/(r - 1). Max affordable = floor(log(c(r - 1)/(b x r^k) + 1)/log r). Ownership milestones (25, 50, ...) give stacking x2 boosts. These create the 'bumps' that the GDC 2016 talk argues for: 'Smooth curves are boring.'

AdCap prestige: angels = 150 x sqrt(lifetime earnings / 1e15). Doubling your angels takes about 3-4x the previous run's lifetime earnings. Compare Cookie Clicker (cube root, about 8x) and Egg, Inc. (about 128x). Prestige 'takes a log' of the runaway growth curve and keeps the numbers manageable.

Offline earnings: AdCap's managers keep earning offline, and a gold purchase gives a day's idle income at once. IMT's managed stages earn 'idle cash' offline. The exact offline cap or formula for either game was not confirmed. The 2016 GDC talk lists the options: limit offline time (a timer or percentage cap) to pull players back; calculate offline the same as online; or rely on exponential costs as a natural soft cap. It argues that games without hard caps still keep players well.

IMT has its own queueing-style throughput model: each stage has capacity (load), speed (walk, move, load) and worker count. The stage with the lowest throughput sets income, which teaches players to spot and fix bottlenecks. The simulation is easy to read because the bottleneck is visible: carts and piles back up. Big numbers use K/M/B/T, then two-letter units (aa, ab, ...) after trillions. The Math of Idle Games series also discusses chained generators (Part II, e.g. a High Schooler costs 5 x 1.1^n in Derivative Clicker). There is no transport network, traffic or services simulation in either game.

## Characters and agents

IMT: the workers are small cartoon miners walking back and forth in each shaft, plus an elevator operator and transporters on the surface. Their walking and loading speed are upgradeable stats, and you can see them change (faster walking, more workers appear as you level up). This makes the economy physical: a level-up shows up as more or faster little people. Managers are characters drawn from a shared character template (a 'manager-base' used at the right size in offers to keep outline thickness consistent). They come in tiers (Junior, Senior, Executive). Named Super Managers can be moved between stages. Later additions include pets (the 'Familiars' event), a 'Green Idler' character (2022 Green Game Jam) and themed costumes (Pride event). They are hand-painted 2D characters, animated in Unity; the rigging method was not confirmed. The number of characters on screen is small (a handful of miners per shaft, a few shafts visible), which suits cheap phones.

AdCap: one mascot, a 1950s capitalist with a monocle and top hat on a lime-green background. A female character option was added in the 'Love of Money' update. Each business has a static illustrated icon rather than animated agents; its progress bar is what 'acts'. Managers are portrait cards with jokey names (not verified). The humour is satire of capitalism, which reviewers either liked (148Apps) or found not sharp enough (Pocket Gamer). Feedback in both games comes from numbers rising, bars filling and characters speeding up, not from needs or thoughts.

## Art and visuals

IMT: 2D painted cartoon art in a portrait cross-section view (side-on cut through the earth), so the whole chain of shafts fits on one phone screen and you scroll down to see deeper shafts. Kolibri's art process for event mines (November 2020): about 3 remote artists per weekly event. They gather dozens of reference images, draw 2-4 background sketches, and paint a background split into foreground, midground and background layers with clear focal points. They also draw 6-9 offer sketches and pick 3 (Small, Big and Tycoon offer). Each event reskins the warehouse and refinery and adds new dirt and soil layers, a new resource and new coins. All artists share colour palettes and templates, which are updated weekly. Style rules: 'friendly, fun and appealing'; use colour to break up sameness (e.g. an all-yellow cheese world); make the resource 'look as delicious and shiny as possible'. Each continent's cash has its own colour. The prototype skipped final '3D art'; it was not confirmed whether shipped assets are pre-rendered 3D or painted 2D (the blog only describes painting). AdCap: flat UI-led art; a vertical list of business icons with progress bars; a strong retro 1950s mascot and lime-green brand that stood out in the store. Juice in both games: coin and number pop-ups, filling bars, faster animations after upgrades, celebration screens for milestones and returning players. No day/night cycle or weather was found for either game.

## UI, UX and controls

Both games are built entirely around taps, with one-thumb portrait play on mobile. IMT: tap a shaft, elevator or warehouse to open its upgrade panel, which shows the stats that will change. Buttons buy x1/x10/x50/max levels (sizes not verified). Manager perks are activated with a tap. Scrolling down shows deeper shafts. Barriers show a timer. A prestige panel shows each mine's multiplier. Rewarded-ad buttons sit next to boosts. Onboarding is not truly idle at first: the player works each stage by hand until they can hire a manager, which teaches the chain before automating it. AdCap: one list screen with buy-quantity toggles (x1/x10/x100/Max), a manager screen, upgrades, angel investors and a world switcher. When you return, a 'while you were away' summary shows offline earnings (the 'celebratory moment' from the 2016 GDC talk). Big-number suffixes keep values readable. UX lessons from the genre (GDC 2016): if players use auto-clickers, that is 'an error in design', so use tap-and-hold and don't make constant tapping the best strategy. Opt-in ads come in two kinds: the game offers them (accept or decline) or the player asks for them (watch on demand). Problem seen in the AdCap Steam relaunch: a boost screen spent premium currency without a clear confirmation step. Tutorial details for both games were not confirmed.

## Audio

Little documented. Kolibri's event-mine pipeline says artists set up music, animations and particles in Unity for each themed event, which suggests themed music or sound per event. No composer, music style, adaptive audio or detailed sound design was found for either game within the call budget. In practice both rely on short coin, cash-register and upgrade sounds (general knowledge of the genre, not sourced).

## How it was made

IMT: an earlier project, Front Yard Wars, was scrapped at about 60% done because of waterfall development and no testing for months. For IMT they switched to lean development: build a minimum viable product with no monetisation to test whether an audience exists ('understanding whether it has a chance of surviving or not'); say no to most extra features; get D1 retention right first ('If your game doesn't have good D1 retention, you won't be able to reach a very good D30'). Process: concept, then prototype, then about 8 weeks of internal tests, then about 4 weeks of external soft launch, then scale up if the numbers are good. Live ops: weekly updates, each rolled out over 4 days to 1%, 5%, 20% (checking store reviews) and then 100%, so bad bugs reach few players. The game logic architecture is MVC with plain C# models, so it can be tested outside Unity. They built a data platform and dashboards for monetisation, progression and engagement, and an in-house A/B-testing framework (2020-21). A dedicated community, support and localisation team handles reviews and social media, and the studio holds internal game jams (17 cross-department teams). Talk: Quo Vadis 2019 (co-CEO). AdCap: after Mech Mice failed because players saw it too late, the studio founder gave the team six months to build anything. AdCap was 'the least sexy idea. No one wanted to work on it' and 'everybody hated the idea' until 'people actually played the game, they were hooked' (the prototype spread around the office). It launched first on Kongregate as a web test bed, then got a mobile port after 3 months of preparation. Lessons the team states: execution, testing and refinement beat the idea itself; 'think small' and show players early; 'Player-first' design; build player suggestions into the game; balance by hand and keep re-balancing; time ads to avoid fatigue. Genre research: Kongregate's 2015 GDC talk 'Idle Games: The Mechanics and Monetization of Self-Playing Games', GDC 2016 'Idle Chatter' and GDC Europe 2016 'Quest for Progress' (the maths), plus the 'Math of Idle Games' Parts I-III blog series. Modding: none for either game.

## Standout techniques

### A production chain with a visible bottleneck (IMT): mine, elevator, warehouse, with deliberate choke points on one screen

- **Why it works:** The player always knows what to upgrade next because the slowest stage visibly backs up (piles and queues). Each upgrade makes a clear difference you can see, and the chain teaches systems thinking with no text.
- **How we could adapt it:** Make the Hyderabad economy a visible chain: homes produce workers, workers travel by road to offices and shops, and shops and offices produce money. Show the weakest link (a jammed road, empty shops, offices without staff) as visible queues or idle markers, so one tap on it opens its upgrade.

### Exponential cost against linear output, with ownership milestones (AdCap: cost = base x 1.07^owned; x2 at 25 and 50 owned)

- **Why it works:** Early purchases feel fast and generous; later, costs slow you down and act as a natural, invisible energy system. Milestones add 'bumps' of surprise so the curve is never smooth or boring.
- **How we could adapt it:** Keep all balance values in one data table in TypeScript (base cost, growth rate 1.07-1.15, output). Add milestone bonuses per neighbourhood or building type (e.g. 10/25/50 homes in a district gives x2 shop income), each announced with a celebration and a new visual (a street decoration or landmark).

### Managers: buy automation of a task you have been doing by hand

- **Why it works:** The player first learns the action by doing it, then automation feels like a reward and frees attention for the next layer. It is also what makes offline progress possible.
- **How we could adapt it:** Early on, the player taps to collect rent or taxes from each neighbourhood. Later they unlock a made-up 'ward officer' or 'neighbourhood association' per area that collects automatically and gives a small, chosen perk. Let the player pick perks rather than getting them at random from loot boxes.

### A 'while you were away' offline-earnings summary

- **Why it works:** Coming back becomes a celebration; the longer the absence, the bigger the reward, which pulls players back without punishing them (GDC 2016).
- **How we could adapt it:** On load, save a timestamp, simulate the economy statistically for the time away (capped, e.g. 8-12 hours, or with diminishing returns), and show a friendly summary card: money earned, new residents, a headline about the city. Run it all in the pure-logic model so it works the same in the browser and in future apps.

### Prestige or reset as a ladder (AdCap angels = 150 x sqrt(lifetime/1e15))

- **Why it works:** It takes a log of runaway growth, keeps numbers manageable, and gives a long-term goal plus a strategic decision about when to reset.
- **How we could adapt it:** Our sandbox should not wipe the city. A gentler version: 'heritage' or 'reputation' points earned from total city value unlock permanent multipliers, or let players start a new district or city map with a bonus while keeping the old one. Use a square-root or cube-root formula so later points come slower.

### Game logic kept separate from the engine (Kolibri MVC: plain C# models, views are the only Unity code, fake views in tests)

- **Why it works:** The economy can be unit-tested and balanced quickly, runs offline or on a server, and survives changes to the rendering layer.
- **How we could adapt it:** Keep the city simulation and economy in plain TypeScript modules with no Phaser imports; Phaser scenes only draw state and send input. The AI assistant can then write tests for balance and offline maths, and moving to a 3D renderer or a native app later will not touch the simulation.

### A small MVP, D1 retention first, and staged rollouts (IMT: about 8 weeks to MVP, D1 about 75%; updates go to 1%, 5%, 20%, then 100% over 4 days)

- **Why it works:** It proves the fun before investing in polish and limits the damage from bad builds.
- **How we could adapt it:** Before adding art, test the core loop with a few friends on cheap Android phones: do they come back the next day? For the web build, use a preview link for testers, then the main link; keep save-format versioning and migration tests so an update never wipes a city (the AdCap 2026 Steam relaunch failed here).

### Weekly themed content built from templates (IMT event mines: 3 artists, layered backgrounds, shared palettes and character templates)

- **Why it works:** Fresh, themed events give reasons to return and are cheap to make because they reskin a fixed structure.
- **How we could adapt it:** Make festival events for Hyderabad (e.g. Bonalu, Bathukamma, Ramzan night markets, Diwali lights) as reskins of existing buildings, decorations and a time-limited mini-district, built from one template so the AI assistant can generate variants. All of it is original art; public festivals are fine.

## Pitfalls to avoid

- Unrewarding progress and bland milestones (AdCap reviews: 'little reward for progress', 'zero imagination regarding achievements'). Every milestone needs a visible change, not just a bigger number.
- Endless upgrade grind with nothing new to see ('gets old after a while endlessly trying to upgrade mines'). Add new mechanics in steps (bumps), not just higher levels.
- Monetisation that makes the player feel like 'part of the joke': random loot-box managers and chests, expensive premium currency, and a season pass seen as poor value.
- Ads that are long, too frequent, fail to load or give no reward. If we ever add rewarded ads, make them optional, clearly valuable, rate-limited, and always pay out (or refund) on failure.
- Spending premium currency without a clear confirmation step (AdCap Steam 2026).
- Save loss, cloud-sync rollbacks and progress that does not carry over between platforms (AdCap Steam relaunch 2026). Version our saves and test migrations; plan from the start for the web save to move into the Android/iPhone app.
- Different rules on different platforms (mobile gets ads, desktop must pay), which players see as unfair.
- Constant tapping as the best strategy, which leads to auto-clickers (GDC 2016: 'an error in design'). Prefer tap-and-hold, bulk buy and automation.
- Waterfall development with no testing for months (Kolibri's scrapped Front Yard Wars, Hyper Hippo's Mech Mice). Show players early.
- Abstract numbers with no physical meaning: AdCap's list of bars is easy to read but critics found it thin; IMT's visible miners are more engaging. For a city builder, keep the city alive on screen.

## Lessons for our game

- Build the economy as a visible chain with one obvious bottleneck at a time (homes, workers, roads, offices and shops, money), and make the bottleneck show on screen as queues, idle buildings or jammed roads, so one tap on it opens the fix.
- Use exponential costs (growth about 1.07-1.15 per purchase) against linear income per building, plus stacking milestone multipliers (e.g. 10/25/50 of a type in a district gives x2). Keep all numbers in one TypeScript balance table, and model the curve in a spreadsheet using the Math of Idle Games formulas before coding.
- Add a 'while you were away' summary with capped or diminishing offline earnings. It suits a phone game you open from a link several times a day, and our sandbox needs a reason to come back with no fail state.
- Teach by doing, then automate: tap to collect from a neighbourhood at first, then unlock automation (a made-up local official or association per area) as a reward. The player chooses perks; no random loot boxes.
- Keep the simulation as pure TypeScript with no Phaser imports (Kolibri's MVC lesson), so the AI assistant can unit-test the balance and offline maths, and the renderer can change later without touching the economy.
- Make growth physical and cute: more and faster little people and vehicles, buildings that grow a storey or get decorations at milestones, coin pop-ups and celebrations. AdCap's bare bars drew criticism, while IMT's visible workers carry its appeal.
- Plan for bumps, not a smooth curve: every few minutes early on, and every session later, unlock something new to see (a new zone type, landmark, district such as the Old City to Hitec City, or festival), not just a bigger number.
- Ship a tiny MVP to a few testers on cheap Android phones and check whether they return the next day before adding polish. Release updates to a preview link first; version saves and never lose a city.
- Give the game a distinctive, original brand and tone (AdCap's mascot and colour stood out). A warm, gently humorous Hyderabad voice (made-up company names, local food and festivals) can play that role. Avoid satire that feels mean.
- If monetisation is ever added (optional and flagged), copy only the good part: opt-in rewards that are clearly worth it, no forced ads, no paid randomness, the same rules on every platform, and clear confirmation before spending.

## Confidence and gaps

I used the full 30-call budget. High confidence: release dates, Unity, the founding stories, the MVP process and retention, the Kolibri MVC architecture, the event-mine art pipeline, and the AdCap cost and prestige formulas (from the producer's own blog series).

Medium confidence: IMT's revenue split. The GameAnalytics article gives rewarded ads about 60% and IAP about 60%, which cannot both be right.

Lower confidence:
- IMT mechanic details (prestige up to 5 times per mine, manager discount levels, level caps) come from third-party guides that may be out of date.
- AdCap's Steam review numbers come from search snippets and an aggregator.
- The December 2026 Steam relaunch problems come from one secondary outlet with no developer statement.
- The 'pay to win' complaint about IMT comes only from a weak AI-generated site.

Not found or not confirmed:
- The offline-earnings cap and formula for both games.
- Manager perk durations and cooldowns.
- AdCap's full business list, angel bonus percentage and angel upgrades.
- Tutorial and onboarding flow for both games.
- Audio and music design (almost nothing found).
- Whether IMT's assets are pre-rendered 3D or painted 2D.
- How characters are animated and rigged.
- Detailed IMT reviews from critics (no Metacritic or press score found).
- The full content of the GDC 2015 talk (I read only the listing; the video was not watched).
- Kolibri's 'Lean Way Part 2' and data-platform posts (not read).
- Hyper Hippo's current headcount, and whether the 2026 Steam relaunch is a rebuild.

The AppGamer guide returned HTTP 403, and the Kongregate blog post and a GitHub portfolio page returned 404. Reddit was not searched directly.

## Sources

1. [Making a hit idle game: eight lessons from Kolibri Games](<https://www.gameanalytics.com/blog/making-a-hit-idle-game-eight-lessons-from-kolibri-games>): article. Team of 4, about 8 weeks to MVP, D1 retention 63-81%, core loop with choke points, ad and IAP split (inconsistent percentages), 4-day staged rollout, about 10-minute sessions
2. [How Kolibri went from minimal viable product to 70 million installs for its idle games (PocketGamer.biz, Quo Vadis 2019)](<https://www.pocketgamer.biz/feature/70431/how-kolibri-went-from-minimal-viable-product-to-70-million-installs-for-its-idle-games/>): talk. Write-up of the co-CEO's talk: MVP with no monetisation, D1 focus (about 75%), weekly updates, staged rollout, feature order
3. [Kolibri Games (Wikipedia)](<https://en.wikipedia.org/wiki/Kolibri_Games>): wiki. Founding, renaming, Berlin move, Ubisoft 75% at EUR 160M (2020), list of games, 115 staff (2024), 8-week development
4. [Studio Spotlight: Kolibri Games (Ubisoft News)](<https://news.ubisoft.com/en-us/article/6TNvWKQduHbTNH0hbnZ9Ai/studio-spotlight-kolibri-games>): official. 120+ staff in 12 teams, 150M+ IMT downloads, Green Game Jam and Pride event mines, internal game jam
5. [Making Games the Lean Way, Part 1 (Kolibri blog, February 2019)](<https://kolibrigames.com/blog/making-games-the-lean-way-part-1/>): dev-blog. Unity plus MVC architecture, plain C# models, fake views for unit tests, small prefabs
6. [Can we talk about cheese? (Kolibri blog, November 2020)](<https://kolibrigames.com/blog/can-we-talk-about-cheese/>): dev-blog. Event-mine art pipeline: 3 artists, Photoshop to Unity to Git, templates, layered backgrounds, 127th event mine
7. [Idle Miner Tycoon App Store listing](<https://apps.apple.com/app/id1116645064>): official. December 2026: 4.7/5 from 871K ratings, v5.72.1, IAP prices, loot boxes and ads disclosure, player reviews
8. [BlueStacks Idle Miner Tycoon beginner guide](<https://www.bluestacks.com/blog/game-guides/idle-miner-tycoon/idt-beginner-guide-en.html>): article. Shaft, elevator and warehouse stats; manager tiers and 40-80% discounts; 50%/100% sell refund; continent cash colours; aa/ab notation (third-party guide)
9. [Search-result snippets on IMT prestige and Super Managers (Kolibri blog, AppGamer, mrguider)](<https://www.kolibrigames.com/blog/introducing-super-manager-2-0>): dev-blog. Only seen as search snippets: movable Super Managers, prestige up to 5x per mine (guide, possibly out of date)
10. [AdVenture Capitalist (Wikipedia)](<https://en.wikipedia.org/wiki/AdVenture_Capitalist>): wiki. Release dates by platform, Unity, managers, angels, 100 trillion to unlock worlds, Gold, MegaBucks, golden tickets, review scores, spin-offs
11. [AdVenture Capitalist interview: Hyper Hippo on how its least favourite idea... (Pocket Gamer, 2021)](<https://www.pocketgamer.com/adventure-capitalist/adventure-capitalist-interview-hyper-hippo-discuss-how-its-least-favourite-idea>): interview. Origin after Mech Mice, 'everybody hated the idea', 25K users a day on Kongregate, 3M from featuring, 50M+ downloads, player-first
12. [Hyper Hippo on why AdVenture Capitalist is still here after 5 years (PocketGamer.biz, January 2020)](<https://www.pocketgamer.biz/comment-and-opinion/72452/hyper-hippos-tristan-rattink-on-why-adventure-capitalist-is-still-here-after-5-years/>): interview. Head-of-studio guest article: 55M+ downloads, Unity prototype in weeks, part-time artist, branding, hand balancing, rewarded-ad rule
13. [The Math of Idle Games, Part I (Game Developer, reprint of Kongregate blog, October 2016)](<https://gamedeveloper.com/design/the-math-of-idle-games-part-i>): article. Cost and production formulas, Lemonade Stand 1.07/4/1.67, bulk-buy and max-buy formulas, 25/50 milestones
14. [The Math of Idle Games, Part III (Game Developer)](<https://gamedeveloper.com/design/the-math-of-idle-games-part-iii>): article. Prestige formulas including AdCap 150 x sqrt(lifetime/1e15), comparison with other games
15. [Idle Chatter, GDC 2016 slides (Kongregate)](<https://www.slideshare.net/slideshow/idle-chatter-gdc-2016-59734260/59734260>): talk. Slides read as text only (truncated at slide 100 of 127): why idle games work, offline-progress options, opt-in ads, 'make it bumpy', auto-clickers as a design error
16. [GDC Vault: Idle Games: The Mechanics and Monetization of Self-Playing Games (GDC 2015)](<https://gdcvault.com/play/1022066/Idle-Games-The-Mechanics-and>): talk. Only the listing and search summary were seen; not watched
17. [AdVenture Capitalist review (Pocket Gamer, February 2015)](<https://www.pocketgamer.com/adventure-capitalist/review>): review. Critical review: little reward for progress, IAPs, run-of-the-mill
18. [AdVenture Capitalist faces backlash over broken Steam relaunch (GamingHQ, 17 December 2026)](<https://gaminghq.eu/2026/12/17/adventure-capitalist-steam-relaunch-backlash/>): article. Save and sync rollbacks, missing currency, unclear spending, no carried-over progress; a single, secondary outlet
19. [AdVenture Capitalist on Steam and VaporLens review analysis](<https://store.steampowered.com/app/346900/>): review. From search snippets: 'Very Positive', about 38K English reviews; aggregator says about 87.6% positive, with ad frequency and failure complaints
20. [AdVenture Capitalist dev Hyper Hippo lays off over a quarter of staff (PocketGamer.biz, November 2023)](<https://www.pocketgamer.biz/news/82771/adventure-capitalist-dev-hyper-hippo-lays-off-over-a-quarter-of-staff/>): article. From search snippet: 13 staff (about 27%), 80M+ installs across the studio's games
