# Chapter 6: Sound

> Part of the game plan, chapter 6 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by three critics and fact-checked against official sources. Status: draft for the owner to review.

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

Under it all is light, warm music with no singing: tabla or dholak keeping a gentle beat, a plucked string or a bansuri flute carrying a simple tune. It is calm enough for an hour of play and rests between pieces. Nothing sounds like an alarm, and nothing makes fun of a faith or a festival.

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
| Advisor card | A card from the advisor: a 3-note motif | Per card | 3 | 0.6 s |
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

Every festival month from Village tier, featured or not, gets the same: a 3-second sting at the month's start, its 50-second piece, one bed and three or four one-shots. Year 1 stays calm, as chapter 8 asks: in its January only the Sankranti welcome plays, as wind and fluttering kites under the first city piece, with no sting and no festival piece.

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
- **Chapter 5:** this chapter decides that the Start tap unlocks sound and plays the theme's first phrase, and that tutorial arrows use the normal tap and drag sounds. Chapter 5 decides the tutorial's pacing, the settings screen's layout, the iPhone silent hint's look, and haptics (phone vibration).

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

### The style

Light, warm and instrumental, with no singing: a café on a quiet afternoon, not a temple, a wedding hall or a film song. **Indian instruments with Deccan and Telangana colours,** played gently over a cosy base. Every piece, even a day piece, has at least one Telangana colour (kinnera-like plucks, dappu-like drums) and one Hyderabadi colour (tabla and harmonium phrasing like the city's light ghazal and wedding dholak songs, without voice). Our instruments are "-like" because many are built from code or retuned samples.

| Instrument | Why it fits | Used for | Reviewers check |
|---|---|---|---|
| Tabla, dholak | The gentle everyday beat of light and folk music | City pieces, Ramzan nights | |
| Dappu-like frame drum, teenmaar beat | Telangana's festival drum, played at Bonalu and Ganesh processions | Bonalu, Ganesh immersion | Its community history (below) |
| Marfa-like frame drums | Hyderabad's Afro-Arab drumming, from the Siddi and Hadhrami (Chaush) communities, heard at weddings and Ganesh processions | The City awards sting, mixed with dappu-like drums and tabla, so the awards belong to no single community | Yes |
| Kinnera-like two-string plucks | A Telangana folk ballad instrument | City melodies, history chapter 1 | Its community history |
| Sitar-like plucks | North and south Indian music meet in the Deccan | Melodies, tap notes | |
| Bansuri flute | Open air: lakes, kites, mornings | Lake music, Sankranti | |
| Harmonium-like reeds | Homely; the city's light ghazal | Night arrangements, Ramzan nights | |
| A nadaswaram- or shehnai-like reed (Telugu "sannai"; local name not confirmed yet) | Festive brightness, but strongly tied to temple and wedding music | At most a short phrase in Bonalu | Yes |
| Harp-like and jalatarangam-like plucks (tuned water bowls, made in code) | Sound like rain; a stormy city builder uses harp for rain (not confirmed yet) | Monsoon arrangements, history chapter 3 | Never bell-like |

We avoid "exotic India" drone wallpaper, snake-charmer pipes, "Arabian" scales for the Old City or Ramzan nights, and film songs, which are copyrighted.

City pieces use the five-note major scale (Mohanam in Carnatic music, Bhupali in Hindustani): cheerful, and any tap note fits. Tempo: 76 to 92 beats a minute by day; festivals at their own tempos (the table above). Rhythms: keherwa and dadra.

### The pieces

| Piece | How many | Length | Minutes |
|---|---|---|---|
| Main theme on a 5-note "city story" tune (its first phrase plays at Start) | 1 | 60 s | 1 |
| City pieces, each with day, night and monsoon arrangements in one score: "Ek Pauna" (the café), "Lake breeze", "Bazaar walk", "Hallu Hallu" ("slowly") | 4 | 2–3 min | about 10 |
| Festival pieces, original and secular, each in two 25-second halves | 5 | 50 s | about 4 |
| History chapter themes on the city-story tune | 5 | 30 s | 2.5 |
| The shared neutral card music | 1 | 30 s | 0.5 |
| Stings: goal, big, chapter, landmark, awards, welcome back, business grows, first rain, sun returns, and 5 festival stings | 14 | 1.5–5 s | about 0.8 |

About 19 minutes are written in all. The arrangements reuse the same notes, so you hear about 35 minutes of different music. The piece titles use words chapter 8 has confirmed, with the English meaning shown.

**History chapter themes:** kinnera- and sitar-like plucks for the Qutb Shahi city; a sarangi-like bowed line with a light European lilt for the Nizams' palaces and their clocks; harp- and jalatarangam-like rain for After the Great Rain; an original string swing for the cinema years; soft synth and tabla for Cyberabad.

**Each story card picks its music,** so a lively theme never plays under a hard moment:

| Card | Music |
|---|---|
| All three cards of history chapter 1; City of pearls; Planning for water; Lights, camera; Cyberabad; Trains and lights | The chapter's theme |
| The twin cities; The tamarind tree; Landmarks for everyone (cards naming places of worship or a rescue) | Calm: the theme's hum and melody only, no rhythm |
| New rulers (1687); Joining India (1948); A new state (2014) | Neutral: one shared slow hum and plucks, the same for each |
| The Great Rain ("many lives and homes were lost") | No music, only soft rain |

No card ever gets an anthem, a patriotic song or marching drums.

### How the music follows the game

- **Silence first:** until the calendar starts (the first home stands), you hear only the land. The one exception is the theme's first phrase at the Start tap. Then "Ek Pauna" fades in.
- **It grows with the city:** each piece has four layers (hum, melody, rhythm, sparkle). A Mohalla hears two, Village adds rhythm, and Town and above get all four. A snowbound city builder also starts sparse and fills out as you progress (not confirmed yet).
- **It rests:** 20 to 60 seconds of ambience after each piece, and no city piece repeats until all four have played. A small island builder was criticised for being "effectively one song" (not confirmed yet).
- **Night and monsoon** are arrangements, not new pieces: at the next bar line, with a 3-second crossfade, night drops the rhythm, softens the melody and adds the hum; from June to October the monsoon arrangement swaps in rain-like plucks. A piece that starts at night plays 10% slower.
- **Paused:** the music drops 6 dB and loses its rhythm, so the game breathes while you plan. Fast-forward keeps the calm tempo.
- **Stings** play in the current key, on the next beat if one is due within a quarter of a second. They duck the music by 8 dB and the ambience by 4 dB.
- **Festival month:** the sting plays at the month's start, and the festival piece replaces the current piece at the next bar with a 3-second crossfade. It fades out at the month's end; at ×2 or ×3 it may run up to 10 extra seconds to finish its phrase. When two festivals share a month, each plays its first half (25 s), in an order that alternates every year. A test checks that both get equal time.
- **Heavy spells** bring the monsoon arrangement with a soft pulse, never tense music, because floods come often. A snowbound city builder re-scored its frequent storm music at lower intensity for the same reason (not confirmed yet).

### For the builder

- Scores are TypeScript files, `src/audio/music/scores/<id>.ts`: `Score { id, bpm, beatsPerBar, key, scale, layers: { hum, melody, rhythm, sparkle }, sections, form, arrangements: { night, monsoon } }`. A melody is a text line such as `"d4:2 e4 f#4~a4:3 . | b4 a4 f#4:4"` (note:beats; `.` a rest; `~` a slide between notes, needed for bansuri and sitar-like lines). Rhythm lines name tabla strokes (`dha`, `na`, `tin`, `ge`).
- `src/audio/music/sequencer.ts` schedules notes 0.2 s ahead on the audio clock (0.35 s on Low), topped up from `CityScene.update()` and a 50 ms backup timer.
- **Voices:** sitar- and kinnera-like plucks are made in code (a noise burst through a tuned delay). Other melodic instruments use samples at least every 3 to 4 semitones (VSCO 2 Community Edition's harp and strings, plus our own recordings), retuned with `playbackRate` by no more than 2 semitones, so they never sound like chipmunks. Pads come from two slightly detuned oscillators.
- Build only the system decision 1 picks. `npm run music:midi` (exporting to MuseScore, a free notation program) comes later, if ever.
- `StoryCard` in chapter 8's `src/data/chapters.ts` gets a `music: 'theme' | 'calm' | 'neutral' | 'rain'` field. This is a proposed change to chapter 8.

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
| Pixabay | Free, but files may not be passed on "on a standalone basis". Our cautious reading is that a public repository of raw files does that. Some of its files are reported to be AI-made (not confirmed yet) | No. So, answering chapter 7, Pixabay stays out of `check:credits` |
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
| Marfa-like drums | A friend's daf or other frame drum | Leave marfa out of the awards sting |
| Bansuri, harmonium | Freesound CC0 notes | A VSCO 2 CE flute or reed, named "-like" |
| Sannai or shehnai-like, sarangi-like | A VSCO 2 CE woodwind or bowed sample, retuned | Code |
| Sitar- and kinnera-like plucks, jalatarangam-like tones | Code | None needed |

**Who does what.**
- **Claude** writes the code recipes and scores, searches Freesound and Kenney, writes a shortlist with links and the licence lines, and writes the packing scripts. Claude can't hear anything.
- **You** download the files and listen to each one, then tick it in the sound test page. Freesound needs a free account to download, and its API needs a key, plus a login for original files (not confirmed yet). You also judge the music by ear.
- **The Hyderabadi reviewers** hear every festival, crowd, voice, instrument and music entry before it ships.
- **How many:** about 20 recordings for the first build (clinks, wind, birds, rain, crickets, traffic, the chai stall), and about 90 to 110 for the full game.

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
- **Instruments with community history:** dappu, marfa and kinnera are presented as proud Telangana and Hyderabadi art, never as noise or a joke. Rhythms are celebratory ones the reviewers approve, never funeral or rally patterns. Real players are recorded only with their consent and a credit line, and no named living artist is imitated.
- **History, politics and disasters:** music is chosen card by card (section 3). Never an anthem, patriotic song or party jingle; Independence Day and Formation Day get the shared small-day tone. No screams, sirens or wailing.
- **Voices:** blips carry no words, so no accent is mocked. Recorded cheers come later and use only words marked `checked` in `src/data/words.ts`, through the same production gate as bubbles. "Hau" means "yes" in Dakhni, so it is used only as a reply. Cheers can be "Shabaash!", "Bhale!" and "Zabardast!" once the reviewers confirm them. Several voices (women and men, Telugu and Dakhni speakers) are picked at random, never by a citizen's looks, neighbourhood or level.

**The review gate.** Every festival, crowd, voice, instrument-sample and music entry in `audio/catalog.json` has `reviewed: { by, date } | null`. Production builds fail while it is null, as chapter 8's test does for story cards, and development builds show a "draft" badge in the sound test page. Reviewer notes go in `docs/hyderabad/REVIEW.md`. The music sketches are in the reviewers' first batch.

## 6. The tech, briefly

Chapter 7 owns the code structure. The sound code must do the following:

- **Use plain Web Audio, not Phaser's sound system.** Step 1 already does, and Phaser's sound manager has only volume, mute, rate and detune: no buses, ducking or sequencer, and no code-made sounds tuned to the music. Phaser's audio is switched off (`audio: { noAudio: true }`), so it can't start a second engine.
- **Unlock on the first tap.** Browsers keep sound off until a real tap. The events that count are `pointerup` from a finger, `touchend`, `keydown`, and `mousedown` on a computer (`click` is kept as an extra listener). A finger's touch-down does not count. Step 1 creates its sound at a drag's touch-down, so its first pop can be silent.
- **The order:** code-made sounds are baked into sound buffers at boot in an `OfflineAudioContext`, which needs no tap. `PreloadScene` downloads the sound files but keeps them as raw bytes. The first real tap creates the one live audio context and resumes it. In a new city that tap is Start, which plays the theme's first phrase from baked buffers at once. A returning player has no Start (chapter 5 has no title screen), so the tap is usually **Play** on chapter 5's "While you were away" card, which plays the welcome-back sting instead. Then it decodes the downloaded files; until they are ready, the code-made versions stand in.
- **Respect the iPhone silent switch,** as iPhone players expect. Where Safari offers it (`navigator.audioSession`, from Safari 16.4), the type is set to "ambient", which obeys the switch and lets your own music keep playing; WebKit already treats Web Audio this way by default. Chapter 5's settings get "Play sound when my iPhone is on silent" (off by default), which sets "playback" and pauses other music. A web page can't see the switch, so iPhones show one gentle hint once, after the first tap: "No sound? Your iPhone may be on silent", with a button that turns the setting on. This departs from the research note, which suggested "playback" for everyone.
- **One format, MP3,** which every phone and browser we support plays. Ogg Vorbis has no support in iPhone Safari before iOS 17.4 and only partial support until 18.4, and Opus is partial until 18.4. Short sounds are packed as audio sprites: one start-up UI file and one file per later set.
- **A low sample rate for memory.** Decoded sound is turned into the audio context's own rate, often 48 kHz on phones (192 KB a second), whatever the file's rate. So the live context is created at 24 kHz (96 KB a second), which halves memory and loses nothing a phone speaker plays, since section 7 already cuts sharp highs. The sound test checks this on both phones (the `sampleRate` option is not confirmed yet for iPhone Safari). If a phone misbehaves, it uses its own rate and keeps fewer beds decoded (section 8).
- **Decode short sounds, stream long ones.** Only short sounds, loops and samples are decoded. The season's and current festivals' sets are decoded one game month ahead and freed a month after, and the next two months' files are kept compressed in memory (about 400 KB), so a festival never starts silent at ×3 on slow data.
- **At most about 8 sounds at once.** These are the things you can pick out: up to 3 beds, up to 4 one-shots and the music, which counts as one even though up to 6 short notes overlap inside it. On Low: 2 beds, 3 one-shots and 4 music notes. At the cap, a new sound replaces the oldest lower-priority one if it outranks it, or it is skipped. The sound test page measures the CPU cost on the cheap Android phone.
- **Louder when zoomed in:** section 2's near rule, with gentle left-right panning on High.
- **Hidden tab:** chapter 7's `lifecycle.ts` suspends the audio context. It is also suspended while everything is muted, which saves battery. Safari's extra `'interrupted'` state (for example during a phone call) is treated like `'suspended'`. If `resume()` hasn't finished 1 second after a tap, the game closes the context and makes a new one, reusing the decoded sounds. The music's timing runs on the audio clock, so a pause never knocks it out of step.
- **Sliders:** Music, Effects and Ambience, each 0 to 100 and defaulting to 100, plus **Mute all** (step 1's mute, now in Settings; chapter 5). The mix itself is set inside the game, so the defaults sound right. Stings belong to Effects, so turning the music off still celebrates your goals. **Chapter 5** lays out these settings and the silent-switch setting and hint; this chapter sets what they control and their defaults.
- **The phone apps later (chapter 7's question):** the iPhone app sets its audio session to "ambient" at launch with a few lines of start-up code, or to "playback" when "play on silent" is on. Apple's default for apps also obeys the switch but stops other apps' music. Whether the app's web view follows the app's setting must be tested on a device (not confirmed yet). The Android app pauses sound on Capacitor's app-pause event as well as `visibilitychange`, and goes quiet when another app takes over sound, such as a call or music (a small plugin may be needed; not confirmed yet).
- **When files fail:** if a sound file fails to download or decode, its code-made stand-in or silence takes over, with no console error and at most one toast, so chapter 7's smoke test still passes.

### For the builder

- `new Phaser.Game({ ..., audio: { noAudio: true } })`. `PreloadScene` fetches sprites with `this.load.binary()`, so the progress bar moves, and keeps the `ArrayBuffer`s.
- **Pure and testable**, with no Web Audio types and an injected clock (Vitest runs them in Node): `cues.ts` (gaps, caps, priority), `voicePolicy.ts`, `ambienceRules.ts` (zoom weights, bed order), `music/director.ts`, `music/schedule.ts`, `curve.ts`, `soundSettings.ts` (not `settings.ts`: chapter 5 already has `src/ui/settings.ts`, and chapter 7 avoids two files with one name). **Browser-only:** `engine.ts` (context, unlock, buses, limiter), `bank.ts` (load and free sets), `voices.ts`, `sfx.ts` (code recipes, baked at boot). Chapter 7 may rename them.
- Graph: voice → gain → panner (High only) → bus → slider → master → `DynamicsCompressorNode` as a safety limiter (threshold −6 dB, knee 0, ratio 12, attack 3 ms, release 250 ms) → a fixed trim gain. A reviewer reports that the browser's compressor adds about 3 dB of its own make-up gain (not confirmed yet), so the trim starts at −3 dB and the sound test page measures it. Every start and stop ramps over at least 10 ms.
- Unlock: `new AudioContext({ sampleRate: 24000, latencyHint: 'interactive' })`; set `navigator.audioSession.type` when it exists; `resume()`; play; then `decodeAudioData` on the kept bytes. The `OfflineAudioContext` uses the same 24 kHz.
- Settings: chapter 5's single `settings.v1` key in `localStorage` (chapter 7) already holds `muted`, `music`, `effects` and `ambience` as flat fields. This chapter adds `playOnSilent` and `silentHintShown` beside them, with no nested `sound` object. Slider gain = `(v / 100) ** 2`, so 50 is −12 dB and 0 is silent. Step 1's `hyderabad-tycoon:muted` is read once, then deleted.
- If decision 1 picks finished tracks: route each `<audio>` element through `createMediaElementSource` → gain → music bus (an iPhone ignores an audio element's own `volume`), call `play()` on a silent element inside the unlock tap, and test the lock screen and Control Centre on both phones.

## 7. Mixing for phone speakers

- **Loudness:** the whole game, measured over 10 minutes of play at default settings, sits at about −17 LUFS. That is inside the −16 ±2 that the game-audio guideline from GANG and IESD gives for mobile titles (Sony's −18 is for handheld consoles). It never peaks above −1 dB true peak. At default settings the music bus alone reads about −20 LUFS and the beds −30 to −26; UI sounds peak at −12 dBFS and stings at −8.
- **The middle of the sound:** each sound's character sits between about 300 Hz and 5 kHz, which phone speakers play well. UI sounds and one-shots are cut below 120 to 150 Hz, and the festival drums keep their low end light, so cheap speakers never buzz. Only the music keeps sound down to 60 Hz, for earphone listeners.
- **No harsh highs:** nothing sustained above about 6 kHz, no square waves (step 1's coin used them), and a gentle cut above 8 kHz on UI sounds. Drag notes stay between G4 and D6 (about 390 to 1,175 Hz).
- **Loops without clicks:** each loop file carries 100 ms of its own end before the loop and 100 ms of its own start after it. MP3 encoders add a little silence at the start, and browsers handle it differently (not confirmed yet), but because the padding is the loop's own sound, it still loops seamlessly.
- **Easy on the ear for hours:** any one-shot heard more than 100 times an hour lasts under 0.25 s and sits at least 10 dB below the stings. That is why payday has a short everyday version. Frequent sounds have 3 or 4 variants and shift up to ±40 cents (hundredths of a semitone) and ±1.5 dB each time. Ambience one-shots, like birds, sit deep in the mix, have 8 or more variants and thin out as the city fills.

### For the builder

`npm run audio:pack` (Node and ffmpeg) trims, filters, sets loudness with ffmpeg's two-pass EBU R128 filter (for files of 0.4 s or longer), adds loop padding, encodes MP3 at 44.1 kHz (64 kbps mono; 96 kbps for instrument samples), builds sprites with 0.3 s of silence between sounds, and writes hashed names into the manifest, as chapter 3 does for atlases. ffmpeg is free; CI installs it with `apt-get`, and its version goes into chapter 7's pinned-tools table. Packed files are committed only in sound pull requests that note the size change.

## 8. The audio budget

Decoded memory at the 24 kHz rate is 96 KB a second. That is 12 times the download size at 64 kbps and 8 times at 96 kbps.

| Budget | High: download | High: decoded | Low: download | Low: decoded |
|---|---|---|---|---|
| Start-up UI sprite (chapter 7 allows 300 KB and 200 KB) | 100 KB | 1.2 MB | the same file | 1.2 MB |
| Code-made sounds, baked at boot | 0 | 0.4 MB | 0 | 0.3 MB |
| World ambience, after play starts | 640 KB | 7.7 MB | 320 KB | 3.8 MB |
| The current season's set | 100 KB | 1.2 MB | 60 KB | 0.7 MB |
| Festival sets, up to 2 at once | 2 × 200 KB | 4.8 MB | 2 × 120 KB | 2.9 MB |
| Music as notes: samples and scores | 360 KB | 2.9 MB | 240 KB | 1.9 MB |
| **Decoded total (cap)** | | **18.2 MB (cap 20 MB)** | | **10.8 MB (cap 12 MB)** |
| Downloaded in the first hour (5 game years, every season and festival) | about 2.4 MB | | about 1.5 MB | |
| Music as finished tracks, only if decision 1 says no | about 18 MB, streamed one at a time | | about 12 MB | |
| Sounds at once: beds, one-shots, music notes | 3, 4, 6 | | 2, 3, 4 | |

- **Low** changes only how much loads and plays at once: shorter loops, fewer variants, fewer voices, no panning. It never changes which sounds exist.
- Chapter 7's rule that a phone with 2 GB or less starts on Low covers sound too.
- If a phone can't run the 24 kHz context, it keeps only the current zoom band's beds decoded and the rest compressed, to stay under 24 MB.
- Decoded sound counts towards chapter 7's 100 MB memory budget, and `?perf` shows it.

## 9. The audio manifest, licence checks and the sound test page

This extends chapter 3's art catalog and checks.

### For the builder

- **`audio/catalog.json`:** `{ id, source: 'audio/src/…' | 'code:<recipe>' | 'score:<id>', set: 'startup' | 'world' | 'season.<id>' | 'festival.<id>' | 'music', kind: 'oneshot' | 'bed' | 'sample' | 'stream', loudness, loop?, variants?, credits: string[], reviewed: { by, date } | null }`.
- **`public/audio/manifest.json`** (written by `audio:pack`): id → `{ file, sprite?: [start, dur], loop?: [start, end], bus, priority, minGapMs, maxPer10s?, gainDb, pitchCents, variants }`.
- **`check:credits`:** every file in `audio/src/` and `public/audio/` has a catalog entry naming a `credits.json` row with an allowed licence and a `proof` file. CC BY rows have an author, title and link and reach `public/credits.json`. Nothing comes from Pixabay, Sonniss or the BBC.
- **`npm run audio:render`:** Playwright's headless Chromium (already in chapter 7's CI) renders every code recipe, score and sting through an `OfflineAudioContext` to WAV, so they can be measured like files.
- **`check:audio`** (ffmpeg in CI): for sounds of 0.4 s or longer, loudness within ±2 LU of target and true peak under −1 dB; for shorter sounds, peak and short-window RMS instead, because loudness meters use 400 ms blocks. It also checks loop padding, the sizes in section 8, the five festival sets (equal in count, pieces and stings within 1 LU of each other and 5% in length), that no festival sound is used in a UI cue, and that production builds have no `reviewed: null` entries.
- **Vitest:** cue gaps, caps and priority on a fake clock; payday's everyday and big versions at ×3; the slider curve; drag notes on the scale and in range; the zoom constants; the bed order's worst case; the director's states, including two festivals sharing a month; no festival bed within 3 tiles of a place of worship; every cue id in the manifest; and, at default settings, the mix estimate within ±2 LU of −17 LUFS.
- **`?sounds`, the sound test page,** never touches saves, like `?stress`. Every sound has a Play button and a tick box for your listening check. It shows voices, decoded memory against its cap, a level meter and the limiter's gain reduction. A zoom slider and district picker drive the real ambience code. Buttons fake payday, a goal, the monsoon, a heavy spell, the Great Rain and each festival. Every music piece has layer and arrangement switches.
- **A 10-minute fatigue run** plays a typical session's sounds at real rates, at ×1 and at ×3. It fails if the limiter reduces gain by more than 1 dB for more than 1% of the time. Test on both phones, on the speaker and on earphones, with the silent switch both ways, and after a phone call, Siri, locking the phone and switching apps.

## 10. What we keep and what changes from step 1

| Step 1 | What happens |
|---|---|
| Sounds made in code, no downloads | Kept for most UI sounds, baked once at boot; clinks, rain and crowds become real recordings |
| `pop(step)` rising by semitones, wrapping after 13 | The drag note, on the music's five-note scale, climbing and then coming back down, never above about 1.2 kHz |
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
- **Part (b), two or three sessions:** one 30-second sketch for each option in decision 2, with about 3 instruments each, plus a Mohalla day scene and a monsoon scene, for you to judge on your phone. The reviewers hear the sketches too. If decision 1 is B, each sketch is one CC0 track instead.

**From the first build (feature 16):** the unlock and settings, the UI kit, the day and night ambience, drizzle and rain, the Sankranti welcome, the main theme, two city pieces with day and night arrangements, and the payday, goal and big stings. That is about 6 to 7 minutes of music. Monsoon arrangements, festival pieces, history themes and business sounds arrive with their systems, and chapter 9 orders them.

| When | Sound pieces |
|---|---|
| The next step (chapter 7's first simulation step) | The unlock fix, one context, shared sound settings, buses; step 1's sounds through the Effects bus; suspend on hide |
| Chapter 3's art step | `bank.ts`, sprites, `audio:pack`, `credits.json`, `check:credits`, a first `?sounds` |
| Feature 16's first build | Cues, ambience, the music engine and first pieces, `audio:render`, `check:audio`, the fatigue run |
| With each system | Rain and floods, festivals, businesses, transport, history themes |
| Later | Phone-app audio, recorded cheers, any MIDI export |

**Questions for other chapters,** for the cross-check:
- Chapter 3: how long does a visible day and night last? This chapter assumes one per game month.
- Chapter 7: the new events in section 2, the extra licence kinds for `check:credits`, and the sound items in its technical order.
- Chapter 8: the `music` field on story cards, and "sizzling" becoming wood fires and bubbling for Ramzan nights.

## 12. Decisions for the owner

**Decision 1: May Claude compose the music?** Claude would write each tune as readable notes in a text file, like sheet music. The game would play them with CC0 recordings of real instruments and sounds made in code. To be plain about it: **the tunes would be composed by Claude, an AI.** No tool generates any audio; the sounds are real recordings and code. That is close to your Blender decision, but your rule bans AI music generators, so this needs your yes.
- (A) Yes: Claude writes every piece, and you approve each one by ear in the sound test page. Before any piece ships, you and the reviewers listen for any likeness to film songs, other games' themes or well-known tunes, and any traditional folk tune used is named in the credits.
- (B) No: only finished pieces by human composers under CC0 or CC BY. Few sound Hyderabadi, the downloads are about 40 times bigger, and the music can't grow with your city, follow night and rain, or play stings in key.
- (C) You or a musician friend write or record it, and Claude does the code.
- *Recommended: A.* It is tiny, it follows the game, and every note can be read and changed. A piece you don't like gets rewritten or replaced by a CC0 track.

**Decision 2: How Hyderabadi should the music sound?**
- (A) A light flavour: a calm base with tabla, dholak, bansuri and kinnera- or sitar-like plucks, always with one Telangana and one Hyderabadi colour, and each festival in its own instruments.
- (B) Strong folk: Deccani and Telangana folk rhythms and instruments up front in every piece.
- (C) Mostly neutral cosy music, with Hyderabadi sounds only at festivals and story moments.
- *Recommended: A.* It feels like Hyderabad without tiring you over an hour, and it keeps festivals special. You choose by ear from the sound test's sketches.

## 13. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Sounds get annoying after hours | Real-second gaps and caps, a short everyday payday, variants, quiet frequent sounds, rests in the music, the fatigue run at ×1 and ×3 |
| No sound on iPhone | Unlock on the first real tap; the silent-switch hint and setting; a new context if `resume()` hangs; real-iPhone tests |
| Memory reloads on iPhone | The 24 kHz context, decoded totals with caps, sets loaded and freed by month, `?perf` |
| A licence mistake | CC0 or CC BY only, plus our own; `check:credits` with proof for each file; Pixabay, Sonniss and the BBC kept out |
| A cultural misstep | No sacred sounds; festival sound kept 3 tiles from places of worship; equal, tested festival sets; card-by-card history music; the `reviewed` gate; crowds recorded in India or wordless |
| Claude's music sounds amateur or like a ringtone | The sound test first; slides between notes; samples every few semitones; your approval of each piece; CC0 tracks as a fallback |
| Too much work hides in the sound | A small first build; a recording count for each step; a clear split of who does what |
| Clicks, stutter, sets missing at ×3 | Loop padding and ramps; notes scheduled ahead on the audio clock; sets decoded a month ahead |
| Distortion on cheap speakers | Low end cut, loudness targets, a trimmed limiter, tests on the cheap Android phone |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Kenney's Interface Sounds and UI Audio are CC0 | Confirmed. Impact Sounds, RPG Audio and Music Jingles weren't checked one by one, so each `License.txt` is checked on download | [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), [Kenney UI Audio](https://www.kenney.nl/assets/ui-audio), [OpenGameArt mirror](https://opengameart.org/content/interface-sounds), [Godot repackaging](https://github.com/Calinou/kenney-interface-sounds) |
| Freesound sets the licence for each file (CC0, CC BY, CC BY-NC); Sampling+ is retired | Confirmed; old Sampling+ files are still on the site | [Freesound FAQ](https://freesound.org/help/faq/) |
| Pixabay's licence forbids passing files on "on a standalone basis" | Confirmed. That a public repository counts as this is our cautious reading, not the licence's words | [Pixabay licence summary](https://pixabay.com/service/license-summary/) |
| iPhone's silent switch mutes Web Audio by default; `navigator.audioSession` "ambient" obeys it and mixes, "playback" ignores it and pauses other audio | Corrected: available since Safari 16.4, not 17; the spec's default is "auto", and it is WebKit that treats Web Audio as ambient | [WebKit bug 237322](https://bugs.webkit.org/show_bug.cgi?id=237322), [MDN AudioSession.type](https://developer.mozilla.org/en-US/docs/Web/API/AudioSession/type), [W3C Audio Session](https://www.w3.org/TR/audio-session/), [caniuse](https://caniuse.com/mdn-api_navigator_audiosession), [web-features](https://web-platform-dx.github.io/web-features-explorer/features/audio-session) |
| Which taps unlock sound | Corrected: `keydown`, `mousedown`, `pointerup` from touch, and `touchend`. `click` isn't on the list, and touch-down doesn't count | [HTML Standard](https://html.spec.whatwg.org/multipage/interaction.html) |
| Decoded sound takes 4 bytes per sample: about 176 KB a second at 44.1 kHz, 192 KB at 48 kHz | Confirmed (arithmetic). Corrected: decoding uses the context's rate, so only a lower context rate saves memory | Fact-check arithmetic |
| Teenmaar is a dappu beat played at Bonalu and Ganesh immersion processions | Confirmed (news sources) | [Telangana Today](https://telanganatoday.com/hyderabad-bonalu-concludes-on-a-devotional-note), [Telangana Today drummer](https://telanganatoday.com/watch-third-generation-drummer-keeps-bonalu-tradition-alive-in-falaknuma), [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/telangana/devotees-dance-their-way-to-immersion-points-1990561), [Telangana Today brass bands](https://telanganatoday.com/hyderabads-brass-bands-keep-ganesh-procession-tradition-alive) |
| Ogg and Opus are unreliable on iPhone; MP3 plays everywhere | Confirmed: Ogg Vorbis isn't supported until iOS 17.4 and is partial until 18.4; Opus is partial until 18.4 | [caniuse Ogg Vorbis](https://caniuse.com/ogg-vorbis), [caniuse Opus](https://caniuse.com/opus) |
| MP3 encoders add start silence that browsers handle differently | Not confirmed yet | None |
| Phaser 4.2.1 accepts `audio: { noAudio: true }`; its sound manager has no buses or ducking | Confirmed | [Phaser 4.2.1 audio skill](https://unpkg.com/phaser@4.2.1/skills/audio-and-sound/SKILL.md), [Phaser audio docs](https://docs.phaser.io/phaser/concepts/audio), [NoAudioSoundManager](https://docs.phaser.io/api-documentation/class/sound-noaudiosoundmanager) |
| Safari can report an `'interrupted'` audio state | Confirmed; not yet standard | [MDN state](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/state), [WebKit bug 273511](https://bugs.webkit.org/show_bug.cgi?id=273511), [WebKit bug 206695](https://bugs.webkit.org/show_bug.cgi?id=206695), [W3C TAG review](https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/1069) |
| Sonniss bundles forbid passing raw files on; BBC Sound Effects are non-commercial | Confirmed; the BBC licence also requires credit | [Sonniss](https://www.sonniss.com/gameaudiogdc), [Mixmag](https://mixmag.net/read/bbc-sound-effect-archive-free-audio-samples-news), [BBC licensing](https://sound-effects.bbcrewind.co.uk/licensing) |
| OpenGameArt mixes licences for each file | Confirmed; it also has its own OGA-BY licence, which we leave out for now | [OGA FAQ discussion](https://lpc.opengameart.org/comment/100017), [OGA other licences](https://lpc.opengameart.org/node/15072) |
| VSCO 2 Community Edition and VCSL are CC0 | Confirmed; take them from Versilian's own release | [VSCO Community](https://versilian-studios.com/vsco-community/), [VCSL on GitHub](https://github.com/sgossner/VCSL), [Versilian VCSL](https://versilian-studios.com/vcsl/) |
| In a Capacitor iPhone app, the app's audio session category controls the silent switch | Not confirmed yet; test on a device | None |
| Game loudness guidelines for phones | Corrected: −18 LUFS is Sony's handheld-console target; GANG/IESD gives −16 ±2 for mobile, and −1 dBTP. We target about −17 | [IESD Mix Reference Levels (PDF)](https://www.audiogang.org/wp-content/uploads/2015/04/IESD-Mix-Ref-Levels-v03.02.pdf), [Youlean summary](https://youlean.co/?p=26839) |
| Marfa is Hyderabad drumming from the Siddi community | Corrected: also the Hadhrami (Chaush) community of Barkas; played at weddings and at Ganesh processions too | [Wikipedia](https://en.wikipedia.org/wiki/Marfa_(music)), [The News Minute](https://www.thenewsminute.com/telangana/hyderabad-s-marfa-music-yemeni-beats-bring-citys-festivities-life-108149), [Siasat](https://www.siasat.com/hyderabad-yemeni-marfa-originating-from-yemen-still-in-demand-2320123), [Local Samosa](https://www.localsamosa.com/people-culture/marfa-music-and-dance-8961345) |
| "Sannayi" is a Telangana shehnai-like reed | Not confirmed yet; the Telugu-region reed in sources is the nadaswaram ("sannai" in Telugu), so the text says "nadaswaram- or shehnai-like" | [Wikipedia: Shehnai](https://en.wikipedia.org/wiki/Shehnai), [Wikipedia: Nadaswaram](https://Www.Wikipedia.org/wiki/Nadaswaram) |
| Mohanam and Bhupali are the same five-note major scale; keherwa has 8 beats and dadra 6 | Confirmed for the scale; the rhythm lengths are standard but weren't web-checked | [Wikipedia: Mohanam](https://en.wikipedia.org/wiki/Mohanam), [Wikipedia: Bhoopali](https://en.wikipedia.org/wiki/Bhoopali) |
| The koel calls mostly from March to June | Confirmed as the pattern across the subcontinent; no Hyderabad-only record | [Birds of IIT Kanpur](https://birds.iitk.ac.in/node/54), [Wikipedia: Asian koel](https://Www.Wikipedia.org/wiki/Asian_koel) |
| Freesound has about 150 CC0 tabla strokes | Corrected: 150 CC0 sounds tagged "tabla", many of them loops, so fewer single strokes | [Freesound search](https://freesound.org/search/?q=tabla&f=license%3A%22Creative+Commons+0%22) |
| Game precedents: notes in key, distance measured on screen, music that grows, "one song" complaints, harp for rain, storm music softened | Not confirmed yet (unchecked research notes) | The game notes in Sources |
| `StereoPannerNode` works on iPhone and Android; `AudioContext` takes a `sampleRate` | Confirmed for the panner; the `sampleRate` option is not confirmed yet | [caniuse StereoPannerNode](https://caniuse.com/mdn-api_stereopannernode) |
| The browser's compressor adds about 3 dB of make-up gain | Not confirmed yet (from a reviewer); measured in the sound test page | [public-audio mailing list](https://lists.w3.org/Archives/Public/public-audio/2014JulSep/0012.html) |

## Review notes

- **Every sound now runs on real seconds.** Rain follows a smoothed level and "heavy spells" of at least 15 seconds. Festival pieces are 50 seconds, fit their 60-second month and split fairly when two festivals share one. Payday has a 0.25-second everyday version, and the full chime is saved for record months.
- **Night and monsoon became arrangements, not separate pieces.** The music list was recounted: about 19 minutes written, and about 6 to 7 for the first build. We ask chapter 3 how long a visible day lasts.
- **The numbers now add up:** a 24 kHz audio context halves memory, the budget table shows each line and its sum (18.2 MB High, 10.8 MB Low), and "about 8 sounds at once" counts the music as one. Beds have a fixed order. Slider defaults no longer stack on the mastering, and a trim follows the limiter. Unlocking happens in a safe order.
- **The zoom blends smoothly** around the phone's default zoom, and near sounds reach full volume at Low's top zoom of 1.0. Businesses are also faintly heard at mid zoom.
- **Missing sounds were added:** the airport, trams, the underground view, parks, factories, fires without sirens, cricket, tankers, the summer and winter sets, Charminar's pigeons, boats, lake states, the Golconda clap, a landmark sting, the film studio, your transport companies, and the photo shutter.
- **Respect rules were tightened:** festival sound stays 3 tiles from every place of worship; each story card picks its music (1687, 1948 and 2014 neutral; the Great Rain only rain); the small-day tone is wooden; each festival has its own instruments; Ramzan nights is the calmest piece; there are care rules for dappu, marfa and kinnera; and a `reviewed` gate stops production builds. Haleem bhattis crackle and bubble rather than sizzle, which changes chapter 8's wording.
- **Facts were corrected:** the unlock events, `audioSession` from Safari 16.4, the loudness guideline (−17 LUFS, inside IESD's mobile range), marfa's two communities, the nadaswaram-like reed, the tabla count, and the Sonniss, BBC, OpenGameArt and Pixabay licence wording. Family recordings are now the game's own content, not CC0.
- **The work is spelled out:** who does what (Claude can't hear, so you and the reviewers listen), how many recordings each step needs, a two-part sound test, the technical order, pure test files kept apart from browser code, and `audio:render` so code-made sounds and scores can be measured.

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
