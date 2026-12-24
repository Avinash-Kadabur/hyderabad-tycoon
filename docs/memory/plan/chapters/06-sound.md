# Chapter 6: Sound

> Part of the game plan, chapter 6 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by three critics and fact-checked against official sources. Status: draft for the owner to review. Its music sections were reworked the same day for the owner's two music decisions (section 12).

This chapter covers everything you hear: taps and building, the city around you, festivals, your businesses and the music. Who appears on screen belongs to chapter 4, the settings screen and tutorial to chapter 5, the code structure to chapter 7, and festival customs and sensitivities to chapter 8.

Words used below:
- **Ambience:** the background sound of a place. A **bed** is an ambience sound that loops (repeats without a gap). A **one-shot** is a short sound that plays once.
- **Sting:** a short burst of music, 1.5 to 5 seconds, for a big moment.
- **Sample:** a short recording, for example one note of a flute.
- **Voice:** one sound playing at one moment. **Bus:** a group of sounds with one volume knob. **Ducking:** turning one bus down for a moment.
- **Decode:** unpack a sound file into raw sound, which plays instantly but fills memory. **Stream:** play a long file bit by bit instead.
- **Audio sprite:** many short sounds in one file, like chapter 3's texture atlas.
- **dB (decibel):** a step in loudness. 3 dB is just noticeable, 6 dB is clearly softer, 10 dB sounds about half as loud. **LUFS** measures how loud a whole track seems (−16 is louder than −24), and **LU** is the same step used for it.
- **Bar line:** the start of the next group of beats. **Keherwa** is a common 8-beat rhythm and **dadra** a 6-beat one. **Teenmaar** is Telangana's fast festival drum beat, played on the dappu (a frame drum).

## 1. The plain picture

Before you build anything you hear wind over the plateau, the Musi lapping and a myna in a neem tree. You tap Start and the theme's first five notes play. You drag a road and each tile gives a soft wooden "tok", one note of the music's scale, so a road plays a little tune. Houses appear with a bubbly pop. On payday a coin drops into your gold pill; on a record month you also hear the blue pill's warm "chunk" and three rising clinks. Zoom in on your chai stall and the tea bubbles in its pan and glasses rattle in a wire carrier; zoom out and the city is a soft hum with birds. In June the first rain patters in behind distant thunder. In July, Bonalu drums roll down the procession streets.

Under it all is warm music with no singing, in five styles that take turns: Café (a bansuri flute over tabla), Folk (Telangana plucked strings and a dholak), Heritage (bowed and plucked classical strings), Modern (soft synths for the IT city) and Cosy (harp and soft strings). New styles join as your city grows, and you can pick one in Settings. It is calm enough for an hour of play and rests between pieces. Nothing sounds like an alarm, and nothing makes fun of a faith or a festival.

Five rules:
1. **Soft and short for what repeats;** bigger only for rare, earned moments.
2. **Musical:** every tap and build note sits in the current music's scale, so building feels like playing an instrument. A road-building game in the research does the same (not confirmed yet).
3. **The city's sound comes from its numbers** (how busy, jammed or wet), never one sound per car or person.
4. **Nothing is sound-only:** every sound that tells you something also shows on screen.
5. **Sound runs on real seconds.** A game day is only 2 seconds and a month 20 seconds at ×3, so every gap, cap and fade below is in real time, and fast-forward never speeds up a sound or the music.

## 2. The sound list

Priority runs from 5 (never dropped) to 1 (dropped first when too much plays). "Gap" is the shortest real-time wait before the same sound plays again.

### UI and feedback (Effects slider)

| Sound | When | Gap and limits | Priority | Length |
|---|---|---|---|---|
| Tap | A button | 60 ms | 2 | 0.05 s |
| Panel swish | A card or a colour map opens or closes | 150 ms | 1 | 0.15 s |
| Drag note | Each new tile in a build preview: up the scale, then back down | 60 ms | 2 | 0.1 s |
| Confirm | The tick | Once per tap | 3 | 0.2 s |
| Undo | Undo | Once per tap | 3 | 0.2 s |
| Bonk | Something can't be built | Once per drag | 3 | 0.2 s |
| Protected | The bulldozer or a zone touches a landmark or place of worship (chapter 5's gentle card): one soft, low wooden note in place of the bonk, never bell-like, the same for every site | Once per drag | 3 | 0.3 s |
| Poof | Bulldozing | 60 ms | 3 | 0.25 s |
| Spend rustle | Money leaves a wallet | Once per action | 2 | 0.15 s |
| Pop | A building on screen finishes (quieter when the city built it) | 400 ms; 6 per 10 s | 2 | 0.2 s |
| Level-up sparkle | A home upgrades on screen | 1 s | 2 | 0.4 s |
| Payday, everyday | Each payday: one coin into the gold pill, a low clunk for the blue pill | Once per payday | 3 | 0.25 s |
| Payday, big | The month beats the best of the last three, or a wallet passes a new round lakh or crore: the blue "chunk" and up to 3 rising clinks | At most once per 60 s | 4 | 1.2 s |
| Advisor card | A card from the advisor: a 3-note motif. A card inside the gap opens with the panel swish only; warnings of a city budget below zero or of the Great Rain always play it. With Tips Off, plain warning cards play the heads-up notes instead (chapter 9) | 45 s, except those two warnings | 3 | 0.6 s |
| Bubble blip | You tap a thought bubble | 2 s | 2 | 0.15 s |
| Request accepted | You accept a citizen's request: a small wordless cheer | Per request | 3 | 0.5 s |
| Heads-up | The fix card's top problem changes: two soft falling notes | Same problem at most once per 3 min | 4 | 0.8 s |
| Golconda clap | You tap Golconda's gate: one dry clap, then a soft, higher echo from the hilltop (chapter 8) | 1 s | 3 | 1.5 s |
| Photo shutter | Photo mode (feature 19) takes a picture; other UI sounds dim | Per photo | 3 | 0.2 s |
| Goal sting | A goal is done | Queued 2 s apart | 5 | 1.5 s |
| Business grows | Your business reaches its next look | Queued | 4 | 1 s |
| Welcome back | The "While you were away" card | Per card | 3 | 1.5 s |
| Landmark opens | Any landmark finishes, on its history chapter's tune; the same sting for every landmark | Queued | 5 | 3.5 s |
| Big sting | A net-worth rung, a new tier, a new transport line | Queued | 5 | 3 s |
| History chapter sting | A history chapter opens; its cards' music follows (section 3) | Queued | 5 | 4 s |
| City awards sting | The awards screen, every 5 game years | Queued | 5 | 5 s |

Saving is silent. Spending rustles and earning clinks, so your ear learns which way money moved (step 1 played its coin for spending).

### The world, by zoom (Ambience slider)

Phones open at a zoom of about 0.45 to 0.55, so the sound blends smoothly instead of switching at hard lines:
- **Far** (below 0.35, blending out by 0.5): the city as one sound.
- **Mid** (from 0.5): the district at the centre of the screen. This is what you hear at the default zoom: the city air fading, traffic or bazaar, birds, a horn now and then, and a clink from your nearest business every 15 seconds.
- **Near** (from 0.7 up to each quality's top zoom, 1.0 on Low and 1.5 on High): single buildings and vehicles, getting louder as you zoom in. It reaches full volume at the top zoom on both qualities, so Low players hear the chai stall too.

**Beds** (one loop each):

| Bed | Zoom | When | Length |
|---|---|---|---|
| Base: wind and a far hum that grows with population; by night crickets, plus frogs on monsoon nights | Far, mid | Always | 10 s loop |
| Traffic hum, with soft electric "peep" horns from autos and two-wheelers mixed in | Mid | Follows nearby traffic; from year 2, drops 30% city-wide in Sankranti month, like chapter 4's walkers and cars ("Everyone went to their village!"); year 1's Sankranti leaves it alone | 10 s loop |
| Busy bazaar: murmur with no clear words, a cycle bell, a handcart | Mid, near | Dense shops, the Charminar square | 10 s loop |
| Construction: hammers, a cement mixer | Mid, near | A build timer on screen | 8 s loop |
| Water: clean lakes lap, with birds and frogs; murky lakes are quieter; a dry lake bed in May has no lapping | Mid, near | Shore on screen | 8 s loop |
| Underground view: a muffled tunnel hum; surface beds dip 12 dB | Any | The separate underground view is open | 8 s loop |

**One-shots** (priority 1 or 2):

| Sound | Zoom | How often | Priority | Length |
|---|---|---|---|---|
| Birds: mynas, rock pigeons, parakeets, crows, a few sparrows, the black kite's whistle; a koel on March to June mornings | All; more near trees, lakes and lovely streets, fewer in dense tired ones | Day: 1 per 8 s, koel 1 per 40 s | 1 | 1–2 s |
| A rare old rubber-bulb "pom-pom" auto horn | Mid, near | 1 per 60 s | 1 | 0.4 s |
| Bus air brakes; a conductor's double whistle | Mid, near | Near stops; 1 per 20 s | 2 | 0.5 s |
| MMTS train horn and rattle | Near | A train on screen; 12 s gap | 2 | 3 s |
| Elevated Metro whoosh and our own two-note door tone (wooden, not bell-like) | Near | A train on screen; 12 s gap | 2 | 2–3 s |
| Tram: a soft two-tone hooter leaving a stop | Near | 10 s gap | 2 | 0.6 s |
| A distant jet passing overhead | Far, mid | Once the airport exists; 1 per 40–60 s | 2 | 4 s |
| Homes: a pressure-cooker whistle, children playing | Near | Day only; 1 per 30 s | 1 | 1–2 s |
| Parks: swings, children; a fountain in lovely parks | Near | Day; 1 per 15 s | 1 | 1–2 s |
| Cricket on empty lots: a bat's "tock" and a wordless cheer | Near | Day; 1 per 45 s | 1 | 1 s |
| School playground chatter | Near | Day only; quiet at night | 1 | 2 s |
| Factories: a low clank and hum, louder where pollution is high (low bass cut) | Mid, near | 1 per 10 s | 1 | 1–2 s |
| Pigeon wings and cooing on the Charminar square | Near | 1 per 12 s | 1 | 1.5 s |
| Boats: oars at the lake promenade's jetty | Near | 1 per 20 s | 1 | 1.5 s |
| Summer (February to May, chapter 1's hot season): a hot dry gust, desert-cooler hum near homes, a water tanker's engine and water pouring into a sump (no reversing beep) | Mid, near | 1 per 25 s | 1 | 2–3 s |
| Winter mornings (November to January): morning walkers' footsteps by the lake | Near | 1 per 30 s | 1 | 2 s |

Hospitals, police and fire stations make no sound of their own on purpose: no sirens anywhere. While paused, traffic, construction and business sounds fade out over 2 seconds, and wind, birds and water stay.

### Weather and events

Rain sound follows a **smoothed rain level**: the average of the last 5 game days (10 s at ×1), so it doesn't jump every 2-second game day. Chapter 2 spreads each month's rain over every day, so a little falls even in January. There is no rain bed below 1.2 mm a game day, so February to May and November to January stay dry. Drizzle plays from 1.2 mm, which covers all of year 1's monsoon at ×0.4 rain, rain from 4 mm (July to September), and the heavy-rain bed only in a heavy spell. Chapter 3's `weather.ts` should draw rain from the same level and thresholds, so you never hear rain you can't see. A **heavy spell** starts when a heavy-rain day arrives and lasts until its water has drained, but at least 15 real seconds.

| Event | What you hear | Limits | Priority | Length |
|---|---|---|---|---|
| Rain | A drizzle, rain or heavy-rain bed by the smoothed level; splashes as autos cross puddles | Splash 1 per 3 s | 1 | 10 s loop |
| The monsoon starts | The first rainy day of June: far thunder, rain fading in over 4 s, a "first rain" sting | Once a year | 4 | 3 s |
| Thunder | A low, soft rumble, never a sharp crack | Up to 3 per heavy spell, at least 6 s apart; never over a sting | 2 | 3–6 s |
| A street waterlogs or floods | A water swish at the street | 1 per 2 s | 2 | 1 s |
| The Great Rain | The whole August month chapter 8 scripts (the advisor's two warnings come first, with the advisor motif): heavier rain and deeper rumbles, up to 6 in the month, under the gentle monsoon music. At the month's end, a soft "sun returns" phrase of 2 or 3 notes on plucks and birds, quieter than the goal sting and without drums. History chapter 3's star sting plays separately, only if it is earned | Once per city | 4 | 60 s; phrase 2 s |
| A fire (from Town tier) | A soft crackle near the building and the heads-up notes; no alarm. Chapter 4 draws no fire engine, so there is no vehicle sound | 1 per 5 s | 3 | 1–2 s |
| A small day (Diwali, Christmas, Independence Day, Eid ul-Fitr greetings and the rest) | One two-note wooden, marimba-like tone, the same for every small day and never bell-like | Per card | 3 | 2 s |
| New Year fireworks over the cable bridge | Soft, distant pops, never loud crackers | 1 per 2 s, for 10 s | 1 | 0.5 s |

### Festivals (chapter 8's sound sets)

Every festival month from Village tier, featured or not, gets the same: a 3-second sting at the month's start, its 50-second piece, one bed and three or four one-shots. Year 1 stays calm, as chapter 8 asks: in its January only the Sankranti welcome plays, as wind and fluttering kites under the first piece of music, with no sting and no festival piece.

**Where festival sound comes from.** Each bed plays from the venue's square, street or ground (chapter 8's venues, or its busiest-street fallback), always at least 3 tiles from any place of worship. Chapter 8's reviewers should confirm this reads as respect, not as silencing, where a festival's venue is a place of worship or beside one (Bonalu at the Ujjaini Mahankali Temple; Ramzan nights in Charminar's square, near the Mecca Masjid). When one festival runs, a faint copy also plays city-wide. When two share a month (Ramzan nights with another), the city-wide copies are off and each set plays only at its own venue, so drums and the night bazaar never pile up.

| Festival | Bed (8 s loop) | One-shots (0.3–1.5 s, each at most 1 per 4 s) | Sting and piece colour | Piece tempo |
|---|---|---|---|---|
| Sankranti | Wind gusts, fluttering paper | A kite's flap, string running through fingers, a wordless rooftop cheer | Bansuri and a wind swirl | 92–100 |
| Bonalu | Procession drums, a crowd | A drum roll, a crowd swell, a short reed phrase (only if the reviewers agree) | Dappu-like drums in a teenmaar beat | 100–116 |
| Ganesh immersion | Big drum groups, a crowd | A drum break, cheers, small cymbals (reviewers check) | Drum groups | 104–120 |
| Bathukamma | Clapping in circles with a soft, wordless original tune; lake water | Claps ending a round, laughter, flowers settling on water | Claps and a soft pluck | 84–96 |
| Ramzan nights | After sunset: bazaar murmur, wood fires crackling under the haleem bhattis, slow thick bubbling. By day only a faint murmur, matching chapter 4's quiet venue and chapter 8's calm streets | The ghotna's thump (the long wooden haleem paddle), clinking bangles, a tray of chai glasses, a kebab sizzling at one stall | Soft tabla and harmonium | 76–84 |

One change from chapter 8's table: it lists "sizzling" for Ramzan nights, but haleem doesn't sizzle. It cooks slowly over wood fires. So the sizzle moves to one kebab stall, and the bhattis crackle and bubble. Chapter 8's next revision should say the same.

All festival beds and one-shots are priority 1. The five sets are equal in count, length and loudness, but each sounds like its own festival.

### Your businesses

Near zoom: the 2 businesses nearest the screen centre play one-shots (no beds, to save voices). Mid zoom: one soft clink every 15 seconds from your nearest business.

| Business | What you hear | How often | Priority | Length |
|---|---|---|---|---|
| Chai stall | Tea boiling in an open pan, the strainer tapped on the rim, glasses rattling in a wire carrier | 1 per 5 s | 1 | 0.5–1 s |
| Irani café | A kettle, cup and saucer on marble, a ceiling fan | 1 per 6 s | 1 | 1 s |
| Tiffin centre | Water hissing on a hot dosa pan | 1 per 8 s | 1 | 1 s |
| Biryani restaurant | The dough seal on the pot cracking, the lid, a ladle | 1 per 10 s | 1 | 1.5 s |
| Cinema hall | Muffled original film-style music with distant soft whistles and cheers at evening shows | 1 per 20 s | 1 | 2 s |
| Hotel, mall, tech park | A lobby fountain; an escalator hum; air-conditioning | 1 per 10 s | 1 | 2 s |
| Film studio | A clapperboard, then a pitched "action!" blip | 1 per 20 s | 1 | 1 s |
| Your bus, tram or Metro company; your airport stake | Fares clinking into your Tijori at payday, inside the payday sound | Once per payday | 3 | 0.3 s |

### Where this touches chapters 4 and 5

- **Chapter 4:** this chapter decides that the advisor never speaks words and gets a 3-note motif, and that citizens get pitched blips, never words. Chapter 4 decides the advisor's looks and name, and how many citizens, crowds and vehicles appear; this chapter sounds them from counts.
- **Chapter 5:** this chapter decides that the Start tap unlocks sound and plays the theme's first phrase, that tutorial arrows use the normal tap and drag sounds, and what the Music style setting offers (section 3). Chapter 5 decides the tutorial's pacing, the settings screen's layout, the iPhone silent hint's look, and haptics (phone vibration).

### For the builder

- Each row is a cue in `src/audio/cues.ts`: `{ id, soundIds, bus, priority, minGapMs, maxPer10s?, zoom?, when? }`, played with `audio.cue('build.pop', { tile })`. All times are real milliseconds from the audio clock. `cues.ts` keeps this chapter's ids, and chapter 5's proposed feedback names map onto them: `ui.tool` → Tap; `ui.cancel` → Panel swish; `ghost.step` → Drag note; `build.confirm` → Confirm (with Spend rustle); `build.done` → `build.pop`; `ui.undo` → Undo; `money.payday` → `payday.everyday` or `payday.big`; `goal.done` → `sting.goal`; `ui.refuse` → Bonk; `ui.protected` → Protected; `fix.new` → `ui.headsUp`.
- **Events to cues.** The host drains chapter 7's events once per frame. Existing events:

| Event | Cue |
|---|---|
| `payday { report }` | `payday.everyday` or `payday.big`; fare clinks |
| `buildDone { i }` | `build.pop` if on screen; `landmark.open` if the tile is a landmark |
| `unlock { id }` | `sting.big` for tiers and rungs, `sting.chapter` for history chapters (proposed id prefixes `tier.` and `rung.`; history chapters follow chapter 8's form, such as `hc1`, and chapter 7 fixes the final format) |
| `goalDone { id }` | `sting.goal` |
| `lineOpened { id }` | `sting.big` |
| `calendarStarted` | The music starts |
| `monthStarted` | Read `Readonly<State>` for festivals, small days, the season and Sankranti's quiet roads |
| `problem { kind }` | `ui.headsUp` when the fix card's top changes |
| `flood { blocks }` | `water.swish` at those blocks |

- **Proposed new events for chapter 7:** `levelUp { i }`, `businessGrew { id }`, `weather { mm, heavy }` (once a game day), `fire { i }`, `greatRain { phase: 'start' | 'end' }` and `awards`. Chapter 7's event list now includes them.
- `src/audio/ambience.ts` runs 4 times a second. It reads the zoom, a 9×9-tile window of the sim maps at the screen centre, and chapter 4's on-screen report (every 0.5 s: walkers, vehicles, jammed tiles and crowds, which is where `jammedShareOnScreen` comes from). It eases bed volumes with `setTargetAtTime(v, now, 0.8)`, but only when the target moves by more than 0.5 dB, calling `cancelScheduledValues(now)` first, so hours of play don't pile up scheduled changes. In photo mode (chapter 5), the beds follow the picked time of day and rain.
- **Zoom weights:** `far = 1 − smoothstep(0.35, 0.5, z)`, `mid = 1 − far`, `near = smoothstep(0.7, MAX_ZOOM[quality], z)`. These constants live in one file and are tested against `MIN_ZOOM` (0.3, or 0.4 after chapter 3's raise), the default zoom and both `MAX_ZOOM` values.
- **Near emitters:** gain = `(1 − d / r)² × near`, where `d` is the on-screen distance from the centre and `r` is 0.6 × the screen diagonal. Distance is measured on screen, not on the map: the research notes report a theme-park team found map distance misleads under a near-overhead camera (not confirmed yet). Horn rate: `lerp(1/20, 1/12, jammedShareOnScreen)` per second.
- **Bed order** when there are more beds than voices: 1 weather, 2 festival, 3 base, 4 the loudest district bed (bazaar, traffic, water or construction), 5 underground. The base bed's day and night versions crossfade over 4 s and count as one voice. On Low, the rain bed stands in for the base bed. A dropped bed fades out over 1 s and is never cut. A Vitest case covers the worst moment: a rainy Bonalu night in July, near zoom, on Low.
- **Places of worship:** within 3 tiles, every bed (festival beds too) dips 4 dB and bird one-shots come 1.5 times as often. This is the same for all five sites.
- **Day and night** follow chapter 4's pure `hourOf()` in `src/render/hour.ts`. The same hour drives the walkers and, through chapter 3's `dayCurve` (which returns a tint, not a light level), the picture. Night runs from 10 p.m. to 6 a.m., chapter 4's night band and about a third of a normal month, and each switch holds for at least 10 real seconds. No written chapter sets how long a visible day lasts. Chapter 4's `hourOf` assumes one day of light per game month (60 s at ×1), with a longer evening in festival months, and chapter 3 may change that. The rules above work for any length.

## 3. Music

The music comes in **five styles** that take turns: **Café, Folk, Heritage, Modern and Cosy**. Each has its own lead instruments, scale, speed and rhythm, so you can tell them apart within a few seconds. You hear one piece, then a quiet rest with only the city, then a piece in another style. New styles join as your city grows, and you can pick a single style in Settings.

Every style is instrumental (no singing), secular and original. Claude writes each piece as notes in a text file, and the game plays them with CC0 recordings of real instruments and with sounds made in code (decision 1, section 12). No AI tool makes any sound. You approve every piece by ear before it ships (section 11).

Music words used below:
- **Style:** one of the five types of music. **Piece:** one tune in a style, 2 to 3 minutes long.
- **Scale:** the set of notes a tune uses. **Raga:** a set of notes and phrases that gives Indian music its mood. Like a scale, a raga belongs to everyone; it is not a tune.
- **Hindustani** music is north India's classical tradition and **Carnatic** music is south India's. Many ragas have a name in each.
- **Sa:** the home note of an Indian scale, like "do". The others are Re, Ga, Ma, Pa, Dha and Ni. A "flat" or "raised" note sits a half step lower or higher.
- **Taal:** a repeating rhythm cycle, counted in beats, such as keherwa (8) and dadra (6).
- **Hum:** a soft, held sound under the tune. A **drone** is a hum on one or two notes. A **pad** is a soft, held chord made in code.
- **Chord:** several notes played together; an **arpeggio** plays them one after another. Indian music mostly has no chords, so three styles are a tune over a hum, and two use chords.
- **Slide** and **gamaka:** a glide from one note to the next, and a quick shake on a note. Both make an instrument sound Indian rather than like a piano.
- **Arrangement:** the same piece played another way, for example at night.

### The five styles

| Style (the name you see) | Mood | Instruments | Scale or raga | Tempo and rhythm |
|---|---|---|---|---|
| **Café**: the light Hyderabadi flavour | Warm and chatty, like a quiet afternoon over chai | The bansuri flute sings the tune over a harmonium-like hum; tabla keeps the beat; kinnera-like plucks add small ornaments | Raga Khamaj: the major scale, with Ni natural going up and flat coming down | 78–90 beats a minute; keherwa (8) and dadra (6) |
| **Folk**: Deccani and Telangana folk | Bright, outdoor and proud | Kinnera-like plucks call and the bansuri answers; a dholak groove with the lilt of Hyderabad's wedding dholak songs; dappu-like drum accents, mixed low | Mohanam: the five notes Sa Re Ga Pa Dha, in short, repeated phrases | 88–98, always below Bonalu's and Ganesh immersion's pieces (from 100); a bouncy 6 and a steady 8 |
| **Heritage**: classical-inspired | Graceful and thoughtful, like a palace courtyard | A bowed line (like a sarangi, or like the Carnatic violin) or veena-like plucks lead over a soft tanpura-like drone; sitar-like ornaments; gentle tabla | Raga Yaman (raised Ma) and raga Kafi (flat Ga and Ni) | 60–70; Hindustani rupak (7) or a medium-slow teentaal (16); an 8-beat Carnatic feel in the Carnatic-leaning piece |
| **Modern**: the IT city | Bright and glassy, like city lights from a Metro window | Soft pads, electric-piano-like keys and synth arpeggios, all made in code; a soft kick and shaker under tabla; one short veena-like motif in each piece, so the IT city is still Hyderabad | The major scale, over soft seventh chords (four-note chords with a mellow sound) | 92–100; a steady 8 with a keherwa feel |
| **Cosy**: mostly neutral | Soft, homely and unhurried | Harp-like and marimba-like tunes (a marimba has wooden bars; ours is made in code) over soft strings and a pad; a soft shaker and almost no drums | The major scale, with simple three-note chords | 70–80; a gentle 4 or a lilting 3 |

Players see only the one-word names. Settings adds a short line about each style's instruments (chapter 5), never a community or a region.

**Why these five.** Decision 2 offered three flavours, and each became a style: Café, Folk and Cosy. Two more earn their place. Heritage gives the history chapters and landmarks a dignified sound of their own, with Hindustani and Carnatic colours side by side. Modern lets the music grow up with the city late in the game. Styles cost little memory, because only one style's instruments are unpacked at a time (section 8). The real cost is composing and listening time, so the styles arrive in batches (section 11).

**What keeps them apart.** Any two styles differ in at least three of these five things:

| Style | Leads | Scale | Tempo | Rhythm | Texture |
|---|---|---|---|---|---|
| Café | Bansuri | Khamaj | 78–90 | Tabla, keherwa and dadra | A tune over a hum |
| Folk | Kinnera-like calls, bansuri answers | Mohanam | 88–98 | Dholak groove, dappu-like accents | A tune over a re-plucked low note |
| Heritage | Bowed line or veena-like plucks | Yaman, Kafi | 60–70 | Gentle tabla in 7, 16 or 8 | A tune over a drone |
| Modern | Electric-piano-like keys, synths | Major | 92–100 | Soft kick, shaker, tabla | Seventh chords with a beat |
| Cosy | Harp-like, marimba-like | Major | 70–80 | Almost none | Plain chords, no beat |

Café and Folk share the bansuri and the kinnera-like pluck but swap their jobs: in Café the flute leads and the plucks decorate; in Folk the plucks lead and the flute only answers. Heritage is the only style with a bowed lead and the only one in 7 or 16 beats. Modern and Cosy share the major scale, but Modern has seventh chords, synths and a beat, and Cosy has harp, wood, strings and almost no drums.

**Care for each style** (with section 5). The reviewers check each rule before a piece ships.
- **Café** has one Telangana colour (the kinnera-like ornaments) and one Hyderabadi colour (tabla, and a harmonium-like hum phrased like the city's light ghazal, without voice). Harmonium and tabla are also qawwali's instruments, so in Café the harmonium never plays a lead line or an answer, there is no dholak, no handclaps and no ending that builds and speeds up, and the bansuri always carries the tune. The reviewers listen to every Café piece for anything like qawwali. The Ramzan nights piece (section 2) keeps the same guard.
- **Folk** presents the kinnera and the dappu as proud Telangana art, never as noise or a joke. The kinnera is a ballad instrument played mostly by Dalit communities, the Dakkali and the Madigas, and by the Chenchu tribe. The dappu is the Madiga community's drum: long stigmatised and tied to duties such as funerals, now a symbol of pride, and also central to the Telangana statehood and Madiga reservation movements. So Folk's patterns are celebratory ones the reviewers approve, never funeral or rally patterns. Its dappu-like strokes are sparse accents and the dholak carries the groove. It never uses a 3+3+2 grouping (a common guess at the teenmaar's pattern, not confirmed yet), and it stays below the tempos of Bonalu's and Ganesh immersion's pieces (from 100), so the teenmaar stays with them. The reviewers compare each stroke pattern with real teenmaar recordings.
- **Folk's Dakhni colour** comes from Dholak ke Geet, the women's wedding dholak songs sung in Dakhni: only their lilting groove, never a song. That genre is said to have grown from Sufi grinding-stone songs (chakki-nama), so the reviewers pick wedding patterns only.
- **Folk never quotes,** even loosely: Bathukamma or Bonalu songs or their refrains, which are sung in worship; Oggu katha's drum patterns or stories; Burra katha's well-known "tandana" chorus; or any song of the statehood movement or of rallies. Telangana's statehood movement made wide use of folk songs, so many folk tunes now carry politics. Every Folk score names these on its near-tunes list (section 11).
- **Heritage** uses ragas as scales and moods for our own tunes, never a known composition. Each Heritage score follows its raga's characteristic phrases, which the reviewers confirm, so a listener hears Yaman and not just a Western scale. One piece leans Hindustani (Yaman, the bowed line phrased like a sarangi, rupak) and one leans Carnatic (Kharaharapriya, Kafi's Carnatic twin, on veena-like plucks with gamakas, in an 8-beat feel). Kafi is also the raga of Holi's hori songs and shares its name with the Sufi kafi, so the reviewers listen for both. The sitar-like plucks are only ornaments, with a bridge buzz, and the drone stays quiet, so Heritage never turns into "exotic India" wallpaper.
- **Modern and Cosy** need only the likeness check (section 11). Modern stays warm, never cold or tense.
- **Every piece's near-tunes list names India's national anthem and national song,** so no piece comes near either. The best-known version of the national song is in raga Desh, a close cousin of Khamaj, so Café's pieces take extra care.

### The instruments

Our instruments are "-like" because many are made in code or retuned from other samples.

| Instrument | Why it fits | Used in | Reviewers check |
|---|---|---|---|
| Tabla | The gentle everyday beat of light and classical music | Café, Heritage, Modern; the core bank, so stings and story music can use it; Ramzan nights | |
| Dholak | Folk and wedding songs | Folk, with the wedding-song lilt | Wedding patterns only |
| Dappu-like frame drum, teenmaar beat | Telangana's drum, played at Bonalu and Ganesh processions | Folk (sparse accents, never the teenmaar); Bonalu, Ganesh immersion; the City awards sting | Its community history (above) |
| Marfa-like drums | Hyderabad's Afro-Arab drumming, from the Siddi and Hadhrami (Chaush) communities: pot-shaped kettledrums (handi) with a daff frame drum, heard at weddings and Ganesh processions | The City awards sting only, mixed with dappu-like drums and tabla, so the awards belong to no single community | Yes |
| Kinnera-like plucks (made in code) | A Telangana ballad instrument of bamboo and gourds, with 7 to 13 frets, called "steps" | Folk's lead, Café's ornaments, history chapter 1 | Its community history (above) |
| Veena-like plucks with gamakas (made in code) | The veena, Carnatic music's plucked string, brings south India's classical voice | Heritage, Modern's motif, history chapters 1 and 5 | |
| Sitar-like plucks (made in code, with a bridge buzz) | Hindustani music's plucked string | Heritage's ornaments, history chapter 1 | Used sparingly |
| Bowed line (VSCO 2 CE's solo violin, retuned) | Close to a singing voice, so it carries a tune without words; phrased like a sarangi in one piece and like the Carnatic violin in another | Heritage, history chapter 2 | |
| Tanpura-like drone (made in code) | The quiet, buzzing hum under classical music (a tanpura is a plucked drone instrument) | Heritage only | Never wallpaper |
| Bansuri flute | Open air: lakes, kites, mornings | Café's lead, Folk's answers, Sankranti, history chapter 4 | |
| Harmonium-like reeds | Homely; the city's light ghazal | Café's hum, Ramzan nights | Never qawwali-like |
| A nadaswaram- or shehnai-like reed (Telugu "sannai"; local name not confirmed yet) | Festive brightness, but strongly tied to temple and wedding music | At most a short phrase in Bonalu; no style uses it | Yes |
| Harp-like and jalatarangam-like plucks (tuned water bowls, made in code) | Sound like rain; a stormy city builder uses harp for rain | Cosy, every style's monsoon arrangement, history chapter 3, stings | Never bell-like |
| Soft strings (VSCO 2 CE's string sections) | Warm and neutral | Cosy, history chapter 3 | |
| Marimba-like tones (made in code) | Wooden and friendly | Cosy | Never bell-like |
| Pads, electric-piano-like keys, synth plucks, a soft kick and shaker (all made in code) | The glass and lights of the IT city | Modern, history chapter 5 | |

We avoid "exotic India" drone wallpaper, snake-charmer pipes, "Arabian" scales for the Old City or Ramzan nights, and film songs, which are copyrighted. No style is devotional music used as background: no bhajan, qawwali or hymn patterns, and the reviewers flag any phrase that sounds like worship. The credits screen thanks Telangana's kinnera and dappu traditions, in words the reviewers approve.

### Where each style plays

**The Mix is the default.** Styles join as the city grows, and a style that joins never leaves:

| Style | Joins the Mix | About when |
|---|---|---|
| Café and Cosy | From the start | The first minute |
| Heritage and Folk, together | When history chapter 1 opens | About 10 minutes in |
| Modern | When history chapter 5 opens, at Big City tier | After about 8 hours of play |

So the 10-minute tutorial stays calm. Telugu folk and the classical court sound arrive together, so neither comes first, and Folk never becomes "the village music". Folk's first pieces sit at the calm end of its tempo range. Most of the time you'll hear four styles: Modern arrives late, as a reward, and you can pick it in Settings any time. In free-build mode, every style in the game is in the Mix from the start.

When a style joins, its first piece plays next. As that piece starts (never during story cards or the tutorial), a toast names it once: "New music: Folk". Only the first such toast adds "You can pick a style in Settings" (chapter 5).

**Taking turns.** After each piece and its rest, the next piece comes from another style. Every style in the Mix plays once per round, in a shuffled order, and never twice in a row. Within a style, no piece repeats until all of that style's pieces have played. In the first ten minutes, with two styles of two pieces each, a piece comes back every fourth piece (about 12 minutes). With four styles, a piece comes back on average every 8 pieces (about 25 minutes), and at least 4 others always come between.

**Story moments steer the turn.** After a history chapter's story cards, the next piece comes from that chapter's style, unless that style has just played:

| History chapter | Its theme, on the city-story tune | Style |
|---|---|---|
| 1. The city on the Musi | Veena-, kinnera- and sitar-like plucks together, for the Qutb Shahi city | Heritage, which joins here with Folk |
| 2. Pearls and palaces | The bowed line with a light European lilt, for the Nizams' palaces and their clocks | Heritage |
| 3. After the Great Rain | Harp- and jalatarangam-like rain over soft strings | Cosy |
| 4. A new chapter | A light swing on bansuri and tabla, for the years of Irani cafés and single-screen cinemas, checked extra carefully against film songs | Café |
| 5. Cyberabad | Soft synths and tabla, with the veena-like motif | Modern, which joins here |

Folk gets no history chapter on purpose, so it is never tied to the 1948 or 2014 cards or to the statehood movement; it gets its fair share through the turns. If a chapter's style isn't in the game yet, its cards play the shared neutral card music instead.

**Not by district or time of day.** The camera moves all the time, so music tied to the centre of the screen would keep jumping, and an "Old City style" next to an "IT style" could read as the old city against the new one, which chapter 8 warns against. This chapter assumes a day of light lasts one game month (60 seconds; chapter 9 settles it, section 2), shorter than any piece, so the time of day changes only the arrangement, never the style.

**Picking a style in Settings:** **Mix** (the default), Café, Folk, Heritage, Modern or Cosy. A picked style plays on its own, even before it would join the Mix; festival pieces, story music and stings still play. Only styles in this version of the game can be picked, and the others show as "coming in a later update" (chapter 7). A change is heard in about 4 seconds: the current piece fades out over 1.5 seconds, and after a 2-second rest the new style starts.

**Your first hour, by ear.** Start: the theme's five notes on soft plucks. Minute 1, as the first homes stand: "Ek Pauna" in Café, the bansuri over a harmonium-like hum, with no drums yet. Minute 4: "Hallu Hallu" in Cosy, harp over soft strings. Minute 7: June's first drizzle, and rain-like harp plucks join the music. Minute 10: ₹1 lakh, the history chapter sting and three cards on veena-, kinnera- and sitar-like plucks, then Heritage's "Palace courtyard", a slow bowed line over a drone. Minute 13: Folk's "Terrace breeze", kinnera-like calls answered by the bansuri. Minute 15: Village tier, and every style's rhythm joins. Minute 17: Ramzan nights, the first festival piece you hear and the calmest, on soft tabla and harmonium-like reeds. Minute 19: Bonalu, whose own drums take over for its month.

### The pieces

Each style arrives with two pieces, and a third comes later.

| Piece | How many | Length | Minutes |
|---|---|---|---|
| Café: "Ek Pauna" (one Irani chai, as the café order goes), "Do Biscoot" (two biscuits), later "Bazaar walk" | 3 | 2–3 min | about 7.5 |
| Cosy: "Hallu Hallu" ("slowly"), "Lake breeze", later "Paper boats" | 3 | 2–3 min | about 7.5 |
| Folk: "Terrace breeze" (a title no festival owns; the reviewers may pick another), "Lane cricket", later "Boulder hills" | 3 | 2–2.5 min | about 7 |
| Heritage: "Palace courtyard", "Stone arches", later "Pearl evening" | 3 | 2.5–3 min | about 8 |
| Modern: "Glass towers", "Metro lights", later "Cable bridge" | 3 | 2–2.5 min | about 7 |
| Main theme on a 5-note "city story" tune, in no style (its first phrase plays at Start) | 1 | 60 s | 1 |
| Festival pieces, original and secular, each in two 25-second halves, in no style | 5 | 50 s | about 4 |
| History chapter themes on the city-story tune, each in its chapter's style | 5 | 30 s | 2.5 |
| The shared neutral card music, in no style | 1 | 30 s | 0.5 |
| Stings: goal, big, chapter, landmark, awards, welcome back, business grows, first rain, sun returns, and 5 festival stings | 14 | 1.5–5 s | about 0.8 |

About 46 minutes are written in all: about 37 in the styles and 9 shared. Each piece has day, night and monsoon arrangements in one score, so you hear about 100 minutes of different-sounding music. Titles use words chapter 8 has confirmed, with the English meaning shown, or plain English.

**How the shared music relates to the styles.**
- **The main theme** belongs to no style. It uses the core instruments every style shares (harp-like notes and tabla, section 8) and code-made plucks and pads. Its first phrase plays at Start, and the whole theme plays under the City awards screen and the credits. Each style's first piece quotes the city-story tune once, so the five styles still sound like one city.
- **Festival pieces** belong to no style and are the same whatever you picked, because a festival belongs to the whole city. They keep their own instruments and tempos (section 2's festival table), and their instrument notes travel in each festival's own sound set (section 8).
- **History chapter themes** play in their chapter's style (the table above), always on the city-story tune. Each opens with an 8-second introduction on the core instruments and live sounds while the style's instruments are unpacked (section 8).
- **The neutral card music and the stings** use only the core instruments, so they fit every style. Two kinds of sting bring their own small sets: each festival's sting uses its festival's set, like its piece (section 2's festival table), and the City awards sting adds marfa- and dappu-like strokes (section 8).

**Each story card picks its music,** so a lively theme never plays under a hard moment:

| Card | Music |
|---|---|
| All three cards of history chapter 1; City of pearls; Planning for water; Lights, camera; Cyberabad; Trains and lights | The chapter's theme, in its style |
| The twin cities; The tamarind tree; Landmarks for everyone (cards naming places of worship or a rescue) | Calm: the theme's hum and melody only, no rhythm |
| New rulers (1687); Joining India (1948); A new state (2014) | Neutral: one shared slow hum and plucks, the same for each |
| The Great Rain ("many lives and homes were lost") | No music, only soft rain |

No card ever gets an anthem, a patriotic song or marching drums.

### How the music follows the game

- **Silence first:** until the calendar starts (the first home stands), you hear only the land. The one exception is the theme's first phrase at the Start tap. Then, in the Mix, "Ek Pauna" fades in: it is the first piece of every new city. With a picked style, that style's least recently heard piece starts instead.
- **Coming back:** **Play** on the "While you were away" card plays the welcome-back sting. After a 10-second rest, the turns carry on where you left off, because the game remembers your last 16 pieces.
- **It grows with the city:** every piece has four layers. A Mohalla hears two (hum and melody), Village adds rhythm, and Town and above get all four, in every style. A snowbound city builder also starts sparse and fills out as you progress (not confirmed yet).

| Style | Hum | Melody | Rhythm | Sparkle |
|---|---|---|---|---|
| Café | Harmonium-like, on Sa and Pa | Bansuri | Tabla | Kinnera-like ornaments |
| Folk | A low kinnera-like Sa, plucked again each bar | Kinnera-like calls, bansuri answers | Dholak, dappu-like accents | Bansuri trills |
| Heritage | Tanpura-like drone | Bowed line or veena-like plucks | Gentle tabla | Sitar-like ornaments |
| Modern | Pads | Electric-piano-like keys | Soft kick, shaker, tabla | Synth arpeggios, the veena-like motif |
| Cosy | Soft strings, pad | Harp-like, marimba-like | Soft shaker, harp bass | Marimba-like arpeggios |

- **It rests:** 20 to 60 seconds of ambience after each piece. A small island builder was criticised for being "effectively one song" (not confirmed yet); the turns and the no-repeat rule prevent that.
- **Night and monsoon** are arrangements in every style, not new pieces. Night drops the rhythm, softens the melody and raises the hum. A monsoon change waits for the next section of the piece (every 20 to 40 seconds). A night change waits only for the next phrase, because a night lasts about 20 seconds at ×1 (chapter 9), and at ×2 and ×3 the piece keeps its day version. Both crossfade over 3 seconds, so a piece changes only a few times; a piece that starts at night at ×1 plays 10% slower. In monsoon months (June to October), rain-like harp and jalatarangam plucks take the sparkle's place at every tier, so the monsoon sounds alike in all five styles.
- **Heavy spells** bring the monsoon arrangement with a soft pulse, never tense music, because floods come often. A snowbound city builder re-scored its frequent storm music at lower intensity for the same reason (not confirmed yet).
- **Paused:** in every style, the music drops 6 dB and loses its rhythm, so the game breathes while you plan. Fast-forward keeps the calm tempo.
- **Tap notes and stings stay in key.** Both use the same five notes, Sa Re Ga Pa Dha (Mohanam's notes), which lie inside every style's scale except Kafi. In a Kafi piece, Ma takes Ga's place, so a celebration never clashes or sounds sad. Drag notes climb these notes, so a road plays a little tune in every style. A sting plays on the next beat if one is due within a quarter of a second, and ducks the music by 8 dB and the ambience by 4 dB. During a rest, the last piece's key stays, and before the first piece the theme's key is used.
- **Festival month:** the sting plays at the month's start, and the festival piece replaces whatever style is playing at the next bar, with a 3-second crossfade. It fades out at the month's end; at ×2 or ×3 it may run up to 10 extra seconds to finish its phrase. When two festivals share a month, each plays its first half (25 s), in an order that alternates every year, and a test checks that both get equal time. After the festival month (or two, as in September and October), the replaced piece picks up from the start of the section it was in, with a 3-second fade-in. A festival piece never uses up a style's turn. In year 1, only the Sankranti welcome plays, as wind and kites under the current piece.
- **Story cards:** the history chapter sting plays while the current piece fades out, then each card plays its music in the chapter's style. After the cards, that style plays next.
- **City awards and the year's end:** the awards sting, then the main theme under the awards screen, fading out when it closes. The December year-end card has no music of its own; the current piece carries on.

### If a style doesn't pass your ear

You keep, change or drop each style in the sound test (section 11), so the plan works with any three or more:
- At least three styles must pass. If fewer do, Claude writes new sketches (a reworked style, or another clearly different one) until three pass, and the rest of the music work waits.
- The two passing styles that come first in this order play from the start: Café, Cosy, Folk, Heritage, Modern. The others keep their join points, and the first build uses the two start styles.
- If Café is dropped, a new city opens with the first piece of the first start style.
- A dropped style's history chapter themes are rewritten for Cosy, for Café if Cosy is gone, or for Heritage if both are (Folk never gets a history chapter).

### For the builder

- **Styles:** `src/audio/music/styles.ts` defines `type MusicStyle = 'cafe' | 'folk' | 'heritage' | 'modern' | 'cosy'` (`cosy`, not `calm`, because `calm` is already a story-card music mode) and one `StyleDef { id, nameKey, blurbKey, bank, joinsAt: 'start' | { chapter: 'hc1' | 'hc5' }, homeSa, bpm: [min, max] }` per style. `ALL_STYLES` lists the styles the owner kept, in the start order above, and `startStyles(built)` returns its first two built entries, which join at the start whatever their `joinsAt`. Home Sa: Café D, Folk G, Heritage C, Modern A, Cosy F; a piece may sit a fourth or a fifth away. `chapterStyle = { hc1: 'heritage', hc2: 'heritage', hc3: 'cosy', hc4: 'cafe', hc5: 'modern' }`; a dropped style resolves to `cosy`, then `cafe`, then `heritage`. `BUILT_STYLES`, from chapter 7's `src/data/flags.ts`, lists the styles whose pieces are in this build.
- **Scale names:** Mohanam is Bhupali in Hindustani music; Yaman is Kalyani in Carnatic music; Kafi's scale is Kharaharapriya; Khamaj's family is Harikambhoji; the major scale is Bilawal or Shankarabharanam. A scale is a list of steps from Sa; Khamaj has `ascend` and `descend` versions (Ni natural going up, flat coming down). The tanpura-like drone sits on Sa and Pa, or on Sa and Ni in a Yaman piece.
- **Scores** are TypeScript files, `src/audio/music/scores/<style>/<id>.ts`, with `shared/` for the theme, the card music and the stings, and `festival/` for the festival pieces: `Score { id, style, titleKey, bpm, beatsPerBar, groups?, key, scale, layers: { hum, melody, rhythm, sparkle }, sections, form, arrangements: { night, monsoon }, intro?, intent: { mood, lean?, phrases?, nearTunes } }`. `style` (a `MusicStyle`, `'shared'` or `'festival'`) is how a score names its type, and it must match its folder. `groups` splits long cycles, such as rupak `[3, 2, 2]` and teentaal `[4, 4, 4, 4]`, so a change waits only for the next group; rupak's first beat is its "empty" (khali) beat, so its tabla pattern starts soft. `intro` marks a theme's first 8 seconds, which may use only core and live instruments. `intent.phrases` holds a raga's characteristic phrases, confirmed by the reviewers. `intent.nearTunes` lists the well-known tunes Claude steered away from: always the national anthem and national song; for Folk, the worship, Oggu katha, Burra katha and movement songs above; for kinnera pieces, the Telugu film title song played by Darshanam Mogulaiah, the kinnera's best-known living player, who calls himself the last player of the 12-step kinnera. No piece imitates his recordings.
- A melody is a text line such as `"d4:2 e4 f#4~a4:3 . | b4 a4^ f#4:4"` (note:beats; `.` a rest; `~` a slide; `^` a gamaka shake). Rhythm lines name each drum's strokes: tabla `dha`, `dhin`, `na`, `tin`, `ta`, `ge`, `ke`, `tun`; dholak `dha`, `ta`, `ge`, `na`; dappu-like `dham` (open), `tak` (muted), `ti` (rim); Modern's `kick`, `shake`, `snap`. The dholak and dappu names are our own labels.
- **Loading:** style and festival scores load through `import.meta.glob` without `eager`. Vite makes each score file its own chunk, so `bank.ts` calls a style's loaders when its bank loads, and no style or festival score is ever imported directly. `scores/shared/` is imported normally (a few KB inside chapter 7's 150 KB), because the Start phrase and the welcome-back sting play at the first tap.
- `src/audio/music/sequencer.ts` schedules notes 0.2 s ahead on the audio clock (0.35 s on Low), topped up from `CityScene.update()` and a 50 ms backup timer. It can start a piece at any section. It changes the monsoon arrangement only at section starts, and the night arrangement at the next phrase start, which each section marks in its score (chapter 9).
- **Voices** (`voicePolicy.ts`, pure): High plays 6 music notes at once: melody 2, rhythm 1, and 3 shared by the hum and the sparkle (a four-note chord leaves out its fifth). Low plays 4: melody 1, never stolen; rhythm 1; hum 1 (Sa only, or a chord's root); sparkle 1, only when free (a chord's one colour note). A new drum stroke ends the last one with a 10 ms fade. A live tone uses at most 3 oscillators on High and 2 on Low: sine, triangle or filtered sawtooth, never square (section 7).
- **Samples:** at least one every 3 to 4 semitones, retuned with `playbackRate` by no more than 2 semitones, so they never sound like chipmunks. VSCO 2 CE gives the harp, the string sections and the solo violin (its only solo bowed instruments are a violin and a contrabass). Freesound CC0 gives bansuri and harmonium notes and tabla strokes, and friends record the dholak and dappu-like strokes (section 4). Held notes carry a crossfaded loop of at least 0.4 s, made by `audio:pack`; after decoding, `bank.ts` moves each loop point to the best match within ±30 ms; and held voices get a slow vibrato (a gentle wobble in pitch).
- **Plucks** (kinnera-, sitar- and veena-like) use the Karplus–Strong recipe: a noise burst fed through a short, fading echo, computed in plain TypeScript into `AudioBuffer`s when their bank loads, with a soft clip inside the loop for the sitar's and veena's bridge buzz. A `DelayNode` loop won't do: inside a feedback loop its delay can't be shorter than one 128-frame block (5.3 ms at 24 kHz), which caps the pitch near 187 Hz. Drones, pads and the marimba-, jalatarangam- and electric-piano-like tones are live oscillators with volume envelopes, so they take no memory.
- **Banks:** the decoded music is only `music.core` (harp-like, tabla) and one `music.<style>` bank (section 8). A score may use only its own bank's instruments and the core's; a history chapter theme uses its chapter's style bank after its intro; a festival score uses its festival set and the core; the City awards sting uses its awards set and the core.
- **The bank plan,** `music/bankPlan.ts`, is pure: from events (`pieceChosen`, `restStarted`, `restEnding`, `styleJoined`, `settingChanged`, `cardsOpened`, `cardsClosed`, `festival`, `musicSlider`) it returns `fetch`, `decode` and `free` actions, which the browser-only `bank.ts` carries out. Its timing rules are in section 8.
- **The director,** `music/director.ts`, is pure, with an injected clock and random source; plain randomness is fine, because music never touches `State` or `rngSim`. `nextPiece({ setting, built, joined, ready, recent, lastStyle, round, nudge, newCity })` returns `{ pieceId, style }` or `{ wait: true }`. `joined` comes from `Readonly<State>` (the opened history chapters and the city's mode) on `monthStarted` and `unlock`, and is never saved. A round is a shuffle of the joined styles whose first entry isn't `lastStyle`. A newly joined style goes to the front of the round. A `nudge` (a chapter's style after its cards) takes the next turn and counts as that style's turn, but is skipped when it equals `lastStyle`. Within a style, the piece heard least recently in `recent` comes next, and unheard pieces come first, in score order. A style missing from `ready` (its bank not downloaded yet, or failed) is skipped this turn and keeps its place; if none is ready, the rest stretches to 60 s and the director asks again, and a failed download retries at the next piece. Festival pieces, story themes and stings never touch the round; after a festival the director resumes the replaced piece at its section.
- **Settings,** flat fields in chapter 5's `settings.v1`: `musicStyle: 'mix' | MusicStyle`, default `'mix'`; and `musicRecent: string[]`, the last 16 style-piece ids (festival pieces, themes and stings don't count), newest last, written when a piece starts. A `musicStyle` that isn't in `BUILT_STYLES` reads as `'mix'`.
- **Drag notes** take the five tap notes of the current key: the playing piece's, the last piece's during a rest, or the theme's before the first piece. `sfx.ts` bakes the wooden tok at every second semitone from G4 to D6 and retunes it by at most one semitone, about 0.1 MB inside section 8's baked line.
- **Stings** are `'shared'` scores (a festival's sting is a `'festival'` score in `festival/`, beside its piece) written in the five tap steps (1 = Sa, 2 = Re, 3 = Ga, 5 = Pa, 6 = Dha) and rendered in the current key; in a Kafi piece, step 3 becomes Ma. Until the core is unpacked, the Start phrase and the welcome-back sting play on code-made plucks baked at boot (section 6).
- **Credits:** every score has a `credits.json` row with `licence: 'score'`. One built on a traditional tune adds `traditional: { name, region, confirmedBy, date }`, and the credits screen shows "Based on the traditional tune '…' (region)", such as "(Telangana)" or "(Hyderabad, Dakhni)". A fixed credits line thanks the kinnera and dappu traditions.
- `StoryCard` in chapter 8's `src/data/chapters.ts` has `music: 'theme' | 'calm' | 'neutral' | 'rain'`. `'theme'` and `'calm'` play the chapter's theme from its style's bank, or the neutral card music when that style isn't built; `'neutral'` uses only the core.
- `npm run music:midi` (exporting to MuseScore, a free notation program) comes later, if ever.
- **Tests** (Vitest, with no Web Audio; loudness and bank sizes are `check:audio`'s, section 9):
  - every style in `BUILT_STYLES` has at least 2 pieces; every piece has four layers, `night` and `monsoon` arrangements, and five tap notes inside its scale; every score's `style` matches its folder, and it uses only its own bank's and the core's instruments (a festival score: its set's and the core's; the City awards sting: its awards set's and the core's; a theme: only the core's during its intro);
  - over 1,000 picks, the turns never play a style twice in a row while two or more are joined, never repeat a piece before the rest of its style, and, in windows that start after the last join, keep every joined style within 2 plays of the others over any 20 picks; a joined style never leaves and a new one plays next; a nudge equal to `lastStyle` is skipped; a style missing from `ready` is skipped without losing its place;
  - Café and Cosy join at the start, Heritage and Folk with `hc1`, Modern with `hc5`, and every built style at the start of a free-build city; for every set of three or more kept styles, two join at the start, a new city has a first piece, and every history chapter maps to a kept style;
  - `musicStyle` defaults to `'mix'`, an unknown or unbuilt value reads as `'mix'`, a picked style plays only its own pieces (festival pieces, themes and stings aside), and a new city's first piece in the Mix is "Ek Pauna";
  - a history chapter whose style isn't built plays the neutral card music on its `'theme'` and `'calm'` cards;
  - stings and tap notes land in the current key and scale (Ma for Ga in Kafi), and a replaced piece resumes at its section after a festival month;
  - every score, in every arrangement, at High and at Low, stays within `voicePolicy`'s caps without dropping a melody note;
  - Folk scores stay under 100 beats a minute, with at most one dappu stroke in four beats and no 3+3+2 grouping;
  - on `bankPlan`, a simulated 3-hour session never holds more than the core and one style bank, frees a bank at least 15 s before the next is decoded (8 s for story cards; a Settings change, made while the game is paused, waits 2 s, as section 8 says), and a freed bank can be unpacked again without a network request;
  - the likeness test, on the melody layer only (leaving out plain climbing or falling runs and the city-story tune): a run of 6 matching notes (the same steps and lengths) in two pieces is listed for you in the CI summary, a run of 8 fails, and every shipped piece has `nearTunes` filled in.

## 4. Where the sounds come from

Only free sources whose files may sit in our public repository, where anyone can download them as they are.

| Source | Licence | In our repository? |
|---|---|---|
| Sounds made in code, as in step 1 | Ours | Yes |
| Kenney's audio packs (Interface Sounds and UI Audio are confirmed CC0; Impact Sounds, RPG Audio and Music Jingles get their `License.txt` checked on download) | CC0: any use, no credit needed | Yes |
| Freesound files marked CC0 | CC0 | Yes |
| Freesound files marked CC BY | Free with credit to the author | Yes, with a credits row and a credits-screen line, only when no CC0 file fits |
| Versilian's VSCO 2 Community Edition and VCSL, taken from Versilian's own release (some bundles built on them mix in other samples) | CC0 | Yes |
| OpenGameArt files marked CC0 or CC BY | As marked | Yes. OpenGameArt also uses its own OGA-BY licence; we leave those files out for now to keep chapter 7's "CC0 or CC BY" rule simple |
| CC BY-NC, CC BY-SA and GPL files; old Freesound Sampling+ files | Non-commercial, or share-alike duties | No |
| Pixabay | Free, but files may not be passed on "on a standalone basis". Our cautious reading is that a public repository of raw files does that. Some of its files are reported to be AI-made | No. So, answering chapter 7, Pixabay stays out of `check:credits` |
| Sonniss GDC game-audio bundles | Commercial use allowed, but the raw files may not be passed on | No, because the repository is public |
| BBC Sound Effects (RemArc) | Personal, educational and research use only, with credit | No |
| Recordings by you, family and friends on a phone | Each person signs a short note letting you use and publish the recording in the game | Yes, as the game's own content: all rights reserved, like the code under chapter 7's decision 2 |
| AI music, voice or sound generators | | Never (your rule) |

Why not CC0 for family recordings? CC0 would let anyone reuse a family member's voice forever, and it can't be taken back. "All rights reserved" keeps it in the game only. You can still choose CC0 later.

**Code-made sounds are not AI.** They are short recipes you can read (an oscillator, a filter, a volume curve), like step 1's, and they cover taps, tok notes, pops, plucks and pads. Clinks, rain, birds and crowds come from real recordings, because code makes them sound fake. jsfxr (a free website that makes game sounds from sliders) is only for trying ideas.

**Crowds and bazaars** must be recorded in India (ideally Hyderabad, by a friend) or be murmur in which no words can be made out. Freesound's "market" recordings are often from souks or East Asian markets, and an Arabic souk at Charminar would be both wrong and the stereotype we ban. Every crowd recording is heard in full before use: no prayers, chants, slogans, names, loudspeakers or jingles hiding in it. No instrument is ever cut from a festival field recording.

| Instrument | Planned source | Fallback |
|---|---|---|
| Tabla | Freesound CC0 strokes. The 150 CC0 "tabla" results include many loops, so fewer single strokes | A friend's strokes |
| Dholak, dappu-like drum | A friend's single strokes, recorded at home | Code drums plus Freesound CC0 hand drums |
| Marfa-like drums | A friend's daff, plus clay or steel pots struck like the marfa's kettledrums | Leave marfa out of the awards sting |
| Bansuri, harmonium | Freesound CC0 notes | A VSCO 2 CE flute or reed, named "-like" |
| Sannai- or shehnai-like reed (Bonalu only, if the reviewers agree) | A VSCO 2 CE woodwind, retuned | Code |
| Harp-like notes, soft strings, the bowed line (sarangi- or violin-like) | VSCO 2 CE's harp, string sections and solo violin | Freesound CC0 notes |
| Kinnera-, sitar- and veena-like plucks; tanpura-, jalatarangam- and marimba-like tones; Modern's pads, keys and soft drums | Code | None needed |

**Who does what.**
- **Claude** writes the code recipes and scores, searches Freesound and Kenney, writes a shortlist with links and the licence lines, and writes the packing scripts. Claude can't hear anything.
- **You** download the files and listen to each one, then tick it in the sound test page. Freesound needs a free account to download, and its API needs a key, plus a login for original files. You also judge the music by ear.
- **The Hyderabadi reviewers** hear every festival, crowd, voice, instrument and music entry before it ships.
- **How many:** about 20 recordings for the first build (clinks, wind, birds, rain, crickets, traffic, the chai stall), and about 90 to 110 for the full game. The music needs its own notes and strokes on top: about 25 for the first build (bansuri, harmonium and tabla) and about 40 for all five styles (adding the dholak and dappu-like strokes), plus about 20 harp, string and violin notes from the VSCO 2 CE download.

### For the builder

- Raw sources: `audio/src/<pack>/`, trimmed FLAC with each pack's licence file, at most 30 MB.
- `audio/credits.json` is the single source: `{ id, title, author, url, licence: 'CC0-1.0' | 'CC-BY-3.0' | 'CC-BY-4.0' | 'own-recording' | 'code' | 'score', downloaded, proof: 'audio/licences/<id>.txt', recordedIn?, changes }`. `proof` keeps the licence line copied from the page, with the date; `own-recording` rows point to the signed note.
- `npm run gen` writes the sounds table in `CREDITS.md` (the name chapter 7 uses; art stays in chapter 3's `ASSETS.md`) and one `public/credits.json` built from both, so a single credits screen covers art and sound.
- Chapter 7's `check:credits` must also accept `own-recording`, `code` and `score` (a proposed change to chapter 7).

## 5. Respect in sound

- **No sacred sounds.** Chapter 8 has decided this, and this chapter agrees: the azaan, temple and church bells, bhajans, qawwalis, hymns, chants and devotional songs never play, not even faintly near their own site. Two research notes suggested a distant call to prayer for the Old City; chapter 8 turned it down. This also departs from the sound research's idea of tying temple bells or qawwali to their own buildings.
- **Places of worship get quiet, the same for all five:** within 3 tiles, ambience dips 4 dB and more garden birds sing. No festival bed is ever placed there.
- **No jingle, reward or notification uses a religious or festival sound.** Festival sounds play only in their month, a festival goal uses the normal goal sting, and the small-day tone is wooden, never bell-like.
- **Festivals are equal:** the same set size, a 50-second piece each, and loudness within 1 LU and length within 5% of each other, checked by a test. Each still has its own instruments and tempo, chosen with the reviewers. Nothing comic plays near a festival.
- **Care with each festival:** Bonalu and Ganesh immersion get drums and crowds, never chants. Bathukamma's tune is our own and wordless. Ramzan nights is a month of fasting and prayer, so its piece is the calmest of the five, with soft hand percussion, no siren marking the fast and no clapping that could sound like qawwali. The reviewers approve the Ramzan nights piece first.
- **Instruments with community history:** dappu, marfa and kinnera are presented as proud Telangana and Hyderabadi art, never as noise or a joke. The kinnera is played mostly by Dalit communities (the Dakkali and the Madigas) and the Chenchu tribe, and the dappu is the Madiga community's drum: long stigmatised and tied to funerals, now a symbol of pride, and central to the statehood and Madiga reservation movements. So rhythms are celebratory ones the reviewers approve, never funeral or rally patterns, and the credits thank both traditions. Real players are recorded only with their consent and a credit line, and no named living artist is imitated.
- **Music styles:** all five (section 3) are instrumental, secular and original; none is devotional music used as background, and none belongs to one neighbourhood or community. Section 3 gives each style's care rules and the songs no style quotes.
- **History, politics and disasters:** music is chosen card by card (section 3). Never an anthem, patriotic song or party jingle; Independence Day and Formation Day get the shared small-day tone. No screams, sirens or wailing.
- **Voices:** blips carry no words, so no accent is mocked. Recorded cheers come later and use only words marked `checked` in `src/data/words.ts`, through the same production gate as bubbles. "Hau" means "yes" in Dakhni, so it is used only as a reply. Cheers can be "Shabaash!", "Bhale!" and "Zabardast!" once the reviewers confirm them. Several voices (women and men, Telugu and Dakhni speakers) are picked at random, never by a citizen's looks, neighbourhood or level.

**The review gate.** Every festival, crowd, voice, instrument-sample and music entry in `audio/catalog.json` has `reviewed: { by, date } | null`. Production builds fail while it is null, as chapter 8's test does for story cards, and development builds show a "draft" badge in the sound test page. Reviewer notes go in `docs/hyderabad/REVIEW.md`. The music sketches are in the reviewers' first batch.

## 6. The tech, briefly

Chapter 7 owns the code structure. The sound code must do the following:

- **Use plain Web Audio, not Phaser's sound system.** Step 1 already does, and Phaser's sound manager has only volume, mute, rate and detune: no buses, ducking or sequencer, and no code-made sounds tuned to the music. Phaser's audio is switched off (`audio: { noAudio: true }`), so it can't start a second engine.
- **Unlock on the first tap.** Browsers keep sound off until a real tap. The events that count are `pointerup` from a finger, `touchend`, `keydown`, and `mousedown` on a computer (`click` is kept as an extra listener). A finger's touch-down does not count. Step 1 creates its sound at a drag's touch-down, so its first pop can be silent.
- **The order:** code-made sounds are baked into sound buffers at boot in an `OfflineAudioContext`, which needs no tap. `PreloadScene` downloads the sound files but keeps them as raw bytes. The first real tap creates the one live audio context and resumes it. In a new city that tap is Start, which plays the theme's first phrase from baked buffers at once. A returning player has no Start (chapter 5 has no title screen), so the tap is usually **Play** on chapter 5's "While you were away" card, which plays the welcome-back sting instead. Then it decodes the downloaded files; until they are ready, the code-made versions stand in.
- **Respect the iPhone silent switch,** as iPhone players expect. Where Safari offers it (`navigator.audioSession`, from Safari 16.4; a WebKit engineer wrote "since iOS 17", so the sound test checks it on the iPhone), the type is set to "ambient", which obeys the switch and lets your own music keep playing. Web Audio already gets "ambient" by default, in the W3C Audio Session spec as well as in WebKit. The spec doesn't mention the switch: muting "ambient" sound with it is how iPhones behave. Chrome and Firefox don't offer `navigator.audioSession`, so on Android this step is skipped. Chapter 5's settings get "Play sound when my iPhone is on silent" (off by default), which sets "playback" and pauses other music. A web page can't see the switch, so iPhones show one gentle hint once, after the first tap: "No sound? Your iPhone may be on silent", with a button that turns the setting on. This departs from the research note, which suggested "playback" for everyone.
- **One format, MP3,** which every phone and browser we support plays. Ogg Vorbis has no support in iPhone Safari before iOS 17.4 and only partial support until 18.4, and Opus is partial until 18.4. Short sounds are packed as audio sprites: one start-up UI file and one file per later set.
- **A low sample rate for memory.** Decoded sound is turned into the audio context's own rate, often 48 kHz on phones (192 KB a second), whatever the file's rate. So the live context is created at 24 kHz (96 KB a second), which halves memory and loses nothing a phone speaker plays, since section 7 already cuts sharp highs. The sound test checks this on both phones. The `sampleRate` option works from iOS Safari 14.5 and in current Chrome for Android, but a phone can still refuse a rate it doesn't support. If a phone misbehaves, it uses its own rate and keeps fewer beds decoded (section 8).
- **Decode short sounds, stream long ones.** Only short sounds, loops and samples are decoded, and music only as the core bank plus the playing style's bank (section 8). The season's and current festivals' sets are decoded one game month ahead and freed a month after, and the next two months' files are kept compressed in memory (about 400 KB), so a festival never starts silent at ×3 on slow data.
- **At most about 8 sounds at once.** These are the things you can pick out: up to 3 beds, up to 4 one-shots and the music, which counts as one even though up to 6 short notes overlap inside it. On Low: 2 beds, 3 one-shots and 4 music notes. At the cap, a new sound replaces the oldest lower-priority one if it outranks it, or it is skipped. The sound test page measures the CPU cost on the cheap Android phone.
- **Louder when zoomed in:** section 2's near rule, with gentle left-right panning on High.
- **Hidden tab:** chapter 7's `lifecycle.ts` suspends the audio context. It is also suspended while everything is muted, which saves battery. Safari's extra `'interrupted'` state (for example during a phone call) is treated like `'suspended'`. If `resume()` hasn't finished 1 second after a tap, the game closes the context and makes a new one, reusing the decoded sounds. The music's timing runs on the audio clock, so a pause never knocks it out of step.
- **Sliders:** Music, Effects and Ambience, each 0 to 100 and defaulting to 100, plus **Mute all** (step 1's mute, now in Settings; chapter 5). The mix itself is set inside the game, so the defaults sound right. Stings belong to Effects, so turning the music off still celebrates your goals. **Chapter 5** lays out these settings and the silent-switch setting and hint; this chapter sets what they control and their defaults.
- **The phone apps later (chapter 7's question):** the iPhone app sets its audio session to "ambient" at launch with a few lines of start-up code, or to "playback" when "play on silent" is on. Apple's default for apps also obeys the switch but stops other apps' music. Whether the app's web view follows the app's setting must be tested on a device (not confirmed yet). The Android app pauses sound on Capacitor's app-pause event as well as `visibilitychange`. It should also go quiet when another app takes over sound, such as a call or music, but that doesn't happen on its own: Android fades or mutes only apps that ask for audio focus, and its web view doesn't ask. So the app will likely need a small native plugin (our own or a third-party one) that asks for audio focus and tells the game when it loses it. Whether the web view's sound reacts to a call by itself is tested on a device.
- **When files fail:** if a sound file fails to download or decode, its code-made stand-in or silence takes over, with no console error and at most one toast, so chapter 7's smoke test still passes.

### For the builder

- `new Phaser.Game({ ..., audio: { noAudio: true } })`. `PreloadScene` fetches sprites with `this.load.binary()`, so the progress bar moves, and keeps the `ArrayBuffer`s.
- **Pure and testable**, with no Web Audio types and an injected clock (Vitest runs them in Node): `cues.ts` (gaps, caps, priority), `voicePolicy.ts`, `ambienceRules.ts` (zoom weights, bed order), `music/director.ts`, `music/schedule.ts`, `curve.ts`, `soundSettings.ts` (not `settings.ts`: chapter 5 already has `src/ui/settings.ts`, and chapter 7 avoids two files with one name). **Browser-only:** `engine.ts` (context, unlock, buses, limiter), `bank.ts` (load and free sets), `voices.ts`, `sfx.ts` (code recipes, baked at boot). Chapter 7 may rename them.
- Graph: voice → gain → panner (High only) → bus → slider → master → `DynamicsCompressorNode` as a safety limiter (threshold −6 dB, knee 0, ratio 12, attack 3 ms, release 250 ms) → a fixed trim gain. A reviewer reports that the browser's compressor adds about 3 dB of its own make-up gain (not confirmed yet), so the trim starts at −3 dB and the sound test page measures it. Every start and stop ramps over at least 10 ms.
- Unlock: `new AudioContext({ sampleRate: 24000, latencyHint: 'interactive' })`; set `navigator.audioSession.type` when it exists; `resume()`; play; then `decodeAudioData` on the kept bytes. The `OfflineAudioContext` uses the same 24 kHz.
- Settings: chapter 5's single `settings.v1` key in `localStorage` (chapter 7) already holds `muted`, `music`, `effects` and `ambience` as flat fields. This chapter adds `playOnSilent`, `silentHintShown`, `musicStyle` and `musicRecent` beside them (section 3), with no nested `sound` object. Slider gain = `(v / 100) ** 2`, so 50 is −12 dB and 0 is silent. Step 1's `hyderabad-tycoon:muted` is read once, then deleted.
- No player for finished music tracks is built: decision 1 chose notes, so all music goes through the sequencer and the music bus.

## 7. Mixing for phone speakers

- **Loudness:** the whole game, measured over 10 minutes of play at default settings, sits at about −17 LUFS. That is inside the −16 ±2 that the game-audio guideline from GANG and IESD gives for mobile titles (Sony's −18 is for handheld consoles). It never peaks above −1 dB true peak. At default settings the music bus alone reads about −20 LUFS and the beds −30 to −26; UI sounds peak at −12 dBFS and stings at −8.
- **The middle of the sound:** each sound's character sits between about 300 Hz and 5 kHz, which phone speakers play well. UI sounds and one-shots are cut below 120 to 150 Hz, and the festival drums keep their low end light, so cheap speakers never buzz. Only the music keeps sound down to 60 Hz, for earphone listeners.
- **No harsh highs:** nothing sustained above about 6 kHz, no square waves (step 1's coin used them), and a gentle cut above 8 kHz on UI sounds. Drag notes stay between G4 and D6 (about 390 to 1,175 Hz).
- **Loops without clicks:** each loop file carries 100 ms of its own end before the loop and 100 ms of its own start after it. MP3 encoders add a little silence at the start, and browsers handle it differently, but because the padding is the loop's own sound, it still loops seamlessly.
- **Easy on the ear for hours:** any one-shot heard more than 100 times an hour lasts under 0.25 s and sits at least 10 dB below the stings. That is why payday has a short everyday version. Frequent sounds have 3 or 4 variants and shift up to ±40 cents (hundredths of a semitone) and ±1.5 dB each time. Ambience one-shots, like birds, sit deep in the mix, have 8 or more variants and thin out as the city fills.

### For the builder

`npm run audio:pack` (Node and ffmpeg) trims, filters, sets loudness with ffmpeg's two-pass EBU R128 filter (for files of 0.4 s or longer), adds loop padding, encodes MP3 at 44.1 kHz (64 kbps mono; 96 kbps for instrument samples, with music banks at 24 kHz, the context's own rate, so they decode without resampling), builds sprites with 0.3 s of silence between sounds (0.1 s in music banks, whose notes are copied into their own buffers after decoding), and writes hashed names into the manifest, as chapter 3 does for atlases. ffmpeg is free; CI installs it with `apt-get`, and its version goes into chapter 7's pinned-tools table. Packed files are committed only in sound pull requests that note the size change.

## 8. The audio budget

Decoded memory at the 24 kHz rate is 96 KB a second. That is 12 times the download size at 64 kbps and 8 times at 96 kbps.

**Music loads in banks.** A bank is one file of instrument notes and drum strokes, plus the plucks the code makes when the bank loads. The **core bank** (harp-like notes and tabla strokes) serves every style, the stings and the story music. Each style has a bank of its own, and each festival's set carries its own piece's notes. Only the core and the playing style's bank are unpacked at once; the others wait as small compressed files, or haven't been downloaded yet. So a style costs downloads and composing time, not memory.

| Music bank | Recorded (CC0 or our own) | Made in code | High: download | High: decoded | Low: download | Low: decoded |
|---|---|---|---|---|---|---|
| Core: every style, the stings, story music | Harp-like (8 notes); tabla (8 strokes, 12 with variants on High) | | 180 KB | 1.2 MB | 130 KB | 0.9 MB |
| Café | Bansuri (7), harmonium-like (5) | Kinnera-like plucks (4) | 185 KB | 1.8 MB | 160 KB | 1.5 MB |
| Folk | Bansuri (5), dholak (6, or 8 on High), dappu-like (4, or 6 on High) | Kinnera-like plucks (6) | 160 KB | 1.7 MB | 120 KB | 1.3 MB |
| Heritage | Bowed line (6, VSCO 2 CE's solo violin) | Veena-like (5), sitar-like (4) and kinnera-like (2) plucks; a live drone | 95 KB | 1.7 MB | 80 KB | 1.4 MB |
| Modern | None | Kick, shaker and snap (6, or 4 on Low); the veena-like motif (3); live pads, keys and arpeggios | 0 | 0.5 MB | 0 | 0.3 MB |
| Cosy | Soft strings (6, VSCO 2 CE) | Shaker (3, or 2 on Low); live marimba-like tones and a pad | 95 KB | 0.8 MB | 80 KB | 0.6 MB |
| **All six banks** | | | **715 KB** | | **570 KB** | |

On High, held notes (bansuri, harmonium-like, strings, the bowed line) last 1.2 s, and on Low 1.0 s, each with a crossfaded loop of at least 0.4 s inside, so long notes never buzz. Plucks last 1.0 s (0.8 s on Low) and drum strokes 0.4 s (0.35 s on Low), with fewer variants on Low. "Live" sounds are played by oscillators as needed and take no memory. The scores are text, about 20 KB in all. Music banks are packed at 24 kHz, the audio context's own rate, with 0.1 s gaps; after decoding, each note is copied into its own buffer and the packed file's buffer is dropped, so the gaps take no memory (section 7). A sample two banks share, such as the bansuri, is simply in both files: a little more download, no more memory. Every style stays within 6 notes at once on High and 4 on Low (section 3).

| Budget | High: download | High: decoded | Low: download | Low: decoded |
|---|---|---|---|---|
| Start-up UI sprite (chapter 7 allows 300 KB and 200 KB) | 100 KB | 1.2 MB | the same file | 1.2 MB |
| Code-made sounds, baked at boot | 0 | 0.4 MB | 0 | 0.3 MB |
| World ambience, after play starts | 640 KB | 7.7 MB | 320 KB | 3.8 MB |
| The current season's set | 100 KB | 1.2 MB | 60 KB | 0.7 MB |
| Festival sets, up to 2 at once, with their pieces' notes | 2 × 200 KB | 4.8 MB | 2 × 120 KB | 2.9 MB |
| Music: the core and one style's bank (Café's is the biggest) | 365 KB | 3.0 MB | 290 KB | 2.4 MB |
| **Decoded total (cap)** | | **18.3 MB (cap 20 MB)** | | **11.3 MB (cap 12 MB)** |
| The other styles' banks, each downloaded the first time it's needed | 350 KB | | 280 KB | |
| Downloaded in the first hour (5 game years, every season and festival, four styles) | about 2.8 MB | | about 1.8 MB | |
| Sounds at once: beds, one-shots, music notes | 3, 4, 6 | | 2, 3, 4 | |

**How music loads and unloads.**
- The core downloads after play starts, with the world ambience, and is unpacked when the music first starts. It stays while Music or Effects is above 0, because the stings use it too.
- A style's bank downloads the first time it may be needed: before it joins the Mix, or when you pick it. Heritage's and Folk's (about 255 KB together on High) are fetched quietly in the first minutes, so history chapter 1's music never waits. Modern's has nothing to download.
- `bank.ts` decodes a copy of the downloaded bytes and keeps the original, because decoding empties the bytes it is given. All downloaded music banks stay compressed in memory, at most 715 KB on High and 570 KB on Low, outside the decoded cap but shown in `?perf`.
- **Switching style:** the old bank is let go at the start of the rest, once the last note has faded, and the new one is unpacked in the rest's last 2 seconds, at least 15 seconds later. Nothing in a rest needs a style bank: stings use the core, and drag notes use `sfx.ts`'s baked toks.
- **Story cards:** the old bank is let go as the history chapter sting starts, and the chapter style's bank is unpacked 8 seconds later, during the theme's introduction on the core instruments. After the cards, the next style's bank is unpacked at the end of the following rest.
- **A Settings change** is the one quick switch: the old bank is let go after the 1.5-second fade, and the new one is unpacked 2 seconds later. The game is paused in Settings, and the sound test measures this moment.
- **Festival months:** each festival's notes (such as Sankranti's bansuri or Bonalu's dappu-like strokes) travel in its own set, decoded a month ahead with the rest of the set. They fit inside the sets' 200 KB and 120 KB lines, and `check:audio` fails a set that grows past them. The rule that the five sets are equal (sections 2, 5 and 9) compares their beds, one-shots, stings and pieces, not the instrument notes, which differ by festival.
- **The City awards set** (marfa- and dappu-like strokes, about 40 KB and 0.3 MB) borrows a free festival slot for its month. In a month with two festivals, the awards sting plays on the core instruments alone.
- With the Music slider at 0 for 10 seconds, the style bank is let go. Moving the slider up unpacks it again, and a piece starts after a short rest.
- If you pick one style, only the core, its bank and, during story cards, the chapter style's bank ever load.

**Does it fit?** Yes, with about 1.7 MB to spare on High and 0.7 MB on Low. A style bank that grows must stay under Café's, or Café's shrinks to make room. One thing can't be planned exactly: a bank that's let go leaves memory only when the browser's garbage collector runs. If it hasn't run when the next bank is unpacked, the total briefly reaches about 20.1 MB on High and 12.8 MB on Low. That is why switches wait 15 seconds (8 for story cards). The caps are our own safety margin inside chapter 7's 100 MB, so a moment over them won't crash a phone, but the sound test measures every kind of switch on both phones. If one still goes over, music gives way, not the world: on Low, the Settings rest grows to 8 seconds and story themes wait for the second card.

- **Low** changes only how much loads and plays at once: shorter loops, fewer variants, slightly shorter samples, fewer voices, no panning. It never changes which sounds exist, so all five styles play on Low too.
- Chapter 7's rule that a phone with 2 GB or less starts on Low covers sound too.
- If a phone can't run the 24 kHz context, it keeps only the current zoom band's beds decoded and the rest compressed, to stay under 24 MB. Music already holds only the core and one style's bank.
- Decoded sound counts towards chapter 7's 100 MB memory budget, and `?perf` shows it.

## 9. The audio manifest, licence checks and the sound test page

This extends chapter 3's art catalog and checks.

### For the builder

- **`audio/catalog.json`:** `{ id, source: 'audio/src/…' | 'code:<recipe>' | 'score:<id>', set: 'startup' | 'world' | 'season.<id>' | 'festival.<id>' | 'music.core' | 'music.<style>', kind: 'oneshot' | 'bed' | 'sample' | 'stream' | 'score', loudness, loop?, variants?, credits: string[], reviewed: { by, date } | null, approved?: { date } | null, likeness?: { by: string[], date, notes } | null }`. Scores carry `approved` (your ear) and `likeness` (section 11).
- **`public/audio/manifest.json`** (written by `audio:pack`): id → `{ file, sprite?: [start, dur], loop?: [start, end], bus, priority, minGapMs, maxPer10s?, gainDb, pitchCents, variants }`.
- **`check:credits`:** every file in `audio/src/` and `public/audio/` has a catalog entry naming a `credits.json` row with an allowed licence and a `proof` file. CC BY rows have an author, title and link and reach `public/credits.json`. Nothing comes from Pixabay, Sonniss or the BBC.
- **`npm run audio:render`:** Playwright's headless Chromium (already in chapter 7's CI) renders every code recipe, score and sting through an `OfflineAudioContext` to WAV, so they can be measured like files.
- **`check:audio`** (ffmpeg in CI): for sounds of 0.4 s or longer, loudness within ±2 LU of target and true peak under −1 dB; for shorter sounds, peak and short-window RMS instead, because loudness meters use 400 ms blocks. It also checks loop padding, the sizes in section 8, the five festival sets (equal in count, pieces and stings within 1 LU of each other and 5% in length), that no festival sound is used in a UI cue, and that production builds have no `reviewed: null` entries and no music piece without `approved` and `likeness`. It also measures every style's pieces (day arrangement, all four layers) against the music bus's −20 LUFS, within ±1.5 LU, and works out each music bank's decoded size from its real length (section 8).
- **Vitest:** cue gaps, caps and priority on a fake clock; payday's everyday and big versions at ×3; the slider curve; drag notes on the scale and in range; the zoom constants; the bed order's worst case; the director's states, including two festivals sharing a month; no festival bed within 3 tiles of a place of worship; every cue id in the manifest; at default settings, the mix estimate within ±2 LU of −17 LUFS; and the music tests in section 3.
- **`?sounds`, the sound test page,** never touches saves, like `?stress`. Every sound has a Play button and a tick box for your listening check. It shows voices, decoded memory against its cap, a level meter and the limiter's gain reduction. A zoom slider and district picker drive the real ambience code. Buttons fake payday, a goal, the monsoon, a heavy spell, the Great Rain and each festival. Every music piece has layer, arrangement and tier switches; a style picker plays any style; and each piece shows its intent note and its approval, likeness and review record, with a notes box and **Copy notes** (section 11).
- **A 10-minute fatigue run** plays a typical session's sounds at real rates, at ×1 and at ×3. It fails if the limiter reduces gain by more than 1 dB for more than 1% of the time. Test on both phones, on the speaker and on earphones, with the silent switch both ways, and after a phone call, Siri, locking the phone and switching apps.

## 10. What we keep and what changes from step 1

| Step 1 | What happens |
|---|---|
| Sounds made in code, no downloads | Kept for most UI sounds, baked once at boot; clinks, rain and crowds become real recordings |
| `pop(step)` rising by semitones, wrapping after 13 | The drag note, on the playing piece's five tap notes, climbing and then coming back down, never above about 1.2 kHz |
| `poof()`, `bonk()`, `click()`; a click after unmuting | Kept, through the Effects bus with small variations |
| `coin()` (square waves) on spending | Softer tones, played on earning; spending gets a rustle |
| The 45 ms throttle in `CityScene` | Per-sound gaps and caps in `cues.ts` |
| One context, made on the first sound (at touch-down) | One 24 kHz context, made on the first real tap; Phaser's audio off; suspended when hidden or muted |
| Sounds straight to the speakers | Three buses, a master and a safety limiter |
| `hyderabad-tycoon:muted` | Becomes **Mute all** in Settings (chapter 5 takes the sound button off the top bar), inside shared settings with three sliders |
| `webkitAudioContext` fallback | Dropped: iOS 17 and later have the standard one |

## 11. The order of work

**The sound test comes first,** like chapter 3's art test, in two parts.
- **Part (a), one session:** the technical risks, using step 1's own sounds: the unlock on a real tap, `audioSession` and the silent switch, the `'interrupted'` state and recovery after a call, a 24 kHz context, and a decoded-memory reading on both phones.
- **Part (b), two or three sessions:** one 30-second sketch for each of the five styles, with about 3 instruments each, plus a Mohalla day scene and a monsoon scene, each played with Café and with Cosy, for you to judge on your phone. Instead of picking one, you say **keep**, **change** or **drop** for each style, and you can rename it. At least three must pass, and a style that fails twice is dropped (section 3 says what follows). Folk's and Heritage's sketches may use stand-in samples (VSCO notes, code drums), marked "stand-in": you approve the style by its scale, rhythm and the instruments' jobs, and the real samples when that style's batch comes. The reviewers hear every sketch, Café's, Folk's and Heritage's first. For those three, we also recommend (not require) a musically literate Hyderabadi friend who knows Telugu and Hindi film songs. Part (b) also measures on both phones: memory during a style switch and a Settings change, the decoding peak, the audio's CPU cost on the cheap Android with the Modern and Heritage sketches, a 6-second held bowed note, and whether the night changes feel calm.

**How much Claude writes.** About 11.5 minutes for feature 16's first build: the main theme, Café's "Ek Pauna" and "Do Biscoot", Cosy's "Hallu Hallu" and "Lake breeze", the neutral card music, and the goal, big and welcome-back stings. Two pieces in each of two styles are enough to test the turns, the banks and the Settings choice from the start, and history chapter 1's cards have music even before Heritage arrives. The rest comes with its systems:
- about 11 minutes with history chapters 1 and 2: Heritage's and Folk's first two pieces, the two chapters' themes, and the chapter and landmark stings;
- about 4.5 minutes with the festivals (Village tier): the five festival pieces and their stings;
- with the systems they belong to: history chapter 3's theme and the first-rain and sun-returns stings with rain and floods; the business-grows sting with businesses; the awards sting and its drum set with the City awards; history chapter 4's theme with City tier;
- about 5 minutes with Big City and history chapter 5: Modern's two pieces and its chapter theme;
- about 12 minutes later: the third piece of each style.

That makes about 46 minutes in all.

**How each piece is approved.**
1. Claude writes the score with its intent note: the mood, the scale or raga phrases, the tempo, and the well-known tunes it steered away from.
2. CI renders it (`audio:render`), checks its loudness (`check:audio`) and its voices (Vitest), and runs the likeness test against our own pieces (section 3).
3. You listen in `?sounds` on your phone: once in full, in the day arrangement with all four layers, on the speaker; then 30 seconds each of night, monsoon and two layers. Use earphones for the first piece of each style. It takes about 10 minutes. Tick it, or write what to change in the notes box and send it with **Copy notes**. If a piece still doesn't work after two rounds of changes, Claude writes a new one instead.
4. **The likeness check.** You and the reviewers listen for any likeness to a film song, another game's music or a well-known tune, including folk songs, worship songs and songs from rallies or political movements. One reviewer is enough for Cosy and Modern pieces and for the stings, which are approved in one batch. Both reviewers hear Café, Folk and Heritage pieces, festival pieces, history themes and anything built on a traditional tune. A reviewer can hear the first 45 seconds, then jump to the middle. You can also hum or whistle the opening into the Google app's free "hum to search", which takes humming, whistling and singing, not a played instrument; SoundHound's free version, with ads, may work too. A match sends the piece back, but no match proves nothing, because these apps know only recorded songs and often miss. Any "this sounds like…" sends it back to Claude. Claude can't hear and can misremember tunes, so its near-tunes list is only a first filter.
5. **Credits.** Every piece gets a `score` row in `credits.json`, and our tunes are original by default. A piece may use a traditional folk tune only if a reviewer names it and confirms that it is old (not a modern song sold as folk) and tied to neither worship nor politics. The credits screen then names it with its region (section 3).
6. Claude records your approval, the likeness check and the reviewers' tick in `audio/catalog.json` in the same pull request. Production builds refuse a piece with any of the three missing.

| When | Sound pieces |
|---|---|
| The next step (chapter 7's first simulation step) | The unlock fix, one context, shared sound settings, buses; step 1's sounds through the Effects bus; suspend on hide |
| Chapter 3's art step | `bank.ts`, sprites, `audio:pack`, `credits.json`, `check:credits`, a first `?sounds` |
| Feature 16's first build | Cues, ambience, the music engine (sequencer, director, bank plan, styles and banks), the main theme, Café's and Cosy's first two pieces, the neutral card music, three stings, the Music style choice (Mix, Café, Cosy), `audio:render`, `check:audio`, the likeness test, the fatigue run |
| With history chapters 1 and 2 | Heritage and Folk, their chapters' themes, the chapter and landmark stings |
| With the festivals (Village tier) | Festival pieces and stings, inside each festival's sound set |
| With each system | Rain and floods (history chapter 3's theme, the first-rain and sun-returns stings), businesses (the business-grows sting), the City awards (its sting and drum set), transport, City tier (history chapter 4's theme) |
| With Big City and history chapter 5 | Modern and its chapter theme |
| Later | Each style's third piece; phone-app audio, recorded cheers, any MIDI export |

**Questions for other chapters.** The cross-check on 24 December 2026 settled those for chapters 5, 7 and 8. Chapter 9 settled the last two:
- A day of light lasts one game month, so a night lasts about 20 seconds at ×1; the night arrangement now waits only for the next phrase and keeps its day version at ×2 and ×3 (section 3).
- Chapter 9's sections 8 and 10 merge this table with chapter 7's "When each piece arrives", with the music in five batches (its steps 9, 14, 15, 26 and 27), each after you approve its pieces by ear.

## 12. Decisions for the owner

Both of this chapter's decisions were made on 24 December 2026.

**Decision 1: May Claude compose the music? Yes.** Claude writes every piece as readable notes in text files, and the game plays them with CC0 recordings of real instruments and with sounds made in code. No AI tool generates any audio. You approve every piece by ear in the sound test page. Before any piece ships, you and the reviewers check it for any likeness to film songs, other games' music or well-known tunes, and any traditional folk tune used is named in the credits (section 11). So the game has one music system, notes, and no finished tracks.

**Decision 2: How Hyderabadi should the music sound? In 3 to 5 different types,** instead of a single style. This chapter sets five (section 3): Café (the light Hyderabadi flavour), Folk (Deccani and Telangana folk) and Cosy (mostly neutral), the three flavours you were offered, plus Heritage (classical-inspired) and Modern (the IT city). They take turns in a Mix that grows with your city, and you can pick one in Settings. You keep, change or drop each style by ear in the sound test's sketches, and the game keeps at least three.

No new decision is needed. Your say on each style and each piece comes by ear, in the sound test and the sound test page (section 11).

## 13. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Sounds get annoying after hours | Real-second gaps and caps, a short everyday payday, variants, quiet frequent sounds, rests in the music, the fatigue run at ×1 and ×3 |
| No sound on iPhone | Unlock on the first real tap; the silent-switch hint and setting; a new context if `resume()` hangs; real-iPhone tests |
| Memory reloads on iPhone | The 24 kHz context, decoded totals with caps, sets loaded and freed by month, `?perf` |
| A licence mistake | CC0 or CC BY only, plus our own; `check:credits` with proof for each file; Pixabay, Sonniss and the BBC kept out |
| A cultural misstep | No sacred sounds; festival sound kept 3 tiles from places of worship; equal, tested festival sets; card-by-card history music; the `reviewed` gate; crowds recorded in India or wordless |
| Claude's music sounds amateur or like a ringtone | The sound test first; slides and gamakas; samples every few semitones; your approval of each piece; a piece that still fails after two rounds of changes is replaced by a new one, and a style that fails is dropped (the game keeps at least three) |
| A tune sounds like a film song or another well-known tune | Claude's near-tunes list in every score; the likeness test; you and the reviewers listen, helped by a hum-to-search app; traditional tunes only when a reviewer confirms them, named in the credits |
| The five styles blur together, or one tires you | Each differs from every other in at least three of: lead instruments, scale, tempo, rhythm, texture; no style twice in a row; rests; the Music style setting |
| A style sounds like qawwali, worship or a rally | Café's harmonium never leads; Folk's named songs and the teenmaar stay out; the reviewers check every Café, Folk and Heritage piece |
| Too much work hides in the sound | A small first build; a recording count for each step; a clear split of who does what |
| Clicks, stutter, sets missing at ×3 | Loop padding and ramps; notes scheduled ahead on the audio clock; sets decoded a month ahead |
| Distortion on cheap speakers | Low end cut, loudness targets, a trimmed limiter, tests on the cheap Android phone |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Kenney's Interface Sounds and UI Audio are CC0 | Confirmed, from secondary sources, because kenney.nl and OpenGameArt refused automated fetches: the Godot repackaging's README says "Licensed under CC0 1.0 Universal, Copyright 2020 Kenney" (100 sounds), and search results show UI Audio (50 files) and OpenGameArt's Interface Sounds page as CC0. Impact Sounds, RPG Audio and Music Jingles weren't checked one by one, so each `License.txt` is checked on download | [Godot repackaging of Kenney Interface Sounds](https://github.com/Calinou/kenney-interface-sounds), [Kenney UI Audio](https://www.kenney.nl/assets/ui-audio), [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), [OpenGameArt mirror](https://opengameart.org/content/interface-sounds) |
| Freesound sets the licence for each file (CC0, CC BY, CC BY-NC); Sampling+ is retired | Confirmed: uploaders pick CC0, CC BY or CC BY-NC for each sound. Sampling+ was a fourth licence that Creative Commons retired. Freesound can't change licences itself, so Sampling+ files stay until each old uploader signs in and changes theirs | [Freesound FAQ](https://freesound.org/help/faq/) |
| Pixabay's licence forbids passing files on "on a standalone basis" | Confirmed: "You cannot sell or distribute Content (either in digital or physical form) on a Standalone basis", where Standalone means no creative effort has been applied and the file "remains in substantially the same form". That a public repository counts as this is still our cautious reading, not the licence's words | [Pixabay licence summary](https://pixabay.com/service/license-summary/) |
| iPhone's silent switch mutes Web Audio by default; `navigator.audioSession` "ambient" obeys it and mixes, "playback" ignores it and pauses other audio | Corrected: the behaviour holds (a WebKit engineer on bug 237322; MDN calls "playback" exclusive). But the W3C spec itself gives an AudioContext the default type "ambient", and its default "auto" resolves to "ambient" when only Web Audio plays, so it isn't only WebKit. The spec doesn't mention the silent switch; that part is iOS behaviour. web-features gives Safari and iOS Safari 16.4 (March 2023), while the WebKit engineer wrote "since iOS 17", so 16.4 is the minimum and the sound test checks a device. Chrome and Firefox don't support it | [WebKit bug 237322](https://bugs.webkit.org/show_bug.cgi?id=237322), [MDN AudioSession.type](https://developer.mozilla.org/en-US/docs/Web/API/AudioSession/type), [W3C Audio Session](https://www.w3.org/TR/audio-session/), [web-features explorer: audio-session](https://web-platform-dx.github.io/web-features-explorer/features/audio-session/), [caniuse](https://caniuse.com/mdn-api_navigator_audiosession) |
| Which taps unlock sound | Corrected: `keydown`, `mousedown`, `pointerup` from touch, and `touchend`. `click` isn't on the list, and touch-down doesn't count | [HTML Standard](https://html.spec.whatwg.org/multipage/interaction.html) |
| Decoded sound takes 4 bytes per sample: about 176 KB a second at 44.1 kHz, 192 KB at 48 kHz | Confirmed (arithmetic). Corrected: decoding uses the context's rate, so only a lower context rate saves memory | Fact-check arithmetic |
| Teenmaar is a dappu beat played at Bonalu and Ganesh immersion processions | Confirmed (news sources) | [Telangana Today](https://telanganatoday.com/hyderabad-bonalu-concludes-on-a-devotional-note), [Telangana Today drummer](https://telanganatoday.com/watch-third-generation-drummer-keeps-bonalu-tradition-alive-in-falaknuma), [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/devotees-dance-their-way-to-immersion-points-1990561), [Telangana Today brass bands](https://telanganatoday.com/hyderabads-brass-bands-keep-ganesh-procession-tradition-alive) |
| Ogg and Opus are unreliable on iPhone; MP3 plays everywhere | Confirmed: Ogg Vorbis isn't supported until iOS 17.4 and is partial until 18.4; Opus is partial until 18.4 | [caniuse Ogg Vorbis](https://caniuse.com/ogg-vorbis), [caniuse Opus](https://caniuse.com/opus) |
| MP3 encoders add start silence that browsers handle differently | Confirmed (25 December 2026): Mozilla and WebKit bug reports show browsers handle MP3 start padding differently | [Mozilla bug 1566389](https://bugzilla.mozilla.org/show_bug.cgi?id=1566389), [WebKit bug 228215](https://bugs.webkit.org/show_bug.cgi?id=228215) |
| Phaser 4.2.1 accepts `audio: { noAudio: true }`; its sound manager has no buses or ducking | Confirmed: `noAudio: true` creates a NoAudioSoundManager, so calls to `this.sound` do nothing. Neither source mentions buses, groups, submixes or ducking. There is only global and per-sound volume, mute, rate and detune, plus `masterVolumeNode` and a per-sound `volumeNode` (Web Audio nodes you could wire up yourself). docs.phaser.io now redirects to phaser.io/oss/docs | [Phaser 4.2.1 audio skill](https://unpkg.com/phaser@4.2.1/skills/audio-and-sound/SKILL.md), [Phaser audio concepts](https://phaser.io/oss/docs/phaser/concepts/audio) |
| Safari can report an `'interrupted'` audio state | Confirmed; not yet standard | [MDN state](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/state), [WebKit bug 273511](https://bugs.webkit.org/show_bug.cgi?id=273511), [WebKit bug 206695](https://bugs.webkit.org/show_bug.cgi?id=206695), [W3C TAG review](https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/1069) |
| Sonniss bundles forbid passing raw files on; BBC Sound Effects are non-commercial | Confirmed; the BBC licence also requires credit | [Sonniss](https://www.sonniss.com/gameaudiogdc), [Mixmag](https://mixmag.net/read/bbc-sound-effect-archive-free-audio-samples-news), [BBC licensing](https://sound-effects.bbcrewind.co.uk/licensing) |
| OpenGameArt mixes licences for each file | Confirmed, from search snippets of its FAQ and FAQ-revision threads, because the site refused automated fetches. It allows CC0, CC BY 3.0 and 4.0, CC BY-SA 3.0 and 4.0, GPL and its own OGA-BY 3.0 (CC BY 3.0 without the clause against technical measures that block redistribution), which we leave out for now. Licences are set per submission, not strictly per file, and when a submission carries more than one, the user picks one | [OGA FAQ revision discussion](https://lpc.opengameart.org/comment/100017), [OpenGameArt FAQ](https://opengameart.org/content/faq), [OGA-BY 3.0 FAQ](https://opengameart.org/content/oga-by-30-faq), [OGA other licences](https://lpc.opengameart.org/node/15072) |
| VSCO 2 Community Edition and VCSL are CC0 | Confirmed: Versilian's page says VSCO 2 CE is "under a Creative Commons 0 (i.e. public domain) license", and the VCSL README says "This collection is under a Creative Commons 0 license", with a CC0-1.0 LICENSE file. Take them from Versilian's own release | [Versilian VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/), [VCSL on GitHub](https://github.com/sgossner/VCSL), [Versilian VCSL](https://versilian-studios.com/vcsl/) |
| In a Capacitor iPhone app, the app's audio session category controls the silent switch | Still not confirmed (searched 25 December 2026): no primary source. The Capawesome Audio Session plugin sets the app-wide AVAudioSession category on iOS, but its docs don't say whether that reaches the web view's Web Audio or the silent switch, and Apple forum threads titled "WKWebView ignores AVAudioSessionCategory" suggest it may not. Setting `navigator.audioSession.type` inside the web view may be the more reliable lever. Test on a device. A later search found WebKit reports that Web Audio obeys the silent switch by default and that `navigator.audioSession.type = "playback"` works around it, but nothing on Capacitor's web view | [Capawesome Capacitor Audio Session plugin](https://capawesome.io/docs/sdks/capacitor/audio-session/), [Apple Developer Forums: WKWebView ignores AVAudioSessionCategory](https://developer.apple.com/forums/thread/24464) |
| Game loudness guidelines for phones | Corrected: −18 LUFS is Sony's handheld-console target; GANG/IESD gives −16 ±2 for mobile, and −1 dBTP. We target about −17 | [IESD Mix Reference Levels (PDF)](https://www.audiogang.org/wp-content/uploads/2015/04/IESD-Mix-Ref-Levels-v03.02.pdf), [Youlean summary](https://youlean.co/?p=26839) |
| Marfa is Hyderabad drumming from the Siddi community | Corrected: also the Hadhrami (Chaush) community of Barkas; played at weddings and at Ganesh processions too | [Wikipedia](https://en.wikipedia.org/wiki/Marfa_(music)), [The News Minute](https://www.thenewsminute.com/telangana/hyderabad-s-marfa-music-yemeni-beats-bring-citys-festivities-life-108149), [Siasat](https://www.siasat.com/hyderabad-yemeni-marfa-originating-from-yemen-still-in-demand-2320123), [Local Samosa](https://www.localsamosa.com/people-culture/marfa-music-and-dance-8961345) |
| "Sannayi" is a Telangana shehnai-like reed | Still not confirmed (searched 25 December 2026); the Telugu-region reed in sources is the nadaswaram ("sannai" in Telugu), so the text says "nadaswaram- or shehnai-like" | [Wikipedia: Shehnai](https://en.wikipedia.org/wiki/Shehnai), [Wikipedia: Nadaswaram](https://Www.Wikipedia.org/wiki/Nadaswaram) |
| Mohanam and Bhupali are the same five-note major scale; keherwa has 8 beats and dadra 6 | Confirmed for the scale; the rhythm lengths were confirmed later (see the rupak row below) | [Wikipedia: Mohanam](https://en.wikipedia.org/wiki/Mohanam), [Wikipedia: Bhoopali](https://en.wikipedia.org/wiki/Bhoopali) |
| The koel calls mostly from March to June | Confirmed as the pattern across the subcontinent; no Hyderabad-only record | [Birds of IIT Kanpur](https://birds.iitk.ac.in/node/54), [Wikipedia: Asian koel](https://Www.Wikipedia.org/wiki/Asian_koel) |
| Freesound has about 150 CC0 tabla strokes | Corrected earlier, and the correction holds: the CC0 search for "tabla" returns 150 sounds. About 6 of the first page's 15 are loops or rhythms and the rest single hits, so there are fewer than 150 single strokes. The count changes over time | [Freesound search: tabla, CC0](https://freesound.org/search/?q=tabla&f=license%3A%22Creative+Commons+0%22) |
| Game precedents: notes in key, distance measured on screen, music that grows, "one song" complaints, harp for rain, storm music softened | Confirmed (25 December 2026): harp for rain in a stormy city builder (Against the Storm's composer describes rain shown through harps and plucked strings) | [GamesHub: Against the Storm and its compelling, continuous rain](https://www.gameshub.com/?p=2637206) |
| Game precedents: notes in key (road builder), distance measured on screen (theme-park game), music that grows and softened storm music (snowbound city builder), "effectively one song" (small island builder) | Still not confirmed (searched 25 December 2026): Frostpunk 2's store pages say its music matures as the city grows, but nothing found on layers or softened storm music; no source found for "effectively one song" (Islanders reviews only say the music is repetitive); no Parkitect statement on screen distance; Mini Motorways notes in key not found (Mini Metro's harmony follows its lines). Unchecked research notes | The game notes in Sources, [Epic: Frostpunk 2 soundtrack](https://store.epicgames.com/p/frostpunk-2-frostpunk-2-original-soundtrack-715505) |
| Some Pixabay files are AI-made | Confirmed (25 December 2026): Pixabay accepts uploads marked "AI-generated" | [Pixabay FAQ](https://pixabay.com/service/faq/) |
| SoundHound's free version, with ads, takes humming and singing | Confirmed (25 December 2026): free with ads; sing or hum to search | [App Store: SoundHound](https://apps.apple.com/gb/app/soundhound/id355554941) |
| `StereoPannerNode` works on iPhone and Android; `AudioContext` takes a `sampleRate` | Confirmed. caniuse shows `StereoPannerNode` in iOS Safari 14.5+ and current Chrome for Android (about 97% global support). MDN documents the `sampleRate` option (3,000 to 768,000 Hz, with a NotSupportedError for a rate the browser can't use), and caniuse shows it in Safari 14.1+, iOS Safari 14.5+ and current Chrome for Android | [caniuse StereoPannerNode](https://caniuse.com/mdn-api_stereopannernode), [MDN AudioContext() constructor](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/AudioContext), [caniuse AudioContext sampleRate option](https://caniuse.com/mdn-api_audiocontext_audiocontext_options_samplerate_parameter) |
| The browser's compressor adds about 3 dB of make-up gain | Still not confirmed (searched 25 December 2026): the 2014 W3C thread says the node uses "some sort of automatic make up gain" but gives no figure; measured in the sound test page | [public-audio mailing list](https://lists.w3.org/Archives/Public/public-audio/2014JulSep/0012.html) |
| Raga Yaman is Kalyani in Carnatic music: seven notes with a raised Ma, like the Lydian mode | Confirmed (general references only). Its traditional time is the first part of the night, so the text no longer calls it an evening raga, because Heritage plays at any time | [Wikipedia: Thaat](https://en.wikipedia.org/wiki/Thaat), [Wikipedia: Yaman](https://en.wikipedia.org/wiki/Yaman_(raga)) |
| Kafi's scale is Kharaharapriya: flat Ga and Ni, like the Dorian mode | Confirmed for the Kafi thaat; raga Kafi sometimes touches natural Ga and Ni, which a scale-only use doesn't need | [Wikipedia: Thaat](https://en.wikipedia.org/wiki/Thaat), [Wikipedia: Kharaharapriya](https://en.wikipedia.org/wiki/Kharaharapriya) |
| Khamaj's family is Harikambhoji (the major scale with a flat Ni); raga Khamaj rises with natural Ni and falls with flat Ni | Confirmed; the text now gives the raga's two Ni's rather than only the family's flat Ni | [Wikipedia: Thaat](https://en.wikipedia.org/wiki/Thaat), [Wikipedia: Harikambhoji](https://en.wikipedia.org/wiki/Harikambhoji) |
| Bilawal is Shankarabharanam, the ordinary major scale | Confirmed | [Wikipedia: Thaat](https://en.wikipedia.org/wiki/Thaat) |
| Mohanam's five notes (Sa Re Ga Pa Dha) lie inside Yaman, Khamaj and Bilawal; Kafi has Sa Re Ma Pa Dha instead | Confirmed from the scales' note lists; the tap notes and stings rely on it | [Wikipedia: Thaat](https://en.wikipedia.org/wiki/Thaat) |
| Rupak has 7 beats (3+2+2) and starts on its 'empty' beat; teentaal 16; keherwa 8 (4+4); dadra 6 (3+3) | Confirmed. This also settles the older row's unchecked keherwa and dadra lengths | [NIOS Hindustani Music, chapter 3 (PDF)](https://www.nios.ac.in/media/documents/Hindustani_Music_242/hindustanimusictheorybook1/HMB1Ch3.pdf), [University of Washington: Thekas](https://sites.math.washington.edu/~gangolli/Music428Thekas.html) |
| Carnatic rupaka tala is 3 beats, so the text says 'Hindustani rupak'; Adi tala has 8 beats | Still not confirmed (searched 25 December 2026) (a search found Hindustani rupak is 7 beats and starts on khali, but no source for a 3-beat Carnatic rupaka or an 8-beat Adi tala) | – |
| The best-known version of 'Vande Mataram' is sung in raga Desh | Confirmed; many versions in other ragas exist, so every piece's near-tunes list names the national song instead of only avoiding Desh | [Scroll.in](https://scroll.in/article/675445/a-short-recorded-history-of-the-contentious-national-song-vande-mataram), [Deccan Herald](https://www.deccanherald.com/features/music/prayer-march-song-anthem-the-many-colours-of-vande-mataram-3798738), [Wikipedia: Desh](https://en.wikipedia.org/wiki/Desh_(raga)) |
| Raga Desh is a close cousin of Khamaj | Confirmed (25 December 2026): Desh is in the Khamaj thaat and "very similar to raga Khamaj"; Vande Mataram is its best-known use | [Wikipedia: Desh (raga)](https://en.wikipedia.org/wiki/Desh_(raga)) |
| Telangana's statehood movement made wide use of folk songs, so many folk tunes carry politics | Confirmed | [CLCWeb, Purdue](https://docs.lib.purdue.edu/clcweb/vol24/iss1/10), [EJMS](https://revistia.com/index.php/ejms/article/view/6031), [Madras Courier](https://madrascourier.com/art-and-poetry/dhoomdham-the-art-of-rebellion/) |
| The sarangi is a bowed string close to the voice; the tanpura is a plucked drone on Sa and Pa (Ma or Ni for some ragas, Ni for Yaman) | Confirmed. The santoor was dropped from the design | [The Met](https://www.metmuseum.org/toah/hd/indi/hd_indi.htm), [Swarganga](https://www.swarganga.org/articles/icmconcepts/icm35) |
| The kinnera is a Telangana ballad instrument, played mostly by Dalit communities (Dakkali, Madiga) and the Chenchu tribe, with bamboo, gourds and 7 to 13 frets ('steps') | Corrected: 'two-string' was dropped, because only one source gives a string count | [The News Minute](https://www.thenewsminute.com/article/telanganas-last-12-step-kinnera-player-mogulaiah-wants-govt-save-dying-art-form-155991), [Wikipedia: Darshanam Mogilaiah](https://en.wikipedia.org/wiki/Darshanam_Mogilaiah) |
| Darshanam Mogulaiah calls himself the last player of the 12-step kinnera and played on a Telugu film's title song | Confirmed (25 December 2026): the 12-step claim, and the film is Bheemla Nayak (2022), whose title song opens with his kinnera prologue | [The News Minute](https://www.thenewsminute.com/article/telanganas-last-12-step-kinnera-player-mogulaiah-wants-govt-save-dying-art-form-155991), [Telangana Today](https://telanganatoday.com/pawan-kalyan-honours-mogulaiah-of-bheemla-nayak-title-song-fame) |
| The dappu is the Madiga community's drum, long stigmatised and tied to funerals, now a symbol of pride; it is central to the statehood and Madiga reservation movements and used by parties | Confirmed; it supports the 'never funeral or rally patterns' rule | [The News Minute: parties](https://www.thenewsminute.com/article/social-and-political-paradox-telangana-bjp-adopting-dappu-156269), [The News Minute: training](https://www.thenewsminute.com/telangana/revive-dappu-s-rhythmic-drum-beats-telangana-training-more-artists-146016), [Deccan Herald](https://www.deccanherald.com/india/telangana/dalit-family-ostracised-for-not-following-traditional-occupation-in-telangana-16-held-3204302) |
| Teenmaar is played at Bonalu and Ganesh immersion, and also at weddings and rallies | Confirmed; keeping it out of Folk keeps it special for festivals, though it isn't only a festival beat | [Deccan Chronicle: immersion](https://www.deccanchronicle.com/southern-states/telangana/devotees-dance-their-way-to-immersion-points-1990561), [The Hans India](https://www.thehansindia.com/news/cities/hyderabad/hyderabad-old-city-bonalu-ends-on-high-octane-note-895475), [Deccan Chronicle: folk beats](https://www.deccanchronicle.com/southern-states/telangana/folk-beats-dominate-ganesh-fest-1901989) |
| Teenmaar's pattern is a 3+3+2 grouping | Still not confirmed (searched 25 December 2026): no source gives teenmaar's grouping; Folk keeps avoiding 3+3+2 as a precaution | – |
| Marfa is Hyderabad drumming of the Siddi and Chaush communities, at weddings and Ganesh processions | Corrected: the marfa is a kettledrum (pot-shaped handi in Hyderabad), played with a daff frame drum, dhol and steel pots, not 'frame drums' | [The News Minute](https://www.thenewsminute.com/article/hyderabad-s-marfa-music-yemeni-beats-bring-citys-festivities-life-108149), [Siasat](https://www.siasat.com/hyderabad-yemeni-marfa-originating-from-yemen-still-in-demand-2320123), [Telangana Today](https://telanganatoday.com/hyderabads-marfa-bands-see-bookings-soar-ahead-of-ganesh-immersion) |
| Dholak ke Geet are Dakhni women's wedding dholak songs that grew from Sufi chakki-nama songs | Confirmed (25 December 2026): Dakhni women's songs sung with the dholak at weddings, grown from "Chakki Naama" grinding songs of Sufi tradition | [Wikipedia: Dholak ke Geet](https://en.wikipedia.org/wiki/Dholak_ke_Geet), [The Hans India](https://www.thehansindia.com/news/cities/hyderabad/a-researcher-revives-forgotten-shaadi-rituals-with-dholak-ke-geet-936701) |
| Bathukamma and Bonalu songs are sung in worship; Oggu katha is a sacred sung story; Burra katha's 'tandana' chorus is well known and was used in political campaigns | Still not confirmed (searched 25 December 2026): Oggu katha as a sacred sung story and the Burra katha "tandana" chorus (with political use in the Telangana struggle) are supported; nothing found on Bathukamma and Bonalu songs in worship. Folk avoids all of them either way | [Wikipedia: Oggu Katha](https://en.wikipedia.org/wiki/Oggu_Katha), [Wikipedia: Burra katha](https://en.wikipedia.org/wiki/Burra_katha) |
| A DelayNode in a feedback loop can't go below one 128-frame render block, so a looped Karplus–Strong pluck at 24 kHz tops out near 187 Hz | Confirmed; computing plucks in TypeScript avoids the limit | [W3C Web Audio API 1.1](https://www.w3.org/TR/webaudio-1.1/) |
| VSCO 2 CE (CC0) has harp, violin, viola and cello sections, and a solo violin and contrabass | Confirmed: the Strings folder holds exactly six folders (Cello Section, Harp, Solo Contrabass, Solo Violin, Viola Section, Violin Section), and GitHub shows the licence as CC0-1.0. The bowed line is the retuned solo violin | [VSCO-2-CE Strings folder](https://github.com/sgossner/VSCO-2-CE/tree/master/Strings), [VSCO-2-CE repository (CC0-1.0 licence)](https://github.com/sgossner/VSCO-2-CE) |
| Vite's import.meta.glob without eager lazy-loads each matched file as its own chunk | Confirmed; the split is per file, so bank.ts calls a style's loaders, and no score is also imported directly | [Vite: Glob Import](https://vite.dev/guide/features.html) |
| An AudioBuffer's memory is freed only by garbage collection; no call frees it at once | Confirmed (the spec has no such call) | [W3C Web Audio API 1.1](https://www.w3.org/TR/webaudio-1.1/) |
| Decoded Web Audio data is 32-bit float, so one mono second at 24 kHz takes 96 KB | Confirmed: MDN says AudioBuffer data is "non-interleaved IEEE754 32-bit linear PCM" (`getChannelData` returns a `Float32Array`), and the W3C spec says `decodeAudioData` resamples to the context's rate. 24,000 samples × 4 bytes = 96,000 bytes: 96 KB in decimal units (about 94 KiB). MDN is the source for the 32-bit part, because the W3C page was cut off before its AudioBuffer section | [MDN AudioBuffer](https://developer.mozilla.org/en-US/docs/Web/API/AudioBuffer), [W3C Web Audio API 1.1 (decodeAudioData resampling, sampleRate option)](https://www.w3.org/TR/webaudio-1.1/) |
| Browsers decode a file at its own rate before resampling to the context's rate, and decoding empties the bytes it is given | Still not confirmed (searched 25 December 2026): resampling to the context's rate is confirmed (MDN); nothing found on the decoding peak or the emptied bytes. The sound test measures the decoding peak | [W3C public-audio list, 2012](https://lists.w3.org/Archives/Public/public-audio/2012OctDec/0508.html), [Chromium audio_decoder.cc](https://chromium.googlesource.com/chromium/src.git/+/70.0.3524.1/content/renderer/media/audio_decoder.cc), [W3C public-audio list, 2014](https://lists.w3.org/Archives/Public/public-audio/2014JanMar/0051.html) |
| Nobody owns a raga or a scale; copyright protects particular melodies | Confirmed for US practice; Indian law wasn't checked directly | [Second Circuit, 23-905](https://law.justia.com/cases/federal/appellate-courts/ca2/23-905/23-905-2024-11-01.html), [Compendium (Third), ch. 800 (PDF)](https://www.copyright.gov/comp3/chap800/ch800-performing-arts.pdf) |
| Google's 'hum to search' and SoundHound identify songs from humming, for free | Corrected: Google takes humming, whistling and singing, not a played instrument; SoundHound's free version has ads; both match only recorded songs and often miss, so 'no match' proves nothing | [Google blog](https://blog.google/products/search/hum-to-search/), [TechCrunch](https://techcrunch.com/2020/10/15/google-introduces-song-matching-via-humming-whistling-or-singing), [Guiding Tech](https://www.guidingtech.com/8572/identify-song-by-humming-tune-using-3-web-apps/) |
| 'Ek pauna' means one three-quarter cup of chai | Corrected: the order is real, but one source says a pauna is a milky chai (about three parts milk), not a part-filled cup; the title is glossed 'one Irani chai' | [The News Minute](https://www.thenewsminute.com/article/ek-pauna-do-biscoot-why-hyderabads-irani-cafes-are-disappearing-115625), [Wikipedia: Irani café](https://www.wikipedia.org/wiki/Irani_chai) |
| Freesound needs a free account to download, and its API needs a key, plus a login for original files | Confirmed: the FAQ says "To download a sound, first make sure you are logged into your registered account". The API needs a key (token) on every request, and its Download Sound resource is marked "OAuth2 required", so original files need a user login through OAuth2. The FAQ doesn't say in so many words that registering is free, but Freesound presents the whole service as free | [Freesound FAQ](https://freesound.org/help/faq), [Freesound API authentication](https://freesound.org/docs/api/authentication.html), [Freesound APIv2 resources (Download Sound, OAuth2 required)](https://freesound.org/docs/api/resources_apiv2.html) |
| The Android app pauses sound on Capacitor's app-pause event as well as `visibilitychange`, and goes quiet when another app takes over sound, such as a call or music | Corrected: Capacitor's App plugin has `pause` and `resume` events (since 4.1.0), so the pause part holds. Going quiet isn't automatic: on Android, fading out when another app takes focus (Android 12+) and muting during a call apply only to apps that request audio focus themselves (with USAGE_MEDIA or USAGE_GAME). Capacitor's App plugin docs say nothing about audio focus, and a long-standing Chromium bug says Android WebView doesn't request it, so a small native plugin is likely needed. Whether the web view's Web Audio reacts to a call by itself is still a device test | [Capacitor App plugin API](https://capacitorjs.com/docs/apis/app), [Android: Manage audio focus](https://developer.android.com/media/optimize/audio-focus), [Chromium issue 429192: Android WebView does not request audio focus](https://groups.google.com/a/chromium.org/g/chromium-bugs/c/KwRhlCcCS4s) |

## Review notes

- **Every sound now runs on real seconds.** Rain follows a smoothed level and "heavy spells" of at least 15 seconds. Festival pieces are 50 seconds, fit their 60-second month and split fairly when two festivals share one. Payday has a 0.25-second everyday version, and the full chime is saved for record months.
- **Night and monsoon became arrangements, not separate pieces.** The music list was recounted: about 19 minutes written, and about 6 to 7 for the first build. We ask chapter 3 how long a visible day lasts.
- **The numbers now add up:** a 24 kHz audio context halves memory, the budget table shows each line and its sum (18.2 MB High, 10.8 MB Low), and "about 8 sounds at once" counts the music as one. Beds have a fixed order. Slider defaults no longer stack on the mastering, and a trim follows the limiter. Unlocking happens in a safe order.
- **The zoom blends smoothly** around the phone's default zoom, and near sounds reach full volume at Low's top zoom of 1.0. Businesses are also faintly heard at mid zoom.
- **Missing sounds were added:** the airport, trams, the underground view, parks, factories, fires without sirens, cricket, tankers, the summer and winter sets, Charminar's pigeons, boats, lake states, the Golconda clap, a landmark sting, the film studio, your transport companies, and the photo shutter.
- **Respect rules were tightened:** festival sound stays 3 tiles from every place of worship; each story card picks its music (1687, 1948 and 2014 neutral; the Great Rain only rain); the small-day tone is wooden; each festival has its own instruments; Ramzan nights is the calmest piece; there are care rules for dappu, marfa and kinnera; and a `reviewed` gate stops production builds. Haleem bhattis crackle and bubble rather than sizzle, which changes chapter 8's wording.
- **Facts were corrected:** the unlock events, `audioSession` from Safari 16.4, the loudness guideline (−17 LUFS, inside IESD's mobile range), marfa's two communities, the nadaswaram-like reed, the tabla count, and the Sonniss, BBC, OpenGameArt and Pixabay licence wording. Family recordings are now the game's own content, not CC0.
- **The work is spelled out:** who does what (Claude can't hear, so you and the reviewers listen), how many recordings each step needs, a two-part sound test, the technical order, pure test files kept apart from browser code, and `audio:render` so code-made sounds and scores can be measured.
- **The music became five styles that take turns (24 December 2026).** The owner said yes to Claude composing (decision 1) and asked for 3 to 5 types of music (decision 2). Section 3 now has Café, Folk, Heritage, Modern and Cosy, a Mix that grows with the city, and a Music style setting. The reviews gave each melodic style its own scale, kept Café's harmonium from leading so it can't sound like qawwali, added a Dakhni wedding-dholak colour to Folk and a Carnatic veena voice to Heritage, named the kinnera's and dappu's communities and the songs Folk never quotes, and moved Folk's arrival to history chapter 1 so it isn't "the village music". The first build now has two pieces in each of two styles (about 11.5 minutes), about 46 minutes are written in all, and music loads as a core bank plus one style bank: 18.3 MB on High and 11.3 MB on Low. These replace the earlier figures above: about 19 minutes written, 6 to 7 for the first build, and 18.2 and 10.8 MB.
- **Follows chapter 9's accepted review proposals (25 December 2026):** on High, every built style's instrument banks load once and stay loaded instead of swapping; Low keeps swapping. The decoded-sound budget (16 MB or less on High) is measured with all styles loaded, in step 4. Whether night music still plays under chapter 5's Always day switch is settled in step 6.

## Sources

Research notes:
- [Controls, app stores and sound](../../research/topics/controls-app-stores-and-sound.md)
- [Hyderabad](../../research/topics/hyderabad.md)
- [Engine and open source](../../research/topics/engine-and-open-source.md)
- [Cozy builders](../../research/games/cozy-builders.md) (Mini Motorways, Islanders, Townscaper)
- [Parkitect](../../research/games/parkitect.md) (distance measured on screen)
- [Planet Coaster 2 and Planet Zoo](../../research/games/planet-coaster-2-and-planet-zoo.md) (crowd sound from density)
- [Frostpunk 2](../../research/games/frostpunk-2.md) (music that grows; softened storm music)
- [Against the Storm](../../research/games/against-the-storm.md) (harp for rain)
- [Pocket City 2](../../research/games/pocket-city-2.md) (the cheer on accepting a request)
- [Cities: Skylines](../../research/games/cities-skylines.md) (building loops with short sounds on top; quiet schools at night)

Plan chapters and decisions:
- [Chapter 1: Gameplay and goals](01-gameplay-and-goals.md)
- [Chapter 2: Simulation and money](02-simulation-and-money.md)
- [Chapter 3: The look](03-the-look.md)
- [Chapter 7: Engine and tech](07-engine-and-tech.md)
- [Chapter 8: The Hyderabad layer](08-the-hyderabad-layer.md)
- [The owner's decisions](../../decisions.md)
- Step 1's code: `src/audio/sfx.ts`, `src/scenes/CityScene.ts`, `src/config.ts`

External sources: the links in the Checked facts table above.
