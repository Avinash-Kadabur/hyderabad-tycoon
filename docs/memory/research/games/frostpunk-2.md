# Frostpunk 2

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Frostpunk 2 (11 bit studios, 2024, Unreal Engine 5) is a serious PC and console city-builder set in a frozen world. Instead of placing single buildings, you place whole districts on a hex map and expand them. Neighbouring districts help or hurt each other: heat is cheaper together, but industry next to homes causes pollution. Your citizens form political groups that vote on laws, and you win their support by making promises with deadlines. One central "tension" meter shows how upset the city is and lists the reasons. Critics loved the politics and hard choices (Metacritic about 85, a Game Awards win). Players were cooler, mostly because the tutorial was text-heavy and confusing, and the bigger scale made the city feel abstract, with no little people to watch. The developers later added close-up scenes of citizens and an easier mode. Most useful lessons for us: (1) simple neighbour bonuses and visible service ranges make zoning interesting; (2) one tappable happiness meter that lists its causes keeps a phone screen readable; (3) keep little people and street life visible, through small looping scenes, so the city still feels like a real place.

## At a glance

| | |
|---|---|
| Developer | 11 bit studios (Warsaw, Poland), self-published. Co-directors: the design director and the art director, both of whom also led Frostpunk 1. Wikipedia credits the design director as lead designer; job titles are swapped in some press coverage. |
| Released | Announced August 2021. A closed beta in mid-2024 led to a two-month delay, from 25 July to 20 September 2024 (the studio said it was 'making changes to the UI & UX'). PC launch was 20 September 2024 on Steam, GOG, Epic and PC Game Pass. Macs with Apple M1 or later are supported (Steam lists macOS 14.5 minimum). PS5 and Xbox Series X\|S followed on 18 September 2025 (Wikipedia). The first free Major Content Update (patch 1.3) came on 8 May 2025. Paid DLC: Fractured Utopias (Dec 2025; $12.99 on Steam), Breach of Trust (listed for 23 June 2026; a volcano crisis in a new city), and The Surge (Wikipedia lists 14 December 2026; Steam shows it as 'new' and calls it the final story scenario, with only minor fixes planned after it). |
| Platforms | Windows PC and macOS (Apple Silicon), PS5, Xbox Series X\|S, and Game Pass on PC and Xbox. There is no mobile or touch version. |
| Engine and tech | Unreal Engine 5. Frostpunk 1 used 11 bit's own Liquid Engine. The co-director said the switch was mainly for modding: on the custom engine, 'the investment needed to make it available to the players was just not warranted', while Unreal offers 'a known pipeline for this type of stuff'. All of 11 bit's internal projects moved to Unreal, and another interview frames the move as being about the 'ecosystem' and scaling the team. Supports DLSS and FSR 3 upscaling (press Q&As). Official mod tool FrostKit (maps, models, scenarios) plus Steam Workshop; the modding tools were expanded in patch 1.3. Steam minimum spec: Ryzen 5 1600 or i5-8400, 8 GB RAM, GTX 1050 Ti or RX 550 with 4 GB VRAM, DX12, 30 GB, SSD required. Recommended: 16 GB RAM, RTX 2060 Super with 8 GB VRAM. I could not confirm which UE5 features it uses (Nanite, Lumen). |
| Team and development time | About 70 people (Wikipedia). Roughly 3+ years from the 2021 announcement to the 2024 launch; pre-announcement work is not documented in my sources. Post-launch support ran through 2026, with one free major update and three paid DLC. |
| Business model | Premium, one-off purchase: $44.99 Standard and $74.99 Deluxe (Deluxe includes the DLC; an upgrade costs $29.99). Seen in December 2026 on Steam India at ₹1,800, 55% off to ₹810. Paid story DLC and a paid soundtrack. Free content update. On Game Pass day one. No ads, no in-app purchases. Sales: 350,000+ copies in about 3–4 days, which covered production and marketing costs. One source reports about 511,000 units from a quarterly report; Wikipedia reports 592,000 copies and about $18.5M revenue by December 2024. The figures conflict and may count Game Pass differently. |

## Reception

Critics liked it a lot more than players did. Metacritic PC 85–86, OpenCritic 95% of critics recommend. Scores: Shacknews 9/10, IGN 8, GameSpot 8, PC Gamer 85, GamesRadar+ 4.5/5. Won The Game Awards 2024 Best Sim/Strategy, the Gamescom Best Gameplay award, and a G.A.N.G. award for Best Music for an Indie Game; honourable mention for GDC Awards Best Narrative. Players were cooler. Steam sat at 72% 'Mostly Positive' at launch, about 20 points below Frostpunk 1. Recent reviews fell to 'Mixed' and concurrent players dropped to about 500 by May 2025 (PCGamesN). By December 2026 Steam shows 77% Mostly Positive (10,000+ English reviews) and 76% recently. Common verdict: an excellent society/politics simulator but a weaker, more abstract city builder than the original.

**Praised**

- Council Hall politics: 100 seats split between factions by population. Most laws need 51 votes; laws that give the player more power need two-thirds. You win votes by negotiating promises (pass a law, research something, build something) that have deadlines. Reviewers called it the standout system ('a delicate and fascinating duel of politics', Siliconera).
- Hard moral choices with cascading consequences, e.g. child labour in a fuel plant leads to a dysentery outbreak, and the factions that want children in school object. PC Gamer: 'packed wall-to-wall with torturous choices, agonizing consequences.'
- District planning on a hex grid works well: placement and adjacency trade-offs, e.g. industry next to housing lowers heat demand but adds pollution.
- Resource management feels critical; the frostland expeditions, outposts and trade routes add strategic breadth.
- Replay value from the campaign plus the Utopia Builder sandbox; the soundtrack won awards.
- Seen as a 'true sequel' that changes the theme (surviving becomes governing) instead of just making the winter harsher.

**Criticised**

- The bigger scale made the city abstract. PC Gamer: 'far more abstract than the original… never felt much of a connection to… my city as a physical place.' You start with about 10x Frostpunk 1's endgame population of about 800.
- 'Information overload'. Weak tutorial built on long text; tooltips leave blind spots; actions are buried deep in menus; Steam threads report players 'felt lost and didn't know what to click'.
- At launch the UI needed patches to be readable, and text stays small on Steam Deck.
- Lost atmosphere and intimacy: 'something has been lost in the process' (VideoGamer). Players can no longer see individual people up close.
- At launch, heat was simplified (distant districts stayed warm as long as the generator had fuel), which removed tension. The first big free update brought back per-area temperature control.
- Heavy hardware needs (SSD required, 8 GB RAM minimum) and performance problems on lower-end PCs and Steam Deck.
- Too stressful or hard for some players. A gentler 'Serenity' difficulty was added only in May 2025.

## Core loop and progression

Setting: New London in 1916, 30 years after Frostpunk 1. The player is the elected 'Steward' who replaced the dead Captain. Time runs in WEEKS (not days as in Frostpunk 1), so long-term consequences are visible. The game runs in real time and can be paused.

Minute to minute:
- Clear frost from hex tiles with a Frostbreaker (costs Heatstamps, the currency, and workers; clears 8 adjacent tiles).
- Place districts (6 hexes each): Housing, Food, Extraction, Industrial, Logistics. Expand a district by 3 tiles to double it, which adds output, covers more deposits and unlocks a building slot.
- Slot in researched buildings, place 1-hex hubs, and move workers with a per-district slider.
- Watch heat, fuel, food, materials and prefabs.
- Answer events and send frostland teams to scout. Over time you build outposts, settle new colonies and set up trade routes between them.

Politics loop: factions (e.g. Technocrats-style engineers vs traditionalists) form from population and ideas. The Idea Tree (research) assigns each project to a faction's version of an idea, so research is political. Laws are drafted and voted in the Council Hall. You win votes with promises that have deadlines; breaking them hurts trust.

Two key meters:
- Tension: a single circular meter at the bottom centre, fed by Cold, Hunger, Squalor, Disease and Crime. Hovering explains each cause.
- Trust: per faction or community. Low trust leads to protests that cut district output and raise Tension.
Factions have 'Fervor' levels that can escalate to riots and a faction war.

Failure: food or heat collapse, or a no-confidence vote that removes the Steward. Campaign chapters build to set-piece crises. For example the first Whiteout storm ends Chapter 3; guides say Tension at least doubles during it and suggest stockpiling about 150,000 food.

Modes:
- Story campaign with a prologue that doubles as the tutorial.
- Utopia Builder sandbox (replaces the Endless mode): pick factions and objectives, infinite play, frequent storms. Patch 1.3 added the 'Tales' narrative quests (moddable), a new map 'The Pit', and a Frostpunk 1 classic map.
- Serenity difficulty (milder weather, no faction conflict, plentiful resources).

Long-term retention: replaying for different ideologies and endings (the music changes with your choices), DLC scenarios, and Workshop mods.

## Economy and simulation

Resources: Heatstamps (currency), food, fuel (coal and oil), materials, prefabs (a buildable resource made by Industrial districts or extracted), goods, and workforce. Patch notes and previews mention a 'supply-and-demand' economy plus one more resource added after the beta to make expansion more strategic. Population is in the thousands and is simulated as a statistical pool: districts automatically get workers and housing capacity, and you can override workers with the slider. The press shows no sign of individual citizen agents driving the economy (Frostpunk 1 had walking workers); this is my inference.

Spatial rules on a hex grid:
- Each district adds heat demand and fuel use. Placing districts so they share at least 3 tiles of contact gives adjacency bonuses (shown as pips; about +20 heat each per community guides; exact numbers vary across sites).
- Negative 'area effects': food next to anything except housing raises Disease; housing next to industry or extraction raises Squalor (pollution).
- Hubs (1 hex, cannot be expanded) give radius effects to any district with at least 3 hexes inside their range, e.g. Heating Hubs add heat and cut fuel, and some hubs add storage. A forum estimate says about 5–6 districts per hub.
- At launch all heat was global while the generator ran. Patch 1.3 reworked heat into per-area temperature control, with citizens reacting to local cold, closer to Frostpunk 1.

Pressure systems: the five city 'issues' (Cold, Hunger, Squalor, Disease, Crime) feed Tension. Faction trust and promises feed protests, which reduce district output. Weather events (Whiteouts) spike demand.

There is no traffic or transport simulation inside the city; logistics are abstracted into Logistics districts and frostland teams/routes between colonies.

Readability: colour-coded district overview, one Tension dial with hover breakdowns, adjacency pips, hub coverage highlights, valid-placement markers in the build menu. After the beta: a clearer HUD, a dedicated construction menu, a more readable Idea Tree and crisis 'direct-use abilities'. Even so, reviewers still called it information overload.

## Characters and agents

Design: people are mostly shown as GROUPS, not individuals.
- The main characters are factions and communities (ideological groups with agendas, delegates in a 100-seat council hall, and Fervor/radicalisation), plus event-driven groups (e.g. child workers who catch dysentery).
- The player character is the faceless 'Steward'. Narrative is delivered through event text, voiced cinematics (full audio in English and Simplified Chinese only) and faction proposals, not named recurring citizens.
- Reviewers felt this loss: you see 'entire neighbourhoods' rather than people scurrying between houses, and the city feels less like a physical place.

Response: after the beta, the developers added 'Zoom Stories' / 'Zoom-in stories'. Players zoom into parts of a district and watch small scenes of inhabitants at work. Reviewers describe crowds and occasional automatons 'working, celebrating, or rioting', i.e. the district's state is shown through a short animated scene. One reviewer said you can zoom into one building per district and see 'a little vignette of citizens at work', but it 'never feels like… a living, breathing place'. City Unbound dev-video episode 6 (22 August 2024) explicitly framed Zoom-in stories as accentuating 'the human dimension'.

Built: 3D in UE5. I found no published details on rigging, crowd tech, LOD or agent counts. Most likely these are authored, staged vignettes rather than a simulated crowd (inference).

Feedback role: protests visibly lower output; riots show up in the vignettes; faction trust bars and council vote counts make 'what people think' legible as numbers.

## Art and visuals

Style: dark, grounded steampunk/Victorian industrial realism on a white-blue frozen landscape. Districts are dense clusters of soot-dark buildings and pipes around the central generator, with warm orange lamp-light against cold blue snow. That warm/cold contrast is the series' visual signature and doubles as information (warm means alive and heated).

The art director said the sequel's brighter world is not meant to say things are better but to 'represent [continued] life and the passage of time'. He also said the scale change was not about being 'bigger, just for the' sake of it, but to support the themes. The first game's entire city now fits inside one district.

Camera: a far-out strategic top-down view over a hex map. You can zoom out of the city, pan across the frostland and zoom into an outpost seamlessly (Neowin). Close zoom is limited; the beta had a maximum zoom restriction, later partly addressed by Zoom Stories.

Building variety: districts are modular kits that grow when expanded and fill a hex footprint. Researched buildings occupy slots. The colour-coded district overlay is a major part of the look.

Weather: Whiteout storms are set-piece events with escalating cold.

Performance: needs a strong PC (SSD, 4 GB VRAM minimum) and leans on DLSS/FSR upscaling; reports of poor performance on Steam Deck and low-end machines. These visuals cannot be scaled down to phones.

## UI, UX and controls

Mouse/keyboard and gamepad (consoles); no touch.

Core HUD:
- Resource bar.
- The central circular Tension meter with hover breakdowns of the five issues.
- Faction/community trust panel.
- Time controls with pause.
- Construction menu (made a dedicated menu after the beta) showing valid locations.
- Per-district panel with workforce slider, expansion and building slots.
- Hub coverage previews.

Separate screens: the Council Hall (draft law, count votes, negotiate promises with deadlines), the Idea Tree / research (each idea tied to a faction), and the Frostland/territories map (expeditions, outposts, trade routes, points of interest).

Onboarding: the story prologue doubles as the tutorial, and a tutorial/help screen is always available. Critics still called it a weak point: long blocks of text, actions 'buried deep in menus', 'information overload', and players 'felt lost'.

Post-beta fixes (two-month delay): HUD made 'clearer and more intuitive', dedicated construction menu, Idea Tree readability, reworked workforce management, protests and hubs, crisis 'direct-use abilities', district reshaping after placement. Interface buttons for routine management and for emergencies were shown in the City Unbound dev series, episode 6.

Patch 1.3 added a search bar and mod-menu overhaul. Small text remains an issue on handheld screens (Steam Deck), a warning for any phone UI.

## Audio

Composer: the same composer as Frostpunk 1. Frostpunk 1 used a string quartet (Atom String Quartet, 2018), whose 'Victorian' intimacy felt too small for the sequel. Frostpunk 2 uses the Sofia Session Orchestra plus custom makeshift instruments 'created from scrap' by an instrument builder, including a 'ghost cello' that plays a 'social dissonance' motif.

Techniques:
- Pitching the orchestra down an octave in post-production for an 'unreal' sound.
- Sul ponticello bowing for a 'cold or glassy' tone.
- The main theme starts in unison and spreads into a chord, i.e. unity 'going badly'.
- The first four notes of Frostpunk 1's theme are reordered so returning players feel subconscious familiarity.

Adaptive approach:
- Frostpunk 1 randomised cue placement so playthroughs differ.
- Music starts sparse and ambient and gets fuller as play progresses.
- Motoric, driving progressions and brass for escalating crises.
- The storm cue uses a ticking clock and descending violins ('irreversible destiny'). Because storms are frequent in the sandbox, it was re-orchestrated at lower intensity so it does not wear out.
- A short 'breakup of consensus' cue recurs while setting up outposts.
- The faction-war cue for long chapters (15–60 min) uses slow broad material over 'tonal chaos' rather than just getting louder.
- Ending music changes with player choices: more oppressive arrangements after high casualties or totalitarian acts; a hopeful ending reprises Frostpunk 1's 'motif of journey'.

The soundtrack won the G.A.N.G. Best Music for an Indie Game award. My sources did not cover ambient or UI sound design in detail.

## How it was made

Process:
- The same studio leadership as Frostpunk 1. Design direction came from a theme first: Frostpunk 1 was reframed as a game 'about surviving the apocalypse as it happened', so the sequel models post-war societies whose 'traditions and customs have been altered'. Making the winter harsher was rejected as too small a step.
- The design director's Xbox Wire essay: 'the sequel treats society itself like a fluid' that can 'flow, boil, or even ignite'. Mechanics were scaled up (weeks instead of days, districts instead of buildings) 'to truly feel the weight of long-term decisions'.
- Engine: moved from the in-house Liquid Engine to UE5 for modding and company scaling.

Testing:
- Closed beta in 2024; players' average survey rating was 8/10.
- The studio still delayed two months to rework UI/UX, heat, hubs, workforce, protests and the Idea Tree, and to add Zoom Stories. They said they wanted features players 'deserve to see in game on day one not in a patch'.
- The 'City Unbound' pre-launch dev video series (July–August 2024) explained the changes.

Post-launch:
- A November 2024 roadmap (revised in 2025) set the plan.
- Patch 1.3 (May 2025) reworked heat back toward Frostpunk 1-style local temperature, added Serenity difficulty, new maps, moddable 'Tales' and expanded FrostKit modding. Read as a response to Mixed reviews and about 500 concurrent players.
- Consoles in September 2025, three paid DLC through 2026.
- 11 bit is also making 'Frostpunk 1886', a UE5 reimagining of the first game, due in 2027.

No GDC talk or written postmortem was found.

## Standout techniques

### Zones as the unit of building, with neighbour bonuses and penalties (hex districts; bonuses need at least 3 tiles of shared contact; food next to housing is good, housing next to industry is bad)

- **Why it works:** At city scale the player makes fewer, weightier placement choices, and adjacency turns layout into a puzzle with readable trade-offs (cheaper heat vs more squalor). Small pips on the tile make the rule visible without a manual.
- **How we could adapt it:** Keep our zone painting, but give each zone type simple neighbour effects shown as small icons when placing: IT offices near homes boost demand, shops near homes earn more, homes near a busy road get a noise penalty. Show a +/− preview before the tap is confirmed.

### Service buildings with a radius that only count if enough of a zone is covered (hubs need at least 3 district hexes in range)

- **Why it works:** Coverage becomes a visible, plannable shape, and the threshold stops players from 'just touching' a zone to get the full bonus.
- **How we could adapt it:** Parks, police stations, clinics and bus depots show a soft coloured circle while being placed and highlight the blocks they serve. Use a simple rule (a block counts if its centre is in range) that is cheap to compute on phones.

### One mood dial fed by a few named causes, with a tap/hover breakdown (Tension = Cold + Hunger + Squalor + Disease + Crime)

- **Why it works:** A whole city state is reduced to one glanceable number, and the breakdown tells the player exactly what to fix next.
- **How we could adapt it:** A cosy 'city happiness' dial at the top of the screen. Tapping it lists the 3–5 causes (traffic, water, power, green space, jobs) with a 'show me' button that pans to the worst area. With no fail state, low happiness only slows growth.

### Requests with deadlines and rewards (council promises: pass X or build Y within N weeks, or trust drops)

- **Why it works:** It turns sandbox building into small, concrete short-term goals with a social face, and gives each session a reason to come back.
- **How we could adapt it:** Neighbourhood groups (Old City traders, IT park employees, families in the new suburbs) post friendly requests: 'a bus stop near the market within 5 days earns a festival bonus'. Use made-up group names, and only rewards, never punishment, to keep it cosy.

### Zoom-in vignettes: zoom close and a short staged scene of people shows the district's mood (working, celebrating, protesting)

- **Why it works:** It brings back the human connection that abstract zoning loses, using cheap staged scenes instead of a full crowd simulation.
- **How we could adapt it:** When the player zooms in or taps a block, play a tiny looping 2D scene: a chai stall with customers, auto-rickshaws queuing, office workers at lunch, kids playing cricket. Choose the scene from that block's state (busy, happy, unhappy) so it doubles as feedback. Only a few sprites are needed, which suits a cheap Android phone.

### Expanding a zone doubles it and unlocks a special building slot

- **Why it works:** Growth feels like levelling up an area, not just painting more tiles, and slots give a reason to invest in existing neighbourhoods.
- **How we could adapt it:** When a neighbourhood reaches a population or happiness level it 'levels up' and unlocks one slot for a special building or a real public landmark nearby. This ties landmark unlocks to well-run neighbourhoods.

### Adaptive music: sparse at first, fuller as the city grows, with special cues for events, re-orchestrated softer for events that repeat in the sandbox

- **Why it works:** Music tracks the player's progress and mood without becoming tiring, and softer versions stop frequent events from feeling like alarms.
- **How we could adapt it:** Use 2–4 free-licensed or self-made stems (e.g. tabla, sitar/strings, pad) that fade in by city size and time of day. Add a short gentle sting for unlocks and festivals, never an alarming loop.

### Difficulty and comfort modes added on request (Serenity: milder weather, no faction conflict, plentiful resources) alongside the hard mode

- **Why it works:** It widens the audience without changing the core game for players who want a challenge.
- **How we could adapt it:** We already have no fail state. Later, add an optional 'challenge' toggle (budget limits, monsoon-flood events) instead of making the default harder.

## Pitfalls to avoid

- Scaling up until the city stops feeling like a place. Reviewers felt no connection once individual people and buildings vanished into blocks. Keep visible little people, vehicles and street life at the default zoom.
- Information overload and text-heavy tutorials. Long reading, actions buried in menus and players 'not knowing what to click' were the most common player complaints. Teach one thing at a time through doing, with arrows and short prompts.
- Launching with an over-simplified core system (global heat). It removed tension and had to be reworked 8 months later. Prototype and play-test the core 'feel' system before building content on top of it.
- Small UI text that fails on small screens (Steam Deck complaints). On phones, use large touch targets and large type from day one.
- Heavy hardware needs (SSD, 8 GB RAM, DX12, upscalers). Set a performance budget for a cheap Android phone early and test on one.
- A relentlessly stressful tone pushed some players away until an easier mode arrived. Our cosy target makes this easy to avoid, but keep negative events gentle and optional.
- Trusting the beta's 8/10 score while players were still confused. Watch new players directly instead of relying on scores.
- Copying their dark visual identity, faction names, the 'Steward' framing or the music motifs is off-limits. Borrow only mechanics.

## Lessons for our game

- Make zones the main building unit, as we already do, and add 2–3 simple neighbour rules per zone type with icons shown before confirming placement. This gives depth without new screens.
- Give services a visible coverage radius with a clear 'counts if covered' rule, and highlight served blocks while placing. It is cheap to compute and easy to read on a phone.
- Add one big, tappable 'city happiness' dial that breaks down into at most 5 named causes, each with a 'take me there' button. One number beats many charts on a small screen.
- Use friendly, time-limited neighbourhood requests (reward only, never punishment) to give short sessions clear goals in a no-fail sandbox.
- Keep people visible: tapping or zooming into a block plays a tiny looping scene that reflects the block's state (busy chai stall, traffic jam, festival). It adds charm and doubles as feedback, without a costly crowd simulation.
- Tie landmark unlocks to neighbourhood level-ups (expand or improve an area to unlock a slot) so progress feels earned and local.
- Use layered, adaptive music (stems fading in as the city grows) and soften any sound that repeats often. Use free-licensed or self-made audio only.
- Teach by doing: a short guided first session (place a road, zone homes, see people arrive) instead of text pages. Play-test with someone new and watch where they hesitate.
- Get the core feel right before adding content. FP2 had to rework heat after launch; for us that means road/zone growth and 'what makes people happy' must feel good in prototype.
- Set a hard phone performance budget early (draw calls, sprite count, memory) because detailed 3D city art like FP2's will not run on cheap Android phones. Stylised 2D/isometric charm is the right fit.

## Confidence and gaps

I used the full 30-call budget. High confidence: identity facts, district/hub/adjacency mechanics, the council and promise system, the Tension/Trust meters, post-beta and patch 1.3 changes, the music approach, and Steam's December 2026 rating and requirements. Medium confidence: exact sales (350k is solid; the 511k vs 592k/$18.5M figures conflict), adjacency numbers (community guides disagree), and DLC release dates (Breach of Trust June 2026 and The Surge December 2026 come from listings and Wikipedia; Steam shows The Surge as 'new' but I did not confirm dates).

Not found or not confirmed:
- Any GDC or Unreal Fest talk or written postmortem (none surfaced).
- Which UE5 rendering features are used (Nanite, Lumen, etc.).
- How citizens and crowds are built (rigging, LOD, agent counts) and how Zoom Stories are triggered.
- Simulation tick rate and whether citizens are agents or pure statistics (I infer statistics).
- Game speed settings.
- Ambient and UI sound design.
- Full text of the GamesRadar, Epic Games Store and Polygon interviews (blocked or truncated). The Epic interview and the game-vault wiki returned 403.
- The City Unbound videos were read about only, not watched.
- Faction names beyond examples were not verified.
- Whether the Surge DLC and console versions changed the UI further.

Several reception and mechanic claims come from search-result summaries rather than full page reads, marked as 'snippet' in sources.

## Sources

1. [Frostpunk 2 – Wikipedia](<https://en.wikipedia.org/wiki/Frostpunk_2>): wiki. Team about 70, dates, console release September 2025, council rules (100 seats, 51 votes, two-thirds), sales 592k/$18.5M, awards, DLC dates. Secondary source.
2. [Why Frostpunk 2 Is a True and Creatively Necessary Sequel (Xbox Wire, 20 Sep 2024)](<https://news.xbox.com/en-us/2024/09/20/why-frostpunk-2-is-a-true-and-creatively-necessary-sequel/>): dev-blog. Essay by the co-director/design director: weeks instead of days, districts instead of buildings, society 'like a fluid', Utopia Builder.
3. [Frostpunk 2 leans into the human experience of a city builder (Game Developer)](<https://www.gamedeveloper.com/design/frostpunk-2-leans-into-the-human-experience-of-a-city-builder->): interview. Directors on the reframed theme; the first game's city equals one district; supply-and-demand economy; child labour example.
4. [Frostpunk 2 Developer Explains How Unreal Engine Enabled Mod Support (GamingBolt)](<https://gamingbolt.com/frostpunk-2-developer-explains-how-unreal-engine-enabled-mod-support>): interview. Why the switch from Liquid Engine to Unreal: modding pipeline.
5. [Frostpunk 2 on Steam](<https://store.steampowered.com/app/1601580/Frostpunk_2/>): official. Seen December 2026: 77% Mostly Positive (10k+), price, DLC list, FrostKit and Workshop, system requirements, The Surge as final scenario.
6. [Frostpunk 2: Building (Gamepressure guide)](<https://www.gamepressure.com/frostpunk-2/building/ze115f1>): article. Hex grid, Frostbreaker clears 8 tiles, 6-hex districts, expansion by 3 tiles, slider, hubs with the 3-hex rule.
7. [Frostpunk 2 districts search results (Game8, Sportskeeda, Steam forums)](<https://game8.co/games/Frostpunk-2/archives/473193>): article. Adjacency pips, area-effect penalties (disease, squalor). The numbers conflict across sites. Search snippets.
8. [Frostpunk 2 review (Shacknews, 9/10)](<https://www.shacknews.com/article/141448/frostpunk-2-review-score>): review. Negotiation and promise system, frostland colonies and trade routes; con: information overload.
9. [Frostpunk 2 review (PC Gamer, 85)](<https://www.pcgamer.com/games/city-builder/frostpunk-2-review/>): review. Scale is 'far more abstract'; population 10x Frostpunk 1's about 800. Page was truncated.
10. [Frostpunk 2 rating 20% worse than original (iXBT)](<https://ixbt.games/en/news/2024/09/22/reiting-frostpunk-2-na-20-xuze-originala-no-po-onlainu-v-steam-novinka-vyrvalas-vperyod.amp.html>): article. 72% Steam at launch. Read via search snippet only.
11. [Frostpunk 2 Steam reviews summary (Vaporlens)](<https://vaporlens.app/app/1601580/frostpunk_2>): article. Third-party aggregation of complaints (learning curve). Search snippet only; method unverified.
12. [How to reduce tension in Frostpunk 2 (Dot Esports)](<https://dotesports.com/frostpunk/news/how-to-reduce-tension-in-frostpunk-2>): article. Tension meter causes, trust and protests. Search snippet only.
13. [Frostpunk 2 guide: survive the Whiteout (Epic Games Store news)](<https://store.epicgames.com/news/frostpunk-2-guide-survive-the-whiteout-by-managing-factions-and-stockpiling-resources>): article. Whiteout at the end of Chapter 3, stockpiling advice. Search snippet only.
14. [Frostlands Revisited: composer interview on Frostpunk 2 OST (Laced Records)](<https://www.lacedrecords.co/blogs/blog/frostlands-revisited-piotr-musial-on-composing-frostpunk-2-original-soundtrack>): interview. Orchestra, scrap instruments, adaptive cues, storm theme re-orchestrated for the sandbox, endings change with choices.
15. [Frostpunk 2 gets huge free update (PCGamesN, May 2025)](<https://www.pcgamesn.com/frostpunk-2/new-free-update-utopia-builder-serenity-mode>): article. Heat rework to per-area control, Serenity mode, The Pit map, moddable tales, Mixed reviews and about 500 concurrent players.
16. [Frostpunk 2 first content update (Neowin)](<https://www.neowin.net/news/frostpunk-2-first-content-update-delivers-new-map-a-gentler-difficulty-and-much-more/>): article. Search bar, mod menu overhaul, modding tutorials. Search snippet only.
17. [Frostpunk 2 delay improvements detailed (Digital Trends)](<https://www.digitaltrends.com/gaming/frostpunk-2-delay-improvements-detailed/>): article. Post-beta changes: HUD, construction menu, Idea Tree readability, direct-use abilities, district reshaping, Zoom Stories.
18. [Early Frostpunk 2 beta feedback prompts a two-month delay (Destructoid)](<https://www.destructoid.com/early-frostpunk-2-beta-feedback-prompts-a-two-month-delay-for-launch/>): article. Beta survey average 8/10; two-month delay. Search snippet.
19. [Exploring the Human Dimension in Episode #6 of Frostpunk 2 – City Unbound (GamesUnit)](<https://gamesunit.de/artikel/exploring-the-human-dimension-in-episode-6-of-frostpunk-2-city-unbound-201880.html>): article. Zoom-in stories feature; City Unbound dev video series dates. I did not watch the video.
20. [Frostpunk 2 devs celebrate 350,000 copies sold (PC Gamer)](<https://pcgamer.com/games/city-builder/melts-our-frozen-solid-hearts-frostpunk-2-devs-celebrate-350000-copies-soldcovering-the-production-and-marketing-costs>): article. 350k copies in days, costs recouped. Search snippet.
21. [Frostpunk 2 Has Sold 511,000 Copies (GamingBolt)](<https://gamingbolt.com/frostpunk-2-has-sold-511000-copies/amp>): article. 511k from a quarterly report; conflicts with Wikipedia's 592k. Search snippet.
22. [Frostpunk 2 review (Windows Central)](<https://windowscentral.com/gaming/frostpunk-2-review>): review. Zooming into districts shows crowds working, celebrating or rioting. Snippet only.
23. [Frostpunk 2 review: a grim masterpiece (Neowin)](<https://www.neowin.net/reviews/frostpunk-2-review-a-grim-masterpiece-set-at-the-end-of-the-world/>): review. Seamless city-to-frostland zoom. Snippet only.
24. [Frostpunk 2 preview (Shacknews, 2024)](<https://shacknews.com/article/139983/frostpunk-2-preview-2024>): interview. Art director: brighter world represents 'life and the passage of time'; scale not 'bigger just for the sake'. Search snippet only.
25. [Frostpunk 2 preorder and DLC (Game8)](<https://game8.co/articles/latest/frostpunk-2-preorder-and-dlc>): article. $44.99 Standard, $74.99 Deluxe. Snippet; undated.
