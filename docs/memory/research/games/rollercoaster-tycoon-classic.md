# RollerCoaster Tycoon Classic

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

RollerCoaster Tycoon Classic is a faithful re-release of two famous theme-park building games from 1999 and 2002, for phones, PC and consoles. One programmer, Chris Sawyer, made the originals almost alone, in very fast low-level code. You lay paths, build rides and shops, and thousands of tiny visitors walk around, queue, eat, get sick and drop litter. They also tell you what they think in short lines like "I'm hungry" or "This path is disgusting". That is the game's genius: the simulation underneath is simple, but every number shows up as a visible person with an opinion, so you always know what to fix next. It runs fast because the rules were shaped around cheap code: visitors update in turns, only look a few junctions ahead, and never bump into each other. Getting lost became part of the fun. Its weak spot is the phone version, a desktop window-and-mouse interface squeezed onto small touch screens. Three lessons for our Hyderabad game: give citizens short thoughts and a summary panel; keep the simulation cheap and turn its limits into gameplay; and design big, one-finger touch controls from scratch.

## At a glance

| | |
|---|---|
| Developer | Origin8 Technologies Ltd (UK) made the mobile (2016) and Windows/macOS (2017) versions with the original creator, Chris Sawyer (designer; Wikipedia credits programmers Steve Clark, Jason Austin and Chris Sawyer, artists Simon Foster and Laurence McDonald (also producer), and composer Allister Brimble). Graphite Lab ported it to consoles (2024-2026). Publisher: Atari. The source games are RollerCoaster Tycoon (1999, MicroProse/Hasbro Interactive) and RollerCoaster Tycoon 2 (2002, Infogrames), both designed and coded almost single-handedly by Sawyer. RCT2's expansions Wacky Worlds and Time Twister were made by Frontier Developments. |
| Released | Originals: RCT came out in March 1999 (Wikipedia gives 22 Mar in North America; the Digital Antiquarian gives 12 Mar), with expansions Added Attractions/Corkscrew Follies (Nov 1999) and Loopy Landscapes (Sep 2000). RCT2 came out 15 Oct 2002. Classic: iOS and Android in December 2016 (sources say 19-22 Dec; App Store history shows v1.0.1 on 20 Dec 2016). Windows/macOS on Steam 28 Sep 2017. Nintendo Switch 5 Dec 2024. PS5 and Xbox Series X\|S 27 Mar 2026. PS4, Xbox One and Switch 2 28 May 2026. iOS refresh v1.2.408 (1 Apr 2025) was 'optimized to run on the latest devices' and added a camera zoom button and iCloud save transfer. v1.2.435 (30 Jun 2025) fixed freezes and UI cut off on some aspect ratios. A Switch touch-control update arrived 27 Jan 2025. |
| Platforms | iPhone/iPad (the App Store build also runs on Apple-silicon Macs and visionOS), Android, Windows and macOS (Steam; a GOG listing also exists), Nintendo Switch, Switch 2 (sharper resolution and Joy-Con 2 mouse controls), PS4, PS5, Xbox One and Xbox Series X\|S. There is no browser version. |
| Engine and tech | Originals: '99% written in x86 assembler/machine code (yes, really!)' (creator's FAQ). Built with MS Macro Assembler 6.11c, plus a little C (MS Visual C 5) for the Windows and DirectX 5 layer, and 'assorted custom-written tools'. Art: 3D models in LightWave 5.6, RayDream Studio, trueSpace and Poser 4, pre-rendered to 2D isometric sprites and finished in Photoshop, DeBabelizer, Pro Motion, Deluxe Paint and Painter. 8-bit paletted sprites with recolourable 'remap' ranges. Original minimum spec: Pentium 90 MHz with 16 MB RAM. Classic: Origin8 reworked RCT2's assembly into C++ so it could run on other hardware, keeping the RCT2 engine and rules. Saves load in both directions between Classic and RCT2. PC build uses OpenGL 2 (Steam minimum: Windows 7, 4 GB RAM, 360 MB). The iOS build needs iOS 13+ and is 391.8 MB. The simulation runs at about 40 ticks per second; I inferred this from OpenRCT2 code comments (512 ticks is about 13 s, 4096 is about 102 s) and it matches community analysis. |
| Team and development time | Original RCT: one programmer-designer (Sawyer) worked about 2 years ('two years of sixteen-hour days', per the Digital Antiquarian) from home in Scotland. He had a part-time freelance artist (Simon Foster) and a freelance composer/sound designer (Allister Brimble), and publisher Hasbro supplied testers. Its working title was 'White Knuckle'. Classic: 'the real work started about three years ago, first with some extensive technical tests' (Sawyer, Jan 2017, so roughly 2014). He described commissioning 'the small team from Origin8' to 'take on the full conversion'. No headcount was published. Graphite Lab did the console ports. |
| Business model | Premium with no ads or timers. Mobile costs US$5.99 with optional in-app purchases: 'Toolkit: Edit, Design and Share' (scenario editor, ride designer, import/export, several real-park scenarios) $5.99, Wacky Worlds (17 scenarios) $1.99 and Time Twister (14 scenarios) $1.99. Android Central noted 'no in-app purchases, free-to-play mechanics, or construction wait times' in the base game. Steam launched at US$19.99 (2017 press release, seen only as a search snippet), with both expansions and the Toolkit included. It is often discounted: SteamDB's lowest is $4.99, and it was 75% off in India in Dec 2026. Consoles: PS4/Xbox One $24.99; Switch 2 $29.99, or a $5 upgrade pack from Switch 1 (Gematsu, via search snippet). The original 1999 game sold for about $25, between budget and full price. |

## Reception

Critics and players like it a lot, mainly as a faithful, complete and cheap version of two all-time classics. The main complaint on every platform is the controls: a mouse-and-window interface squeezed onto touch screens and gamepads. Scores: iOS Metacritic 90 (Wikipedia), TouchArcade 4.5/5, Android Central 'a near-perfect adaptation', Gaming Trend 85. Steam: 'Very Positive', 90% of 1,983 English reviews (all-time, page read Dec 2026). App Store (US) 4.2/5 from 3.3K ratings. Switch: Metacritic 81 from 8 critics, OpenCritic 83 (89th percentile), Nintendo Life 8/10 ('the best way to play this classic in your living room'). Switch 2 reviews (2026) gave 8/10 and 90%. Earlier: the 1999 original scored 88% on GameRankings and was the best-selling PC game of 1999, with over 4 million sold by July 2002. RCT2 scored a lower 74 on Metacritic, mostly for being 'almost identical' to the first game. Series sales reached 7 million by April 2004.

**Praised**

- A faithful, complete conversion: 95 scenarios from RCT1 and RCT2 in the base game, plus 31 more in the expansions; 'The visuals and audio have been recreated to perfection' (Android Central)
- Premium and fair: no free-to-play timers or ads, and a low price for the amount of content (Android Central, iDigitalTimes, Coaster101: 'under $10 for over 120 scenarios' with expansions)
- Hard to put down: 'can totally suck you in for hours on end' (Android Central); 'fun, addictive' (Pure Nintendo); 'the finest simulator available on the Nintendo Switch' (Digitally Downloaded)
- The creative freedom of the coaster builder and the deep stats and graphs carried over from the PC originals
- Additions that suit mobile: fast-forward, floating money pop-ups, a guest-thoughts overlay and organiser, and applause when you complete a scenario (Coaster101, Sawyer interview)
- The pixel art has aged well: the 1999 sprites 'aged better than almost anything else released in 1999' (The Ringer)
- Plays great on tablets: 'a dream to play on an Android tablet' (Android Central); Joy-Con 2 mouse mode praised on Switch 2 (ProjectN)

**Criticised**

- Touch and controller conversion: 'The most glaring issue is converting the keyboard and mouse controls to a touch-based interface' (Android Central). Expandable tabbed menus and small buttons; no drag placement ('tap... then tap on the build button'); hard to zoom in for detail work (Macworld)
- Cramped on phones: 'cramped at times' on a 5-inch screen, and fiddly to tap small stalls inside crowds
- No onboarding: 'you're just kind of thrown into the game with no tutorial' (Android Central). Switch later added 'expanded tutorials' in a patch
- Switch launched without touch controls (added Jan 2025). Slowdown when zoomed out (Nintendo Life, Gaming Trend). Occasional low frame rates on mobile (iDigitalTimes)
- Dated AI: guests get lost or stuck, staff pathfinding is 'somewhat finicky' (Gaming Trend), players must over-hire handymen (Steam megathread), and 'dated' guest AI (ProjectN)
- Missing quality-of-life features: no undo, can't move rides once built (ProjectN), no default sandbox mode, no multiplayer unlike the free OpenRCT2 (Kotaku Australia)
- PC port rough edges: UI scaling and windowed mode only through undocumented hotkeys, audio only mute/unmute, pricing mode fixed per scenario, no Steam Workshop or achievements, crashes when a win is triggered (Steam megathread, Oct 2017)
- No new graphics, which some buyers found misleading for a re-release (Steam megathread); RCT2 itself was criticised as too similar to RCT1

## Core loop and progression

MINUTE TO MINUTE: lay footpaths and queue lines. Drop in ready-made flat rides and stalls, or build a coaster piece by piece and run a test, after which the game measures it and shows Excitement, Intensity and Nausea ratings. Set ride and shop prices. Place toilets, benches, bins, lamps, information kiosks (they sell park maps and umbrellas), cash machines and scenery. Hire handymen, mechanics, security guards and costumed entertainers, and paint their patrol areas. Then react to news items (breakdowns, crashes, awards, lost guests, 'guests are complaining about...' warnings): open a guest, read their thoughts, fix the cause. In the background, guests walk in from the map edge, queue, ride, eat, litter, throw up, sit, watch rides and leave. SESSION: each scenario gives a starting park, money, land and a goal. Goal types in code include 'N guests plus a park rating of at least X by a date' (the classic), ten coasters, ten coasters of a given length, finishing five coasters, repaying the loan while reaching a park value, and monthly income. Goals are checked on the 1st of each month (some daily). Research, funded weekly, slowly unlocks new ride types. Marketing campaigns, loans and buying land widen your options. Win: guests applaud, and your company value is saved as a high score under your name. Failure is soft and warned: in guests-and-rating scenarios, a rating below the low threshold starts a countdown with news at 4, 3, 2 and 1 weeks left, then the scenario fails. You can also run out of cash. Crashes add a casualty penalty to the rating that fades by 7 points a day. LONG TERM: 95 base scenarios (the RCT1 set with its expansions, and RCT2), plus 17 (Wacky Worlds) and 14 (Time Twister). In the original RCT1, scenarios unlocked as you went (21 base scenarios, with a bonus 'Mega Park' after all of them). RCT2 shows all scenarios at once, in Beginner/Challenging/Expert/Real/Other tabs. Classic has no ready-made sandbox: players make one in the Toolkit's scenario editor with 'No money' and a 'Have fun' goal. DIFFICULTY CURVE: early parks come with working rides. Later ones squeeze space, money and terrain, or ship with unreliable 'maintenance nightmare' coasters. Per-scenario flags make the park rating or guest arrivals harder. WHY PLAYERS RETURN: ownership. 'Players become very attached to their own parks and their creations, so they feel like it's their game rather than my game' (Sawyer, The Ringer). The Digital Antiquarian describes a 'Lego-like philosophy' of building block by block and then keeping it running. Players also stay for steady unlocks, funny emergent guest stories, and sharing track designs and parks with a large community. The Ringer interviews fans who became real theme-park designers.

## Economy and simulation

Sources are OpenRCT2 code (which mirrors the RCT2 logic that Classic was converted from) unless noted.
MONEY IN: park entry fee and/or ride tickets (the pricing mode is fixed per scenario, RCT2-style), plus food, drink, souvenirs, umbrellas, maps and photos, and loans.
MONEY OUT: building (terrain work is 'very expensive'), staff wages (weekly), research (weekly), loan interest (weekly), ride upkeep (every two weeks) and marketing. Demolishing gives a partial refund. The finance window keeps a 12-month spending table.
PARK VALUE AND SCORE: park value = sum of ride values + guests x 7.00. A ride's value term = value x 10 x (customers in the last 5 minutes + ride-type bonus x 4). Company value = park value - loan + cash; this is the high-score number.
GUEST ARRIVALS: each tick, a new guest spawns with probability (50 + clamp(rating - 200, 0, 650)) / 65536. At 40 ticks/s that works out to about one guest every 33 s at a low rating and one every 2.3 s at the top (my calculation). Modifiers:
- divided by 4 when guests in or heading to the park exceed the Suggested Guest Maximum, which is the sum of each open ride's type bonus (so capacity comes from building rides);
- divided by 4 if the entry fee is more than the total ride 'value for money', and by 4 again if half the fee still is;
- each award adds or removes 25%;
- marketing campaigns make extra spawn rolls;
- a monthly warning fires if the entry fee is more than 1.5 times the ride value.
PARK RATING (0-999, recalculated every 512 ticks, about 13 s): start at 1150 (1050 on 'difficult'), then subtract:
- up to 150 for too few guests;
- up to 500 based on the share of happy guests (happiness above 128);
- 7 per lost guest beyond 25;
- up to 200 for ride downtime;
- up to 100 when average excitement and intensity are far from targets of 46 and 65;
- up to 200 when total excitement plus intensity is low;
- 4 per piece of litter older than 7680 ticks, up to 600;
- the casualty penalty.
GUESTS: needs run on 0-255 scales and are updated in a staggered 128-tick slice. Thoughts are checked about every 1024 ticks. Thresholds: hungry at 10 or below, thirsty at 25 or below, toilet at 160 or above, tired at energy 70 or below while not very happy, and 'running out of cash' at 9.00. Each of these sends the guest to the nearest suitable stall, toilet or cash machine within 10 tiles (anywhere if they hold a park map). Very sick guests look for first aid.
RIDE CHOICE: roughly a 3% chance per check (12.5% with a map). Candidates are rides within 10 tiles, plus any 'landmark' ride that is always considered (highest drop over 66 height units, or excitement 8.00 or more). The guest skips rides already ridden or with full queues. Personal intensity window: max = min(maxPref x 100, 1000) + happiness, min = minPref x 100 - happiness, so happier guests are more adventurous. Nausea tolerance comes in 4 tiers (300/600/800/1000, plus happiness). Guests refuse unsheltered rides in rain and rides that recently crashed.
PRICE VS VALUE: if the guest paid park entry, they value rides at a quarter. A price over 2x value gives a bad-value thought and -16 happiness target. A price at or under half the value gives a 'really good value' thought.
QUEUES: satisfaction +10 if time in queue is 750 or less, -10 at 2250, -35 at 4500. A queue TV raises happiness after 2000. Entertainers cut queue time by 200.
LEAVING: a guest stays if energy is 55 or more, happiness 45 or more and cash 5 or more. Otherwise there is about a 5% chance per check that they leave. A guest who finds no ride within about 4 minutes leaves with -128 happiness.
SURROUNDINGS: about once a minute, a scan within 5 tiles counts scenery (40 or more = 'Great scenery!'), fountains, nice ride music and litter (fewer than 2 = 'really clean'). Each good thought adds +45 to the happiness target.
RIDE RATINGS are computed from what was built:
- max and average speed, length, number of drops (up to 9 count), highest drop;
- vertical, lateral and negative G-forces, inversions (up to 6 count toward excitement), airtime, turns and helices;
- special pieces (a water splash adds +50 excitement);
- scenery within 5 tiles of the station (up to 47 items x 5), shelter, and bonuses for passing over water or near other track;
- intensity of 10.00 or more cuts excitement by 25% at each of 10, 11, 12, 13.2 and 14.5.
The calculation runs incrementally: one track piece per sub-step, at most 20 sub-steps per state per tick (80 in total), so frames never stall.
RELIABILITY: unreliability comes from ride type, speed and lift-hill speed. Mechanics inspect (raising reliability) and repair breakdowns, giving up after 2500 ticks.
SERVICES:
- handymen sweep litter within 3 tiles, empty bins, water flowerbeds (plants wither otherwise) and mow grass;
- security guards stop vandalism within 224 units (about 7 tiles);
- entertainers give +4 happiness to walking guests within 3 tiles.
TRAFFIC AND CROWDS: no collisions, so thousands can share a path tile. Crowding is only a thought. Pathfinding is capped (5 junctions for guests, 7 with a map, 8 for mechanics, per the Larst Of Us reading of OpenRCT2). When it fails, guests think 'I'm lost!' or 'I can't find the park exit'.
WEATHER: 6 types and 4 climates. The weather changes about every 24 s, with a forecast arrow. In rain, guests refuse rides with less than 3/8 sheltered track and pay any affordable price for umbrellas. At 21 C or above, guests get thirsty faster.
SCHEDULE:
- daily: profit and some goals;
- weekly: wages, research, interest, marketing, complaint warnings and a ride reachability check;
- every two weeks: upkeep;
- monthly: goal check, awards, fee warning.
HOW IT STAYS READABLE: every hidden number shows up as a person's thought, a summarised thought count, a rate-limited news warning, a graph, or a visible effect (litter, vomit, queues, slow tired walkers).

## Characters and agents

DESIGN: guests are anonymous, friendly everyfolk with individual stats: happiness, energy, hunger, thirst, toilet, nausea, nausea tolerance (4 tiers), a preferred intensity range, cash, items carried (balloon, umbrella, map, hat, food, drinks, souvenirs, on-ride photo), favourite ride and rides ridden.
NAMES: 'Guest 1234' by default. An option shows 'real names', generated by scrambling the guest's ID into an index in a name table, so no strings are stored. Staff are named 'Handyman 3' and so on.
VOICE: short first-person thought strings, with per-item variants, in OpenRCT2's STR_1480-1653 block. Examples:
- 'I'm hungry', 'I'm lost!', 'This path is disgusting', 'The litter here is really bad', 'It's too crowded here', 'The vandalism here is really bad'
- 'Great scenery!', 'This park is really clean and tidy', 'The music is nice here', 'The jumping fountains are great'
- '{ride} looks too intense for me', 'I want to go on something more thrilling than {ride}', 'Just looking at {ride} makes me feel sick'
- 'I'm not paying that much to go on {ride}', '{ride} is really good value', 'I've been queuing for {ride} for ages', 'I want to go home'
- 'Wow! A new ride being built!', 'Help! Put me down!' (I understand this one appears when the player lifts a guest)
HUMOUR: vomiting, litter, angry vandals, a drowning animation and 'Help! I'm drowning!', and hidden easter-egg guest names (of real people) that make guests wave, take photos, paint or turn purple.
STAFF: handymen, mechanics, security guards and costumed entertainers. There is no advisor or mascot character; the news ticker does that job. Ambient ducks are spawned weekly on suitable water up to April. Coaster trains are the star 'vehicles'; Sawyer calls their smooth motion a point of pride (retro-replay Q&A, unverified), and crashed trains explode.
BEHAVIOUR (OpenRCT2):
- movement every tick; needs and thoughts in a staggered 128-tick slice (about 3.2 s), picked when (index & 127) == (tick & 127);
- walking speed is driven by energy, so tired guests visibly slow down; queues have a minimum speed, and slopes halve speed;
- idle actions: about 1.4% chance per check to wave, take a photo or paint; guests stop to watch rides with excitement 4.70+ or intensity 4.50+ (always for rides that have not been rated yet), and tired guests watch longer; sitting on benches; jumping in mazes; clapping;
- vandalism: unhappy (under 48) but energetic (85+) guests on dirty paths have about a 5% chance to break benches, lamps or bins, unless a guard is within about 7 tiles; they then show an angry face;
- everyone applauds when the scenario is won.
BUILD: pre-rendered 3D figures shrunk to a few pixels. Animation groups depend on the carried item (balloon, umbrella, food), crossed with about 32 action animations (eat, clap, drown, withdraw money, throw up, and so on). Bounding boxes come from the sprite data. Clothing colours use palette remapping (widely documented; peep colour code not checked in this pass). There is no collision or avoidance, which makes huge crowds cheap. Path checks are hashed so each guest searches about once in 16 calls. Scale is 'thousands of agents' on 1999 hardware; I did not find an exact cap for Classic.
FEEDBACK:
- a face icon shows happiness, with an angry-face override;
- the guest window has thoughts, need bars, money spent, items and rides;
- the list view 'All guests (summarised)' groups guests as 'Guests thinking {thought}';
- the ride button 'Show guests' thoughts about this ride/attraction';
- rate-limited warnings when many guests share a complaint;
- Classic's 'new function which overlays a guest's recent actions and thoughts on the view' (Sawyer).

## Art and visuals

STYLE: crisp isometric pixel art made from pre-rendered 3D. 'Most of the graphics... were created as 3D models and then pre-rendered at the correct scale for the game' (creator's site). Models often carry more detail than the player ever sees (Haunted House, Roman Colosseum, Martian building), while the simpler Hot Dog Stall shows 'you can get away with less detail at the small scales used'. The merry-go-round took longest to make because of its complex animation. The Ringer: the sprites were 'a step behind' 1999 rivals yet 'aged better than almost anything else released in 1999'. The fixed angle was deliberate, and Sawyer says it was 'heavily criticised at the time'; it limits what the player can see, so unseen detail need not be simulated (retro-replay Q&A, unverified source). Sawyer also credits the low resolution of the time for the crisp, slightly exaggerated look.
CAMERA: four 90-degree view rotations and several zoom levels (zoomed-out sprites snap to 2 or 4 px). On mobile, rotation works in both directions; a zoom button was added in 2025.
COLOUR: an 8-bit palette. Recolourable remap ranges let players pick colours for rides, trains, stalls and scenery, and give guests varied clothes. Glass, translucent and darken palettes make see-through view options and glass effects. The screen darkens step by step when rain starts.
VARIETY: modular track pieces placed tile by tile, ready-made flat rides and stalls, and themed scenery sets (Roman, Egyptian, Martian, jungle, spooky, wild west and more; the music themes match). RCT2 added wall and roof pieces at any height, so players can build their own buildings, and more coaster-car frames for smoother motion.
ANIMATION AND JUICE: trains rolling over hills, water splashes, guests waving, taking photos and being sick, balloons drifting off, jumping fountains, handymen mowing, crowds watching new rides. Classic added money pop-ups and an applause moment when a scenario is completed.
WEATHER AND TIME: sunny, partly cloudy, cloudy, rain, heavy rain and thunderstorm; umbrellas appear on guests. As far as I found, RCT1, RCT2 and Classic have no day-night cycle (OpenRCT2 has a night palette; forum evidence only).
HOW IT STAYS FAST:
- no real-time 3D; sprites outside the view are dropped before any work is done (OpenRCT2 Paint.cpp);
- depth sorting puts each sprite's 3D bounding box into a diagonal (x+y) bucket and compares it only with the same and next bucket;
- small integer types and bit-shift maths (Larst Of Us);
- screen areas around changed sprites are invalidated, and per Sawyer only changed areas were redrawn (unverified source);
- assembly code, written on a fast PC but tested on a slow one.
Classic kept the original art rather than repainting it.

## UI, UX and controls

ORIGINAL PC DESIGN: a top toolbar and many floating, draggable, tabbed windows.
- Build tools: a path tool with direction and slope arrows and a queue-line variant; a piece-by-piece track builder with ghost preview; raise/lower land; water; land rights; a scenery picker with colour swatches; a bulldozer.
- View options: see-through rides and scenery, hide guests or staff, underground view, height marks.
- Data views: map; park window (rating and guest graphs, price, goal, awards); finance with a 12-month table; research; staff list with patrol painting; guest list with 'All guests (summarised)'; per-ride 'Show guests' thoughts about this ride/attraction'. Ride windows have vehicle, operation, maintenance, colour, music, measurement-graph and income/customer tabs (tab list from general knowledge of the game, not re-checked).
- Notifications: news items with a locate-on-map button; complaint warnings rate-limited by a cooldown; low-rating countdown news at 4, 3, 2 and 1 weeks; a weather forecast arrow.
- Onboarding: none beyond an easy first park.
MOBILE CLASSIC (2016-17 reviews):
- menus moved to the screen corners; the pause button doubles as the save/quit/screenshot menu;
- fast-forward arrows next to pause ('You can't construct anything while the game is in fast forward');
- Land, Water and Bulldozer merged into one button;
- pinch to zoom; rotate either way;
- 'You place your attraction with a tap, and then tap on the build button to build the attraction' (no dragging); trees in the way are cleared automatically for a fee;
- a Guests button organises 'guests' actions and thoughts' one by one or as a group, plus an overlay of a selected guest's recent thoughts on the map;
- money pop-ups; options to hide scenery and guests for building in crowded parks; iCloud progress sync; Game Center achievements.
Problems: 'The buttons are in a slightly different location, and require a delicate touch at times'; 'cramped at times' on 5-inch phones; small stalls are hard to tap inside crowds; hard to zoom in for detail; no tutorial. The iOS update of Apr 2025 added a zoom button and fixed UI cut off on non-16:9 screens.
PC CLASSIC: a 'Touch Screen Interface' option (some terrain tools only appear with it on). UI scaling (Ctrl/Shift+U) and windowed mode (W) are hidden hotkeys. View options can only be reached from the pause menu.
CONSOLES: Switch launched with cursor and controller only. The Jan 2025 update added touch for menus, paths, scenery and coaster building, plus cursor-speed and 'visualisation' settings and 'expanded tutorials'. Switch 2 adds Joy-Con 2 mouse mode. Critics still flag 'the difficulty of adapting a mouse-based interface to a modern controller layout' and the lack of undo and of a way to move rides.

## Audio

MUSIC: composed and arranged by Allister Brimble (credited on RCT, RCT2 and Classic). There is a title theme. During play, music comes from the rides themselves rather than a soundtrack (general knowledge; Classic not re-checked). Each ride or station can be given one of about 30 styles. RCT2's data has 32 music objects: fairground organ, dodgems beat, ragtime, three rock styles, techno, horror, space, jungle, Egyptian, Roman, Martian, pirate, wild west, toyland, candy, snow, ice, urban, medieval, summer, water, gentle, Jurassic, oriental, mechanical, modern and fantasy, plus two custom slots for the player's own tracks. Themes match the scenery sets, so music is part of the theming.
POSITIONAL MIXING (OpenRCT2 RideAudio.cpp):
- up to 32 ride-music channels;
- a ride is audible only inside a rectangle that extends past the visible screen;
- volume and stereo pan come from its screen offset and zoom;
- a ride that drifts out of range keeps advancing its music position 'virtually', so scrolling back resumes in sync instead of restarting;
- circus-tent music is a special case.
CROWD AMBIENCE (OpenRCT2 Peep.cpp): one looping crowd channel. Its volume follows how many guests are on screen (queuing guests count 1, others 2; silent below about 12; capped at 120) and the zoom level. It ignores how spread out they are.
SOUND EFFECTS: coaster screams and clatter, splashes, sickness, balloon pops, applause and thunder (general knowledge, not re-checked). Sawyer 'recorded some sound effects on location at real amusement parks' (Digital Antiquarian); MobyGames trivia, seen only as a search snippet, names Lightwater Valley. A fan wiki says other effects come from commercial sound libraries (unverified).
RECEPTION AND COMPLAINTS: Android Central: the visuals and audio 'have been recreated to perfection'. PC Classic only had mute/unmute, with no volume sliders (Steam megathread, 2017). OpenRCT2 runs community projects (OpenSound, OpenMusic) to make free replacement audio.

## How it was made

ORIGIN: while planning Transport Tycoon 2, Sawyer hit 'a sort of writer's block'. He became obsessed with roller coasters: he toured parks across Britain and Europe and joined coaster clubs. Then he realised he could reuse much of his Transport Tycoon engine for a park game (Digital Antiquarian). Working title 'White Knuckle'.
PROCESS:
- He coded alone in x86 assembly. He said the alternative was a game that was too slow, or one with a simpler simulation; the quote I have reaches English only through Gigazine's account of a 2024 interview: 'Writing in a high-level language would have made the game too slow.'
- No rigid design document: 'trial and error and technical experiments' (retro-replay Q&A, unverified source).
- Two PCs: a fast one for coding and a slow one for testing. A feature stayed only if its performance cost was acceptable (PCGamesN).
- Pathfinding was the hardest problem: 'It's easy to program a route-searching algorithm that works perfectly, but it's of no use if it stalls the game for seconds or minutes at a time when it needs to make a decision.' He throttled it. Guests getting lost was kept as 'realism', from his own experience of big US parks.
- Because one person both designed and coded, the rules could be shaped around cheap code: random wandering at junctions, capped search, no crowd collisions (Larst Of Us, 2026).
- Art: one freelance artist built 3D models and pre-rendered them. Sound: one freelancer; some effects were recorded at real parks. Hasbro supplied testers. A daylight-saving bug broke saved progress, and he shipped a patch plus a save-repair tool ('Embarrassingly, it was a blatant bug on my part').
- His advice: 'creating great games comes mostly from experience rather than study' (FAQ).
- RCT2 reused the same codebase, and critics called it too similar.
CLASSIC: Origin8 had already converted Transport Tycoon's assembly for mobile in 2013. For Classic, Sawyer 'commission[ed] Origin8 to take on the full conversion'. He called it 'not an easy task given that the original game was written in low-level x86 assembler code which only works on the PC' (2016). RCT2's assembly was reworked into C++, starting about three years before launch 'with some extensive technical tests'. 'Great care was taken to ensure this was an authentic and complete conversion of the original PC games'. His philosophy was not to try 'to make things bigger and better' by cluttering it, while adding touch-friendly features such as the guest-thought overlay. 'It was my long term ambition to bring the classic game to modern touch screen devices.' Graphite Lab later did the console ports, then patched in touch controls and tutorials after launch.
NO GDC TALK OR FORMAL POSTMORTEM FOUND. The best primary material is the creator's website (FAQ, art gallery), email interviews (The Ringer 2019, PCGamesN 2020, Player.One 2016-17), a 2024 Atari Club interview (behind a 403 error; only second-hand), and a German podcast (Stay Forever) cited by Larst Of Us.
MODDING:
- Classic's Toolkit: scenario editor, ride designer, import/export of RCT2 saves and track designs.
- OpenRCT2 is a GPLv3 re-implementation of RCT2 started in 2014. It has 16.7k GitHub stars, about 31k commits and 250+ contributors (2019 figure). It adds co-op multiplayer, JavaScript plugins, custom objects and higher limits. Since 2022 it can use Classic's files as its game data. v0.4.31 came out in early 2026.
- Example: a YouTube video ('The Impossible Maze', from a channel that analyses RCT mechanics; I read only its title via oEmbed) showed guests nearly unable to solve an easy maze because of a fixed turning bias. OpenRCT2 PR #12546 (Aug 2020) made maze choices uniformly random. Maintainers noted that pathfinding must stay 'fast, deterministic' (for network sync) and 'stateless', because the save format holds no extra data per guest.

## Standout techniques

### People narrate the simulation: guests carry a few recent first-person thoughts triggered by simple thresholds, with a 'Guests thinking X' summary list, per-ride thought filters, rate-limited complaint warnings, and (in Classic) a thought overlay on the map

- **Why it works:** Hidden numbers (hunger 10/255, price over 2x value, 40+ scenery items nearby) become specific, often funny sentences tied to a place. The summary count turns thousands of agents into a ranked to-do list, so players fix problems by reading people instead of spreadsheets.
- **How we could adapt it:** Write 30-50 original, Hyderabad-flavoured thought templates in our own words (commute too long, no school nearby, water supply, noisy road, great lake view, fair rent). Show a bubble when a citizen is tapped. Add a 'What the city is thinking' panel that groups identical thoughts with counts and a tap-to-locate button. Fire a toast only when, say, 5% of citizens share a complaint, with a cooldown.

### Staggered agent updates and time-sliced heavy maths: move agents every tick; update needs and thoughts once per 128 ticks, staggered by ID; re-score the park every 512 ticks; compute ride ratings one track piece at a time across frames; hash path checks to about 1 in 16 calls

- **Why it works:** CPU cost per frame stays flat and small no matter how big the park gets. That is how thousands of agents ran on a Pentium 90, and why big changes never cause a hitch.
- **How we could adapt it:** Run a fixed-rate sim (for example 10-20 Hz) separate from Phaser's render loop. Update citizen needs when (id & 63) == (tick & 63). Recompute land value, service coverage and city rating in budgeted chunks (N tiles per frame), and the global score every ~10-15 s. Use a cheap Android phone as our 'slow test PC': if a feature drops FPS there, cut or simplify it.

### Turn performance limits into game mechanics: capped pathfinding (5 junctions, 7 with a park map), random wandering at junctions when no target, no agent collisions, crowding only as a thought

- **Why it works:** It avoids costly algorithms, and the failures become stories and tasks: 'I'm lost!', lost guests lowering the rating, selling maps, designing clearer paths. Players read it as realism, not as a bug.
- **How we could adapt it:** Give citizens and vehicles a cheap, depth-limited route search. When it fails, show 'I can't find the bus stop' and a small rating penalty. Let players fix it with cozy, original items (signboards, neighbourhood map kiosks, auto-rickshaw stands) that raise search depth. Skip car-to-car collision; use congestion counts that feed 'traffic is terrible here' thoughts and slower travel.

### Three legible ratings computed from what the player built (excitement, intensity, nausea from speed, drops, G-forces, inversions, airtime, nearby scenery, water proximity), with caps and a penalty for extremes

- **Why it works:** It rewards creativity with understandable numbers, makes decoration matter (up to 47 scenery items near the station add excitement), and the caps and intensity penalty stop simple maxing. Guest tolerance ranges turn the ratings into matching demand.
- **How we could adapt it:** Give each building or block 2-3 simple scores (for example Liveliness, Calm, Convenience) from capped counts within a radius: trees, parks, lakes, landmarks, shops, noise sources. Citizens have personal preference windows that widen when happy. Show the breakdown when a building is tapped.

### One headline score built from transparent, clamped penalties (park rating 0-999), which then drives growth (arrival probability, capacity from rides, price-versus-value gates, award bonuses)

- **Why it works:** Every visible problem (litter, lost guests, downtime, unhappy people) moves one number that controls growth, so even open-ended play has a clear compass. Each penalty is capped, so no single problem dominates.
- **How we could adapt it:** Add a City Rating: start high and subtract capped penalties (unhappy share, garbage, jams, power/water outages, unreachable buildings), recalculated every ~10 s. Migration probability rises with the rating, a capacity cap comes from jobs and services, and growth drops sharply when rent or taxes exceed perceived value (RCT divides by 4). Show the breakdown as a tappable bar list. Works with no fail state.

### Pre-rendered 3D turned into 2D isometric sprites at a fixed angle, with palette recolouring and models slightly more detailed than the screen needs

- **Why it works:** It looks rich yet is cheap to draw (just sprite copies), stays crisp at small sizes, and recolouring multiplies variety without new art. A fixed angle limits what must be drawn and simulated.
- **How we could adapt it:** Model or source CC0 low-poly assets, render them in free Blender with a fixed isometric camera and baked soft lighting into sprite atlases (free packers exist). Add variety with Phaser tint or a palette-swap shader (shirt and saree colours, auto-rickshaw liveries, wall and trim colours). Skip 4-way rotation at first, because it means 4x the art. Depth-sort by (x+y) buckets.

### Soundscape driven by what is on screen: crowd loop volume follows the number of visible guests; ride music is positional (pan and volume by screen offset, channel cap) and keeps a virtual playhead while off-screen

- **Why it works:** The park sounds busy exactly where you look, with very few channels. Music continuity when scrolling back makes the world feel continuous and alive.
- **How we could adapt it:** With the Web Audio API: one ambient bazaar or traffic loop whose gain follows visible-citizen count and zoom, plus a few original district or landmark loops panned by screen x, capped at 3-4 sources on phones. Keep each loop's playhead advancing while it is silent.

### Small 'juice' features added for mobile: fast-forward, floating money pop-ups, guest applause on completing a goal, crowds gathering to watch new rides ('Wow! A new ride being built!')

- **Why it works:** It cuts dead time on small screens and turns abstract income and success into visible, happy moments. Spectators make the player's work feel admired.
- **How we could adapt it:** Show +Rs. pop-ups over earning buildings, a crowd cheer and confetti at milestones, citizens stopping to watch a landmark being built, and a 1x/2x/3x speed toggle that drops back to 1x when build mode opens.

## Pitfalls to avoid

- Porting a desktop window-and-mouse UI to touch. Tabbed pop-up windows, tiny buttons and tap-then-confirm without dragging were the most repeated criticism on mobile, Switch and consoles; Switch even launched without touch support.
- No onboarding: reviewers said players are 'thrown into the game with no tutorial', and the Switch version had to patch in 'expanded tutorials'.
- Cramped phone screens and tap targets that compete with crowds: hard to tap a small stall among hundreds of guests. Picking needs a priority (buildings before people) and generous hit areas.
- Slowdown when zoomed out with many agents and sprites (Switch reviews), and occasional low frame rates on phones. Budget for the worst-case zoom, not the default view.
- Navigation that looks dumb: guests wandering at random, getting stuck off paths, failing an easy maze because of a turning bias, and staff who don't reach messes, forcing players to over-hire. Keep agents looking purposeful and test odd layouts.
- Problem pile-ups and late random disasters: a coaster crash in the last month can sink a scenario, and juggling many simultaneous problems made some players quit. Avoid unfair late spikes; warn early and give time to recover.
- Hidden or missing settings and comforts: UI scaling and windowed mode only via secret hotkeys, audio only mute/unmute, no undo, can't move buildings once placed, no default sandbox.
- Unclear money rules: an update was needed to 'clarify admission pricing', and mobile expansions sold as in-app purchases read to some players as missing content. Make prices and what's included obvious.
- Overpromising on updates: 'Classic' had no new graphics, and RCT2 was panned as 'almost identical'. When we ship visual or feature updates, make the change visible and set expectations honestly.
- Inconsistent balance between versions (vandalism felt worse on mobile, and guards seemed not to stop it). Keep one simulation and test it on the phone build.
- Dark humour that breaks coziness (drowning guests, deadly crashes): fine for RCT's tone, wrong for a cute, cozy city builder.

## Lessons for our game

- Build a 'citizens' thoughts' system early: a short list of original, local-flavoured, first-person lines triggered by simple thresholds (commute, nearby shops, school, clinic, noise, greenery, rent versus value). Show them as tap-to-read bubbles, a grouped 'What the city is thinking' panel with counts and tap-to-locate, and rate-limited toasts only when many citizens share a complaint.
- Separate simulation from rendering and give it a budget: a fixed tick (about 10-20 Hz on phones), movement every tick, needs updated in staggered slices by ID, heavy city-wide calculations spread over frames, and the headline score recomputed every ~10-15 s. Keep a cheap Android phone as the 'slow test PC', and cut any feature that hurts FPS there.
- Use capped, cheap pathfinding on purpose: limit search depth, let agents wander or idle when they have no goal, and turn failures into readable feedback ('I can't find a bus stop!') that players fix with cozy in-world items (signboards, map kiosks, rickshaw stands). Never simulate collisions between citizens or cars; use congestion counts instead.
- Add one transparent City Rating (for example 0-999) made of capped penalties and shown as a tappable breakdown. Drive migration and growth from it, with capacity from jobs and services and a sharp drop when rent or taxes exceed perceived value. It gives a sandbox a compass without needing a fail state.
- Make prettiness count: like RCT's scenery bonus (count items within a radius, capped), let trees, parks, lakes and landmarks near homes and shops raise a 'nice place' score and produce happy thoughts. Treat unlocked real landmarks as citywide magnets, the way RCT always lets guests consider rides with very high excitement or very tall drops.
- Upgrade the art with a pre-rendered pipeline: free Blender plus CC0 low-poly models rendered at one fixed isometric angle with soft baked lighting, packed into atlases, with variety from Phaser tint or palette swaps (clothes, vehicles, building trims). Don't add 4-way rotation yet, and depth-sort with (x+y) buckets as OpenRCT2 does.
- Design touch-first for one finger: a thumb-reachable bottom toolbar, drag-to-paint roads and zones with big confirm and undo buttons, on-screen zoom buttons as well as pinch, layer toggles (hide people, trees, zones), a speed toggle, and a 3-5 minute guided first session. Avoid floating windows; use bottom sheets.
- Add cozy juice that costs little: floating +Rs. income pop-ups, crowds stopping to watch landmarks being built, cheering and confetti at milestones, slow-walking tired citizens, seasonal ambient animals (ducks on lakes, pigeons near old monuments), gentle humour, and no deaths.
- Make the audio cheap but alive: one ambient city loop whose volume follows how many citizens are on screen, plus a few original district or landmark loops panned by screen position with a hard channel cap. Use self-made or CC0 sound only.
- If goals are added later, copy RCT's soft structure: optional scenario goals (population plus rating by a date, landmark count, income), early countdown warnings instead of sudden failure, applause and a saved 'best city value' on success, and variety from constraints (land, money, terrain) rather than new systems.

## Confidence and gaps

Confidence is HIGH for release dates, prices on the App Store and Steam, review themes, and the simulation rules. But the rules come from OpenRCT2's current code, a clean-room re-implementation of RCT2, not from Classic's closed C++ source. Classic converted the same RCT2 logic, but OpenRCT2 has changed some behaviour: maze pathfinding since 2020, airtime and lateral-G tweaks labelled 'non-original', and happiness fixes in 2026. Treat the exact numbers as 'RCT2 as re-implemented by OpenRCT2'.
The ~40 ticks/s rate is inferred from code comments and community analysis; I did not find the constant. Seconds-based figures I derived from it (about 1 guest per 2.3-33 s, about 4 minutes before ride-less guests leave) carry that assumption.
The Larst Of Us blog says guests never seek food; OpenRCT2's code (head-for-nearest-stall on hungry, thirsty or toilet thoughts) contradicts it, and I trust the code.
COULD NOT READ (403/402 or blocked): the 2024 Atari Club interview (only secondary quotes; the Gigazine quotes are translations), the GameSpot creator interview, the TouchArcade, Gamezebo and Nintendo Life reviews, Metacritic pages, MobyGames trivia (the Lightwater Valley claim is a search snippet only), the RCT Fandom wiki, Atari's product page, and the Gematsu articles (console prices and dates via search snippets only).
NOT FOUND OR UNVERIFIED: any GDC talk or formal postmortem for RCT or Classic (none found); Origin8's team size and any Origin8 or Graphite Lab dev blog on the touch or controller redesign; Classic's sales figures; the original Switch price; the exact numeric low-rating failure threshold (the code names it but the value is defined elsewhere; commonly cited as 200); guest clothing-colour randomisation, sprite pixel sizes and the number of zoom levels; palette-cycling details for water; whether Classic plays any background music besides ride music; the ride-window tab list (from general knowledge); Apple Arcade availability (not checked); the provenance of the retro-replay 'interview' (treated as low confidence).
YOUTUBE: I could not watch or transcribe any video. I identified only 'The Impossible Maze' (via oEmbed) and know its content second-hand from OSNews and the OpenRCT2 PR.
PROCESS NOTE: the shared web-search budget ran out partway through, so research on audio (composer interviews, how the music was made) and further YouTube or dev-interview searches were cut short. After that I used direct page fetches only. A follow-up search pass could fill the audio and console-port UX gaps.

## Sources

1. [RollerCoaster Tycoon Classic - Wikipedia](<https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_Classic>): wiki. Credits (Origin8, Graphite Lab consoles), platform dates incl. 2024 Switch and 2026 PS/Xbox/Switch 2, C++ rework, Metacritic iOS 90, review notes
2. [RollerCoaster Tycoon (video game) - Wikipedia](<https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_(video_game)>): wiki. 99% assembly, 2 years near Dunblane, 'White Knuckle' working title, scenario counts, scores, sales
3. [RollerCoaster Tycoon 2 - Wikipedia](<https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_2>): wiki. RCT2 features, scores (Metacritic 74), 'too similar' criticism, series sales
4. [RollerCoaster Tycoon Classic - App Store (US)](<https://apps.apple.com/us/app/rollercoaster-tycoon-classic/id1113736426>): official. $5.99, in-app purchase prices, 4.2/5 from 3.3K ratings, version history incl. 2025 updates (zoom button, iCloud)
5. [RollerCoaster Tycoon Classic - Steam store page](<https://store.steampowered.com/app/683900/RollerCoaster_Tycoon_Classic/>): official. Expansions and Toolkit included; Very Positive 90% of 1,983 English reviews; system requirements
6. [SteamDB - RollerCoaster Tycoon Classic](<https://steamdb.info/app/683900>): article. Seen as a search snippet only: $19.99 price, lowest $4.99
7. [Gematsu - RCT Classic now available for Switch 2, PS4 and Xbox One](<https://www.gematsu.com/2026/05/rollercoaster-tycoon-classic-now-available-for-switch-2-ps4-and-xbox-one>): article. Page returned 403; prices and dates from search snippet only
8. [Player.One - RollerCoaster Tycoon creator talks adapting the classic sim to mobile](<https://www.player.one/rollercoaster-tycoon-creator-talks-adapting-classic-sim-mobile-578167>): interview. Jan 2017 Sawyer quotes: three years of work, Origin8 full conversion, guest-thought overlay, $5.99
9. [Player.One - RollerCoaster Tycoon 2 being developed for mobile](<https://www.player.one/rollercoaster-tycoon-2-being-developed-mobile-516714>): interview. Mar 2016 Sawyer quotes on the difficulty of porting x86 assembly
10. [Coaster101 - Review: Roller Coaster Tycoon Classic](<https://www.coaster101.com/2016/12/31/review-roller-coaster-tycoon-classic/>): review. Most detailed account of mobile UI changes: fast-forward, tap-to-place, merged tools, money pop-ups, ovation, IAP prices
11. [Android Central - RollerCoaster Tycoon Classic review](<https://www.androidcentral.com/review-rollercoaster-tycoon-classic-pocket-sized-theme-park-fun>): review. Touch-control criticism, no tutorial, cramped on phones, no F2P mechanics, 95 scenarios
12. [TouchArcade - RollerCoaster Tycoon Classic review](<https://toucharcade.com/2017/01/03/rollercoaster-tycoon-classic-review-the-perfect-classic-ride>): review. Page returned 403; 4.5/5 and verdict seen only in search snippets
13. [Macworld - Roller Coaster Tycoon Classic review (iOS)](<https://www.macworld.com/article/3165544/roller-coaster-tycoon-classic-review-amusement-park-simulator-a-ton-of-fun-on-ios.html>): review. Search snippet only: iOS interface and detailed zoom work criticised
14. [Nintendo Everything - RCT Classic update adds touch screen controls](<https://nintendoeverything.com/rollercoaster-tycoon-classic-update-adds-touch-screen-controls-more/>): article. Jan 27, 2025 Switch patch: touch, cursor speed, visualisation settings, expanded tutorials
15. [OpenCritic - RollerCoaster Tycoon Classic reviews](<https://opencritic.com/game/17850/-/reviews>): review. Switch/Switch 2 critic scores and quotes; score 83; controls and zoom-out performance criticisms
16. [Metacritic - RCT Classic (Switch) critic reviews](<https://legacy.prod.metacritic.com/game/switch/rollercoaster-tycoon-classic/critic-reviews>): review. 403 on fetch; Metascore 81 from 8 critics via search snippet
17. [Steam Community - RCT Classic Issue/Solution Megathread](<https://steamcommunity.com/app/683900/discussions/0/1484358860939527598>): forum. Oct 2017 list of PC port problems: hidden UI scaling, mute-only audio, pricing modes, no sandbox, pathing
18. [Chris Sawyer Games - FAQ: about game development](<https://chrissawyergames.com/faq3.htm>): official. Creator's own tool list (MASM 6.11c, LightWave, Poser, etc.), 99% assembly quote, advice
19. [Chris Sawyer Games - Software development feature (RCT 3D renders)](<https://www.chrissawyergames.com/feature3.htm>): official. Graphics made as 3D models pre-rendered at scale; detail and animation notes per object
20. [PCGamesN - RollerCoaster Tycoon: the best-optimised game of all time?](<https://www.pcgamesn.com/rollercoaster-tycoon/code-chris-sawyer>): interview. Jan 2020: Sawyer quotes on pathfinding, slow test PC, daylight-saving bug, Pentium 90 spec
21. [The Digital Antiquarian - Rollercoaster Tycoon (or, MicroProse's Last Hurrah)](<https://www.filfre.net/2025/08/>): article. Aug 1, 2025 history: origin from TT2, sixteen-hour days, sound recorded at parks, Lego-like philosophy, ~$25 price, sales
22. [The Ringer - Time Is a Flat Ferris Wheel: The Enduring Legacy of RollerCoaster Tycoon](<https://www.theringer.com/2019/04/01/video-games/rollercoaster-tycoon-game-20th-anniversary-legacy>): interview. 2019 Sawyer email quotes on ownership; community and OpenRCT2 context
23. [Larst Of Us - The gold standard of optimization: A look under the hood of RollerCoaster Tycoon](<https://larstofus.com/the-gold-standard-of-optimization-a-look-under-the-hood-of-rollercoaster-tycoon>): dev-blog. Mar 22, 2026 analysis via OpenRCT2: data sizing, bit shifts, pathfinding junction caps, no crowd collision; its claim that hungry guests don't seek food contradicts OpenRCT2 code
24. [GIGAZINE - RollerCoaster Tycoon optimisation article](<https://gigazine.net/gsc_news/en/20260329-rollercoaster-tycoon>): article. Mar 29, 2026 summary of the above plus translated quotes from 2024 interview
25. [Hacker News discussion of the optimisation article](<https://news.ycombinator.com/item?id=47480886>): forum. Commenters dispute bit-shift claims; context on pre-rendered sprites and limits
26. [OpenRCT2 GitHub repository](<https://github.com/OpenRCT2/OpenRCT2>): repo. GPLv3 re-implementation of RCT2; 16.7k stars, ~31k commits; multiplayer, plugins
27. [OpenRCT2 source - Guest.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/entity/Guest.cpp>): repo. Needs thresholds, thoughts, ride choice, price/value, leaving, surroundings, vandalism, watching rides
28. [OpenRCT2 source - Peep.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/entity/Peep.cpp>): repo. 128-tick staggered updates, energy-based walking speed, animations, real-name scrambling, crowd noise
29. [OpenRCT2 source - Staff.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/entity/Staff.cpp>): repo. Handyman radius, patrol areas, mechanic timeouts, guard crowding, entertainer effects
30. [OpenRCT2 source - Park.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/world/Park.cpp>): repo. Park rating formula, guest generation probability, suggested guest maximum, park/company value, 512-tick cadence
31. [OpenRCT2 source - RideRatings.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/ride/RideRatings.cpp>): repo. Incremental ride-rating state machine, inputs, intensity penalty, scenery/proximity bonuses
32. [OpenRCT2 source - RideAudio.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/ride/RideAudio.cpp>): repo. Positional ride music: 32 channels, pan/volume from viewport, virtual playhead
33. [OpenRCT2 source - Paint.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/paint/Paint.cpp>): repo. Isometric depth sorting with bounding boxes and diagonal quadrant buckets; early culling
34. [OpenRCT2 source - Scenario.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/scenario/Scenario.cpp>): repo. Objective checks, 4-week low-rating countdown, applause on win, daily/weekly/monthly finance cadence, duck spawning
35. [OpenRCT2 source - Game.cpp](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/src/openrct2/Game.cpp>): repo. Game speed steps 1-4 (8 with debug tools)
36. [OpenRCT2 source - en-GB language strings](<https://raw.githubusercontent.com/OpenRCT2/OpenRCT2/develop/data/language/en-GB.txt>): repo. Exact guest thought strings and summarised-thought UI labels
37. [OpenRCT2 objects - rct2 music folder](<https://github.com/OpenRCT2/objects/tree/master/objects/rct2/music>): repo. List of 32 ride music styles in RCT2 data
38. [OpenRCT2 PR #12546 - Change maze pathfinding to not prefer a direction](<https://github.com/OpenRCT2/OpenRCT2/pull/12546>): repo. Aug 2020 fix prompted by a YouTube video; design constraints: fast, deterministic, stateless
39. [OSNews - post linking the RCT2 impossible-maze video](<https://www.osnews.com/?p=132163>): article. Context for the maze video and OpenRCT2 patch
40. [YouTube - The Impossible Maze](<https://www.youtube.com/watch?v=KVgoy_a_gWI>): video. Title and channel read via oEmbed only; content not watched, known only through OSNews and the PR
41. [OpenRCT2 v0.4.31 released (blog)](<https://openrct2.io/blog/2026/02/openrct2-v0.4.31-released>): official. Early-2026 OpenRCT2 release notes (current state of the project)
42. [Twenty Sided (guest post) - RollerCoaster Tycoon (the original)](<https://www.shamusyoung.com/twentysidedtale/?p=57871>): article. Player-side design analysis: difficulty curve, pathing traps, staff, free-rides economy, late-crash frustration
43. [Out of Games - Guide to climate, weather and temperature in RCT 1 & 2](<https://outof.games/realms/rollercoastertycoon/guides/536-guide-to-climate-weather-and-temperature-in-rollercoaster-tycoon-1-2/>): wiki. Fan guide: weather types, 24 s changes, shelter 3/8 rule, rain and temperature effects on sales
44. [Retro Replay - interview with the RollerCoaster Tycoon creator](<https://retro-replay.com/chris-sawyer-interview/>): interview. Dated Oct 2026, unverifiable provenance; used only for low-confidence notes (isometric choice, redraw only changed areas)
45. [Atari Club (Medium) - 25th anniversary interview with the creator](<https://medium.com/atari-club/684a0efb0f13>): interview. 2024 interview; returned 403, known only through search snippets and secondary summaries
46. [Tildes discussion of the 25th anniversary interview](<https://tildes.net/~games/1fba/25th_anniversary_interview_with_rollercoaster_tycoons_creator_chris_sawyer>): forum. Commenters recall sound effects recorded at a theme park; second-hand
