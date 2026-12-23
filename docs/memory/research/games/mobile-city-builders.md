# Mobile city builders (SimCity BuildIt, Designer City, Megapolis) and India-themed city/tycoon games

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

These are the most popular city-building games on phones. SimCity BuildIt (EA, 2014, still updated in 2026) looks great and uses simple rules: homes need power and water, and they need to be inside the circle of a fire or police station. Under the hood it is a crafting game: factories make goods on timers, and you use the goods to upgrade homes. Critics loved the looks but disliked the timers, the many currencies and the pressure to pay. Designer City (2015) has no timers at all. Buildings appear instantly and can be moved for free, and players rate it 4.6-4.8 for that freedom. Megapolis is a long-running city builder with seasonal contests. We found no city builder set in Hyderabad; India-set games are mostly driving games or historical builders, so our idea fills a real gap. Most useful lessons: (1) test with real people on phones early, because SimCity BuildIt's team says that saved their controls; (2) keep the simulation simple and easy to see, with service circles, meters and tappable citizen thought bubbles; (3) make building instant, free to undo and free to rearrange, and never punish players for being away.

## At a glance

| | |
|---|---|
| Developer | SimCity BuildIt (SCBI): EA's TrackTwenty studio in Helsinki, Finland; published by Electronic Arts. Designer City (DC): Sphere Game Studios, which also makes the spin-offs Designer City 2 and Designer City: Empire Edition. Megapolis: Social Quantum, a Russian-language social-network publisher; Megapolis was its English App Store debut (pocketgamer.biz). India-related: Auto Raja by BornMonkie (Hyderabad); City Block Builder by Tentworks Interactive (Bengaluru); The Bonfire 1 and 2 by Xigma Games (Bengaluru); Harappa (formerly 'Indus'), developer not named on its site; Citytopia by Reliance Games (Mumbai group), published with Atari. |
| Released | SCBI: 16 Dec 2014 on iOS and Android. Still updated in late 2026: Update 83 on 6 Oct 2026, Update 86 notes dated 13 Dec 2026. DC: iOS 13 Aug 2015, app info updated 9 Dec 2026. Megapolis: launched about 2012 (third-party claim); the Windows Store version is dated 20 Apr 2015. Auto Raja: due about April 2020 on the MPL platform. Harappa: Steam Early Access on 12 Jan 2027, with a demo on itch.io and Steam. The Bonfire: 9 Mar 2018. The Bonfire 2: 21 Aug 2020. City Block Builder: Steam Early Access. |
| Platforms | SCBI: iOS, Android, Kindle Fire. DC: iOS (needs iOS 16+, about 242 MB) and Android, playable offline. Megapolis: iOS, Android, Windows/Xbox store. Auto Raja: mobile (MPL). Harappa, Bonfire and City Block Builder: PC (Steam). |
| Engine and tech | SCBI: engine not confirmed by any source found. It is 3D, reuses some assets from SimCity (2013) per Wikipedia, has a tiltable and rotatable camera, and added HDR bloom lighting on supported devices in Update 83 (Oct 2026). DC: engine unknown; detailed 3D close-up models. Megapolis: engine unknown; outsourcer iLogos lists a case study (page could not be fetched). Auto Raja: Unity, with Blender (low- and high-poly models) and Substance Painter (baked normal, AO and curvature maps; smart materials). Charminar's repeating doors and windows were done as normal-map 'stamps' instead of heavy geometry to keep it cheap on phones. |
| Team and development time | SCBI: Petri Ikonen started as the only game designer. The game was 'rebuilt' several times and built 'pretty much from scratch' rather than ported from PC; later the whole team took part in design (GDC 2016 talk, PocketGamer.biz 14 Mar 2016). Live operations in 2017: three development 'pods' for big features plus a live team of 8-10 in Helsinki, with community leads in the daily stand-up. Total team size and dev time were not found. DC and Megapolis: not found. Auto Raja: team size not stated. |
| Business model | SCBI: free-to-play with two currencies, Simoleons (soft) and SimCash (premium). Smallest pack: 250 SimCash for $4.99, bundles up to $100. A production queue slot costs 8 SimCash. Skipping a queued craft charges for every item ahead of it (more than 50 SimCash vs under 10 for one item). Also decorations ($5+), ads, a seasonal pass and a rotating Architect's Shop (Update 84). Update 83 added an optional ad that doubles daily-login rewards. DC: free, no build timers, offline. Uses Cash, Gold and Diamonds; special buildings cost 5-20 Diamonds; four currency bundles (about ¥750-¥3,660); optional rewarded ads (for example for more land); daily prize-wheel spin; 25 Gold for linking an email; no gacha. Megapolis: free-to-play with Megabucks premium currency, 'Golden'/season passes, bundles, ads, weekly contests, daily login rewards and player trading. iLogos (vendor) claims 4.6/5 on the App Store and 50M Android downloads (unverified). |

## Reception

SCBI was a commercial hit but got mixed reviews. Metacritic is shown as 58 (Wikipedia is inconsistent and also says 76). TouchArcade 4/5, PCMag 4/5, IGN 3.5/5, Pocket Gamer 2.5/5 (18 Dec 2014). EA said in 2018 it was the most-played SimCity ever. Critics agreed it looks great and has a solid core, but that it is really a Hay Day-style timer and crafting game wearing SimCity clothes. DC is loved by players (iOS 4.8, Android 4.6; MSY review 4.0/5, Dec 2026) because it has no timers. Megapolis was a big earner (once #9 top-grossing on the US App Store) but got little critical coverage; Adweek called it 'a fairly traditional citybuilder'. No city builder set in Hyderabad was found. India-set games are mostly open-world or driving games (Auto Raja, Nande Kano Bengaluru, Mumbai Gullies) or historical builders (Harappa).

**Praised**

- SCBI: 'fantastic looking', detailed board you can tilt and rotate (Pocket Gamer); 'impressible visuals' (TouchArcade); 'very pretty' (Deconstructor of Fun)
- SCBI: plain cause and effect players can see. Pollution lowers nearby land value; fire, police and health cover a radius; layout becomes a puzzle
- SCBI: on a touchscreen, dropping whole blocks is easier than painting zones (Pocket Gamer)
- SCBI: UI 'incredibly easy to navigate' (TechRadar); works offline with well-integrated online features (PCMag)
- SCBI: well-tuned early loop with 30+ minute first sessions; a global market where new and veteran players need each other
- SCBI: Contest of Mayors (weekly race) and 8-week seasons; EA says 'our players fell in love with this feature'
- DC: no build timers, you set the pace; buildings appear instantly; moving buildings and redoing roads is free
- DC: nearly 2,000 buildings, trees and decorations; realistic close-up detail (windows, roofs, shop signs); money keeps growing while you're away
- DC: tile-painting tools such as a two-tap rectangle tree fill, and terrain/water tools for scenery lovers
- Megapolis: deep infrastructure and industry, weekly and seasonal contests, and everything earnable without paying (per the developer)

**Criticised**

- SCBI: not a real simulation, 'more like FarmVille' (Common Sense Media); 'isn't really a simulator' (Gamezebo); purists upset (Kotaku)
- SCBI: timers 'too long to ignore, too short to go away and play something else'; 'the more you pay to progress… the more you'll pay to progress further' (Pocket Gamer)
- SCBI: each level-up adds new service demands that cost money and cut happiness, so levelling feels like a punishment; avoiding level-ups can be the smart play (Zupke 2015; Macworld)
- SCBI: too many currencies (PCMag), 'cash-grab' (TechRadar), a storage cap that pushes you to pay
- SCBI: 'rudimentary' placement tools make rearranging tedious; weak mid- and long-term goals; 'maximise population' is a dull aim (Deconstructor of Fun)
- DC: diamonds come slowly and dry up mid-game; land runs out late on; re-unlocking tiles is costly; crashes can lose unsaved cash; train/monorail station placement is confusing; you can't name your city
- Megapolis: premium currency is a pain point (many 'Megabucks cheat' pages); critics' complaint lists not found

## Core loop and progression

SCBI (loop taken from Hay Day, per Deconstructor of Fun): factories make raw goods in parallel slots (timers under 3 min, 10-30 min, or over 2 h). Shops craft finished goods one at a time from a short queue (first item, nails, takes about 5 min). Homes use the goods to upgrade (5 upgrade levels), paying coins, XP and population. XP unlocks new factories and shops, which cost coins. Return hooks: production timers, a 3h+ full-queue timer as a 'last resort' reminder, and City Hall tax storage that fills in 24 h. Over weeks: service demands unlock gradually up to about level 16 (health at level 16); upgrade slots rise to 6 by level 15; the recipe chain deepens (raw, then tier 2, then tier 3). Zupke's model: time to level = upgrades × products per upgrade × production time. Rewards are randomised and the number of upgrades per level alternates by about ±1 (deliberate 'bumpiness'). Mid-game: Specialisation 'Department of…' buildings (40,000+ coins, using Keys currency); Cargo Ship and Disaster Challenges (unlock at 90k population; they wreck homes you rebuild for Keys). Year 1 added landmark 'epic buildings', London, Paris and Tokyo sets, and airport deliveries; Year 2 added Contest of Mayors weekly races and 8-week CoM Seasons; 2026 added the Architect's Shop, report-card pinning (up to 3 upgrade tasks) and seasonal themes (for example a K-pop season, Apr 2026). No hard fail state: designers rejected punishments like buildings burning down after a two-month absence ('You can't punish the player too much'). DC: pure building with no timers. Place homes and shops next to roads, keep the residential/commercial/industrial balance and jobs (the overview shows unemployment and suggests building shops), level up by building, and unlock landmarks, skyscrapers, airports, monorail, subway and freight rail as population grows. Some players have built past 1 million people over about a year. Daily wheel spin. The limits are land tiles and Diamonds. Megapolis: grow a town into a metropolis through infrastructure, research centres and industries; weekly contests and holiday/seasonal competitions; daily logins; trading. India games: Harappa uses a mission campaign (Mehrgarh to Dholavira) with 7-tier house upgrades, annual floods and staged 'Great Works'.

## Economy and simulation

SCBI is mostly statistics and rules, not agents. Utilities (power, water, sewage, trash) are city-wide capacity pools: go over and residents leave. Fire, police and health are coverage radii; bigger, costlier buildings cover more. Parks and specialisations raise happiness, which raises population, which raises tax. Utility cost rises by 1 for each extra house, and each home's upkeep is the stacked average cost of its demands. Tax per citizen falls as population grows (a dampener). Pushback systems: traffic jams when dense homes share a road (fixed by buying extra lanes with coins); a pollution radius from industry (fixed by upgrading to cleaner factories); expansion land earned by tapping citizen thought bubbles. Storage is a hard cap on goods. You can sell to NPCs and to a global player market with min/max prices and limited shop slots. Designers argued over real time vs device time vs 'city time' and over offline progress, and chose to be lenient after long absences. Sim readability: Pocket Gamer notes Sims have 'real-world wants' that set land values. DC: simple economy where cash builds up while idle; the city overview lists category counts, happiness, unemployment and fire/health/education coverage as numbers; a police coverage view shows green (covered) and red (not covered) tiles; power has no radius and supplies the whole city. Megapolis is described by its maker as a 'true economic simulation based on the rules of the market' (marketing claim); details of how it works inside were not found. Harappa: flows of water, grain and goods to homes, with production chains (cotton, pottery, dried fish, seals, beads), floods and wildlife raids.

## Characters and agents

Not much found. SCBI: citizens appear mainly as tappable thought bubbles that hand out rewards such as expansion items and show needs. Sims have 'wants' that drive land value. A mascot-villain (Dr. Vu and the Vu Tower) is suggested by a GamesBeat page title, but the page could not be read, so that is unconfirmed. Traffic cars and walkers: no source found on how they are drawn or animated. DC and Megapolis: no character design info found; both treat people as numbers (population, unemployment, happiness). Auto Raja (Hyderabad studio): the auto-rickshaw is the 'character'. It is modelled on real Mumbai/Hyderabad autos, sold as many cosmetic skins and textured in Substance for quick variations, with Old City props such as food carts and ice-cream carts. Lesson: in mobile builders, citizens are mostly a feedback layer (bubbles, needs, rewards) rather than simulated agents.

## Art and visuals

SCBI: realistic-but-bright 3D taken from the 2013 PC SimCity look. Free tilt, rotate and zoom. Praised in every review as its strongest point. HDR bloom added in 2026 on capable devices only, a sign of scaling effects by device. Themed building sets (London, Paris, Tokyo; a Taj Mahal landmark exists per a fandom page title, details unverified). DC: about 2,000 hand-made buildings, trees and decorations; reviewers call the close-ups realistic (windows, roofs, shop signs); scenery tools (water, trees). Megapolis: no art details found. Auto Raja: real Old City Hyderabad photos as reference; Charminar's intricate pattern baked into normal maps on a low-poly model to keep it fast on phones. Harappa: classic isometric mud-brick districts with painted key art. Day/night and weather in these mobile builders: not confirmed in any source found.

## UI, UX and controls

SCBI: the key design rule was 'If your interface is not able to communicate your design, your design is useless' (Ikonen, GDC 2016). Small screens forced far less on-screen information than PC. Roads and zones are dropped as blocks instead of painted, which suits touch better. Early user tests showed 'confusing gameplay and controls', and almost all of it was fixed by alpha thanks to testing early and often. The City Report Card shows tasks, and since Dec 2026 you can pin up to 3 upgrade tasks to it (a light objective tracker). Weaknesses: 'rudimentary' placement tools and tedious rearranging. DC: select, drag and confirm to place; free move; free road rebuild; two-tap rectangle fill for trees; overview window with counts and unemployment hints; green/red coverage overlay for police. Weaknesses: station placement rules are unclear (a monorail station can't sit next to rail track) and you can't name your city. Megapolis: no UI sources found. General: offline play (DC, SCBI) matters to mobile players, which is relevant for patchy Indian mobile data.

## Audio

No sources on music, ambience or feedback sounds were found for SCBI, DC or Megapolis within the call limit. None of the reviews read mentioned audio, so it was neither praised nor criticised.

## How it was made

SCBI: built 'pretty much from scratch' for mobile instead of porting PC SimCity, while reusing some 2013 assets. Many rebuilds. The team set clear expectations internally ('not SimCity 2000 on phones'). They tested classic free-to-play energy and building-wait mechanics, and nearly all failed because they made the game too slow, so they switched to crafting. Their monetisation rule was to avoid the 'you wait, or you pay' ultimatum (whether the final game managed this is disputed by critics). Process lessons: user testing from early on ('waiting is so stupid'); every team member is a designer; features start from 'As a player…' statements (senior designer, EA blog). Live service: three pods, a live team of 8-10, community leads in daily meetings, behind-the-scenes fixes within minutes, players treated as 'true extensions to our team'. Sources: GDC 2016 Smartphone & Tablet Summit talk (read via PocketGamer.biz write-up only) and PocketGamer.biz 2017 interview. Auto Raja: Blender → Substance Painter → Unity pipeline; field photo trips to Hyderabad's Old City. Harappa: public devlogs (Oct-Nov 2026) on reworking the flood system and water progression from river to jars to wells. Modding: none of these mobile games support mods (TheoTown, a separate game, has user plugins).

## Standout techniques

### Coverage radius plus capacity pools (SCBI)

- **Why it works:** Two simple rules, 'is this home inside a service circle?' and 'is total power/water above demand?', make layout a puzzle without heavy simulation, and are cheap to compute on phones.
- **How we could adapt it:** Give police, fire, clinic and school radius coverage drawn as a soft tinted circle while placing, and make power/water a city-wide meter. Show uncovered homes with a small icon. Keep it to grid lookups so it runs at 60fps in Phaser.

### Instant building and free rearranging (Designer City)

- **Why it works:** Players credit the lack of timers and free road and building moves for its 4.6-4.8 ratings; it respects relaxed, creative play.
- **How we could adapt it:** No build timers in the sandbox. Allow drag-to-move buildings and undo for roads at no cost (or a full refund for a few seconds after placing) so experimenting on a small screen doesn't hurt.

### Pushback systems tied to the setting (SCBI pollution and traffic)

- **Why it works:** Pollution lowering nearby land value and dense blocks jamming one road create real trade-offs players understand from real life.
- **How we could adapt it:** Use Hyderabad-flavoured pushbacks: IT-park traffic at peak hours, lakes that need protecting, the Old City's narrow lanes limiting density. Show them as gentle visual hints (car queues, grey haze), not penalties.

### Citizen thought bubbles as tappable feedback and rewards (SCBI)

- **Why it works:** Turns abstract stats into small moments with a face, and gives the player a reason to tap around the city.
- **How we could adapt it:** Pop up short bubbles in original wording with simple icons (biryani, chai, metro, job). Tapping one explains a need and gives a small coin or happiness bonus, rate-limited so it stays special.

### Pinned objectives / report card (SCBI Update 86)

- **Why it works:** On a small screen, pinning up to 3 goals gives direction without cluttering the screen.
- **How we could adapt it:** A collapsible 'Today's plans' card with 3 suggested goals (for example 'Connect Hitech City to a road', 'Reach 500 people'), which the player can pin or swap.

### Bumpy, randomised reward pacing (SCBI, per Zupke)

- **Why it works:** Small random variation and uneven level lengths stop progress feeling like a flat grind.
- **How we could adapt it:** Vary coin payouts by about ±10-20% and space landmark unlocks (Charminar, Golconda, Hussain Sagar Buddha, Cyber Towers-style IT landmark under a made-up name) at uneven population steps.

### Normal-map stamping for complex landmarks (Auto Raja)

- **Why it works:** Keeps Charminar's detail while using a cheap model, which matters on budget Android phones.
- **How we could adapt it:** In 2D, draw intricate landmark detail into the sprite (or a baked overlay texture) once, rather than many draw calls. Use one sprite atlas for all buildings.

### Lenient offline time (SCBI design decision)

- **Why it works:** Mobile players leave for days; punishing them on return makes them quit.
- **How we could adapt it:** When the player returns, cap offline earnings (for example up to 8 hours) and never decay or destroy the city. Show a cheerful 'while you were away' summary.

## Pitfalls to avoid

- Timers 'too long to ignore, too short to leave' (SCBI): avoid mid-length waits; either instant or no timer.
- Level-ups that add costs and unhappiness (SCBI new service demands): unlocks should feel like gifts, never something to avoid.
- Several currencies and storage caps sold back to the player (SCBI): critics called it a cash-grab. Use one soft currency, and if anything is paid, make it optional and cosmetic.
- Weak long-term goals ('maximise population' is dull): give named milestones, a landmark collection and neighbourhood-completion goals.
- Clunky placement and rearranging tools (SCBI), confusing transit station rules (DC): test touch placement with real users early.
- Running out of land and expensive land unlocks (DC): plan map expansion as a reward, not a paywall.
- Lost progress from crashes (DC 'unsaved cash'): autosave often to localStorage/IndexedDB.
- Not letting players name their city (DC complaint): cheap to add and builds attachment.
- Assuming a big brand earns trust: SCBI purists were angry when it didn't match expectations. Set clear expectations ('cozy sandbox city', not a hard sim).
- Using real brands or copying assets: give companies made-up names; for landmarks, draw original art from your own references.

## Lessons for our game

- Do user tests from week one: SCBI fixed 'confusing gameplay and controls' only because it tested early. Put the phone build in front of 3-5 friends after each step and watch them without helping.
- Design for the small screen first: show 1-2 key numbers (money, population, happiness) plus icons on buildings; move detail into tap-to-open panels and toggleable overlays (coverage, traffic, land value).
- Make placement drag-to-paint for roads and tap-to-place for buildings, with a ghost preview, green/red validity, coverage circles while placing, a free move tool and undo (DC's strength, SCBI's weakness).
- Keep the simulation as grid statistics (coverage radius, capacity meters, adjacency effects like pollution and parks) rather than agents. Add walkers and cars purely as cosmetic 'juice'. That is how mobile builders stay fast.
- Stay timer-free and pay-free in the sandbox. If monetising later, copy DC's optional rewarded ads and cosmetic packs, and never SCBI-style queue skips or storage caps.
- Be kind about offline time: capped earnings plus a 'while you were away' card; nothing burns down or decays.
- Treat landmarks as a collection: unlock Charminar, Golconda Fort, Hussain Sagar and others at population milestones, with a pinned 3-goal card guiding the next unlock.
- Gap in the market: no Hyderabad (or modern Indian metro) city builder was found. Existing India-set games are open-world or driving games (Auto Raja, Nande Kano Bengaluru, Mumbai Gullies), crane sims (City Construction Mall Builder), or ancient history (Harappa). A cozy, modern Hyderabad builder (Old City to IT corridor, biryani and chai details, Telugu/Hindi/Urdu/English text) would stand out.
- Do reference trips the way BornMonkie did: photograph real Hyderabad streets, shopfronts and autos, then draw original, simplified, cute versions. Keep intricate landmark detail baked into single sprites.
- Plan for offline play and low data use (both SCBI and DC are praised for offline). Cache with a service worker so the browser game keeps working on patchy mobile data.

## Confidence and gaps

High confidence: SCBI design history (GDC 2016 write-up and 2017 interview), its core loop and economy (two detailed 2015 analyses), review scores, and the 2026 update notes (snippets). Designer City facts come mainly from one Dec 2026 review plus App Store snippets. Megapolis is weakly covered: App Store and iLogos fetches were rate-limited (HTTP 429), so features, prices and reception rest on search snippets and a vendor claim (50M downloads unverified); no critic reviews or complaint lists were found. Not found or unconfirmed: SCBI's engine, team size and dev time; how its cars and walkers are animated; audio for all three games; day/night and weather; Dr. Vu/Vu Tower/Club Wars details (GamesBeat page returned 403); the Taj Mahal landmark in SCBI (fandom page returned 402); TouchArcade's full review (403). India search: no Hyderabad-set city builder or tycoon game was found in 3 searches. That absence is fairly but not fully confident, because Google Play was not searched directly, and City Island 6's 'Indian-inspired streetscapes' event and Citytopia were seen only as snippets. Lower-priority checks skipped because of the 30-call limit: Google Play listings, Megapolis reviews, SimCity BuildIt touch-UX deep dives, and Indian news on upcoming Telangana-studio games.

## Sources

1. [What EA's Petri Ikonen learned from designing SimCity BuildIt (GDC 2016 write-up)](<http://www.pocketgamer.biz/petri-ikonen-designing-simcity-buildit/>): interview. 14 Mar 2016; rebuilt from scratch, failed energy mechanics, 'wait or pay', UI quote, user testing
2. [Two years on: EA on the evolution of SimCity BuildIt](<https://www.pocketgamer.biz/interview/65298/the-evolution-of-simcity-buildit/>): interview. 16 Mar 2017; live team 8-10, three pods, Contest of Mayors, seasons
3. [SimCity BuildIt – Wikipedia](<https://en.wikipedia.org/wiki/SimCity_BuildIt>): wiki. Developer, release date, platforms, review scores, most-played claim
4. [SimCity BuildIt: A Nice Town, But Would You Want to Move In? (Deconstructor of Fun)](<https://www.deconstructoroffun.com/blog//2015/02/simcity-buildit-nice-town-but-would-you.html>): article. Feb 2015; detailed core loop, timers, pushback systems, monetisation, strengths and weaknesses
5. [Progression Control in Sim City BuildIt (Game Developer blog)](<https://gamedeveloper.com/design/progression-control-in-sim-city-buildit>): article. 17 Apr 2015; XP/coin balancing, service-demand unlocks, named pacing techniques
6. [SimCity BuildIt review – Pocket Gamer](<https://www.pocketgamer.com/simcity-buildit/review/>): review. 18 Dec 2014, 2.5/5; visuals, block placement, timers critique
7. [SimCity BuildIt reviews search results (TouchArcade, Gamezebo, Common Sense, Kotaku, Macworld, TechRadar)](<https://toucharcade.com/2014/12/23/simcity-buildit-review/>): review. Read only as search snippets; full page returned 403
8. [SimCity BuildIt news / patch notes (Updates 83-86)](<https://www.ea.com/games/simcity/simcity-buildit/news>): official. Read via search snippets: Oct-Dec 2026 updates (HDR bloom, ad-doubled login rewards, Architect's Shop, report card pinning)
9. [Designer City Review: A Free City Builder with No Waiting (MSY)](<https://m-s-y.com/en/app/review/designer-city/>): review. 20 Dec 2026; release date, ratings, currencies, controls, pros and cons
10. [Designer City – App Store](<https://apps.apple.com/us/app/designer-city/id1021092114>): official. Read via search snippets only (fetch rate-limited): no timers, offline, ~2,000 items
11. [Megapolis – App Store](<https://apps.apple.com/us/app/megapolis/id580765736>): official. Read via search snippets only (fetch rate-limited): free-to-play statement, earn-for-free items
12. [iLogos Megapolis case study](<https://ilogos.biz/case/megapolis/>): article. Vendor page, read via snippets: 4.6 rating, 50M Android downloads (unverified)
13. [PocketGamer.biz Charticle (Megapolis top-grossing)](<https://www.pocketgamer.biz/r/PG.Biz/The+Charticle/news.asp?c=49938>): article. Snippet: #9 top-grossing US App Store, Social Quantum background
14. [Auto Raja / BornMonkie art pipeline (AnimationXpress)](<https://www.animationxpress.com/?p=923230>): article. 14 Mar 2020; Hyderabad Old City references, Charminar normal-map technique, Blender/Substance/Unity
15. [Harappa (formerly Indus) city builder](<https://www.harappagame.com/>): official. Indus Valley isometric builder; Steam Early Access 12 Jan 2027; devlogs Oct-Nov 2026
16. [Made in India games list (india.gg)](<https://india.gg/made-in-india/>): article. Indian studios' sim/management titles; Hyderabad studios (Destroyer Doggo, BornMonkie, Ashfire)
17. [Reliance Games partners with Atari to publish Citytopia](<https://www.pocketgamer.biz/news/80198/reliance-games-partners-with-atari-to-publish-city-builder-and-management-game-citytopia/>): article. Snippet only; Indian publisher's mobile city builder, not India-set
18. [Tentworks City Block Builder launch in India](<https://theprint.in/ani-press-releases/tentworks-interactive-launches-their-globally-anticipated-tycoon-management-style-game-city-block-builder-in-india/1085044>): article. Snippet only; Bengaluru studio, 1950s LA setting, Hindi localisation Kickstarter
19. [City Construction Mall Builder (Uptodown)](<https://com-pgs-city-construction-mall-builder.en.uptodown.com/android>): article. Snippet only; Delhi/Mumbai backdrop construction sim
20. [From biryani to fort: This app makes exploring Hyderabad a game (Siasat)](<https://www.siasat.com/from-biryani-to-fort-this-app-makes-exploring-hyderabad-a-game-3575120/>): article. Snippet only; Hyderabad exploration app, not a builder
