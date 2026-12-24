export const meta = {
  name: 'game-plan-part-3',
  description: 'Write, review, fact-check and finalise plan chapters 4 (characters), 5 (controls and onboarding) and 6 (sound), then cross-check each against the other seven chapters',
  phases: [
    { title: 'Draft', detail: 'one writer per chapter' },
    { title: 'Review', detail: "owner's advocate, two specialist critics and a fact-checker per chapter" },
    { title: 'Revise', detail: 'one final rewrite per chapter' },
    { title: 'Cross-check', detail: 'one reader per new chapter checks it against the other seven' },
  ],
}

const R = args.repo
const DATE = args.date
const G = `${R}/docs/memory/research`
const P = `${R}/docs/memory/plan/chapters`
const WRITTEN = [
  '01-gameplay-and-goals.md',
  '02-simulation-and-money.md',
  '03-the-look.md',
  '07-engine-and-tech.md',
  '08-the-hyderabad-layer.md',
]

const CONTEXT = `You're helping plan a hobby game: a cute isometric city-builder and tycoon set in Hyderabad, India, played in a phone's web browser (Android and iPhone apps may come later). The owner is new to game development and builds it together with Claude.

Step 1 is already live: an isometric map with roads, three zone types (homes, shops, IT offices), money in rupees and bulldozing. It's built with Phaser 4.2.1, TypeScript and Vite; all its art is simple shapes drawn in code at start-up, its few sound effects are made in code with the Web Audio API, and GitHub Actions publishes it to GitHub Pages. The owner found it "very simple" and "not nice" and wants it more realistic and nicer, while staying cute and fun.

A local copy of the game's repository is at ${R}. Read these first:
- ${R}/docs/memory/decisions.md: the owner's decisions. Treat them as requirements, not suggestions. Its "Plan decisions" section: history is a modern city with five history chapters, and Claude may build the 3D models with Blender scripts.
- ${R}/docs/memory/plan/README.md: the plan's status, the decisions still open (assume their defaults) and the notes for the next chapters.
- The five chapters already written, reviewed and fact-checked, in ${P}: ${WRITTEN.join(', ')}. Your task says which to read in full and which parts of the others to read. Your work must agree with all five; if you think something in them is wrong, say so openly instead of silently contradicting it.
- ${G}/README.md: the index of the research notes and the 8 biggest lessons.

The research notes were written by AI research agents from public web sources in December 2026 and have NOT been fact-checked: ${G}/games/*.md (24 games) and ${G}/topics/*.md (9 topics). Game notes have these sections: Summary, At a glance, Reception, Core loop and progression, Economy and simulation, Characters and agents, Art and visuals, UI, UX and controls, Audio, How it was made, Standout techniques, Pitfalls to avoid, Lessons for our game, Confidence and gaps, Sources. Topic notes have: Summary, Key findings, Options compared, Recommendations for our game, Pitfalls, Resources, Confidence and gaps. The notes and the chapters are long (25 to 65 KB each), so when you need only some sections, find the "## " and "### " headings with Grep and Read just those line ranges.

The plan has 9 chapters, and this work is about one of them. So you know what belongs elsewhere:
1. Gameplay and goals (written): the fantasy, core loops, progression, goals, sessions, and how the 21 features fit.
2. Simulation and money (written): number maps, demand, services, power and water, traffic, the two wallets in numbers, costs, loans, balance.
3. The look (written): art direction, the art pipeline, buildings, landmarks, terrain, effects, day and night, the UI's look, the art's performance budget.
4. Characters: citizens, the advisor, thought bubbles, vehicles and crowds.
5. Controls and onboarding: touch controls, the building flow, undo, overlays, the tutorial, settings, and saving as the player sees it.
6. Sound: effects and music.
7. Engine and tech (written): Phaser 4 structure, the simulation tick, workers, saves, testing, performance, app stores later.
8. The Hyderabad layer (written): history chapters, landmarks, monsoon and lakes, festivals, language, sensitivities.
9. How to build it step by step: the roadmap of playable steps (written after all the others).
Chapters 4, 5 and 6 are being written at the same time, so none of them exists yet. When something belongs to another chapter, give it one line and name that chapter. Where your chapter touches another of chapters 4, 5 and 6, say in one line what you decide and what you leave to it.

The owner's fixed rules:
- The player is both the mayor (city budget, taxes, services) and a business owner who gets rich (owns cafés, malls, hotels, Metro lines, an airport stake and more).
- The 21 accepted features and the rules in decisions.md. No ads, no pay-to-progress, no energy meters, no premium currency. Small timers are fine, but there is never a way to pay to skip them. No multiplayer for now.
- Free tools and free assets only (CC0 or similarly permissive licences). No AI image, 3D, music, voice or sound generators; Claude writing Blender scripts that build models from simple shapes is fine (an owner decision).
- Phone first: one finger, big buttons, and it must run smoothly on a cheap Android phone and on an iPhone in Safari.
- Every build step must be playable.
- Respect for Hyderabad: never harm or demolish religious sites in the game; use neutral wording about history (for example 1948 and 2014); real public landmarks are fine; real companies and brands get made-up names; no real politicians or celebrities.
- An original game: borrow mechanics and lessons from other games, never their names, characters, art, music or maps.

Ground rules for you:
- Never put the game's name, the owner's name or any GitHub username into a web search or a URL you fetch. Search generically.
- Use only the files named here (and the web, where your task allows it); nothing else on this computer is relevant.
- Don't create, change or delete any files. Return your result only through the structured output.`

const STYLE = `Write for two readers at once:
- The owner, who is new to game development. Use plain English and short sentences; give the plain picture first and the details after. The first time you use a game-making term, explain it in a few words (for example "sprite: a small picture the game draws and moves"). Use rupees, lakhs and crores.
- A future Claude session that will build it. Put exact details (numbers, data shapes, module and file names, step lists) in subsections titled "For the builder".
Use Markdown: one # title, ## sections, short paragraphs, bullets and small tables. No emojis. Aim for 2,500 to 4,500 words. Be concrete: real examples, real numbers, real Hyderabad places and things, rather than general advice.
Decide everything you reasonably can yourself and say why in a sentence. Leave at most two decisions for the owner, each with options, a recommended default and the reason in plain words.`

const CHAPTERS = [
  {
    key: 'characters',
    num: 4,
    title: 'Characters',
    file: '04-characters.md',
    critics: ['build', 'culture'],
    brief: `Chapter 4: Characters. Chapter 2 runs the city as number maps, so the people and vehicles here show the simulation and never run it. Chapter 3 draws them and sets the budget for moving sprites. Answer these concretely:
1. The plain picture: who the player sees (walking people, vehicles, the advisor, crowds at festivals) and what each is for, in a few sentences.
2. Visible citizens: how many are on screen and where they come from (sampled from chapter 2's number maps and trips near the camera), adding and removing them near the camera, walking paths along roads and pavements, chapter 3's animation frames, variety (ages, clothes and jobs of everyday Hyderabad, shown with care), and the daily rhythm (office crowds in the morning and evening, evening strolls, late nights in Ramzan).
3. Thought bubbles (feature 14): what makes a bubble appear (the city's real problems and joys, from the number maps), how often (never spammy), tapping a person or a bubble to see the reason and a "why" tip (feature 7), how bubbles feed and match chapter 1's "what needs fixing" card, and a starter catalogue of about 40 bubbles in Hyderabadi style with their plain meanings. Chapter 8 owns the language and the wording rules: follow them. Include happy bubbles, not only complaints.
4. The advisor (feature 15): an original character (name, look, personality and voice; not a real person and not a stereotype), how they teach through small tasks in chapter 1's first 10 minutes (chapter 5 owns the tutorial's steps and screens), when they speak and when they stay quiet, how the player mutes or calls them, and 15 to 20 example lines.
5. Other recurring characters, if any (for example a radio or news voice for monsoon warnings, rival business owners, narrators for the history chapters), within chapter 8's rules. Say which are worth it for a hobby game and which to cut.
6. Vehicles: chapter 3's 8 types (Metro car, MMTS car, tram, bus, auto, car, truck and plane): how many of each are shown, how they move (along road tiles and lanes, simple following and queuing, no real collisions), how jams look (queues where chapter 2's traffic map is high), how Metro, MMTS, tram and bus vehicles run along their lines and stop at stations using chapter 2's ridership, and the airport's planes.
7. Crowds at events: festival crowds (Ganesh immersion processions, Bonalu processions, Bathukamma circles, Ramzan night bazaars, Sankranti kite flyers on rooftops; chapter 8 owns the customs and the respect rules), crowds at stations and queues at cinemas and businesses, and how to draw them cheaply.
8. Small life: birds, kites in the sky and similar touches. Say which to include and which to avoid, and why.
9. Performance: the moving-sprite budget, reusing sprites (pooling), updating only what's on screen, what's hidden when zoomed out, and the Low setting.
10. Data and code: where it lives (rendering modules or src/sim, following chapter 7's structure), how characters read the simulation without changing it, cosmetic randomness that never touches the simulation's dice (chapter 7's look hash for looks that must survive a reload, plain randomness for short-lived effects), and which parts are pure functions that unit tests can cover (for example choosing bubbles).
11. Respect and inclusion: everyone shown with equal care (all faiths, women and men, young and old, disabled people), no stereotypes and no poverty spectacle, following chapter 8's rules.
12. What we keep and what changes from step 1.
13. At most two decisions for the owner, each with options, a recommended default and why.
14. Risks and how we avoid them.`,
    handoffs: [
      'Chapter 1 (the first 10 minutes): the advisor appears at 0:15 and says "Welcome, Mayor! Let\'s build your first street." Design the advisor who says it.',
      'Chapter 3: thought bubbles, steam, pennants and festival lights attach to sockets on the building pictures (such as socket_roof and socket_flag). Say how bubbles use them.',
      "Chapter 3: the 8 vehicles are drawn there; their movement is this chapter's job.",
      'Chapter 3: the budget is at most 150 moving sprites on High and 50 on Low.',
      'Chapter 2: a few walkers, autos and buses are drawn where the number maps say the city is busy, and movers appear in proportion to the load on visible tiles.',
      'Chapter 7: CityScene.update() places movers between their tick positions using alpha, so they move smoothly between simulation steps.',
      "Chapter 7: labels.ts keeps a fixed pool of at most 8 thought bubbles and 3 payday labels; if they break chapter 3's night budget of 25 draw calls, bubbles become HTML elements over the map. This chapter sets how many bubbles show.",
      'Chapter 7: the advisor can say "Saved!" in their own voice.',
      'Chapter 8: the advisor\'s voice is warm, gently funny and knows every lane; the advisor calls you "Mayor", never scolds, says "Shabaash!" and "Bhale!" (both "well done") about equally, and explains what people do, never religion. Looks, name and gender are this chapter\'s.',
      'Chapter 8: citizens have first names only, picked at random from one mixed list with no link to neighbourhood, job, home level or wealth, and no surnames. This chapter builds the list, and a test checks the mix in Old City-style areas against the city average.',
      'Chapter 8: autos run on every road from minute one.',
      "Chapter 8's festival table sets each festival's crowd, drawn as this chapter's sprites within its budget: kite flyers on rooftops (Sankranti), women carrying pots (Bonalu), drum groups (Ganesh immersion), women of every age in circles (Bathukamma) and evening shoppers (Ramzan nights).",
      'Chapter 8: year 1 stays calm (only the Sankranti welcome kites fly); the other festivals start at Village tier.',
    ],
    read: `Chapters to read in full: 01-gameplay-and-goals.md, 03-the-look.md and 08-the-hyderabad-layer.md. In 02-simulation-and-money.md read the sections on the number maps, traffic and transport, and happiness and the "what needs fixing" card; in 07-engine-and-tech.md read the sections on code structure, the game loop and performance.
Research: read in full ${G}/topics/art-characters-and-crowds.md. Read the Summary, Key findings and Recommendations for our game sections of ${G}/topics/simulation.md, ${G}/topics/hyderabad.md, ${G}/topics/extras.md, ${G}/topics/transport.md and ${G}/topics/talks-player-trends-and-process.md.
Read the Summary, Characters and agents, Standout techniques, Pitfalls to avoid and Lessons for our game sections of these game notes in ${G}/games/: rollercoaster-tycoon-classic.md, parkitect.md, two-point-hospital-and-museum.md, planet-coaster-2-and-planet-zoo.md, cities-skylines.md, cities-skylines-2.md, tropico-6.md, pocket-city-2.md, oxygen-not-included.md, prison-architect.md and cozy-builders.md.
Code: ${R}/src/scenes/CityScene.ts, ${R}/src/render/iso.ts, ${R}/src/render/textures.ts, ${R}/src/config.ts and ${R}/src/sim/city.ts.`,
    factFocus: `Typical claims to check for this chapter: how other games show citizens, their thoughts, advisors and crowds (agent counts, thought systems) where used as precedent, sprite and animation performance on phones, Hyderabad's vehicles (auto-rickshaws, city buses, the Metro and MMTS trains: how they look and their colours), festival crowd customs, and the meanings of the Dakhni and Hyderabadi words used in bubbles and the advisor's lines.`,
  },
  {
    key: 'controls',
    num: 5,
    title: 'Controls and onboarding',
    file: '05-controls-and-onboarding.md',
    critics: ['build', 'ux'],
    brief: `Chapter 5: Controls and onboarding. Phone first: one finger, big buttons, and a beginner should learn the game in its first 10 minutes without reading. Answer these concretely:
1. The plain picture: how you play with one finger (two for zooming), the screen layout, and how a new player learns, in a few sentences.
2. Gestures and input: panning, zooming (pinch, plus buttons or a double-tap for one-handed play), tapping to inspect, dragging to draw roads and zones; how a tap is told apart from a drag so nothing gets built by accident (give the thresholds); whether the view rotates; and mouse, wheel and keyboard on a computer.
3. The screen layout: the top bar (the two wallets, the date, the speed buttons 0, 1, 2 and 3, the tier and population), the toolbar and its tabs (including chapter 1's Business tab), the "what needs fixing" card, panels and menus; portrait or landscape (decide, and say why); tap targets of at least 44 to 48 points; iPhone safe areas; thumb reach; and sketches of the layout as simple text drawings.
4. The building flow (feature 8): pick a tool, see a ghost preview with the price and the wallet that pays, drag to draw, confirm or cancel, then chapter 1's short build timer. Also placing and upgrading a business and setting its price level; building Metro and other lines by tapping stations in order (elevated or underground, and the underground view); editing and deleting lines; and bulldozing, with a confirmation for costly things. Landmarks and religious sites can't be bulldozed: say what the player sees when they try.
5. Undo (chapter 1's rule: anything since the last payday, refunded to the wallet that paid; loans and gifts can't be undone): the button, how many steps, redo or not, and what happens after a reload.
6. Overlays and explanations (feature 7): which colour maps exist (from chapter 2's number maps), how to switch between them, legends, chapter 3's colours, tapping a tile for a "why" tip, and the "what needs fixing" card (tap it and the camera flies to the problem).
7. Inspect cards: what tapping a home, shop, office, factory, service, business, landmark, person or vehicle shows; the Business tab (your businesses, the Tijori and net worth); the city budget panel (taxes, services, loans and bonds from chapter 2); goals and the history chapters.
8. The tutorial (feature 15): the advisor (chapter 4 designs the character) teaches by small tasks. Turn chapter 1's first 10 minutes into an exact step list: each step's task, what's highlighted, what unlocks, and what happens when the player goes off script or skips. Show which tools are hidden at the start and when each one appears, so the screen is never crowded; how tips come back later; and how experienced players skip it.
9. Settings: graphics quality (chapter 3's High and Low, and when the game suggests Low), chapter 3's "see-through" switch, sound and music volumes (chapter 6), language (feature 21), vibration where phones support it, reduced motion, text size and colour-blind-safe overlays.
10. The main menu, photo mode controls (feature 19; chapter 3 sets the look and chapter 8 the sharing), and free-build mode and challenges (features 18 and 20) as menu entries.
11. Saving as the player sees it (chapter 7 does the tech): the autosave sign, one city or several save slots, exporting and importing a backup, the "Add to Home Screen" hint on iPhone, the welcome-back screen with earnings while away (chapters 1 and 2), and what the player sees if a save is broken.
12. Accessibility and comfort: readable text sizes and contrast, no time pressure in menus, colour-blind safety, and room for Telugu and Hindi text later (longer words, different fonts).
13. For the builder: HTML and CSS menus over the Phaser canvas (as step 1's src/ui/hud.ts does), how input is shared between the page and Phaser, writing the gestures by hand or using a small library, CSS touch-action and stopping the browser's own zoom and scroll, and testing touch in a desktop browser's device mode and on real phones.
14. What we keep and what changes from step 1's controls (read the code).
15. At most two decisions for the owner, each with options, a recommended default and why.
16. Risks and how we avoid them.`,
    handoffs: [
      "Chapter 1: undo of anything since the last payday, refunded to the wallet that paid. The controls for it are this chapter's job.",
      'Chapter 1: a Business tab in the toolbar (src/ui/hud.ts). This chapter sets the layout.',
      'Chapter 1: iPhone Safari may delete a website\'s saved data after 7 days without a visit (not confirmed yet). Chapters 5 and 7 handle the save export and the "Add to Home Screen" hint.',
      'Chapter 3: the "see-through" switch shows every building as a one-storey stub. The button belongs to this chapter.',
      'Chapter 3: photo mode (feature 19) hides the HTML UI and lets you pick the time of day and rain. Its controls belong to this chapter.',
      'Chapter 3: the game suggests the Low setting with a toast when navigator.deviceMemory is 2 or less, or when the first 20 seconds average under 40 fps. The setting itself belongs to this chapter.',
      'Chapter 3, section 7 (the UI\'s look): how the controls work belongs to this chapter.',
      'Chapter 7: before the calendar starts (until the first home stands), ticks and build timers run but the month counter, paydays, upkeep and festivals wait. This chapter decides how the clock shows "not started yet".',
      'Chapter 7: the save screens and their wording (the autosave sign, backups, a broken save) belong to this chapter; the advisor can say "Saved!".',
      'Chapter 7: on the very first start, a phone reporting 2 GB of memory or less starts on Low; the toast stays for slow phones (under 40 fps over 20 seconds); changing quality saves and reloads the page. This chapter designs the switch.',
      "Chapter 7: Android's back button leaves a web page, so each open panel adds a browser history entry and back closes the top panel first. This chapter designs it.",
      'Chapter 8: landmarks can\'t be bulldozed, moved or zoned over, with the message "This belongs to everyone. It stays."; a landmark placed since the last payday can be undone with a full refund to the city budget. This chapter designs the controls.',
      'Chapters 1, 2 and 7: roads and city services work at once, even while paused; things with a build timer (growing zones, your businesses, stations and landmarks) wait as plots while paused. Show this clearly.',
    ],
    read: `Chapters to read in full: 01-gameplay-and-goals.md, 03-the-look.md and 07-engine-and-tech.md. In 02-simulation-and-money.md read the sections on the number maps, money (taxes, loans and bonds), happiness and the "what needs fixing" card; in 08-the-hyderabad-layer.md read the sections on language and voice and on sensitivities.
Research: read in full ${G}/topics/controls-app-stores-and-sound.md. Read the Summary, Key findings and Recommendations for our game sections of ${G}/topics/talks-player-trends-and-process.md, ${G}/topics/extras.md and ${G}/topics/transport.md.
Read the Summary, UI, UX and controls, Standout techniques, Pitfalls to avoid and Lessons for our game sections of these game notes in ${G}/games/: pocket-city-2.md, theotown.md, mobile-city-builders.md, citystate-metropolis.md, cities-skylines-2.md, two-point-hospital-and-museum.md, cozy-builders.md, timberborn.md, factorio.md and against-the-storm.md.
Code: ${R}/index.html, ${R}/src/style.css, ${R}/src/main.ts, ${R}/src/scenes/CityScene.ts, ${R}/src/ui/hud.ts and ${R}/src/render/iso.ts.`,
    factFocus: `Typical claims to check for this chapter: tap-target guidelines (Apple's Human Interface Guidelines, Material Design), iPhone safe areas and CSS env(safe-area-inset-*), Pointer Events and multi-touch in mobile browsers and in Phaser 4, CSS touch-action and stopping double-tap and pinch zoom in iPhone Safari, Vibration API support (Android Chrome versus iPhone Safari), the Fullscreen API and screen orientation lock on iPhone, "Add to Home Screen" and iPhone Safari's storage rules (any 7-day deletion of site data), file download and the Web Share API for exporting a save, and how other games handle mobile building controls and tutorials where used as precedent.`,
  },
  {
    key: 'sound',
    num: 6,
    title: 'Sound',
    file: '06-sound.md',
    critics: ['build', 'culture'],
    brief: `Chapter 6: Sound. Step 1 already makes a few sound effects in code with the Web Audio API and remembers a mute setting (src/audio/sfx.ts). Feature 16 asks for happy sounds and light Hyderabadi music, from the first build. Answer these concretely:
1. The plain picture: what the player hears and the mood (cute, calm, warm, Hyderabadi), in a few sentences.
2. The sound list: UI sounds (taps, building, coins, payday, upgrades, goals, a new history chapter), the world by zoom level (traffic hum, gentle auto horns, trains and the Metro, birds, rain and thunder, construction, a busy bazaar), events (the monsoon starting, a flood warning, a festival starting) and business sounds (a chai stall, a cinema). For each: when it plays, how often it may repeat, its priority and its rough length.
3. Music: the style (which instruments and influences fit a light Hyderabadi mood, for example Deccani and Telangana folk instruments, and why), how many pieces and how long, day and night versions, festival and history-chapter themes, and how the music follows what happens (calmer when paused, a short sting for a goal).
4. Where the sounds and music come from, free only: CC0 packs (for example Kenney's audio packs), CC0 sounds on Freesound, sounds made in code as step 1 does or with a free tool such as jsfxr, and whether Claude may write music as notes (MIDI or a tracker file) played with free instrument sounds. AI music, voice and sound generators are not allowed. Check each licence and say which are fine for a public repository; note any licence that isn't CC0 and what it allows.
5. Respect in sound: whether religious sounds (the azaan, temple bells, church bells, bhajans, qawwalis) appear at all, and if they do, only as gentle distant ambience near their own site and never as a jingle, reward or notification; festival music that honours each festival (chapter 8 owns the customs; treat all five festivals equally).
6. The tech, briefly (chapter 7 owns the code structure): Phaser 4's sound system or plain Web Audio, unlocking audio on the first touch on iPhone, the iPhone silent switch, formats every phone can play, audio sprites (many short sounds in one file), streaming music instead of decoding whole tracks into memory, at most about 8 sounds at once, louder when zoomed in, pausing when the tab is hidden, and the volume sliders (music, effects, ambience) that chapter 5's settings show.
7. Mixing for phone speakers: loudness targets, loops without clicks, no harsh high sounds, and short sounds that don't tire the ear after hours of play.
8. The audio budget: download size for effects and for music, memory, and what the Low setting changes.
9. The audio manifest and licence checks, extending chapter 3's art manifest and checks, and a test page that plays every sound.
10. What we keep and what changes from step 1's src/audio/sfx.ts.
11. At most two decisions for the owner, each with options, a recommended default and why.
12. Risks and how we avoid them.`,
    handoffs: [
      'Chapter 1: feature 16 (day and night, rain, animation, sound and music) arrives from the first build (chapters 3 and 6).',
      'Chapter 7: src/audio/ holds effects, music and ambience. The start-up download allows 300 KB (High) or 200 KB (Low) for the few UI effects only; music and ambience load after play starts, and this chapter sets their sizes.',
      'Chapter 7: check:credits requires every sound to have a CREDITS row under CC0 or CC BY. Pixabay is added only if this chapter confirms its licence allows the files to sit in a public repository.',
      "Chapter 7: in the later phone apps, the app sets the phone's audio mode itself; this chapter says how.",
      "Chapter 8's festival table sets each festival's sounds, which this chapter makes: wind, fluttering paper and rooftop cheers (Sankranti); drums and crowd (Bonalu); big drum groups and cheers (Ganesh immersion); clapping in circles and a soft original tune (Bathukamma); bazaar chatter, sizzling, the thump of the haleem paddle and clinking bangles (Ramzan nights).",
      'Chapter 8: year 1 stays calm (only the Sankranti welcome kites fly); the other festivals start at Village tier.',
    ],
    read: `Chapters to read in full: 01-gameplay-and-goals.md, 03-the-look.md and 08-the-hyderabad-layer.md. In 07-engine-and-tech.md read the sections on code structure, the game loop, loading and assets, performance, devices and the later app versions; in 02-simulation-and-money.md read the section on the monsoon and water.
Research: read in full ${G}/topics/controls-app-stores-and-sound.md. Read the Summary, Key findings and Recommendations for our game sections of ${G}/topics/hyderabad.md, ${G}/topics/extras.md and ${G}/topics/engine-and-open-source.md.
Read the Summary, Audio, Standout techniques, Pitfalls to avoid and Lessons for our game sections of these game notes in ${G}/games/: cozy-builders.md, two-point-hospital-and-museum.md, rollercoaster-tycoon-classic.md, parkitect.md, frostpunk-2.md, anno-117.md, against-the-storm.md, manor-lords.md, timberborn.md, cities-skylines.md and pocket-city-2.md.
Code: ${R}/src/audio/sfx.ts, ${R}/src/main.ts, ${R}/src/scenes/CityScene.ts, ${R}/src/ui/hud.ts and ${R}/package.json.`,
    factFocus: `Typical claims to check for this chapter: Phaser 4's audio features, iPhone Safari's audio rules (unlocking audio on a user gesture, the silent switch, any audio session API), audio formats supported by iPhone Safari and Android Chrome (Opus, Ogg Vorbis, AAC, MP3), the memory cost of decoded audio, the licences of free sound and music sources (Kenney, Freesound's licence options, OpenGameArt, jsfxr and any others named), loudness targets, and Hyderabadi and Telangana music and festival facts (instruments, songs and customs such as Bathukamma songs, Bonalu drums and Ganesh procession music).`,
  },
]

const ALL_FILES = [...WRITTEN, ...CHAPTERS.map((c) => c.file)]

const CRITIC_NAMES = {
  owner: "THE OWNER'S-ADVOCATE REVIEW",
  build: 'THE BUILDABILITY REVIEW',
  culture: "THE HYDERABADI REVIEWER'S REVIEW",
  ux: 'THE MOBILE UX REVIEW',
}

const DECISION_ITEM = {
  type: 'object',
  properties: {
    question: { type: 'string' },
    options: { type: 'array', items: { type: 'string' } },
    recommended: { type: 'string' },
    why: { type: 'string' },
  },
  required: ['question', 'options', 'recommended', 'why'],
}

const DRAFT_SCHEMA = {
  type: 'object',
  properties: {
    markdown: { type: 'string', description: 'The whole chapter in Markdown' },
    claims: {
      type: 'array',
      description: 'Load-bearing facts for a fact-checker: licences, engine features, browser and phone limits, platform rules, facts about other games used as precedent, Hyderabad facts, numbers quoted from sources. Not design choices.',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          importance: { type: 'string', enum: ['high', 'medium', 'low'] },
          why_it_matters: { type: 'string' },
          where_from: { type: 'string', description: 'The research note or code file it came from' },
        },
        required: ['claim', 'importance', 'why_it_matters'],
      },
    },
    owner_decisions: { type: 'array', items: DECISION_ITEM },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['markdown', 'claims', 'owner_decisions'],
}

const CRITIQUE_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['good', 'needs_changes', 'major_problems'] },
    summary: { type: 'string' },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['must_fix', 'should_fix', 'nice_to_have'] },
          where: { type: 'string', description: 'Section heading or a short quote' },
          problem: { type: 'string' },
          fix: { type: 'string' },
        },
        required: ['severity', 'problem', 'fix'],
      },
    },
    missing: { type: 'array', items: { type: 'string' } },
    keep: { type: 'array', items: { type: 'string' }, description: 'Strengths the rewrite must not lose' },
  },
  required: ['verdict', 'summary', 'issues'],
}

const FACTS_SCHEMA = {
  type: 'object',
  properties: {
    results: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          verdict: { type: 'string', enum: ['confirmed', 'partly_true', 'wrong', 'unverified'] },
          correction: { type: 'string', description: 'What is actually true, when not confirmed' },
          sources: {
            type: 'array',
            items: {
              type: 'object',
              properties: { title: { type: 'string' }, url: { type: 'string' } },
              required: ['url'],
            },
          },
        },
        required: ['claim', 'verdict'],
      },
    },
    other_problems: { type: 'array', items: { type: 'string' }, description: 'Other factual errors noticed in the chapter' },
    web_calls_used: { type: 'number' },
  },
  required: ['results'],
}

const FINAL_SCHEMA = {
  type: 'object',
  properties: {
    markdown: { type: 'string', description: 'The whole final chapter in Markdown' },
    owner_decisions: { type: 'array', items: DECISION_ITEM },
    change_log: { type: 'array', items: { type: 'string' } },
    not_fixed: { type: 'array', items: { type: 'string' }, description: 'Review points deliberately not applied, each with the reason' },
  },
  required: ['markdown', 'owner_decisions', 'change_log'],
}

const CROSS_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    fixes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string', enum: ALL_FILES },
          old_text: { type: 'string', description: 'Exact current text, copied character for character, unique in that file' },
          new_text: { type: 'string' },
          why: { type: 'string' },
        },
        required: ['file', 'old_text', 'new_text', 'why'],
      },
    },
    needs_owner: { type: 'array', items: { type: 'string' }, description: 'Conflicts only the owner can settle' },
    unanswered: { type: 'array', items: { type: 'string' }, description: 'Questions other chapters hand to this chapter that it still does not answer' },
    other_notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['summary', 'fixes'],
}

function handoffText(ch) {
  if (!ch.handoffs || !ch.handoffs.length) return ''
  return `\nThe written chapters hand these questions to your chapter. Answer every one (and search the five chapters for "chapter ${ch.num}" in case there are more):\n${ch.handoffs.map((h) => `- ${h}`).join('\n')}\n`
}

function draftPrompt(ch) {
  return `${CONTEXT}

${STYLE}

YOUR TASK: write the first draft of ${ch.title} (chapter ${ch.num} of 9).

${ch.brief}
${handoffText(ch)}
What to read (after the files listed above):
${ch.read}

Work from the research notes, the owner's decisions, the five written chapters and the code. Don't do web research: a separate fact-checker will verify the facts you rely on. The notes aren't fact-checked, so whenever a fact matters (licences, engine features, phone limits, numbers, facts about other games or about Hyderabad), list it in "claims" so it gets checked, and mark how important it is.

Start the chapter with "# Chapter ${ch.num}: ${ch.title}". Return the whole chapter in "markdown", the 10 to 25 load-bearing facts to check in "claims", the owner decisions in "owner_decisions" (at most two), and anything you couldn't settle, including any disagreement with the written chapters, in "open_questions".`
}

function ownerCriticPrompt(ch, d) {
  return `${CONTEXT}

YOUR TASK: review a draft of ${ch.title} (chapter ${ch.num} of 9) as the owner's advocate. Read ${R}/docs/memory/decisions.md and ${R}/docs/memory/plan/README.md first, then read the parts of the five written chapters in ${P} that overlap with this chapter (search them for "chapter ${ch.num}" and for this chapter's topics).

What the chapter was asked to cover:
${ch.brief}
${handoffText(ch)}
Check, and be specific:
- Does it deliver what the owner asked for: both roles (the mayor, and a business owner who gets rich), building what they want (roads, Metro lines elevated and underground, trams, buses, suburban trains, the airport, cafés, malls, hotels, parks and the rest of the build list), and the 21 features where this chapter touches them?
- Does it agree with the five written chapters and with every owner decision, including the plan decisions? Name each conflict.
- Does it answer every question the written chapters hand to this chapter?
- Does anything break the rules: ads, pay-to-progress, energy meters, premium currency, paying to skip timers, multiplayer, paid tools or assets, AI image, 3D, music, voice or sound generators, harming religious sites, non-neutral history wording, real brand names, real politicians or celebrities, or copying another game's names, characters, art, music or maps?
- Would a beginner understand it? Flag unexplained jargon, walls of text, vague advice where a concrete example is needed, more than two decisions left to the owner, and any decision without a recommended default.
- Is it fun and charming, and does it feel like Hyderabad rather than generic?
- Is anything from the brief above missing?
Quote or name the section for each issue and give a concrete fix. Put strengths the rewrite must keep in "keep". Don't rewrite the chapter. No web research is needed.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function buildCriticPrompt(ch, d) {
  return `${CONTEXT}

YOUR TASK: review a draft of ${ch.title} (chapter ${ch.num} of 9) as a senior mobile web game developer who has shipped Phaser games. Your question: can a beginner working with Claude really build this, and will it run smoothly on a cheap Android phone (2 to 3 GB of memory, a weak GPU) and on iPhone Safari?

What the chapter was asked to cover:
${ch.brief}

Read the code in ${R}/src/ to see what exists, and read the parts of the five written chapters (${P}) that overlap with this chapter, especially 07-engine-and-tech.md. Check, and be specific:
- Technical mistakes: features Phaser 4 or browsers don't have, wrong maths, wrong assumptions about phones, rules that can't work as written.
- Performance and memory: cost per frame, sprite and texture use, audio memory, battery, iPhone Safari's memory limits and other rules.
- Effort and scope: is it realistic for a hobby project? Is anything far bigger than it looks? What should be cut, simplified or moved later?
- Order and risk: is the riskiest thing tested early with something small? Is every step playable?
- Testability: can the rules be unit-tested apart from Phaser, as step 1 does?
- Agreement with the written chapters where they overlap.
- Anything a builder would need that is missing.
You may use at most 8 web searches or page fetches in total, and only to settle a technical doubt (for example whether a feature exists). Quote or name the section for each issue and give a concrete fix. Put strengths the rewrite must keep in "keep". Don't rewrite the chapter.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function cultureCriticPrompt(ch, d) {
  return `${CONTEXT}

YOUR TASK: review a draft of ${ch.title} (chapter ${ch.num} of 9) as a thoughtful Hyderabadi reviewer who knows the city's history, languages, music, festivals and communities well, and who cares that a game about it is accurate, respectful and fun.

What the chapter was asked to cover:
${ch.brief}

Read ${P}/08-the-hyderabad-layer.md first: it owns the language, festival and sensitivity rules, and this chapter must follow them. Skim the parts of the other written chapters (${P}) that overlap with this chapter. Check, and be specific:
- Accuracy: wrong names, places, customs, instruments, vehicles or word meanings; anything a local would spot as wrong at once. Check every Dakhni, Hyderabadi, Telugu or Urdu word and its meaning.
- Respect and balance: every faith and community treated with equal care; neutral wording about sensitive history; no stereotypes, exoticism, mockery of accents, or slum or poverty spectacle; no real politicians or celebrities; real companies kept out.
- Authenticity: does it feel like the real city (everyday details, Dakhni flavour, food, places, sounds) rather than a tourist brochure? Is the local language used so that everyone still understands?
- Scope: is the cultural content realistic to make for a hobby game, and does it fit chapter 8's rules and chapter 1's calendar?
- Anything missing from the brief above.
You may use at most 8 web searches or page fetches in total, only to settle a doubt about a fact. Quote or name the section for each issue and give a concrete fix. Put strengths the rewrite must keep in "keep". Don't rewrite the chapter.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function uxCriticPrompt(ch, d) {
  return `${CONTEXT}

YOUR TASK: review a draft of ${ch.title} (chapter ${ch.num} of 9) as a senior mobile game UX designer who has shipped touch-first casual and simulation games and has watched many first-time players struggle. Your question: can a new player on a cheap phone, with one thumb, learn and enjoy this without reading, and never lose work to a mis-tap?

What the chapter was asked to cover:
${ch.brief}

Read the code in ${R}/src/ui/, ${R}/src/scenes/CityScene.ts, ${R}/index.html and ${R}/src/style.css to see step 1's controls, and read the parts of the written chapters (${P}) that overlap with this chapter, especially chapter 1's first 10 minutes and chapter 3's section on the UI's look. Check, and be specific:
- One-thumb play: reach, tap-target sizes and spacing, what sits under the thumb, portrait or landscape.
- Mis-taps and mistakes: tap versus drag, confirm steps, undo, accidental bulldozing, accidental spending.
- The build flow: is the preview clear, are the price and the paying wallet obvious, and how many taps do common jobs take? Count them for building a road, a home zone, a chai stall and a Metro line.
- The tutorial: does it teach by doing, is the screen ever crowded, can players go off script, skip, or get stuck?
- Feedback: does every action answer with a sound, an animation or a number, and are errors explained in plain words?
- Information: are the wallets, the date, the overlays and the "what needs fixing" card readable at phone size, and is anything a player needs hidden?
- Accessibility: text size, contrast, colour-blind safety, reduced motion, and later Telugu and Hindi text.
- Agreement with the written chapters where they overlap.
- Anything missing from the brief above.
You may use at most 8 web searches or page fetches in total, only to settle a doubt (for example a platform guideline). Quote or name the section for each issue and give a concrete fix. Put strengths the rewrite must keep in "keep". Don't rewrite the chapter.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function criticPrompt(kind, ch, d) {
  if (kind === 'culture') return cultureCriticPrompt(ch, d)
  if (kind === 'ux') return uxCriticPrompt(ch, d)
  return buildCriticPrompt(ch, d)
}

function factsPrompt(ch, d) {
  const claims = (d.claims || [])
    .map((c, i) => `${i + 1}. [${c.importance}] ${c.claim}${c.where_from ? ` (from: ${c.where_from})` : ''}`)
    .join('\n')
  return `${CONTEXT}

YOUR TASK: fact-check a draft of ${ch.title} (chapter ${ch.num} of 9) against official and primary sources on the web. You don't need to read the written chapters.

The writer listed these claims to check:
${claims || '(none listed)'}

${ch.factFocus}

Also skim the draft below for any other load-bearing factual statement the writer didn't list, and check the most important ones.

Rules:
- HARD LIMIT: at most 30 web calls in total (searches plus page fetches). Check high-importance claims first; if you run out, mark the rest "unverified".
- Prefer official and primary sources: licence pages and files, official documentation, API references and release notes, official game sites and developer posts, standards bodies, government pages, and for culture and history, reputable historians, museums, universities and government heritage pages. Use general references such as Wikipedia only when nothing better exists, and say so.
- The research notes in the repository are NOT sources; they're what you're checking.
- Verdicts: "confirmed" (a good source says so), "partly_true" (give the correction), "wrong" (give the correction), "unverified" (no good source found).
- Give each result its source URLs. Put other factual errors you notice in "other_problems", and report how many web calls you used.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function revisePrompt(ch, d, rv) {
  const review = (c) =>
    c ? JSON.stringify({ verdict: c.verdict, summary: c.summary, issues: c.issues, missing: c.missing, keep: c.keep }, null, 1) : '(this review failed; ignore it)'
  const facts = rv.facts
    ? JSON.stringify(rv.facts, null, 1)
    : '(the fact-check failed; mark every load-bearing fact "Not confirmed yet")'
  const reviews = ['owner', ...ch.critics].map((k) => `${CRITIC_NAMES[k]}:\n${review(rv.reviews[k])}`).join('\n\n')
  return `${CONTEXT}

${STYLE}

YOUR TASK: write the final version of ${ch.title} (chapter ${ch.num} of 9), using the draft, three reviews and a fact-check.

What the chapter was asked to cover:
${ch.brief}
${handoffText(ch)}
How to revise:
- Fix every "must_fix" issue. Fix "should_fix" issues unless you have a good reason not to; list any you skip, with the reason, in "not_fixed". Use "nice_to_have" items when they're cheap. Keep the strengths listed under "keep".
- Correct every claim the fact-check marked "wrong" or "partly_true". For "unverified" claims, drop them when the plan doesn't need them, or keep them and mark them "(not confirmed yet)" in the text.
- Keep it consistent with the five written chapters (${P}) and decisions.md. Where a review says they conflict, follow the written chapters unless they're clearly wrong; if you depart from them, say so plainly in the text and in the change log.
- You may read the files in ${R} again if you need to. No web research.
- Keep at most two decisions for the owner, each with options, a recommended default and the reason.
- Start with "# Chapter ${ch.num}: ${ch.title}", then this line: "> Part of the game plan, chapter ${ch.num} of 9. Written ${DATE} by AI agents from the research notes, then reviewed by three critics and fact-checked against official sources. Status: draft for the owner to review."
- End with these sections:
  - "## Checked facts": a table with the columns Claim, Result and Source. Results are Confirmed, Corrected (say what changed) or Not confirmed yet. Use the fact-check's URLs as Markdown links.
  - "## Review notes": 3 to 8 bullets on what changed after review.
  - "## Sources": the research notes used, as relative links such as ../../research/games/pocket-city-2.md (this file will live in docs/memory/plan/chapters/), links to other chapters such as 01-gameplay-and-goals.md, and the external sources the text relies on.
Return the whole chapter in "markdown", plus "owner_decisions", "change_log" and "not_fixed".

THE DRAFT:
<draft>
${d.markdown}
</draft>

${reviews}

THE FACT-CHECK:
${facts}`
}

function crossPrompt(ch, done) {
  const chapters = done.map((c) => `<chapter file="${c.file}">\n${c.final.markdown}\n</chapter>`).join('\n\n')
  return `${CONTEXT}

YOUR TASK: check that chapter ${ch.num} (${ch.title}, file ${ch.file}) agrees with the rest of the plan. The three new chapters, 4, 5 and 6, are below in full. The five written chapters are on disk in ${P}: ${WRITTEN.join(', ')}. They were already checked against each other, so look only at how they meet chapter ${ch.num}.

Read chapter ${ch.num} below in full. Then, for each topic it covers, find and read the parts of the five written chapters that cover the same topic (search them for the topic's key words and for "chapter ${ch.num}"), and read the two other new chapters below where they overlap with it.

Find every place where chapter ${ch.num} conflicts with another chapter or leaves a gap between them: numbers (the clock, prices, tiers, people per level, budgets such as the moving-sprite budget, sizes, timings), names (businesses, tiers, landmarks, history chapters, characters, settings, modules and files), who owns what (which chapter decides something), the order things unlock, technical rules (the frame-step cap, the worker, saves, the art and audio budgets), and anything that contradicts the owner's decisions in ${R}/docs/memory/decisions.md. Check too that chapter ${ch.num} answers every question the other chapters hand to it, and list any it still doesn't answer in "unanswered". Ignore wording differences that don't change the meaning.

For each conflict, decide which side is right (prefer the five written chapters and the owner's decisions unless they're clearly wrong, and prefer the chapter that owns the topic) and give an exact fix: the file, the exact current text to replace (copied character for character from that file, long enough to be unique in it), and the new text. Fixes may target any of the eight files, but prefer fixing the new chapter. Keep fixes small and few: only real conflicts. If a conflict needs the owner to decide, put it in "needs_owner" instead of fixing it.

${chapters}`
}

phase('Draft')
const out = await pipeline(
  CHAPTERS,
  (ch) => agent(draftPrompt(ch), { label: `draft:${ch.key}`, phase: 'Draft', schema: DRAFT_SCHEMA, effort: 'high' }),
  async (d, ch) => {
    if (!d || !d.markdown) throw new Error(`draft failed for ${ch.key}`)
    log(`${ch.title}: draft ready (${d.markdown.length} characters, ${(d.claims || []).length} claims to check); reviewing`)
    const kinds = ['owner', ...ch.critics]
    const results = await parallel([
      ...kinds.map((k) => () =>
        agent(k === 'owner' ? ownerCriticPrompt(ch, d) : criticPrompt(k, ch, d), {
          label: `critic-${k}:${ch.key}`,
          phase: 'Review',
          schema: CRITIQUE_SCHEMA,
          effort: 'high',
        }),
      ),
      () => agent(factsPrompt(ch, d), { label: `facts:${ch.key}`, phase: 'Review', schema: FACTS_SCHEMA, effort: 'high' }),
    ])
    const reviews = {}
    kinds.forEach((k, i) => {
      reviews[k] = results[i]
    })
    const facts = results[kinds.length]
    log(
      `${ch.title}: reviews in (${kinds.map((k) => `${k} ${reviews[k] ? reviews[k].verdict : 'failed'}`).join(', ')}, facts ${facts ? (facts.results || []).length + ' checked' : 'failed'}); rewriting`,
    )
    return { d, reviews, facts }
  },
  async (rv, ch) => {
    const fin = await agent(revisePrompt(ch, rv.d, rv), { label: `revise:${ch.key}`, phase: 'Revise', schema: FINAL_SCHEMA, effort: 'high' })
    if (!fin || !fin.markdown) throw new Error(`revise failed for ${ch.key}`)
    log(`${ch.title}: final chapter ready (${fin.markdown.length} characters)`)
    return {
      num: ch.num,
      key: ch.key,
      title: ch.title,
      file: ch.file,
      final: fin,
      draft_claims: rv.d.claims,
      draft_open_questions: rv.d.open_questions,
      reviews: rv.reviews,
      facts: rv.facts,
    }
  },
)
const done = out.filter(Boolean)
const failed = CHAPTERS.filter((c, i) => !out[i]).map((c) => c.key)
log(`${done.length} of ${CHAPTERS.length} chapters finished${failed.length ? '; failed: ' + failed.join(', ') : ''}`)

phase('Cross-check')
let cross = []
if (done.length) {
  cross = await parallel(
    done.map((c) => () =>
      agent(crossPrompt(c, done), { label: `cross-check:${c.key}`, phase: 'Cross-check', schema: CROSS_SCHEMA, effort: 'high' }).then((r) =>
        r ? { chapter: c.file, ...r } : null,
      ),
    ),
  )
  const ok = cross.filter(Boolean)
  log(
    `cross-check: ${ok.reduce((n, r) => n + (r.fixes || []).length, 0)} fixes suggested, ${ok.reduce((n, r) => n + (r.needs_owner || []).length, 0)} for the owner, ${done.length - ok.length} checks failed`,
  )
}
return { chapters: done, failed, cross_checks: cross }
