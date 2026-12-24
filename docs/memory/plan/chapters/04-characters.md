# Chapter 4: Characters

> Part of the game plan, chapter 4 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by three critics and fact-checked against official sources. Status: draft for the owner to review.

## 1. The plain picture

Zoom in on a street and it should feel like Hyderabad. Office workers with lanyards walk to the Metro. Kids in uniform head to school. Scooters and autos putter past your chai stall, where three people hold small cups, and a bus waits at a stop. Each of them is there because one of chapter 2's number maps says so. Busy roads get more traffic, jammed roads get queues, and a home without water gets a grumble in a thought bubble. Tap the bubble to see why, and how to fix it.

Who you see, and what each is for:
- **Walkers** show where people live, work, shop and stroll. Some walk into *your* businesses, so you can watch your empire earn money at street level.
- **Vehicles** show traffic and jams. Your buses, trams and Metro trains show your transport business working.
- **Thought bubbles** say what people feel, good and bad.
- **Maina the myna**, your advisor, teaches with small tasks and cheers you on.
- **Festival crowds** make the five big festivals feel alive.

Words used below:
- **Sprite:** a small picture the game draws and moves. A **mover** is any sprite that travels by itself (a walker, an auto, a train). A **frame** is one picture in a short animation, such as one step of a walk.
- **Pool:** a fixed set of sprites made once at start-up and reused, so the phone never makes and throws away pictures during play.
- **Culling:** not drawing what is off screen.
- **Director:** a small piece of code that, twice a second, decides how many walkers and vehicles the view should have and tops them up or trims them.
- **Flow field:** chapter 2's map telling every road tile which way leads to jobs, shops, the highway or landmarks.
- **Socket:** a marked point on a building picture where things attach, such as `socket_roof` (chapter 3).
- **Look hash:** chapter 7's `lookHash(seed, tile, salt)`, a fixed "random" number for a tile, so a person looks the same after a reload.
- **Lerp:** drawing something part of the way between two positions, so it moves smoothly.
- **Dwell:** how long a bus or train waits at a stop.

The rule underneath: **characters show the city; they never run it.** One walker stands for many residents. Nothing you see changes what the city earns or grows, and a test proves it (section 10).

## 2. Visible citizens

### How many, and where they come from

At most **64 walkers** are on screen on High and **20 on Low** (section 9 splits chapter 3's budget of 150 and 50 moving sprites). They exist only near where you are looking. The director counts the residents, jobs, waiting riders and tourists in view and sets a target: a new lane gets 3 or 4 people, a busy bazaar street 15. Targets change slowly (at most 10% a second), so people drift in and out instead of popping.

Every walker belongs to a real home nearby, picked by how many people live there. That gives each one a name and a look that stay fixed (see "Names" below). Walkers step out of doorways or in from the screen edge and leave by fading into a doorway. They walk on the pavement and never on the highway, ring road or rail tiles.

- **Morning commuters** follow chapter 2's job flow fields towards work.
- **Evening walkers** go home by following the same field backwards.
- **Strollers** wander towards parks and lakes without turning straight back, and fade out after 8 to 14 tiles.
- **Customers:** about 1 walker in 4 near one of your businesses heads into it, in proportion to chapter 2's visits. You see chai drinkers at your stall, shoppers leaving your mall with bags, tourists wheeling suitcases to your hotel and a queue at your cinema at night.

Nobody bumps into anybody, and nobody needs to: classic theme-park games show that crowds without collisions look fine.

### What they look like

Real people would be under 3 points tall at the default zoom, far too small to see. So walkers are **chunky toy figures, about twice life size**, with big heads. At step 1's default zoom (about 0.45 to 0.54 on phones, where a tile is about 31 points wide) a walker is about **6 points tall**. Fully zoomed in, that grows to about **18 points on High** (zoom 1.5) and **12 on Low** (zoom 1.0). At that size you can tell a sari from a school uniform by shape and colour, but no more. The detail lives in the **citizen card**, which shows a bigger picture of the person. Their exact height (0.22, 0.26 or 0.30 units, next to a 0.25-unit storey) is chosen in a small early test (section 12).

Claude builds one rounded body in Blender with a scripted walk, plus a child, an elder and a wheelchair body, and dresses them in outfits. The owner reviews one **contact sheet** per look (all directions and frames on one image), not each frame.
- **Women:** sari; salwar kameez with dupatta (on some, over the head); kurti and jeans; office wear with lanyard.
- **Men:** shirt and trousers; kurta-pyjama; T-shirt and jeans; office shirt with lanyard and laptop bag.
- **Children:** school uniform with backpack (a girl with two plaited braids and ribbons, a boy); play clothes.
- **Elders:** a grey-haired woman in a sari; a grey-haired man with a walking stick.
- **Wheelchair users:** a woman and a man, with their own rolling, standing and clapping frames.
- **Also:** visitors, mostly Indian families and friends holding up phones for selfies, plus the odd foreign visitor drawn with the same care; builders in hard hats at building sites.

Skin tones are **baked into the pictures in 3 shades**, because chapter 3 already uses each sprite's one tint for day and night. Faith-specific dress is decision 2.

**Names.** Tap a person and you meet them: "Sana, lives nearby, works in an IT office. Off to Pauna Point for chai." Following chapter 8, people have **first names only**, from one mixed list with no link to neighbourhood, job, home level or wealth. The look hash of their home tile and slot fixes name, look, age and job, so Sana is still Sana tomorrow. The card says "lives nearby", not a street name, because no system names streets yet (section 12).

### The daily rhythm

Chapter 2's 2-second game day is far too quick for a sunrise, so a day of light lasts **one game month** (60 seconds at normal speed), starting at 6 a.m., so payday lands at dawn. Chapter 9 settled this; chapter 3 owns how day and night look. **In a festival month the evening lingers:** 6 p.m. to midnight takes half the month (30 seconds), so lit processions and the night bazaar get time to be seen.

| Time | Walker level | Who you see |
|---|---|---|
| 6 to 10 a.m. | 1.0 | Morning walkers in parks, kids to school, office rush |
| 10 a.m. to 5 p.m. | 0.8 | Shoppers, deliveries, visitors |
| 5 to 10 p.m. | 1.2 | Rush home, strolls by the lake, chai |
| 10 p.m. to 6 a.m. | 0.15 | Late chai drinkers at Irani cafés, a few office cabs on IT roads |

- **Rain:** walkers drop by 30% and, on High, the rest carry umbrellas.
- **Ramzan nights:** in the venue area (within 6 tiles of the Charminar square, or the busiest street if it isn't built), daytime walkers drop by 30%. After sunset the bazaar fills, and a few eateries stay lit and busy until just before dawn. The rest of the city stays normal. This is how we read chapter 8's "calm streets by day": only the bazaar area goes quiet, so the game never suggests the whole city shuts down. Chapter 8 should confirm.
- **Sankranti, from year 2:** many people visit their home towns, so walkers and cars drop by 30% (a design number). **In year 1, Sankranti changes only the sky**: welcome kites, with no drop, no Sankranti bubbles and no advisor festival line, because it falls in the middle of the tutorial.

Chapter 2's traffic numbers never change with the hour; only the pictures do.

### For the builder

- Walker target over the visible tiles plus 2: `min(pool, round((residents/40 + jobs/60 + waitingRiders + tourists/10) × hourLevel × festivalFactor × rainFactor))`. Move the live target at most 10% a second.
- `hourOf(tick, dayOfMonth, festivalMonth, photoHour?)` in `src/render/hour.ts`, pure. `dayOfMonth` is 0 to 29 and `p = (dayOfMonth × 20 + tick % 20) / 600`. Normal months: `(6 + 24p) % 24`. Festival months: p < 0.35 maps 6 to 18, p < 0.85 maps 18 to 24, and the rest maps 0 to 6. Before the calendar starts: 9 a.m. In photo mode: the chosen hour.
- Pavement offset ±0.40 tile from the road centre. Ask chapter 3 to add a pavement strip at 0.35 to 0.45 tile to lane and main-road pieces. Walk speed 0.35 tiles a second at ×1.
- Evening walkers step to a random upstream neighbour on the job field. Strollers take a random walk with no U-turns. Vehicles leaving a job tile pick a random exit.
- A code-drawn capsule stands in for every person until their art exists, so every step stays playable.

## 3. Thought bubbles

### Where bubbles come from

A **thought bubble** is a small card over a person or building saying what they feel. It only ever says something the simulation already knows:
1. the parts of a home's happiness (chapter 2's `homeHappiness`): a jammed road outside, no food nearby, a lovely park;
2. the problem list behind the fix card (chapter 2's `rankProblems`): no water, power short, flooded homes;
3. things that just happened: a school opens, a home grows, water comes back;
4. the calendar and weather: festivals, rain, summer heat.

**Where they sit.** A home's or business's bubble sits on chapter 3's `socket_roof`, nudged to the side away from the pennant on `socket_flag`, so you can still see that a business is yours. A walker's bubble floats over their head. Bubbles are drawn at a fixed size on screen, so they stay readable at every zoom.

### How often

Bubbles must never become spam. Cities: Skylines' chatty message feed was widely disliked, and players made mods to remove it.
- **At most 2 on screen** on phones, or 3 on screens 600 points wide or more.
- **About one new bubble every 12 to 15 seconds on average**, never more than 2 in any 10 seconds, and none for 20 seconds after you tap one.
- Each stays 4 seconds, shrinks to its icon for 4 more, then fades.
- The same line waits 3 minutes before it repeats, and the same reason waits 45 seconds. The fix card's own problem waits 15 seconds.
- None while you drag, preview, glide the camera or celebrate, none when zoomed out past 0.40, and none in photo mode. While paused, no new ones start.
- **Happy bubbles get a quota:** at least 1 in 3 whenever anything in view is going well, and 2 in 3 when city happiness is 75% or more.
- **The tutorial's bubbles are scripted** by chapter 5's steps and skip every cap: "Hau! Nice place." when the first home stands (chapter 7's `buildDone`, about 1:05 in chapter 5's tutorial) and "Nakko! No water in my tap." at 4:30. All other bubbles wait until the tutorial ends.
- A setting: **All, Only problems, Off** (chapter 5 builds the screen).

### Respect filters

- **No bubble ever sits on a landmark or a place of worship.**
- **Near the five places of worship** (within 3 tiles), traffic, noise and crowd grumbles never appear, all year. Other grumbles there, such as no water or power short, still appear on the home's roof, on the side away from the site. So Old City homes keep their voice.
- **During a festival month,** traffic, noise, crowding, smell and murky-lake grumbles are blocked on the procession route, at the venue and within 3 tiles of any festival crowd. No citizen ever seems to be complaining about someone else's festival.
- **Murky-lake bubbles never appear on a lake used for Ganesh immersion or Bathukamma** in September or October, so devotees are never shown as polluters (chapter 8).

### Tapping a bubble or a person

Bubbles are the main thing to tap, because people are tiny. A tap opens a card:

> **Ravi**, lives nearby, works in an IT office.
> "Nakko, so much traffic!"
> **Why:** the road outside his home is jammed.
> **Tip:** a second road or a bus line takes cars off it.
> [Show me] [Fix]

The why and the tip use the fix card's own text, so the two never disagree. If the line has a local word, the card adds its meaning ("nakko: no"), and the word joins chapter 8's "Words of the city". When you are zoomed in (zoom 0.9 or more), you can also tap a person. The game picks the nearest walker within 24 points of your finger, a 48-point circle like chapter 3's touch targets. Their card shows their errand ("Off to Pauna Point for chai") and the top two reasons behind their home's happiness. A vehicle can be tapped the same way: a bus, tram or train opens its line's card (chapter 5), and an auto, scooter, car or truck shows one line from its flow field, such as "An auto heading to the IT offices", with no owner or driver named.

**How bubbles match the fix card.** The fix card's problem counts three times as much when bubbles are chosen within 6 tiles of its tile. So when the card says "8 homes have no water", the grumbles you see nearby are about water too.

**Requests** (one of chapter 1's four goal kinds) are bubbles with a **+** badge. The simulation offers at most one at a time. The offer, its 3-month expiry and its acceptance are sim rules in chapter 7's `src/sim/goals.ts`, saved in `State` (chapter 2 sets the reward); only the bubble is drawn here. A request stays pinned to its home's roof until you accept it or it expires after 3 game months, and it **always shows, whatever the bubble setting**. It is also listed among the goals card's suggestions, so turning bubbles off never hides a goal. **Accept** sends chapter 7's `acceptRequest` command. Free-build (chapter 5) has no goals, so it offers no requests.

### The catalogue

Chapter 8's rules apply. English comes first. A bubble has at most one local word, and about one bubble in three has one, with the meaning clear from the sentence. Any citizen may say any line, except festival lines, which come from members of that festival's crowd. Words chapter 8 hasn't confirmed yet are skipped in production builds, which show the all-English twin instead. Telugu and Dakhni words are spread across grumbles and joys, so neither language becomes the voice of complaint. "Later" lines appear only once their system exists.

**Grumbles (22)**

| Line | Local word means | Shown when | English twin |
|---|---|---|---|
| "Nakko, so much traffic!" | nakko: no | Jams on its road: jammed | |
| "Kaiku no bus?" | kaiku: why | Transport need missing, once city buses exist (Town tier, chapter 9's step 17) | |
| "Nakko! No water in my tap." | nakko: no | No water | |
| "Ayyo, the tap is dry!" | ayyo: oh no (Telugu) | No water | "Oh no, the tap is dry!" |
| "Emaindi? No power!" | emaindi: what happened? (Telugu) | Power short | "What happened? No power!" |
| "The fan stopped. Power's short!" | | Power short | |
| "How do we even reach the highway?" | | Not connected to the highway | |
| "The school is so far from here." | | Can't reach a school | |
| "No clinic anywhere near us." | | Can't reach a clinic | |
| "Forty kids in one class!" | | Overcrowded school | |
| "The clinic queue goes round the block!" | | Overcrowded clinic | |
| "Nothing to eat nearby. Not even chai!" | | No Food nearby | |
| "No jobs I can reach from here." | | Can't reach jobs | |
| "Cough! That factory smoke." | | Heavy pollution, factory within 3 tiles | |
| "Horns all night. No sleep!" | | Noise part, night hours | |
| "Hallu chalo, wet road." | hallu chalo: go slowly | Waterlogged street | |
| "Paani in my kitchen!" | paani: water | Flooded home this month (chapter 8's line) | "Water in my kitchen!" |
| "This lane feels dark at night." | | Crime part (weak police cover), night hours | |
| "The lake looks murky today." | | Murky lake within 4 tiles (filters above) | |
| "This lane needs a coat of paint." | | Tired band | |
| "Premium chai? So costly!" | | Your premium prices nearby | |
| "Abba, so hot! Where's the shade?" | abba: phew, ouch (Telugu) | February to May, no park or trees within 3 tiles | "Phew, so hot! Where's the shade?" |

Two more: "Taxes up again? Hmm." (home tax over 14%, from Village tier when the tax sliders appear, so chapter 2's tax problem has its grumble in the first loop) and "Our shop is being repaired. Soon!" (after a fire, from Town; later).

**Joys (20)**

| Line | Local word means | Shown when | English twin |
|---|---|---|---|
| "Hau! Nice place." | hau: yes | A family moves into a new home (chapter 1, 1:00) | |
| "Hau, nice park!" | hau: yes | Leisure met by a park within 3 tiles | |
| "Lake baagundi!" | baagundi: it's lovely (Telugu) | Clean lake within 4 tiles | "The lake looks lovely!" |
| "Bhale, new school!" | bhale: well done (Telugu) | A school opened within reach this month | "Hooray, a new school!" |
| "Mast undi, this lane!" | mast undi: it's great (Telugu, with *mast* borrowed from Hindi and Urdu) | Lovely band | "This lane looks great!" |
| "Abba! A new floor on our house!" | abba: wow (Telugu) | Home upgraded this month | "Wow! A new floor on our house!" |
| "Zabardast biryani!" | zabardast: brilliant | Your biryani restaurant within reach | "Brilliant biryani!" |
| "Ek pauna, do biscoot!" | one pauna (an Irani chai), two biscuits | Your Irani café within 4 tiles | |
| "One more chai, please!" | | Your chai stall within reach | |
| "Pauna Point is the best in town!" | | Your busiest business nearby (its panel name) | |
| "Chai so cheap here, I'll have two!" | | Your budget prices nearby | |
| "Water in the tap again!" | | This home's no-water problem fixed this month | |
| "Lights back on. The fan's spinning!" | | Power fixed this month | |
| "A job near home, finally!" | | Can't-reach-jobs fixed | |
| "New bus stop. No more walking!" | | A bus or tram stop opened within 4 tiles (bus stops from Town tier, chapter 9's step 17) | |
| "Metro to the office. No traffic!" | | Metro station within 4 tiles (later) | |
| "Low taxes! More for the family." | | Home tax below 10% | |
| "Six! Into the next lane!" | | A kid playing cricket on an empty lot beside homes with Leisure met | |
| "Rain and mirchi bajji. Perfect!" | | Raining, a chai stall or tiffin centre within 4 tiles, home not flooded | |
| "Cool breeze off the lake tonight." | | Evening, clean lake within 4 tiles | |

**Festivals (2 each, so none gets more; from Village tier, Sankranti from year 2)**
- Sankranti: "Everyone went to their village!"; "Plain cotton string only. Birds fly here too!"
- Bonalu: "Look at the bonam pots, so pretty!"; "Chai for everyone on the procession road!"
- Ganesh immersion: "The drums are coming down our road!"; "Lamps on the pond tonight. Look!"
- Bathukamma: "Such tall flower stacks this year!"; "Come, join the circle!" (always said by a woman in the circle)
- Ramzan nights: "Haleem at the bazaar tonight!"; "Bangles and lights at the night bazaar!"

**Requests (6), with the + badge**
- "Please, a park for the kids!" (Leisure missing for 10 or more homes)
- "A chai stall on this corner? Please?" (no Food within 4 tiles)
- "A clinic for our lane, please!" (can't reach a clinic)
- "Drains for our street, please!" (waterlogged twice this monsoon)
- "A bus stop here, please!" (Transport missing, buses unlocked: Town tier, chapter 9's step 17)
- "Anna, an auto stand by the station, please!" (anna: big brother, a friendly way to address anyone; a station without a stand, from Town; twin "An auto stand by the station, please!")

That makes 60 lines, 58 of them in version 1.0: only "Our shop is being repaired" and the Metro line come after it (chapter 9's steps 22 and 24). Of the 60, 17 carry local words: 8 Telugu (counting the "Anna" request) and 9 Dakhni or Urdu. Chapter 8 now lists ayyo, abba, mast and paani, with Shabaash (section 4), among the words to ask its reviewers about next. Chapter 8 already uses "Paani in my kitchen!" itself.

### For the builder

- `src/data/bubbles.ts`: `BubbleDef { id, textKey, twinKey?, mood: 'joy' | 'grumble' | 'festival' | 'request', trigger, part?, problem?, icon, wordId?, tipKey, anchor: 'home' | 'walker' | 'business' | 'crowd', speaker?: 'woman' | 'child' | 'crowdMember', stage: 'firstLoop' | 'later' }`. Keys look like `bubble.traffic.nakko`.
- `src/render/bubbleChooser.ts`, pure, in three stages, each tested on its own: `filterCandidates` (cooldowns, respect filters, zoom, UI state, settings) → `pickMood` (the quota) → `weightedPick` (chapter 2's severity, 1 for joys; ×3 for the fix card's problem within 6 tiles; × age). It takes `rand` as an argument.
- **Events:** the "just happened" bubbles read chapter 7's `buildDone`, `tileChanged`, `levelUp { i }` and `problemSolved { kind, i }` (the last two were added to chapter 7's list for chapters 6 and 4). Render code remembers them for one game month, outside `State`.
- `src/render/bubbleDirector.ts` runs every 1.5 s. A token bucket gives 1 token per 13 s and holds at most 2; a tap empties it and pauses it for 20 s. It samples up to 12 visible homes, reads the host's cached `rankProblems`, and shows the pick through chapter 7's `labels.ts` (pool of 8: on-screen, shrinking and fading bubbles).
- Fixed screen size: call `setScale(1 / camera.zoom)` when the zoom changes, and set the Text resolution to the canvas pixel ratio. Plum 14-point text (15 in Telugu and Hindi, chapter 5's rule) on a cream card, measured to at most 150 points wide and 2 lines, kept clear of the HTML bars. If bubbles break chapter 3's 25-call night budget, they become HTML (chapter 7's fallback).
- Tests: every bubble's trigger names a real happiness part, problem kind, event or calendar entry; every problem kind in `src/data/problems.ts` except the city budget below zero (a city problem, which Maina's warning covers) and every negative happiness part has at least one grumble; over 10,000 simulated seconds, at most 2 on screen, an average gap of 12 to 15 s, at most 2 in any 10 s, and the happy quota holds; production builds use twins for unchecked words; local words are counted by language and mood; the respect filters hold; Sankranti in year 1 shows no bubbles.

## 4. The advisor: Maina the myna

### Who she is

**Maina is a common myna,** the brown bird with a glossy black head, yellow beak and yellow eye patch seen on walls and balconies all over the city. Mynas are the city's chatterboxes, always calling and squabbling on walls and wires, so a talkative one feels natural. She is round and toy-like, with big eyes, white wing flashes, a turquoise scarf (chapter 3 keeps marigold for things you own) and a tiny notebook. She is original, not based on any person or any other game's mascot. We don't use the state bird, the Indian roller, because it would count as state-symbol art under chapter 8's rules. Her name is decision 1.

Why a bird? She has no religion, caste or accent to get wrong. And she can **fly to the spot she is talking about**, which is how she teaches.
- **Voice** (chapter 8): warm, gently funny, knows every lane. She calls you "Mayor", never scolds, and says "Shabaash!" and "Bhale!" about equally. She explains what people do, never religion. At most 2 short sentences.
- **She is "she".** In Hindi, verbs agree with the subject of the sentence, so her lines about herself ("I'll fly the route") need feminine forms. Telugu first-person verbs don't mark gender. **You stay genderless:** lines to the player avoid saying what "you did" in ways that would force a gender in Hindi ("Your city grew!" rather than "You grew the city!"). Chapter 5 may add an optional "how should Maina address you" setting.
- **Sound:** no recorded or generated voice, just chapter 6's soft 3-note motif made in code, played when her card appears.
- **Art:** Claude builds her in Blender from rounded shapes, with chapter 3's light and palette. That gives 4 expressions for the speech card (smile, wow, thinking, sleepy) and about 16 map frames: flying (2 directions × 4 frames, mirrored for the other two), hop, perch, peck and sleep, 2 frames each. The owner reviews them on one contact sheet. They are added to chapter 3's picture count.

### Two Mainas: one on the map, one on the menus

The toolbar, the Business tab and the fix card are HTML, drawn above the game's canvas (chapter 7), so a map sprite can't land on them. So there are two copies of her:
- a **map sprite** that flies, hops and perches over the city;
- a small **HTML picture** that hops onto buttons and cards with a CSS animation.

When she crosses between the two, one fades out at the canvas edge as the other fades in. With chapter 5's Reduced motion setting she fades to the spot instead of flying, and the HTML picture appears without hopping. Her words always appear in an HTML speech card with her portrait.

### Teaching the first 10 minutes

Chapter 1's walk-through is her script: one small task at a time. Chapter 5 owns the exact steps and screens.
- **0:15:** she lands at the highway end: "Welcome, Mayor! Let's build your first street." She hops along the glowing arrow as you drag.
- **1:00 to 1:30:** she hops beside the first family as they walk in, then explains whose shops they are.
- **2:20:** the HTML Maina perches on the Business tab for the chai stall.
- **4:30:** she hops off the fix card, crosses to the map and flies to the dry homes, just as their bubble says "Nakko! No water in my tap."
- **About 9:30:** at ₹1 lakh she opens history chapter 1's story cards.

Later, each new system gets one teaching task from her when it unlocks, such as the city budget at Village tier, or "Tap two stations to draw your first Metro line."

### When she speaks, and when she doesn't

Her rules, in order:
1. **Tutorial and story-card lines always run.**
2. **The named warnings each fire once, when they first become true, even if the fix card shows the same problem:** the budget in the red (chapter 1's three ways out), a business losing money for 6 months (sell it for 70%), loan interest over 25% of monthly income (chapter 2), and chapter 8's two Great Rain warnings.
3. **Apart from those, she never repeats the fix card's problem.** The card is the channel for problems; she is the teacher and cheerleader.
4. Outside the tutorial and story cards, she says **at most one line a game month** unless you call her. She never says the same line twice within 5 game months, and never speaks while you drag, preview or take a photo.
5. **Festival openers** start at Village tier, all the same length, one per festival. There is none for year 1's Sankranti.

"Saved!" comes only after a manual save or at a natural stopping point such as chapter 1's minute 10, never at every autosave.

**Mute and call.** She sits as a round button on the top bar (chapter 5 places it). Tap her for **What next?** (from the goals card's suggestions) or **Explain this**. **Hush** sends her to sleep (sleepy face), which works like "New things only" until you tap her again. The Tips setting is chapter 5's **All, New things only (the default), Off**. "New things only" keeps rules 1, 2 and 5 and her one teaching task for each new system; "All" adds her cheers, idle lines and hints. Even with Off, the budget-in-the-red and Great Rain warnings still appear as plain cards without her.

### Example lines

1. "Welcome, Mayor! Let's build your first street."
2. "Shabaash! A real street. Now paint homes beside it."
3. "These are the neighbourhood's own little shops. They pay tax to the city."
4. "Your stall helped this home grow. Good for the city, good for you."
5. "Bhale, Mayor! One lakh already. The city has a story to tell you."
6. "Saved! Your city is safe with me."
7. "Tap two stations to draw your first Metro line. I'll fly the route."
8. "I tried counting the autos on this road and ran out of toes. A bus line would help."
9. "Psst, Mayor. This corner hasn't had chai since morning."
10. "I flew over the lake. It's sparkling today!"
11. "What next? The homes near the school want a park."
12. "The budget is in the red. A little more tax, a bond, or a gift from your Tijori would fix it."
13. "Pauna Point has lost money for six months. Selling it gets back 70% of its value."
14. "The elders say a great rain is coming this monsoon, Mayor." (Chapter 8 now says "the elders" too, in place of "the old people", which sounds dismissive in Indian English.)
15. "Sankranti! Kites on every roof, and the lanes go quiet."
16. "Bonalu is here! Listen to the drums."
17. "Ganesh immersion this month. The drums will roll to the pond."
18. "Bathukamma is here! Flower stacks are going up by the lake."
19. "Ramzan nights! The bazaar stays open late tonight."
20. "Eid Mubarak, Mayor! Sheer khurma all round."

### For the builder

- `src/data/advisorLines.ts`: `AdvisorLine { id, textKey, twinKey?, wordId?, kind: 'teach' | 'celebrate' | 'warn' | 'story' | 'festival' | 'saved' | 'idle' | 'whatNext', important, cooldownMonths, once, trigger, pose }`. Lines with "Bhale" carry `wordId` and an English twin ("Well done, Mayor!") until the word is checked. Add `shabaash` to `src/data/words.ts`.
- `src/ui/advisor.ts`: speech card, portrait, top-bar button and the HTML hop picture. `src/render/advisorBird.ts`: the map sprite.
- `advisorShouldSpeak(history, month, line, settings, ui)` in `src/ui/advisorRules.ts` is pure and follows the order above. Tests: every `warn` line names one of the allowed triggers; among the lines that actually ship, Shabaash and Bhale counts differ by at most 1; the five festival openers have equal length (±10 characters); nothing plays for year 1's Sankranti.
- **Storage:** the Tips, Hush and bubble settings go in chapter 7's `localStorage` settings. The record of lines already said and their cooldowns goes in a small `ui` record saved with each city in IndexedDB. It sits outside `State`, so it never changes the fingerprint. Add it to `saveFormat.ts` with one fixture. Chapter 7's lists should be updated to match.

## 5. Other recurring characters

**Keep the first family.** The family in your first home (4 people, always visible near it; 2 at a time on Low, so Low's small budget keeps room for builders and children) says one proud line at Village, Town and City tier: "Remember our little house? Look at the lane now!" It needs no new art.

**Cut the rest:**
- **A radio or news voice:** Maina already gives the rain warnings.
- **Rival business owners:** they would need a rival economy, and "the businessman" is an easy stereotype.
- **History narrators:** Maina tells the story cards, and historical figures never appear as characters (chapter 8).
- **A mayor avatar:** you stay faceless, so the game never picks your gender or faith.
- **Traffic police:** the police station is a building, not a character.

## 6. Vehicles

Chapter 3 draws 9 vehicles in 4 directions. One of them, the express bus, moves like the city bus but in your company's colours.

**A change to chapter 3, proposed openly: add a 10th vehicle, a scooter or motorbike with a helmeted rider.** Two-wheelers are about 70% of Hyderabad's registered vehicles (checked in chapter 9; registrations aren't traffic), and a road with no bikes is the first thing a local would notice. It is tiny and cheap: one model, 4 directions, 2 colour sets, sometimes with a helmeted pillion rider. It never carries a family of four, and delivery boxes carry no brand colours. Until chapter 3 agrees, the scooter's share goes to autos and cars.

| Vehicle | Most on screen (High / Low) | Where |
|---|---|---|
| Scooter (proposed) | about 16 / 6 | Every road |
| Auto | about 14 / 5 | Every road, from minute one |
| Car | about 12 / 4 | Every road |
| Truck, and the summer water tanker | 4 / 1 | Highway, main roads, near factories; tankers to dry homes |
| City bus and express bus | up to 8 / 3, taken first from the road pool | Only on your lines |
| Tram car | 4 / 2 | Tram track |
| MMTS car (3 a train) | 6 / 3 | The rail line, edge to edge |
| Metro car (3 a train) | 9 / 3 | The elevated deck |
| Plane | 2 / 1 | Runway and sky |

**The mix.** Road traffic is about 35% scooters, 30% autos, 25% cars and 10% trucks. Trucks appear only where the table allows, and elsewhere their share goes to scooters and autos. **Buses appear only on real bus lines**, never as background traffic. The mix is the same in every neighbourhood, so traffic never says an area is rich or poor.

**Autos everywhere** (chapter 8): whenever any road is in view, at least 1 auto is on screen, plus 1 for every 20 visible road tiles, up to 4. Everything above that follows the traffic map, so a quiet lane still looks quiet.

**Moving.** Vehicles drive on the **left**, as in India. They cross each tile from edge to edge and curve at turns chosen from the flow fields. A vehicle slows and stops behind the one ahead in its lane; there are no collisions and no junction rules. A car stuck for 4 seconds fades out. A bus or tram never fades: if one is stuck, the car in front of it fades instead.

**Jams.** Vehicle numbers follow chapter 2's traffic map: the odd auto on an empty lane, a steady stream on a busy road. **On a jammed road you see a queue.** To stay within the pool, most jammed tiles show a ready-drawn queue picture (3 or 4 vehicles nose to tail, as one sprite). Real crawling queues run only on the 2 or 3 jammed tiles nearest the middle of the screen. Waterlogged streets slow traffic, and nothing drives into a flooded tile.

**Transit.**
- The game works out a position for **every vehicle you own**, which is cheap. Sprites go only to the ones in view, up to the caps. If the cap hides some, the line panel still says "5 buses running", and your livery is on every one.
- On load, and whenever a line changes, vehicles start evenly spaced along their line. Each waits longer at stations where more people board.
- **Buses and trams** crawl with the traffic in jams, for looks only. Chapter 2's rules don't slow bus service in jams (jams make people more likely to ride), and the game never claims otherwise.
- **The Metro glides over the queues** on its deck. Underground stretches show as glowing capsules in the underground view.
- **MMTS trains** cross the map from edge to edge. Road traffic waits at level crossings, with no fade-out while it waits. Our 3-car MMTS train is a game simplification; real trains are longer (9 coaches, and 12 on newer sets).
- **Waiting riders:** stations show one rider for every 300 regular riders, up to 6.

**Planes** come more often as chapter 2's air travellers grow. They taxi, roll down the runway, lift off and climb away, with a shadow that stays on the ground and shrinks. There is never a crash.

**Summer tankers.** From February to May, up to 2 water tankers (1 on Low) drive to homes whose water is short or missing, then leave. They use the truck with a tank recolour. There are no queues of people with pots, which would be poverty spectacle.

**Processions** close their route: no vehicles start on it, and any already there fade out.

**No emergency vehicles.** Fire, police and clinics work through their reach (chapter 2), so no fire engine, police car or ambulance drives and nothing needs a siren (chapter 6).

### For the builder

- Speeds in tiles a second at ×1: scooter 1.4, auto 1.2, car 1.5, truck 1.0, bus 1.0, tram 0.9, Metro 2.0, MMTS 2.2; ×1.5 on the highway. Busy ×0.55, jammed ×0.2, waterlogged ×0.6.
- Lane 0.12 tile left of centre. Following gap 0.35 tile, or 0.28 when jammed. The following check compares movers in the same lane, on this tile and the next (46 vehicles at most, so brute force is fine).
- Road target = `min(pool, round(0.25 × Σ min(load, 1.5)))` over visible road tiles, where `load = traffic ÷ capacity`, then apply the auto minimum. Queue pictures: at most 12 in view, counted in the road pool.
- Level crossing: if the next tile is a crossing and a train is within 2 tiles, stop. Dwell = `10 + round(20 × boardings ÷ maxBoardings)` ticks, fixed per station for the month from last payday's riders.
- Train cars are one-tile sprites at chapter 3's depth slot 4; road movers use slot 0.

## 7. Crowds at events

Chapter 8 owns the customs and the respect rules; this chapter draws them. **All five festivals get the same crowd: 24 people on High and 8 on Low,** and the year's featured festival gets 36 and 12, whichever festival it is. When Ramzan nights shares a month with another festival, the two split the crowd evenly. **Year 1 stays calm:** only the Sankranti welcome kites, and no crowds. The other festivals start at Village tier.
- **Sankranti** (from year 2): kite flyers on the flat roofs of small homes and on apartment terraces; quieter streets.
- **Bonalu:** women of every age carrying bonam pots on their heads (neem leaves, a small lamp on top, turmeric and vermilion colours), led by dappu drummers. There is no picture of the goddess, no Potharaju figure, no trance or possession scenes, no oracle (Rangam) and no animal offerings.
- **Ganesh immersion:** drum groups and dancers walking with a decorated truck float to the immersion pond or lake promenade. The float has flowers, lights and a canopy, with its load under cloth, so the idol is never drawn in detail (chapter 8). The reviewers approve the float.
- **Bathukamma:** circles of 8 to 12 women and girls of every age, clapping around flower stacks by the lake. Elders and wheelchair users appear at their everyday rate (about 1 in 40), naturally, not posed in every circle.
- **Ramzan nights:** evening shoppers under the bazaar lights around your eateries and the Charminar square, a haleem queue at the bhattis, and bangle and clothes shoppers. At sunset, a small group shares dates at a stall, showing iftar as sharing.

If its venue isn't built, a festival gathers on the busiest street and in the nearest park (chapter 8). Crowds stay on streets, squares, shores and grounds, never inside a place of worship. Processions walk in two columns at a quarter of a tile a second.

**Everyday crowds:**
- queues at your busy businesses (up to 5 people, 3 on Low), in proportion to visits;
- chai drinkers at your stall;
- a cinema queue at Chandni Talkies that grows on in-game Fridays and in the Sankranti month, with no star cutouts, garlands, fan banners or milk-pouring scenes, because those point to real film stars;
- visitors taking selfies at landmarks.

**Cheap to draw.** A crowd is one group. A centre point moves along a route or round a circle, and each member keeps a fixed distance from it, so no person needs to think for themselves. Members come from the walker pool. People standing still change frame 4 times a second. Between zoom 0.40 and 0.6, groups of 5 or more become **crowd clusters**: one picture of 5 or 6 people.

**Festival crowds ship for all five festivals in one step,** to keep chapter 8's equality rule. With the owner's lean version 1.0, that is chapter 9's step 19, just after 1.0. Until then, including in 1.0, festivals use their decorations plus ordinary walkers saying festival bubbles.

### For the builder

- `src/render/crowds.ts`: `festivalCrowd(festivals, featured, year, tier, quality) → CrowdSpec[]`, pure.
- Tests: the same crowd size for all five festivals (×1.5 when featured); no crowd in year 1; an even split when two festivals share a month; no crowd tile is a place of worship; Bathukamma's "Come, join the circle!" only ever comes from a woman.

## 8. Small life

**Include:**
- Sankranti kites in the sky (year 1's welcome kites from 0:00), and, in January only, the odd kite stuck on a rooftop (a static decoration on `socket_roof`, picked by the look hash). It goes at the end of January, so no festival owns anything all year (chapter 8's rule; the owner's decision of 25 December 2026).
- Egrets on clean lake edges and green parakeets overhead (later).
- A few pigeons on the square in front of the Charminar, never on the monument.
- Kids playing street cricket on empty lots.
- Umbrellas in the rain, and paper boats on harmless puddles (only where no home is flooded).
- Builders at building sites.
- Later: a palm squirrel on big trees. Women drawing muggulu at doorsteps at dawn in Sankranti is dropped unless every festival gets a matching touch in the same step (chapter 9), so the festivals stay equal.

**Leave out:**
- Cows, elephants, monkeys and snakes: "exotic India" clichés, and cows carry religious meaning.
- Street dogs: a sensitive news topic in the city.
- Goats: they can be linked to Bakrid.
- Black kites (the birds): from far away they look like paper kites.
- Beggars and people sleeping on pavements.
- Anything that dies, falls or crashes.

**Kites and birds** use Phaser 4's **SpriteGPULayer**, which draws all of them in one draw call (one batch of drawing work) along paths worked out in advance on the graphics chip. Members can be changed, but it is costly, so we rebuild the layer only when a season or festival changes. It needs its own single-image texture: one small 256² page, counted in chapter 3's page and draw-call table. It sits at the top depth, for sky only. Birds hide at night instead of being re-tinted. The sky has its own cap, outside the 150 movers.

## 9. Performance

| Budget | High | Low |
|---|---|---|
| Moving sprites (chapter 3) | 150 | 50 |
| Walkers, including crowds and umbrellas | 64 | 20 |
| Road vehicles, including buses and queue pictures | 46 | 16 |
| Rail cars (Metro 9/3, MMTS 6/3, tram 4/2) | 19 | 8 |
| Planes | 2 | 1 |
| Specials (Maina, first family, builders, cricket kids, pigeons, paper boats; on Low, only 2 of the family are out at once) | 19 | 5 |
| Bubbles on screen | 2 (3 on wide screens) | 2 |
| Sky layer: kites / birds (own cap, 1 draw call) | 80 / 24 | 24 / 8 |

- **Zoom gate:** walkers, road vehicles and bubbles show from zoom 0.40 on both qualities. They appear above 0.42, hide below 0.38 and fade over 300 ms, so nothing flickers. **This departs from chapter 3's 0.45**, because step 1's default zoom on a 360-point phone is exactly 0.45, and a tiny pinch would make everyone vanish. Low differs only in how many it shows. The first family and Maina are always visible at the default zoom.
- **Zoomed out:** below the gate only Metro and MMTS trains and planes stay (at most 17 on High and 7 on Low), because they are big, few and fun to watch. This is a second open departure from chapter 3, which hides all movers there.
- **Pools and culling:** every sprite is made at start-up and reused. Movers exist only in the visible area plus 2 tiles; when you pan, the ones leaving the screen are reused at the new edge.
- **Paused:** movers freeze with the city, because they move in ticks; the sky keeps drifting. Movers never trigger chapter 7's 60-frames-a-second mode.
- **Self-trimming:** if the median frame time stays over 33 ms on Low or 20 ms on High for 5 seconds, the director lowers its targets by a third. It does this at most twice, and steps back up after 30 seconds of good frames. `?perf` shows the level, and trimming never blocks chapter 3's "switch to Low" toast.
- **Target:** movers, depth sorting and bubbles together take under 1.5 ms a frame, measured in `?stress`. No one publishes a sprite limit for cheap phones that we could rely on, so we measure.

### For the builder

- `Mover { kind, lookId, homeTile, slot, tile, edgeIn, edgeOut, s, lane, speed, x, y, prevX, prevY, waitTicks, groupId, sprite }` in a fixed array. Logic runs every tick, the director every 0.5 s.
- **Smoothing:** each tick, the pure `moverWorldPos(tile, edgeIn, edgeOut, s, lane)` gives the world position. Keep the previous one, and in `CityScene.update()` draw `lerp(prev, now, alpha)` in world space (chapter 7's `alpha`). Never lerp `s` itself: it resets at every tile edge and would make movers jump backwards. Test that the position is continuous across a tile edge and through a turn. Walk frames step at 8 a second.
- **Depth sorting:** a mover's depth changes only when it enters a new tile (chapter 3). Sort time counts in the 1.5 ms. If it goes over, apply depth changes only on tick frames (10 a second), or sort chunk-sized sub-layers.
- **Taps:** don't make movers interactive. Chapter 5's `pick()` asks first for the nearest bubble, then (at zoom 0.9 or more only) searches the mover array by hand for the nearest walker or vehicle within 24 points.
- **Pictures:** people, Maina and crowd clusters go on a separate **`movers` page: 1024² at 1× on High** (people are tiny, so 1× keeps them crisp at zoom 1.5 for about 4 MiB of texture), and **512² at 0.5× on Low**. Vehicles stay in chapter 3's `civic` group. Add the page to chapter 3's resident-pages row (about 4 MiB more on High and 1 MiB on Low, plus the 256² sky page). Movers are sorted with the buildings, so this page joins the object layer's batch, and `?stress` counts its draw calls against chapter 3's night budget (25, or 15 on Low). Card portraits, Maina's four card faces and her HTML hop picture are HTML, so they go on chapter 5's icon sheet, never this page.

## 10. Data and code

New files, following chapter 7's structure:
- **render:** `movers.ts` (chapter 7's name), `moverLogic.ts`, `crowds.ts`, `sky.ts`, `bubbleChooser.ts`, `bubbleDirector.ts`, `identity.ts`, `hour.ts`, `advisorBird.ts`;
- **ui:** `advisor.ts`, `advisorRules.ts`, `citizenCard.ts`;
- **data:** `bubbles.ts`, `advisorLines.ts`, `names.ts`, `looks.ts`.

**Read, never write.** Character code gets `Readonly<State>` and the host's cached problem list. The only thing it sends back is a tap, turned into a normal command such as `acceptRequest`. TypeScript's `Readonly` doesn't protect typed arrays, so **the real guard is a test**: chapter 7's determinism run is repeated with all character logic called every tick, and the city's fingerprint must match the run without it. In `?demo`, a dev-only check also hashes `State` before and after mover updates.

**Two kinds of randomness, and never the simulation's own dice (`rngSim`):**
- **The look hash** covers anything that must survive a reload: a resident's name, look, age and job, the first family, and which roofs get kite flyers or a stuck kite.
- **Plain `Math.random`** covers short-lived things: turns, spawns, which bubble shows, bird paths.

**Pure functions take `rand` as an argument,** so tests can pass in a seeded one. These pure functions are covered by unit tests: `bubbleChooser`, `advisorShouldSpeak`, `festivalCrowd`, `residentIdentity`, `hourOf`, `moverWorldPos`, the vehicle and walker targets, and dwell.

### For the builder: names and looks

- `src/data/names.ts`: `{ id, name, gender: 'f' | 'm' | 'any' }`, with no community tag. `src/data/looks.ts`: `{ id, body, outfit, skin, colourSet, stage }`.
- `residentIdentity(seed, homeTile, slot)` in `src/render/identity.ts` (it uses `lookHash`, which lives in render). It picks gender 50/50 first, then the name, look, age group and job (from the city's job mix). About 1 resident in 40 uses a wheelchair.
- **Tests:** over 20,000 residents, each name's share in Old City-style areas (within 6 tiles of the Charminar) matches its city-wide share (total difference under 0.1), and the same holds for looks. Women are at least 40% of walkers in every hour band. No name matches a word in any of chapter 8's made-up business, neighbourhood or street names.
- **Starter list (about 70; grows to about 150 with the reviewers).** It leaves out any name that on its own points to one famous living person (Roja, Simran and Anjali are dropped for that reason) and any name that points to a caste. The reviewers check every name against today's well-known Telugu film, cricket and political figures.
  - **Women:** Lakshmi, Sravani, Swathi, Padma, Mounika, Sowmya, Kavya, Divya, Swapna, Priya, Deepa, Sunita, Meera, Shirisha, Manasa, Bhavani, Anusha, Rajitha, Pooja, Ananya, Fatima, Ayesha, Sana, Zoya, Nasreen, Tasneem, Zehra, Rukhsana, Farah, Mary, Grace, Esther.
  - **Men:** Ravi, Srinivas, Venkat, Naresh, Suresh, Vamshi, Anil, Prakash, Srikanth, Raju, Ramesh, Narsimha, Arjun, Rahul, Rakesh, Anand, Rohan, Imran, Faisal, Arif, Ahmed, Yusuf, Zaid, Sameer, Aziz, Abbas, Mehdi, Saleem, John, Joseph, Daniel, Thomas, Harjit, Farhad.
  - **Anyone:** Kiran, Sai, Gurpreet, Manpreet, Roshan.

**The look matrix.** There are about 40 baked looks: 7 bodies (woman, man, girl, boy, elder woman, elder man, wheelchair) × their outfits × 3 skin tones, not every outfit in every tone. Each look has a 6-frame walk and a 2-frame stand, in 2 rendered directions mirrored to 4 if the early test shows the mirrored light looks fine (otherwise all 4 are rendered). Extras go only on the looks that need them:

| Action | Frames | Looks |
|---|---|---|
| Holding a chai cup | 2 | 8 adults |
| Flying a kite | 2 | 6 adults and kids |
| Carrying a bonam pot | 6 | 4 women's looks |
| Drumming | 3 | 4 looks |
| Dancing | 4 | 4 looks |
| Clapping in a circle | 4 | 6 women's and girls' looks, plus the wheelchair woman |
| Shopper with bags; visitor with a suitcase | 6 | 4; 2 |
| Selfie | 2 | 4 |
| Builder; cricket swing | 8; 3 | 2; 2 |

All told, that is about 700 frames, plus 40 card portraits, Maina's 20 pictures, 3 crowd clusters, the umbrella overlay and the queue pictures. **The first loop needs only 8 looks** (wheelchair included), the chai cup and Maina.

## 11. Respect and inclusion

- **Equal care everywhere:** the same outfits, colours and cheer in the Old City and the IT district. Names, looks, jobs and words never follow place, home level or wealth. Any citizen can say any line, except festival lines, which come from the festival's own crowd.
- **Women** are never under 40% of walkers at any hour, and they appear in every job look.
- **Children** are never shown working. **Elders** walk in parks and join festival circles. **Wheelchair users**, about 1 resident in 40, are ordinary citizens, never a joke and never the subject of a problem bubble.
- **No poverty spectacle:** no beggars, ragpickers, barefoot children or water queues. Chapter 3's "tired" band changes the paint on buildings, never the people.
- **Faith:** bubbles never talk about belief. No traffic, noise or crowd grumble appears near a place of worship, and no festival is ever the target of a grumble. Crowds never enter a place of worship. Maina explains customs, never beliefs. No god is drawn in detail.
- **Real people:** no film stars, cricketers or politicians, so no star cutouts at the cinema and no famous single names in the name list.
- **Review:** chapter 8's Hyderabadi reviewers check the looks, names, bubbles, festival scenes and Maina's lines before they ship.

## 12. What we keep and what changes from step 1

Step 1 has no people or vehicles, so most of this chapter is new.

**Keep:**
- `tileToWorld` and the isometric maths.
- The idea behind `variant()`, which grows into the look hash.
- `Math.random` for short-lived effects, as in the water twinkle.
- The floating label style and the friendly tone of the pop-up messages.
- Step 1's default zoom (`clamp(shortSide / 800, 0.45, 1.1)`), which the zoom gate is set around.

**Change:**
- `floatText()` stops creating and destroying a Text each time and uses chapter 7's pooled labels.
- `CityScene.update()` gains the mover, crowd and bubble updates.
- The fixed `DEPTH` values give way to chapter 3's depth key.

**First loop or later** (the first loop is version 1.0, the end of chapter 9's step 18):

| First loop | Later |
|---|---|
| Walkers in 8 looks, scooters (if chapter 3 agrees), autos, cars, trucks and summer tankers, home bubbles and requests, Maina (card, HTML picture and map sprite), the first family, chai and business queues, the Sankranti welcome kites, and simple city buses at Town tier (chapter 9's step 17) | Festival crowds for all five festivals in one step (chapter 9's step 19, just after 1.0), trams, MMTS, Metro, planes, more looks, crowd clusters, sky birds, muggulu, citizen portraits beyond the first 8 |

**Test the risky parts first,** before any people art: `?stress` with 150 code-drawn capsule movers and depth sorting on both test phones, at zoom 0.40, the new worst case now that movers show below chapter 3's 0.45. Then a **mini-spike**: one body, one outfit and a 2-direction walk, rendered at 0.22, 0.26 and 0.30 units next to the level-1 cottage at the default zoom on the cheap Android. This settles readability, height and mirroring.

**Rough effort** (not confirmed yet; on top of chapter 3's hours): people and Maina art about 35 to 55 hours of sessions, and character code (movers, bubbles, advisor, crowds) about 25 to 35 hours.

**Hand-offs:**
- **Chapter 3:** we propose the scooter, queue pictures, pavement strips, the `movers` page at 1× on High, the 256² sky page, Maina's and the people's pictures in its count, the tanker recolour and the 0.40 zoom gate. It owns the length of a day of light.
- **Chapter 5:** we decide that bubbles come first for taps and people are tappable from zoom 0.9. Chapter 5 sets the full tap priority, the settings screens, the placement of Maina's button, the tutorial steps and any "how should Maina address you" setting.
- **Chapter 6:** Maina gets chapter 6's 3-note motif and never speaks words, and every 0.5 s we report how many walkers, vehicles, jammed tiles and crowds are in view. Chapter 6 makes the sounds.
- **Chapter 2 or 8:** we propose a saved `src/sim/placeNames.ts` for street and neighbourhood names, using chapter 8's lists. Until it exists, cards say "lives nearby".
- **Chapter 8:** confirm our reading of Ramzan's "calm streets by day", and check "lanterns to the pond". (It now has "the elders say", and lists ayyo, abba, mast, paani and Shabaash among the words for its reviewers.)

## 13. Decisions for the owner

**Decision 1: What is the myna advisor called?**
- (A) **Maina**, the bird's own name in Indian English, Hindi and Urdu, and also a girl's name.
- (B) **Chinni**, a common Telugu pet name meaning "little one".
- (C) **Chukki**, the draft's name: cute, but it is the Kannada form; the Telugu word is "chukka", which also has a slang meaning of a drop of liquor.
- *Recommended: A, once the reviewers agree.* Everyone in Hyderabad understands it in every language, it says exactly what she is, and it ties her to no single language. "Tara" was dropped because it clashes with chapter 8's neighbourhood Tara Pet.

**Decision 2: Should ordinary citizens wear faith-specific dress?**
- (A) Everyday clothes only, with some women of any name wearing a dupatta over the head.
- (B) Hijabs, skullcaps, turbans and bindis in an equal mix everywhere. This doesn't work as it stands, because names are random and a mismatched name and look would read as a mistake.
- (C) The reviewers decide look by look.
- (D) `residentIdentity` first picks a hidden "dress tradition", used only to keep a person's name and look consistent. It is never shown or saved as a label, and it is spread equally city-wide; the name test checks its spread too. Visible markers stay rare and always mix with everyday clothes.
- *Recommended: A for the first 8 looks, then show the reviewers one street scene in A and one in D at the people mini-spike (chapter 9's step 12, because the art test has no people yet), before the full set is rendered.* A is safe to build first. But Old City streets and the Ramzan bazaar with no visible faith markers at all would not look like Hyderabad, so D deserves a real look.

## 14. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Bubbles become spam | 2 on screen, about one every 12 to 15 s, cooldowns, a quiet spell after a tap, a setting; tested over 10,000 s |
| Bubbles say untrue things | Every bubble needs a real cause; "why" uses the fix card's text; a test checks every trigger |
| A bubble reads as blaming a festival or faith | Festival and place-of-worship filters, lake rules, tests |
| The advisor nags | One line a month, ordered rules, never repeating the fix card, Hush and Tips settings |
| Too many sprites for a cheap phone | Fixed pools, culling, queue pictures, self-trimming, `?stress` with capsules before any art |
| Movers jitter or sort slowly | Lerp in world space; sort time inside the 1.5 ms; fallback written down |
| People too small to read or tap | Mini-spike picks the height; detail in the card; 48-point tap circle; bubbles as main target |
| Characters offend | Random identity, equal looks, the name tests, reviewers, decision 2 |
| The people art grows too big | 8 looks first, contact-sheet reviews, mirroring if it passes, code-drawn stand-ins |
| Festivals look unequal | Equal crowd sizes, all five crowds ship together, equal openers |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| SpriteGPULayer draws many sprites in one draw call from one texture, along paths on the graphics chip | Corrected: the texture must be one single image, not a multi-atlas, and members *can* be edited, but it is costly, so we rarely change it | [SpriteGPULayer.js, Phaser 4.2.1](https://app.unpkg.com/phaser@4.2.1/files/src/gameobjects/spritegpulayer/SpriteGPULayer.js); [Phaser docs](https://docs.phaser.io/api-documentation/class/gameobjects-spritegpulayer); [Phaser news](https://phaser.io/news/2026/05/phaser4-spritegpulayer-performance) |
| India drives on the left | Confirmed (Rules of the Road 1989; the 2017 Driving Regulations keep the duty) | [Rules of the Road Regulations, 1989](https://thc.nic.in/Central%20Governmental%20Rules/Rules%20of%20the%20Road%20Regulations,%201989..pdf); [AP Transport copy](https://www.aptransport.org/html/pdf/rules_of_the_road_regulations_1989.pdf) |
| Hyderabad Metro runs elevated 3-car trains | Confirmed for today's lines (57 three-car trains); 60 more coaches tendered so some can run as six cars; some planned stretches may go underground | [L&T project highlights](https://www.ltmetro.in/about-us/project-highlights/); [L&T rolling stock](https://www.ltmetro.in/about-us/project-highlights/rolling-stock/); [Railway Gazette](https://www.railwaygazette.com/hyundai-rotem-wins-hyderabad-metro-rolling-stock-contract/37291.article); [Siasat](https://www.siasat.com/hyderabad-metro-to-get-60-new-coaches-3525931/) |
| In Bonalu, women carry decorated pots on their heads in procession | Confirmed; neem leaves, turmeric, vermilion and the lamp come from secondary sources | [Telangana Tourism](https://telanganatourism.gov.in/partials/about/festivals-of-telangana/bonalu.html); [Incredible India](https://www.incredibleindia.gov.in/en/festivals-and-events/telangana/bonalu); [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/explainer-what-is-bonalu-telanganas-iconic-festival-1972447) |
| In Bathukamma, women and girls circle the flower stacks, clapping and singing | Confirmed ("of every age" is our design, consistent with the sources) | [Telangana Tourism](https://telanganatourism.gov.in/bathukamma/ritual-bathukamma.html); [Incredible India](https://www.incredibleindia.gov.in/en/festivals-and-events/telangana/bathukamma); [The News Minute](https://www.thenewsminute.com/telangana/bathukamma-worshipping-flowers-celebrate-our-bond-nature-telangana-style-51076) |
| Chapter 8's word statuses (hau, nakko, kaiku, hallu, "Ek pauna" confirmed; others to check) | Corrected: paani isn't in chapter 8's table although chapter 8 uses "Paani in my kitchen!"; Shabaash isn't either; both are now asked for | [Chapter 8](08-the-hyderabad-layer.md) |
| The common myna can copy human speech | Corrected: the famous talker is the hill myna; the common myna is a noisy chatterer that mimics sounds | [Animal Diversity Web](https://animaldiversity.org/accounts/Acridotheres_tristis/); [SANBI](https://www.sanbi.org/animal-of-the-week/common-myna/); [Wikipedia](https://en.wikipedia.org/wiki/Common_myna) |
| "Chukki" is a Telugu pet word for a dot or star | Corrected: the Telugu word is "chukka"; "chukki" is closer to Kannada; the default name is now Maina | [Wiktionary mirror: చుక్క](https://kaweah.freedombox.rocks/kiwix/wiktionary_en_all_maxi_2023-04/%E0%B0%9A%E0%B1%81%E0%B0%95%E0%B1%8D%E0%B0%95); [Indology list](https://list.indology.info/pipermail/indology/2015-April/040928.html); [DSAL Gwynn dictionary](https://dsal.uchicago.edu/dictionaries/gwynn) |
| Hindi verbs follow the speaker's gender | Corrected: they agree with the subject, so her first-person lines are feminine; Telugu first-person verbs aren't gender-marked | [UNC Hindi lesson 2](https://taj.oasis.unc.edu/Hindi.Less.02/grammar04.html); [UT Austin Inclusive Hindi](https://inclusivehindi.la.utexas.edu/static/3e94ca322145b78893f9a23da9ad92f0/Habitual-Aspect-devanagari-only-inclusive-hindi.pdf); [Kira Hall 2002](https://www.colorado.edu/faculty/hall-kira/sites/default/files/attached-files/hall-2002-unnatural_gender_in_hindi.pdf) |
| At Sankranti many residents leave and roads empty | Confirmed; our 30% drop is a design number | [Business Standard/IANS](https://business-standard.com/article/news-ians/hyderabad-near-deserted-as-lakhs-head-home-for-sankranti-114011200547_1.html); [Deccan Chronicle](https://deccanchronicle.com/southern-states/telangana/hyderabad-roads-wear-deserted-look-ahead-of-sankranti-1853727); [The Hans India](https://www.thehansindia.com/posts/index/Andhra-Pradesh/2014-01-13/People-leave-HYD-in-droves/82170) |
| Cotton kite string is the safe choice | Corrected: only plain, uncoated cotton; glass-coated cotton manja is also dangerous. The bubble now says "Plain cotton string only" | [The Quint](https://www.thequint.com/news/environment/national-green-tribunal-ngt-imposes-interim-nationwide-ban-on-manja-for-kites-peta-glass-coated-china); [PETA India](https://www.petaindia.com/?p=23442); [Business Standard/PTI](https://www.business-standard.com/article/pti-stories/telangana-govt-bans-sale-and-use-of-chinese-manja-116011301214_1.html); [Bar & Bench](https://www.barandbench.com/news/litigation/all-types-glass-coated-threads-kite-flying-banned-gujarat-high-court-uttarayan) |
| Ramzan night bazaars around Charminar; haleem from bhattis | Confirmed; haleem is sold across the city too | [Khaleej Times](https://www.khaleejtimes.com/world/asia/hyderabad-comes-alive-with-the-aroma-of-haleem); [Deccan Chronicle](https://deccanchronicle.com/nation/current-affairs/080519/hyderabad-ramzan-brings-colourful-night-life-back-in-old-city.html); [Siasat](https://www.siasat.com/charminars-night-bazaar-comes-alive-as-hyderabad-prepares-for-eid-al-fitr-3437254/amp) |
| Ganesh immersion processions have drum groups | Confirmed | [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/hyderabad-bids-adieu-to-ganesha-with-devotion-1990644); [Deccan Chronicle](https://www.deccanchronicle.com/amp/southern-states/telangana/devotees-dance-their-way-to-immersion-points-1990561); [Telangana Today](https://telanganatoday.com/ganesh-bids-adieu-amid-drums-dances-and-devotion-in-hyderabad) |
| Cities: Skylines' Chirper feed was the most hated feature | Corrected to "widely disliked": mods removed it and the developer added a way to hide it | [PC Gamer](https://www.pcgamer.com/there-will-be-a-chirper-for-sure-in-cities-skylines-2-says-colossal-order-ceo); [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/comments/405791507) |
| RollerCoaster Tycoon guests never collide and thoughts are summarised | Confirmed (fan wiki and forum only) | [RCT fan wiki](https://rct.fandom.com/wiki/Paths); [OpenRCT2 forums](https://forums.openrct2.org/topic/1140-overlays) |
| No published sprite limit exists for cheap phones | Not confirmed yet: we simply measure in `?stress` | — |
| Each Phaser Text object has its own canvas texture, so labels should be pooled | Confirmed | [Text.js, Phaser 4.2.1](https://app.unpkg.com/phaser@4.2.1/files/src/gameobjects/text/Text.js) |
| KayKit Character Animations are CC0 with a walk | Confirmed (a fallback only; we build our own body) | [itch.io](https://kaylousberg.itch.io/kaykit-character-animations); [OpenGameArt](https://opengameart.org/content/kaykit-character-animations) |
| Mirchi bajji is a favourite rainy-day snack | Confirmed (food features) | [Telangana Today](https://telanganatoday.com/yummy-street-treats-for-rainy-days-in-hyderabad); [Slurrp](https://slurrp.com/article/monsoon-munching-hyderabad-style-10-snacks-that-the-city-eats-1690194212627) |
| MMTS shares track with goods trains and has level crossings | Confirmed | [Telangana Today](https://telanganatoday.com/hyderabad-mmts-services-struggle-with-punctuality-frequency); [The Hans India](https://thehansindia.com/news/cities/hyderabad/falaknuma-a-key-phase-of-mmts-ii-project-commissioned-679088); [The Hans India](https://www.thehansindia.com/news/cities/hyderabad/hyderabad-demand-for-regulation-of-mmts-services-on-malkajgiri-route-gets-louder-701145) |
| Parkitect seeds guests' looks from their names | Confirmed; the claim about finding guests behind summarised thoughts was dropped | [Texel Raptor devlog](https://www.texelraptor.com/blog/page:60) |
| Real MMTS trains are longer than 3 cars | Confirmed (25 December 2026): MMTS rakes have 9 coaches, with 12-coach rakes since 2019; our 3-car train is a simplification | [The Hans India](https://thehansindia.com/posts/index/Telangana/2018-08-04/MMTS-trains-to-chug-with-additional-3-coaches/403433), [Wikipedia: Hyderabad MMTS](https://en.wikipedia.org/wiki/Hyderabad_MMTS) |
| Ganesh immersion includes walking lanterns to the water | Still not confirmed (searched 25 December 2026); the bubble now says "Lamps on the pond tonight" | — |
| Two-wheelers are about three-quarters of Hyderabad's registered vehicles | Corrected in chapter 9: about 70% (about 73% in Greater Hyderabad in 2023, about 70% statewide in 2025, from news reports) | Chapter 9's checked facts |
| The Indian roller is Telangana's state bird; "Chinni" and "Maina" as names | Confirmed (25 December 2026): the Indian roller (Palapitta) is Telangana's state bird; "Maina" is the Hindi and Urdu word for the myna and is also a girl's name; "Chinni" is Telugu for small or little | [Telangana Today](https://telanganatoday.com/indian-roller-telanganas-state-bird-listed-in-iucn-red-list-experts-raise-alarm), [Merriam-Webster: mynah](https://www.merriam-webster.com/dictionary/mynah), [MomJunction: Maina](https://www.momjunction.com/baby-names/maina/), [MomJunction: Chinnu](https://www.momjunction.com/baby-names/chinnu/) |

## Review notes

- **Respect:** festival and place-of-worship filters now stop bubbles from seeming to complain about anyone's festival. Murky-lake bubbles never show on festival lakes. Roja, Shirin, Simran and Anjali left the name list. Bonalu gained its dappu drummers and stated exclusions. Ganesh gained a covered float, following chapter 8's "never in detail". Ramzan's quiet daytime is limited to the bazaar area.
- **Advisor:** renamed Maina by default, because "Chukki" is Kannada. Her speaking rules now come in a clear order that allows chapter 1's budget warning and the tutorial. She has a separate HTML copy for menus, her art is placed in the Blender pipeline, she has equal festival openers and lighter, funnier lines, and she follows a rule that keeps the player genderless in Hindi.
- **Bubbles:** the catalogue is now a table with meanings, triggers and English twins. It covers every problem kind and adds joys for fixes, low taxes and your businesses, with Telugu and Dakhni words balanced across moods. An average rate was added to the burst cap, tutorial bubbles are scripted, and requests always show.
- **Vehicles:** a proposed scooter, buses only on real lines, a gentler auto minimum, queue pictures for jams, every owned vehicle counted, summer tankers, and transit that no longer tries to be both pure and jammed.
- **Buildability:** world-space smoothing, one zoom gate at 0.40 with a fade, baked skin tones and a look matrix, a 1× `movers` page, fixed-size bubbles, storage for the advisor's history, behaviour when paused and in photo mode, return-trip movement rules, and the capsule stress test and mini-spike first.
- **Not changed:** the owner's advocate thought walkers peak at about 9 points. In fact step 1's default zoom is about 0.45 to 0.54, so High's zoom of 1.5 gives about 18 points, as the draft said. Only Low's figure (12) was added. The advocate's tap-circle and card-portrait fixes were still adopted.
- **First loop:** every character system is now tagged first loop or later, and all five festival crowds ship together (after 1.0, in chapter 9's step 19).
- Brought in line with the owner's lean version 1.0 (decided 24 December 2026): festival crowds, still all five together, now come just after 1.0 in chapter 9's step 19, and city buses and their three bus bubbles move into 1.0 at Town tier (step 17). Recounted on 25 December 2026, 58 of the 60 bubble lines are in 1.0.

## Sources

Plan chapters: [01-gameplay-and-goals.md](01-gameplay-and-goals.md), [02-simulation-and-money.md](02-simulation-and-money.md), [03-the-look.md](03-the-look.md), [07-engine-and-tech.md](07-engine-and-tech.md), [08-the-hyderabad-layer.md](08-the-hyderabad-layer.md), and the owner's [decisions](../../decisions.md).

Research notes (not fact-checked):
- [../../research/topics/art-characters-and-crowds.md](../../research/topics/art-characters-and-crowds.md): pooled sprites, mirroring with flipX, SpriteGPULayer, an original mascot
- [../../research/topics/simulation.md](../../research/topics/simulation.md): numbers underneath, a few movers on top
- [../../research/topics/transport.md](../../research/topics/transport.md): left-hand lanes, the underground view, lines
- [../../research/topics/hyderabad.md](../../research/topics/hyderabad.md): festivals, words, daily life
- [../../research/games/rollercoaster-tycoon-classic.md](../../research/games/rollercoaster-tycoon-classic.md): thoughts from thresholds, no collisions, staggered updates
- [../../research/games/parkitect.md](../../research/games/parkitect.md): looks seeded from names
- [../../research/games/cities-skylines.md](../../research/games/cities-skylines.md): the disliked chatty feed
- [../../research/games/two-point-hospital-and-museum.md](../../research/games/two-point-hospital-and-museum.md): chunky big-headed people with cheap animations
- [../../research/games/pocket-city-2.md](../../research/games/pocket-city-2.md) and [../../research/games/mobile-city-builders.md](../../research/games/mobile-city-builders.md): phone-sized citizens and feedback

External sources: those linked in "Checked facts" above, chiefly the Phaser 4.2.1 source for SpriteGPULayer and Text, L&T Metro Rail Hyderabad, Telangana Tourism and Incredible India for Bonalu and Bathukamma, and the Rules of the Road Regulations 1989.
