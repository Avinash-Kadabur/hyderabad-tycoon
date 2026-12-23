# Manor Lords

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Manor Lords is a medieval city-builder for PC, made mostly by one developer over about seven years using Unreal Engine, with contractors helping on art, animation and music. It came out in early access in April 2024 and sold over 3 million copies. It is still being updated in late 2026. What makes it special is how real its villages feel. There is no grid: you draw curved roads, and housing areas split themselves into uneven plots that follow the road, so every town looks naturally grown. Homes visibly grow gardens and workshops, families have names, and you can see the economy working as oxen drag logs and carts carry goods. Its weak points were thin late-game goals, an easy-to-break economy, poor tutorials, small text and a long gap between updates. The most useful lessons for our game: make streets look organic through varied lot sizes and house variants, not costly art. Show progress and the economy as small visible things in the world. Keep the simulation cheap (simulate households, cache lookups, animate only near the camera) so it runs on cheap phones.

## At a glance

| | |
|---|---|
| Developer | Slavic Magic, a Polish studio led by its creator, the lead designer and programmer. Published by Hooded Horse. The publisher calls it 'solo developer plus contractors'. The credits list 2 extra programmers and many contracted 3D artists, animators, illustrators, concept artists, history consultants and writers. Wikipedia credits 3 writers and a co-designer. Music is by an outside studio, Pressure Cooker. A rival city-builder developer (Farthest Frontier) argued in May 2024 that the 'solo' label is misleading because the contractor team may be larger than his own. The team was deliberately expanded during 2025. |
| Released | Early access on 26 April 2024, on Steam, GOG, Epic and the Microsoft Store/PC Game Pass. It is still in early access as of December 2026: the Steam FAQ says 'We don't yet have a set date for exiting Early Access'. Timeline: originally planned for late 2023, then delayed for polish. Moved from UE4 to UE5 in August 2024 (v0.7.987). Then a nine-month gap with no updates (January to October 2025). The 0.8 experimental beta came out about 5 October 2025, with 2 new modes (Duel and Fractured Realm, a 4-lord free-for-all), 4 new maps, stone castles and smarter AI; it broke old saves. Update 5 (0.8.050) arrived around December 2025. v0.8.065 reached the main branch on 18 March 2026, with up to 6x FPS in large cities, a new burgage plot level, the Twin Lakes map and AI changes. v0.8.097 beta came on 2 August 2026, with cows, cheese, cider and mead, advanced buildings, a Construction Yard, the Wide Valley map and a reworked main interface. |
| Platforms | Windows PC only so far. Microsoft announced Xbox console versions, but I found no confirmed console release date. Minimum spec on Steam: Windows 10 64-bit, i5-4670 or FX-4350, GTX 1050 2GB / RX 460 / Arc A380, 8 GB RAM, 15 GB disk, DX12. Text in 19 languages; voice in English only. No mobile version. |
| Engine and tech | Unreal Engine: UE4 at first, UE5 since August 2024. Tech named on the official site: Quixel Megascans plus the developer's own photogrammetry (3D scans of real objects) for the realistic look; motion capture for animation, 'especially in battles'; destruction pre-calculated in Houdini, with pre-fractured building meshes also reused to show construction stages. Chaos real-time physics is mentioned only as a possible future addition. The developer said he had to buy scans from Quixel early on, and that free Megascans access later (tied to Unreal) was 'really awesome'. |
| Team and development time | Started around 2017 as a part-time hobby: PC Gamer said in May 2024 that it began 'over six years ago', and Epic's interview calls it a 'nearly seven year journey'. Patreon funding from 2020 paid for contractors. Epic MegaGrant in 2021. Early access in April 2024, so about 7 years to early access, and still in early access about 2.7 years later. The studio name comes from a Witcher 3 meme about games built on 'vodka and slavic magic'. |
| Business model | Premium one-off purchase. On Steam India it lists at Rs 1,499 (Rs 974 at 35% off in the December 2026 sale). An undated Xbox US listing shows $39.99 and £34.99 in the UK. The Steam FAQ warns the price may rise during early access. Day-one PC Game Pass was a major reach driver. No ads, no in-app purchases and no gameplay DLC; paid extras are the soundtrack and an art book (both on Steam, Epic and GOG). Sales: over 1M copies in the launch weekend and over 3M by February 2025. Wishlists: the developer hoped for 14,000; it passed 2M by January 2024, passed 3M at launch, and became the most-wishlisted game on Steam. |

## Reception

Players liked it far more than critics. Steam: 'Very Positive', 86% of 41,761 English reviews (December 2026), with recent reviews at 87%; a search snippet gives about 84% across more than 73,000 reviews in all languages. OpenCritic: 71 ('Fair'), with only about 40-50% of critics recommending it; I found no Metacritic score. Critics mostly called it beautiful foundations that are still unfinished (Eurogamer: 'beautiful foundations but missing important pieces'; IGN: 'gorgeous medieval city-builder'). Awards: nominated for The Game Awards 2024 Best Debut Indie and Best Sim/Strategy, and Golden Joystick 2024 Best Early Access; honourable mention at GDCA 2025 for Best Debut. Steam sentiment soured during the 2025 update silence ('as Steam reviews turn sour', PCGamesN) and recovered after the 0.8 and Update 5 releases (GameStar: 'blendende Stimmung', i.e. a dazzling mood).

**Praised**

- Looks: realistic, scanned-asset villages that look like real medieval places. Reviewers repeatedly call it 'gorgeous' or 'pastoral'.
- Gridless, organic building: curved roads, plots that follow the road and the terrain, and villages that look historically believable
- Grounded, everyday simulation: ploughing with oxen, gardens and chickens behind homes, seasons, field fertility, deforestation. A medievalist told PC Gamer it 'represents medieval peasants and their lives more fully than most games'.
- You can zoom into a single villager, or walk your own village in third person ('visit mode'), and watch daily life up close
- City building and Total War-style battles in one game. The peaceful mode (Rise to Prosperity) lets builders skip combat.
- Hand-recorded, period-authentic acoustic soundtrack
- Surprisingly stable at launch: the developer said 99% of crashes came from old drivers

**Criticised**

- Little to do in the mid and late game: reviewers found no clear objective and said it was fun 'for the first 30 hours or so'
- Economy too easy to break: players got rich too fast and an infinite-money exploit had to be patched. The developer at one point asked press and YouTubers to 'please restrain yourself' from breaking the game.
- Poor teaching: no proper tutorial, mechanics poorly explained, unclear production and logistics chains. The developer himself suspects players misunderstand farming and the random region strengths.
- UI readability: no UI scaling, small text, and hard to see which families work where or what is consuming food and fuel
- Slow and uneven early-access updates: a nine-month silence in 2025, an experimental 0.8 that broke saves, and public arguments about whether early access 'failed'. Hooded Horse's CEO replied that 'not every game should be aimed at becoming some live service boom or bust'.
- Late-game performance drops as population grows. The load is on the CPU and mostly single-core (claim from a player guide). It was largely fixed in 0.8.065.
- Combat seen as shallow, and lordship and diplomacy unfinished at launch
- Some players say grid-like plot subdivision makes villages look 'too modern'

## Core loop and progression

Minute to minute: pause or unpause, place buildings, drag out roads with adjustable curves, draw residential areas (burgage plots), and assign families to workplaces such as woodcutter, sawpit, farm, hunter, granary and storehouse. Watch carts, oxen and people haul goods; rebalance workers before winter.

In one session (several in-game years): start with a few families, an ox and resources in one region. Build food, fuel and timber chains, then housing. Meet monthly food and fuel needs and survive winter. Raise approval to attract more families, upgrade plots, and grow from village to town (settlement levels; the 2026 patches tie them to family levels and add influence). Trade through trading posts (imports and exports, and later deliberate monopolies), set taxes and tithes, and claim more regions using influence and treasury. Optionally recruit militia or retinue and fight bandits or rival AI lords.

Modes and scenarios: Rise to Prosperity is peaceful sandbox city building with no combat. Restoring the Peace and On the Edge are the conquest and raider modes. Duel (1v1 vs AI) and Fractured Realm (4-lord free-for-all) arrived in the 0.8 beta in October 2025. There are several maps (Twin Lakes in March 2026, Wide Valley in August 2026).

Unlocks: development points and perks, which were reworked in 2025 after 'numerous failed perk designs' were thrown away; burgage plot levels 1 to 4 (level 3 added March 2026) that unlock artisan extensions such as cobbler and baker; advanced building tiers that need professional builders (August 2026).

Failure: no hard game over in the builder mode, but towns 'can rise or fall due to war, disease, or famine'. Low approval makes families leave; empty food or fuel stores and raids hurt.

Long-term draw: emergent storytelling. The developer reportedly found a scripted story 'quickly became repetitive' and wants players to 'craft their own stories'. Also each region gets 2 randomised 'strengths' (a rich deposit or a fertility boost) that vary every run, plus regular updates.

Weak point: little goal structure in the late game. This is the most common complaint.

## Economy and simulation

Population unit: the FAMILY (1-3 people), not individuals or abstract numbers. Families are assigned to a workplace as a unit. Families with no job do the construction and hauling. Every family uses 1 food per month and every burgage plot 1 fuel per month (wiki, early access, may be out of date). Food variety and clothing come through marketplace stalls (food, clothing and fuel), each run by a family that hands out goods from its own trade.

Two money pools: Treasury (the lord's money, mainly from taxes collected at the manor) and Regional Wealth (money the villagers own in that region). Regional wealth pays for imports, plot upgrades and backyard extensions, or can be moved to the treasury through tax policy. A land tax costs approval.

Approval sets the population flow. At about 50% approval roughly 1 family moves in per month if there is free housing, and around 75% up to 2 per month. Very low approval makes people leave. Exact thresholds differ between sources; 2026 added 'Admired' and 'Revered' tiers that raise income from level 3 and 4 plots.

Housing and production overlap: plots grow backyard extensions (vegetable garden, chickens, goats, apiary, artisan workshops). The developer notes that villagers with big vegetable gardens 'will not work their assigned jobs as much'. That is a deliberate trade-off between household self-sufficiency and the town's labour.

Land and seasons: field fertility differs by crop; rye goes in winter and barley in spring (from 2026). Soil exhaustion, deforestation and wild-animal stocks are modelled. Animals breed by season. Wool and milk follow the seasons. Food spoils, and granaries and taverns reduce spoilage. Each region randomly gets 2 strengths, which pushes players to trade between regions.

Agents: villagers, oxen and carts are individual agents that pathfind over a live road and terrain network. A player guide says this is why late-game cost is on the CPU and mostly single-threaded.

Named optimisations in v0.8.065 (March 2026), up to 6x FPS in big cities:
- refactored event-notification system
- building caches to cut worker-task search times
- farm tasks skip fields that are already ploughed, sown or growing
- optimised warehouse, granary and 'Get Resource' tasks
- much cheaper Regional Stock and Surplus recalculation
- removed an 80 ms periodic hitch in market requirement calculation
- unit rendering skips redundant transform updates
- particles culled when the camera is far

Earlier, 0.7.972 optimised market supply functions and changed an 'is close to camera' check so animation and sound optimisation stays off for characters near the camera. In other words, simulation and animation detail scale with camera distance. Update 7 cut the time villagers spend searching for paths.

Readability: mostly diegetic, meaning information you read from the world itself. You see oxen dragging logs, carts and stockpiles, fields at each growth stage, and gardens behind homes. There is also a top bar of region stats and per-building 'People' tabs listing family names. Building floaters (TAB key) label buildings. Records and statistics views were added in 2025. Readability is still the weak spot: players miss the region strengths and logistics chains.

## Characters and agents

Design: realistic, unstylised medieval peasants in period clothing. There are no mascots, advisors or cartoon personalities. Personality comes from names, not dialogue. Each family's members are named (period-accurate names, including one 'NSFW' name the developer defended as historically accurate) and players can rename them in a building's People tab. That gives cheap attachment without writing any dialogue.

Behaviour is the characterisation: people plough with oxen, herd sheep, tend backyard chickens, carry goods to market stalls and run from fires (August 2026 added 'more realistic worker and animal reactions to fires'). Animals act as characters too. Oxen are a visible, limited logistics resource that haul timber in bulk, and the 2026 updates added cows and calves.

Lord character: the player's lord has a portrait in the corner. The eye icon on it starts 'visit mode', a third-person walk through your own town; a Manor Lady was added to visit mode in 0.7.972. Sources disagree on whether you control a generic character or one matching your portrait.

Build: full 3D, skeletal animation. Motion capture is used 'to make animation more realistic and natural, especially in battles', and contractor animators are credited. Crowd tech is not documented publicly. Clues from the patch notes: a 'unit rendering system' with transform-update skipping, animation and sound optimisation tied to an 'is close to camera' value (in effect, animation level of detail by camera distance), and particle culling by distance. Big battle formations are drawn as squads.

On-screen counts: not officially stated. Populations of a few hundred villagers plus animals are where performance trouble was reported (unconfirmed).

Feedback to the player: you mainly read the citizens through activity you can see (idle versus working, smoke, carts), approval numbers, and families arriving or leaving. There are no thought bubbles or chatter.

## Art and visuals

Style: grounded photorealism inspired by 11th-15th century Europe and late-14th-century Franconia. Its strength is believable layout more than raw texture quality. Curved roads follow the terrain, plots fan out unevenly along roads, and there are gardens, fences, stockpiles and fields of different shapes. The 'organic medieval town' look comes from how the town grows, not only from the assets.

Sources: Quixel Megascans for ground, rock and foliage materials, plus the developer's own photogrammetry; buildings modelled against historical references by contracted 3D artists. Construction stages reuse pre-fractured meshes, and destruction is simulated offline in Houdini and played back, so it looks detailed without real-time physics cost.

Building variety: a modular plot system. A drawn residential area auto-divides into plots, each holding one or more houses (2 timber per house that fits), and extensions are dragged out at the back. Plot levels 1-4 visibly change the houses; artisan workshops and gardens add variety. Plots can be irregular and follow road curves.

Camera: a free RTS camera that zooms smoothly from map scale down to ground level, plus a separate third-person walk mode. The UI can be hidden for screenshots (Ctrl+C).

Lighting and colour: natural sunlight and muted earth colours, with strong seasonal change (snowy winters, green summers, autumn harvests) and weather. I could not confirm a day/night cycle from sources.

Juice (satisfying feedback effects): mostly physical rather than UI-driven. You watch buildings go up stage by stage, oxen dragging logs, fields changing through the seasons, fires spreading, and new 2026 building animations.

Staying fast: offline-baked destruction, distance culling of particles and animation and sound detail, and the caching and task-skipping work above. It still needs a mid-range PC GPU (GTX 1050 minimum), and it is CPU-heavy late game.

## UI, UX and controls

Mouse and keyboard on PC only; there is nothing touch-specific.

Build tools: roads are point-to-point with adjustable curves, and buildings snap to roads automatically. Residential areas are drawn by placing area markers (an outline you draw), which the game auto-divides into plots along the road; players can tweak plot size and rotation. Extensions are added by dragging out the back of a plot until a hammer-on-house icon appears. Other buildings rotate freely with snapping helpers, for example wall snapping points.

Data and overlays: a top bar with region resources (it shows the region you are currently looking at); per-building panels with a People tab (family names, renaming) and production settings; 'Active Recipes' to set artisan priorities (2026); storage filters on trading posts (2026); floaters over buildings (TAB); and a records and statistics view added in 2025. The main interface was overhauled in August 2026.

Onboarding: weak. There is no full tutorial, and the in-game help and wiki are thin. The publisher sent players to an external wiki. Common complaints: no UI scaling, small text, hard to see who works where and what eats food and fuel.

Pause and game speed control the pacing. Visit mode (eye icon on the lord's portrait) is a novelty and pride feature.

## Audio

Music by Pressure Cooker (two composers), released 26 April 2024 and sold as a separate soundtrack. Composer interview (CogConnected): the score mixes real medieval pieces (track titles include 'Cantigas de Santa Maria' and 'Llibre Vermell de Montserrat') with original cues written as a 'cinematic interpretation' of what period composers might have done. It is played almost entirely by live musicians on acoustic instruments: strings, fretted instruments, winds and percussion, with specialists in medieval music. They started with sampled instruments and then 'cut all the samples' for authenticity; a lute was plucked with a feather, as folk players did. Choir motifs were recorded with a professional choir at AIR Studios.

Ambient and feedback sound: world sounds (tools, animals, crowds) have distance-based level of detail, but specific sound design and any adaptive music system are not documented in what I found. Voice is English only.

## How it was made

Process: one creator working part-time from about 2017. Early prototypes were shown on YouTube and social media to build wishlists. Patreon from 2020 paid for contractors. An Epic MegaGrant in 2021 gave cash and free Megascans. Hooded Horse published and handled community and wiki. Day-one PC Game Pass. The creator did design, programming and direction; 3D art, animation, illustration, concept art, history consulting, writing and music were outsourced.

Content tools: Unreal Engine, Quixel Megascans and in-house photogrammetry, motion capture, Houdini for pre-baked destruction.

Post-launch: frequent small patches in 2024; the UE5 move in August 2024. Then the creator 'focused on expanding the developer team and tackled way too many issues at once', which caused the nine-month 2025 silence, a system refactor for AI, and save-breaking 0.8. Afterwards he said he was 'rethinking what went wrong to ensure it won't happen again' and promised 'smaller but more frequent updates', now delivered through public beta branches (the August 2026 beta was password-gated).

His stated philosophy: prioritise 'issues that people comment on/DM the most', even if those patches are 'not always impressive to show off'. Gameplay wins over strict historical accuracy.

Modding: Steam tags it Moddable, but I found no official mod tools or mod.io support, only community tools (for example a Nexus Mods/Vortex extension). The developer warns that mods 'will most likely crash' beta builds.

Postmortem material: no GDC talk or formal postmortem found. The key primary source, Epic's developer interview 'Solo dev makes sophisticated sim Manor Lords using Unreal Engine', blocked automated reading (HTTP 403), so I only saw parts of it through search snippets.

## Standout techniques

### Draw-a-zone housing that subdivides itself along the road, with irregular plots

- **Why it works:** The player sets intent with one drag and the game handles the fiddly layout. Plots follow curved roads and the terrain, so towns look grown rather than stamped. Every settlement looks different without hand-placing houses.
- **How we could adapt it:** On our isometric tile map, let a one-finger drag along a road paint a residential 'lane'. Split it into lots of randomly varied width (1-3 tiles) and give each lot a random house variant, colour and setback, so streets never look like a copy-pasted grid. Old City lanes can use narrower, more jumbled lots than the planned IT district.

### Homes grow visible add-ons (backyard extensions and plot levels)

- **Why it works:** Progress shows in the world itself: you see a garden, chickens or a workshop appear. That is satisfying, makes the place feel lived-in, and adds a small trade-off (self-sufficiency versus labour).
- **How we could adapt it:** Show house upgrades as small visible changes: a rooftop water tank, an extra floor, a tulsi pot in the courtyard, a small shop front on the ground floor, a bike parked outside. Each level-up adds a sprite layer, which is cheap in Phaser, and gives a satisfying 'pop'.

### Families as the simulation unit, with names

- **Why it works:** Simulating 1-3-person families is far cheaper than individuals but far more personal than a population number. Names in a panel create attachment with no dialogue writing.
- **How we could adapt it:** Model each house as one household with a generated name (made up, culturally varied for Hyderabad) and 1-2 needs. Tap a house to see 'the household', its job and its mood. Only spawn walking figures for a sample of households.

### Readable logistics you can see (oxen, carts, stockpiles, field stages)

- **Why it works:** The economy can be read from the world, without charts. You see the bottleneck: a pile that isn't moving, a cart that isn't coming.
- **How we could adapt it:** Show the economy with tiny moving things: autos or delivery bikes carrying goods along roads, crowds at bazaar stalls, office lights on in IT buildings. Keep them as cheap 2D sprites on fixed paths, and reduce their number on low-end phones.

### Detail that scales with camera distance, plus caching and skipping idle work

- **Why it works:** The patch notes credit up to 6x FPS to caching worker-task lookups, skipping tasks that need no work, avoiding redundant transform updates and culling effects and animation when far from the camera. The player only notices detail near the camera.
- **How we could adapt it:** Run the city sim on a slow fixed tick (for example 2-4 per second) separate from rendering; cache 'nearest shop/job' lookups per lot; skip lots with no state change; animate walkers and particles only inside the camera view at close zoom; hide them when zoomed out. This is essential for cheap Android phones.

### Seasons as a visual and gameplay rhythm

- **Why it works:** Seasons change the look (snow, harvest) and the economy (breeding, crop timing, winter fuel), giving each year a shape and small goals ('get ready for winter').
- **How we could adapt it:** Use Hyderabad's own year: summer heat (more water demand), monsoon (rain tint, puddles, slower traffic, greener trees) and festival seasons (lights, crowds, a demand spike at bazaars). Do it with palette swaps and overlay sprites rather than new art.

### Random region strengths

- **Why it works:** Two random bonuses per region make every map play differently and push trade and specialisation.
- **How we could adapt it:** Give each Hyderabad district an innate trait (Old City: tourism and bazaar bonus; HITEC-style area: IT offices; lake-side areas: parks and leisure). Show it clearly with an icon on the district, because the game this is borrowed from failed to make its region strengths obvious.

### Zoom-to-street-level 'visit' camera

- **Why it works:** Walking your own town at ground level turns it into something to show off and screenshot, and rewards caring about details.
- **How we could adapt it:** A 'stroll' button: smoothly zoom to maximum, follow a random resident or auto-rickshaw for 10-20 seconds, and hide the UI for a screenshot or share. This is cheap in 2D and great for social sharing of a web game.

## Pitfalls to avoid

- No mid or late-game goals: reviewers ran out of reasons to play after about 30 hours. Even a sandbox needs milestones (landmark unlocks, district goals, gentle challenges).
- An economy that is easy to break: an infinite-money exploit and 'rich too fast' made later systems pointless. Cap or scale income and test with 'what if I spam X' play.
- Poor teaching: no proper tutorial and mechanics explained only on an external wiki. Players misread farming and region bonuses. Teach every system inside the game, step by step.
- Unreadable UI: no UI scaling, small text, hard to tell who works where or what eats resources. On phones this would be fatal, so use large text, scalable UI and 'why is this unhappy?' tooltips.
- Changing too many things at once while growing the team led to a nine-month silence, a refactor and saves that stopped working. Ship small, frequent changes and keep saves compatible (use versioned save formats).
- Late-game slowdown from too many individually simulated agents. Budget agents from day one, using cheap aggregate simulation with only a few visible walkers.
- Overclaiming 'solo developer' caused public pushback. Credit asset sources, AI help and contributors honestly.
- Plot auto-division that looks 'too modern' or grid-like. Add deliberate randomness to lot sizes and placement.
- Unclear release status: no 1.0 date after 2.7 years in early access frustrated players. Publish a simple roadmap and changelog.

## Lessons for our game

- Get 'organic' from layout, not expensive art: one drag along a road should create lots of varied width with random house variants, colours and setbacks. That will do more for 'realistic and nicer' than higher-resolution sprites.
- Make progress visible on each house: 3-4 visual upgrade levels plus small add-ons (water tank, extra floor, shop front, plants) built from layered sprites, with a small pop or bounce when they appear.
- Simulate households, not people: each lot is one named household (made-up names) with a job and 1-2 needs. Spawn only a small, capped number of walking sprites near the camera as 'life', scaled down on low-end phones.
- Let the world show the economy: delivery bikes and autos moving goods, crowds at stalls, lit office windows. Use tiny sprites on road paths, so players can spot problems without opening charts.
- Keep the simulation cheap and steady: fixed slow sim tick separate from rendering; cache nearest-service lookups; skip lots whose state hasn't changed; cull animations and particles outside the view or when zoomed out. These are the same kinds of fixes that gave this game up to 6x FPS.
- Use a seasonal rhythm that fits Hyderabad (summer, monsoon, festivals) through palette and overlay changes. It gives sessions shape and short-term goals in a sandbox.
- Give districts clear, visible strengths with icons and onboarding hints. This game's random region strengths were often missed.
- Build goals into the sandbox: landmark unlocks, district milestones and optional challenges, so it doesn't fade after the first hours like this game's late game.
- Teach in-game from minute one with a short guided tutorial, readable large-text UI and per-building 'why?' explanations. Don't rely on an external wiki.
- Use free asset libraries the way this game used scan libraries, but check licences: prefer CC0 packs (for example Kenney, Poly Haven textures as reference) and note sources in a credits screen. Don't assume any 'free with engine X' licence carries over to a Phaser web game.

## Confidence and gaps

I used all 30 searches and page reads. Many key primary pages blocked automated reading (HTTP 403 or truncated): Epic's developer interview, the Hooded Horse wiki, IGN, Eurogamer, GameSpot, and several PC Gamer and GamesRadar article bodies. Many details therefore come from search-result snippets or headlines, so treat specific quotes and numbers from those as second-hand.

High confidence: developer and publisher, the 26 April 2024 early-access date, Unreal UE4 to UE5 (August 2024), Megascans, photogrammetry, mocap and Houdini (official site), the Steam price, review score and FAQ (fetched December 2026), the v0.8.065 performance changes (patch-notes summary), the v0.8.097 contents, and sales and wishlist figures (Wikipedia).

Medium or unconfirmed:
- Exact approval and immigration thresholds (sources conflict) and per-family food and fuel rates (from an early-access-era wiki).
- The claim that the late game is CPU- and single-core-bound (a player guide, not the developer).
- The OpenCritic recommend percentage (varied between snapshots).
- The US Steam price (only an undated Xbox listing of $39.99 was seen).
- Whether Xbox console versions have shipped: not confirmed.
- Whether there is a day/night cycle: not confirmed.
- The exact algorithm for plot auto-subdivision: not documented anywhere I found.

Not found: any GDC talk or formal postmortem; official mod tools; crowd and animation technique details (instancing, animation LOD specifics), on-screen agent counts; ambient and adaptive audio design; the exact contractor team size and 2025-2026 team size; the 1994 game that inspired it (GamesRadar headline only); the developer's own detailed explanation of why he chose Unreal. Current Megascans/Fab licence terms were not checked; do not assume they apply to a Phaser web game. No YouTube videos were reviewed.

## Sources

1. [Manor Lords - Wikipedia](<https://en.wikipedia.org/wiki/Manor_Lords>): wiki. Developer, publisher, credits, UE4 to UE5, Patreon/MegaGrant, sales (1M launch weekend, 3M by February 2025), wishlists, modes, accolades, October 2025 update
2. [Manor Lords official site](<https://manorlords.com>): official. Gridless organic building, Megascans and photogrammetry, mocap, Houdini pre-baked destruction, 11th-15th century references, storefronts
3. [Manor Lords on Steam](<https://store.steampowered.com/app/1363080/Manor_Lords/>): official. Price (Rs 1,499), EA FAQ with no exit date, 86% of 41,761 reviews, specs, 19 languages, tags (read December 2026)
4. [Solo dev makes sophisticated sim Manor Lords using Unreal Engine (Epic)](<https://www.unrealengine.com/en-US/developer-interviews/solo-dev-makes-sophisticated-sim-manor-lords-using-unreal-engine>): interview. Primary interview; returned HTTP 403, so only search snippets were seen (seven-year journey, Megascans comments)
5. [Don't say Manor Lords was made by a 'solo developer' (PC Gamer)](<https://www.pcgamer.com/games/city-builder/manor-lords-solo-developer-perception/>): article. 3 May 2024; contractor debate; search snippets for Patreon 2020, MegaGrant 2021, credits
6. [Manor Lords studio name from Witcher meme (GamesRadar)](<https://www.gamesradar.com/games/city-builder/solo-developer-behind-steams-hit-new-city-builder-manor-lords-says-he-got-his-studio-name-from-a-witcher-3-vs-mass-effect-meme>): article. Headline and snippets only; page body truncated
7. [Manor Lords update August 2026 beta (PCGamesN)](<https://www.pcgamesn.com/manor-lords/update-august-2026-beta>): article. v0.8.097 beta, 2 August 2026: cows, cheese, Construction Yard, advanced tier, Wide Valley, UI overhaul, balance
8. [Manor Lords first update since January (PC Gamer)](<https://www.pcgamer.com/games/strategy/manor-lords-gets-its-first-update-since-january-and-its-creator-says-he-is-rethinking-what-went-wrong-to-ensure-it-wont-happen-again/>): article. 5 October 2025; quote on expanding the team and tackling too many issues
9. [Manor Lords releases first update in nine months (PCGamesN) and related search results](<https://www.pcgamesn.com/manor-lords/experimental-beta>): article. Via search snippets: Duel and Fractured Realm modes, saves broken, smaller frequent updates promised, Steam sentiment
10. [Manor Lords 0.8.065 goes to the main branch (patched.gg)](<https://patched.gg/games/manor-lords/08065-goes-to-the-main-branch>): article. 18 March 2026 patch notes summary: up to 6x FPS, named optimisations, plot level 3, approval tiers, AI
11. [Manor Lords update 0.7.972 patch notes (SI Videogames)](<https://videogames.si.com/news/manor-lords-update-0-7-972-patch-notes>): article. Via search snippet: Manor Lady in visit mode, market supply optimisation, 'is close to camera' animation and sound optimisation
12. [OpenCritic - Manor Lords](<https://opencritic.com/game/16697/manor-lords>): review. Via search snippet: 71 'Fair', about 40-50% recommend
13. [IGN Manor Lords early access review](<https://www.ign.com/articles/manor-lords-review-early-access>): review. Could not fetch; 'gorgeous medieval city-builder' via snippets
14. [Eurogamer Manor Lords early access review](<https://www.eurogamer.net/manor-lords-early-access-review-beautiful-foundations-but-missing-important-pieces>): review. Could not fetch; title and snippet only
15. [Manor Lords wiki (Hooded Horse) - Beginner's Guide / Burgage plots](<https://wiki.hoodedhorse.com/Manor_Lords/Beginner's_Guide>): wiki. HTTP 403; snippets: families of 1-3, food and fuel per month, treasury vs regional wealth, plots snapping to roads
16. [Manor Lords dev suspects players think farming sucks (GamesRadar)](<https://www.gamesradar.com/games/city-builder/manor-lords-dev-suspects-players-think-farming-sucks-because-of-other-city-builders-and-isnt-sure-players-actually-understand-each-region-has-its-strengths/>): article. Snippets: 2 randomised region strengths quote, veggie gardens reduce work
17. [Manor Lords is at its best when players craft their own stories (PC Gamer)](<https://www.pcgamer.com/games/city-builder/manor-lords-is-at-its-best-when-players-craft-their-own-stories-and-dont-rely-on-a-dev-made-tale-which-quickly-became-repetitive/>): article. 30 April 2024; headline only (body truncated)
18. [Interview with Manor Lords' composer (CogConnected)](<https://cogconnected.com/feature/the-magic-of-manor-lords-medieval-music/>): interview. Via snippets: real medieval pieces plus originals, live acoustic, samples cut, feather-plucked lute, choir at AIR Studios
19. [Manor Lords Soundtrack (Steam)](<https://store.steampowered.com/app/2932630/Manor_Lords__Soundtrack>): official. Paid soundtrack product
20. [Manor Lords dev responds to criticism of updates (GamesRadar)](<https://gamesradar.com/games/city-builder/manor-lords-dev-responds-to-criticism-of-his-city-builders-updates-saying-that-while-theyre-not-always-impressive-to-show-off-he-wants-to-focus-on-issues-that-people-comment-on>): article. Snippet: focuses on most-requested issues
21. [Hooded Horse CEO hits back at claims Manor Lords failed in early access (PC Gamer)](<https://pcgamer.com/games/city-builder/hooded-horse-ceo-hits-back-at-claims-that-manor-lords-failed-in-early-access-not-every-game-should-be-aimed-at-becoming-some-live-service-boom-or-bust>): article. Headline only
22. [VaporLens Manor Lords review summary](<https://vaporlens.app/app/1363080/manor_lords>): article. AI-generated aggregate of Steam reviews: tutorial, UI scaling, logistics complaints (low reliability)
23. [Manor Lords (Game Preview) on Xbox Store](<https://www.xbox.com/en-US/games/store/manor-lords-game-preview/9P5F966564FS>): official. Via snippet: $39.99 / £34.99 listings, undated
24. [A medievalist's take on Manor Lords (PC Gamer)](<https://pcgamer.com/games/city-builder/a-medievalists-take-on-manor-lords-it-represents-medieval-peasants-and-their-lives-more-fully-than-most-games>): article. Headline quote only
25. [Manor Lords players discover villager with NSFW name (PC Gamer)](<https://www.pcgamer.com/uk/games/city-builder/manor-lords-players-delighted-to-discover-a-villager-with-an-nsfw-name-but-the-developer-says-its-historically-accurate/>): article. Headline: villagers have historically accurate names
26. [Manor Lords dev asks press and YouTubers to stop breaking the game (PC Gamer)](<https://www.pcgamer.com/games/city-builder/manor-lords-dev-asks-press-and-youtubers-to-stop-breaking-the-game-please-restrain-yourself/>): article. Headline only; economy exploit context
