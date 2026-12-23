# Game Dev Tycoon (Greenheart Games, 2012)

> Research notes written by AI research agents from public web sources in December 2026. They have not been fact-checked yet, so check anything important against the sources at the end.

## Summary

Game Dev Tycoon (2012) is a small business game made by two brothers at Greenheart Games. You run a video game company, starting in a garage in the 1980s and growing into a big studio. For each game you pick a topic, a type and a console, split your team's time between areas like story and graphics, then wait for review scores and sales. It was written in plain web code (HTML5 and JavaScript) and later rebuilt in Unity for phones and the Switch. Players love it: 94% positive on Steam and 89 on Metacritic for iPhone. Each game is a quick, exciting bet, growing from garage to studio feels great, and the made-up history of consoles is funny. Critics say the feedback can be vague and the late game gets repetitive. The most useful lessons for our city game are: (1) keep the "what fits where" rules in small, simple tables and explain results to players with clear reports; (2) make money and happiness visible with little popping icons, a running income bar, and a clock that pauses in menus; (3) build for cheap phones and touch from day one, because their desktop-first design later forced an expensive rewrite.

## At a glance

| | |
|---|---|
| Developer | Greenheart Games (legal entity Greenheart Games Pty. Ltd.), founded in July 2012 by brothers Patrick and Daniel Klug, both software developers. Early press called it an Australian developer; today the team works remotely 'from all over the world' (About page). They self-publish on PC. The iOS, Android and Switch versions were rewritten by the Austrian porting partner Rarebyte and published by Greenheart. A separate Netflix Games edition ran from March 2024 to 11 March 2026. The studio's second game, Tavern Keeper, entered Steam Early Access on 3 November 2025. |
| Released | 2012: a free 'Lite' preview containing only the first level went up on the Windows 8 Store; it had 10K downloads by 3 September 2012. Full game: Windows Store, 10-11 December 2012. Own DRM-free store for Windows, Mac and Linux: 28 April 2013. Steam, via Greenlight: 29 August 2013 per the Steam page (the studio retrospective says 30 August). Modding API from v1.5; Steam Workshop: 12 August 2014. iOS: 28 November 2017. Android: 31 January / 1 February 2018. PC v1.6 content update to match mobile: 8-9 March 2018. Nintendo Switch: 8 October 2020, with v1.7.0 cross-platform save codes. Netflix edition: March 2024 to 11 March 2026. Latest PC patch: 1.7.9 on 9 October 2025. In 2013 the default game length went from 25 to 30 years after player requests; today it is 35 years, with 30 and 42 as options. |
| Platforms | Windows (including the Windows 8/RT Store), macOS, Linux (Steam and their own store), iOS, Android, Nintendo Switch (touch in handheld mode plus buttons) and Netflix mobile (withdrawn). Steam features: Cloud, Workshop, achievements, trading cards, Remote Play on Tablet, and player tags 'Touch-Friendly' and 'Isometric'. The interface is in 17 crowd-translated languages. Minimum PC spec: 2 GHz dual-core, 2 GB RAM, 1024x768. |
| Engine and tech | PC version: hand-written HTML5, JavaScript and CSS ('Game Dev Tycoon is written using HTML/JavaScript and CSS', official mod wiki). No commercial engine. It began as a Windows 8 Store HTML5 app and was wrapped in node-webkit/NW.js for desktop: the code ships as compressed/codeNw.js, and in 2020 Windows was rolled back to an older node-webkit to fix achievements. UI widgets are DOM/jQuery (settings tabs take jQuery elements). GreenSock GSAP (TweenMax, jquery.gsap, Draggable, ThrowProps, CustomEase) has been bundled since v1.6, with a helper that ties tweens to game time. Steam integration uses Greenworks, Greenheart's own open-source (MIT) Node.js addon for Steamworks; it has about 1.6k GitHub stars and was used by 23 other Steam games by 2018. The first prototype was turn-based C#, and its logic was ported to JS. The PC game has 'over 30K lines of handwritten code' and about 20K words of text. Mobile and Switch are a full rewrite in Unity/C# by Rarebyte (3,000+ hours over nearly a year). Mods are plain JavaScript plus a package.json. |
| Team and development time | Two people. Patrick left his job and used his savings to hire contract artists. Daniel kept his day job, worked on the game at weekends, and went full time around May 2013. Timeline: one sheet of paper in late 2011; several months on the C# prototype (building the points, decision and review algorithms); HTML5 version running by May 2012; launch in December 2012. The studio described this as 'a year of hard work', over schedule and 'bigger and better than we initially planned'; a 2017 post says about 1.5 years in total. Neither founder had written HTML5 before. The studio had seven people by 2018. Second game Tavern Keeper: HTML5 prototype, then months in three.js, then a restart in Unity; it is described as 'more than a decade in the making'. |
| Business model | Premium, pay once. No ads, in-app purchases, loot boxes or DLC. Their line: 'games need to be more than dressed up slot machines'. Prices: $7.99 on their own DRM-free store in 2013 (usable on 3 of your own PCs, with a free Steam key later); Steam $9.99 (launch $7.99); iOS and Android $4.99, 'about half of what it costs on PC'; Switch £13.49 in the UK per Switch Player. The free Lite trial on the Windows Store converted more than 30% of players who tried it. Heavy Steam discounts (60-80%; 80% for the 10-year anniversary). Steam India price in December 2026: Rs 449, Rs 179 on sale. Netflix edition: licensed for about 2 years, free to subscribers. Now sold in a Steam bundle with Tavern Keeper. Optional newsletter. |

## Reception

PC critics were lukewarm, players are very positive, and mobile and Switch critics liked it more. Metacritic scores: PC 68 from 21 critics (6 positive, 13 mixed, 2 negative); iOS 89 from 6; Switch 81 from 5. Metacritic PC user score: 7.9 from 1,388 ratings. Steam: 'Very Positive', 94% of 22,303 English reviews (86% of the last 106), checked December 2026. The studio reports 4.8/5 across Steam, the App Store and Google Play (October 2026). Individual scores: Pelit 85, GamingTrend 84, Vandal 75, XGN 70, Games.cz 70, TouchArcade 5/5, Pocket Tactics 100, Pocket Gamer UK 90, 148Apps 4.5/5, GamePitt 9.5/10, Use a Potion 8.2, Switch Player 80, IGN Spain 60. Per wikis: Eurogamer.de 6/10, 4Players 55, Destructoid 5/10. Sales: 470 on day 1 and 2,300+ in the first month on the Windows Store; iOS 66,520 units and $241,615 proceeds by 15 January 2018, which repaid the roughly $190K port. Android sold 2,218 units on day 1, with 647 ratings, 97.7% of them 5-star. A 2018 Steam API leak reportedly showed about 1.7M Steam players (second-hand, via Russian Wikipedia citing Ars Technica). In April 2013 their piracy stunt went viral: 93.6% of day-one players were on the cracked copy the studio had seeded itself, and in that copy pirates' studios slowly go bankrupt.

**Praised**

- The 'one more game' loop: 'You'll sit down to play for just a few minutes, and lose hours instead' (Pocket Gamer UK); 'taken over my weeknights and weekends' (DarkStation).
- Satire and gaming-history nostalgia: parody consoles and companies, and industry jokes (ZTGD, Pelit, GamePitt). Metacritic users single out the random events and easter eggs.
- Clear cause and effect at the core: 'If you mismatch these you get bad sales, if you match them you get good sales' (Troublmaker); 'The better the game, the more money the company made' (Post Arcade).
- Easy to pick up, with new mechanics introduced gradually: 'Nothing is ever too confusing' (ZTGD); 'intuitive UI' (Use a Potion); touch on Switch makes 'everything a million times simpler'.
- Growing from a garage to a big studio with secret labs is a frequently named highlight (Metacritic users, 148Apps on pacing).
- Suspense and high-stakes bets; failure is expected and knowledge carries over to the next run (Pocket Gamer).
- Fair premium model, low price, free updates (58 by 2018), and an honest anti-slot-machine stance.
- Mods and the Workshop extend its life (943 Workshop mods as of June 2026).
- The bouncing coloured point balls are 'strangely satisfying' (GamePitt).

**Criticised**

- Too close to Kairosoft's Game Dev Story (Vandal, the TouchArcade review headline, Switch Player). In 2013 some players called it a rip-off; the developers said they built the mechanics from scratch but were openly inspired by it.
- Weak or opaque feedback: 'you don't get a lot of feedback as a developer' (XGN); in-game reviewers often just say 'Meh' (ZTGD); menus 'always feel like they're missing information' (148Apps); users liken results to a 'slot machine'; German press cited too little feedback on strengths and weaknesses.
- Short and repetitive: you will see everything in about 3 playthroughs (ZTGD), or about 6 h plus 10 h of unlocks (Troublmaker); 'gets old too fast' (IGN Spain); 'over-simplification' (Games.cz).
- The late game becomes too easy as money piles up (Metacritic users).
- Slow start: 'a good hour to an hour and a half' before customization options open up (ZTGD).
- Pacing: console generations pass too quickly to develop for (Troublmaker). The original 25-year game was too short and was the number one player request.
- Arbitrary limits: one project at a time, no making DLC, a staff cap, and firing staff has little consequence.
- Presentation: the art is clean but 'lacks the character'; 'the repetitive blips as attribute bubbles pop gets on your nerves far too quickly' (Switch Player).
- Mobile: review texts were shortened and lost charm; touch is 'occasionally a bit slow to register' (Pocket Gamer).
- Early balance was 'too punishing at certain stages', and the game did not show players how their choices were working (developer's own admission, May 2013). It was rebalanced for Steam.

## Core loop and progression

MINUTE TO MINUTE: The game runs in real time; ZTGD says one in-game week lasts about 5 s, and 148Apps says the clock stops while a menu is open. Tap the office background for the company menu (develop game, contracts, publishers, marketing and so on), or tap a character for that person's actions such as research and training (official FAQ).

Making a game: pick a name, then a topic (few at first, for example Sports, War, Medieval, Space; new topics cost about 10 research points each, second-hand), a genre (Action, Adventure, RPG, Simulation, Strategy, Casual; later two genres can be combined), platform(s), audience (Young, Everyone, Mature), size (small, medium, large, AAA) and engine. Development has 3 stages, each with 3 time-allocation sliders:
- Stage 1: Engine, Gameplay, Story/Quests
- Stage 2: Dialogues, Level Design, AI
- Stage 3: World Design, Graphics, Sound

While the team works, coloured point 'bubbles' pop from staff with a blip, and the design, technology and bug counters rise. Then you optionally spend time fixing bugs and release. Four fictional magazines score the game 1-10, each with a one-line comment (outlet names per Polish Wikipedia; 'All Games' is confirmed by a dev post). First-week sales and chart position appear, and a sales bar at the screen edge runs until the game leaves the market. Afterwards you can generate a Game Report that reveals what worked; it was added for Steam 'to give players more feedback'.

ONE SESSION: a few releases mixed with contract jobs (cash or research points, with fines for missed deadlines), research (topics, engine features such as 2D graphics, surround sound and responsive AI), building custom engines, hiring and training, marketing campaigns, conventions (booth size sets cost and visitors), random 2-3 choice events, publisher deals, and loans early on. Developer tips: save money before moving to the second office; medium games work best with 3 staff; hiring temporarily lowers the whole team's effectiveness.

LONG ARC: 30, 35 (default) or 42 in-game years from the early 1980s. Dated parody hardware arrives and retires (TES, Vena, PlaySystem, mBox, grPad, Nuu and others), alongside news events and market trends. There are 4 office levels in code: garage, then a first office (after about $1M, second-hand), then larger offices. The final office opens an R&D lab (MMOs with upkeep, AAA, your own digital store with monthly income) and a hardware lab (your own console). At the chosen end date a high score and records screen appears. You can keep playing as a sandbox, but no new platforms launch.

DIFFICULTY AND FAILURE: Bankruptcy is real ('You'll go bankrupt again, and again, and again', Pocket Gamer). Publisher contracts punish missed targets. A 25-year expert mode existed (2013). Pirate Mode is optional and ultra-hard (v1.6): you have to invent DRM and sell company shares. Sequels rarely beat the original. Releasing similar games close together is penalised (Troublmaker).

WHY PLAYERS COME BACK: every release is a quick, suspenseful bet with an instant verdict; what you learn carries across runs; moving into bigger offices shows progress you can see; the history satire; achievements (some secret); mods. The mobile version added livestreaming, 4 new topics and a harder pirate mode; v1.6 added 15 topics on PC. The Netflix edition added licensed parody movie/TV topics with special story events, plus content-creator promotion.

## Economy and simulation

MONEY IN:
- Self-published game sales.
- Publisher deals: the publisher sets topic, genre, platform, size and a minimum score, takes a cut, and penalises misses. They also build fans.
- Contract work.
- Later: MMO revenue (with upkeep), your own distribution store (monthly income), your own console, and engine licensing (second-hand).
- Early loans with interest.

MONEY OUT:
- Platform licence fee (licencePrize; the mod example uses 5,000).
- Base development cost per platform (the example uses 10,000).
- Salaries, which rise over time.
- Training, research, engine builds, marketing (priced by reach), convention booths, office moves.
- Event costs, written to a labelled cash log (for example -500 'restoring documents').
A launch-week patch (1.0.1, December 2012) fixed a 'too much money' bug.

DEMAND MODEL (data-driven, from the official modAPI wiki):
- Each platform has a release and retire date and a market size in millions of units. The size moves linearly from startAmount to unitsSold, or along optional marketKeyPoints (date, amount) for non-linear curves. It also has a techLevel from 1 to 7.
- Fit uses weight arrays on a 5-step scale: 0.6 (---), 0.7 (--), 0.8 (-), 0.9 (+), 1.0 (+++). Topics and platforms each have 6 genre weights and 3 audience weights. Example, the 'Game Dev' topic: genres [.6,.7,.6,1,.6,.8], audiences [.9,1,.7].
- Game quality uses a genre x focus-area ('missions') matrix across the 3 stages:
  - Action: Engine 1, Gameplay .9, Story .7 | Dialogues .6, Level .9, AI 1 | World .8, Graphics 1, Sound .9
  - Adventure and RPG: .7/.8/1 | 1/.8/.7 | 1/.9/.8
  - Simulation: .9/1/.8 | .7/.9/1 | .8/1/.9
  - Strategy: .9/1/.8 | .7/1/.9 | 1/.8/.9
  - Casual: .6/1/.7 | .7/1/.6 | .7/1/.9
- Topics can override cells with a 6x9 missionOverrides matrix. Design rule from the wiki: each stage should contain one area at 1.0 and one at 0.8 or lower 'to make slider selection more meaningful'; 'the review algorithm expects this structure'.
- Company expertise: a 'mission level' per focus area (LevelCalculator.getMissionLevel) gates unlocks, for example research that needs Level Design above 5.
- Other demand levers: hype (events add +5-15 or +15-40), fans, trends, review scores, repetition penalties, and game size versus team size.
- Fan guides widely describe reviews as judged against your own previous best ('top score'), so you must keep improving. I could not verify this here. The developers did rebalance the review system for Steam 'to address sudden spikes in difficulty' and so topics and platforms make 'results more understandable'.

UNDER THE HOOD:
- A weekly tick (GDT event 'weekProceeded'; about 5 s of real time per ZTGD).
- Pipeline hooks: beforeGameReview/afterGameReview, salesCalculated, research, training, contract and engine events, staffApplicantsGenerated {applicants, settings, rng}.
- Random events fire every '36 + 48 * random() weeks'. Scheduled events use 'y/m/w' date strings scaled by a game-length modifier (30y = 1, 35y = 1.16667, 42y = 1.4). Custom triggers are polled 'every second or so', not every frame.
- company.getRandom() uses the save's own seed, 'so the same actions on a loaded save produce the same numbers'. This blocks reload-scumming.
- Statistical, not agent-based: there are no simulated customers. Staff are the only agents.

READABILITY: point bubbles and live counters; a sales bar; weekly units and chart position; reviewer one-liners; game reports whose findings reappear in the relevant menus (148Apps); a game history of sales, costs, revenue, reviews and fans; the cash log; an end-of-game records screen (most expensive or most profitable game, most common combos).

NOT APPLICABLE: transport, traffic and city services do not exist. The office is a stage, not a simulated space.

## Characters and agents

DESIGN:
- Player avatar: you name yourself and your company and pick a cosmetic look and gender (appearance only). Since v1.6 the default character is randomised and there is a randomise button.
- Staff: hired from randomly generated applicant pools (seeded rng). Stats per reviews and wikis: design, technology, speed, research. They level up, specialise through paid training ('Fill Position' needs training first), and in larger studios are assigned to focus areas.
- Staff must rest or take vacations to stay efficient. Salaries rise over time. Every hire briefly lowers the whole team's effectiveness.
- A sponsored 'women in tech' event shifts the gender mix of applicants. v1.6 added more famous real women game developers as rare applicants.
- Story events pull in named team members (v1.6 fixed a bias towards picking the first staff member). In the Netflix edition, team members quiz you on licensed topics and 'pushy executives' rush production.
- Non-staff characters are written, not drawn: four fictional review magazines; parody hardware makers (Ninvento, Vonny, Micronoft, Vena); publishers such as 'Ubersoft'; event characters such as a neighbourhood kid spying on your game. The humour is mostly in these texts and names.
- Players complain about the staff cap and that firing has few consequences.

BUILD:
- 2D cartoon-style characters at desks in an isometric office cutaway. About 3 months before launch, after the Lite preview, the art was reworked from 3D characters to 2D cartoon characters with 'crisper, more colourful' level art.
- Headcount on screen is tiny: 1 in the garage, rising to a handful in the large offices.
- Even so, the late office with 'many characters on screen' made the full game 'unplayable in later levels' on ARM Surface RT tablets (December 2012 to January 2013). That is a warning for weak phones.
- Animations use GSAP tweens. Typewriter text and slider previews needed special performance work on the Surface.
- No crowd or level-of-detail tech was needed or mentioned.

FEEDBACK:
- Each working character emits coloured point bubbles with a blip, so effort is visible per person.
- Tapping a character opens that person's menu (research, training).
- On Switch you select a developer with the D-pad or stick to give orders.
- Events and notifications speak through characters, with a 200x200 image beside the text.

## Art and visuals

STYLE:
- A real-time isometric cutaway of your own studio that is always on screen. It was chosen when they pivoted to touch-first Windows 8 tablets ('you see your office at all times').
- Clean, flat, colourful 2D. Each office level (4 in code: garage to the large office with R&D and hardware labs) is a hand-crafted scene ('hand-crafted level design', official page).
- 2D cartoon characters (originally 3D, switched before launch).
- Parody console artwork as 200x200 icons; 256x256 topic icons (redrawn for mobile and v1.6, with new genre icons); notification art 200x200, previews 130x130; a new late-game PC image in v1.6.
- The Steam version had 'new artwork by the original artists'.

WHY IT WORKS: one small, readable stage you watch grow; changing offices is the visual progress meter; a simple palette keeps the moving bubbles and the UI legible. Critics call it 'clean and simple' and 'lovingly crafted' (148Apps), but Switch Player says it 'lacks the character'.

JUICE:
- Bouncing coloured point balls ('strangely satisfying' when hundreds bounce, GamePitt).
- Typewriter text animation.
- A star-heavy review reveal, redesigned in v1.6 for '100% more star-power' so good scores feel more exciting.
- Hype and sales meters, achievements, and kinetic, draggable panels.

DAY/NIGHT AND WEATHER: none mentioned in any source; it is an interior scene.

SPEED:
- Low PC requirements (2 GHz dual-core, 2 GB).
- Performance passes for the Surface (typewriter animation, slider preview); lower system requirements in 1.0.3 so Iconia tablets could run it; ARM was postponed because later levels were too slow.
- v1.8.0 (2020) improved text rendering and Mac performance.
- The mobile and Switch versions were rebuilt in Unity rather than shipping the HTML5 build.

## UI, UX and controls

CONTROLS:
- PC: mouse. The design started as touch and tablet-first for Windows 8, but in January 2013 the devs ruled out phones because the UI was made for 'larger screens or tablet devices'.
- Mobile: a full rewrite with 'an extensive user interface redesign' (Rarebyte).
- Switch: touch in handheld mode plus buttons (D-pad or stick selects a developer, X opens the studio menu). Use a Potion praises the touch controls; GamePitt praises both touch and buttons.

INTERACTION MODEL:
- Context menus: tap the background for company actions, tap a person for their actions (FAQ). Time pauses while a menu is open (148Apps).
- New-game flow: name, then icon pickers for topic, genre, platform and audience, then size and engine, then three slider screens with an allocation preview. A combined percentage shows below the 3 sliders.

NOTIFICATIONS:
- Originally auto-popups. v1.6 added a stacking sidebar so messages don't interrupt play: tap opens, right-click dismisses, ignored messages 'gently pulse' and then disappear.
- A 'Messages' settings tab sets which types auto-open. Defaults are tuned for first-timers, and progression hints count as milestones that always open.
- Notification API: multi-screen text (split with {n}), up to 3 choice buttons on the last screen, delays in weeks, effects (cash with a log label, hype, fans, flags).

ONBOARDING:
- Tutorial messages, with an option to skip all.
- 1.1.0 lesson: 'Fill Position' was 'the one feature which confuses players the most' because the tutorial explanation vanished. The fix shows the button early and repeats the requirement when tapped.
- Advanced options (game length) sit behind a subtle cog for returning players: progressive disclosure.

INFORMATION VIEWS: game history; cash log; game reports; the review screen; the end-game records screen.

MOBILE AND TOUCH SPECIFICS:
- Kinetic drag-to-scroll lists (needed once the topic list grew), draggable panels, larger comboboxes.
- Built-in video recording and streaming on mobile (the game was popular with streamers).
- Cross-platform saves via a short code (v1.7.0). GamePitt complains the code must be written down immediately.
- Complaints: menus miss useful info (148Apps); touch occasionally slow to register (Pocket Gamer).

LOCALISATION: 17 languages via a volunteer web translation tool. All strings had to be retrofitted to be swappable in 2013.

## Audio

MUSIC: Wikipedia credits the composers as Alexander Lisenkov and Jack White; I could not confirm this elsewhere. Steam players tag it 'Great Soundtrack', and GamePitt calls it nostalgic and catchy (it will 'live there forever' in your brain). No source describes adaptive or dynamic music or an ambient office soundscape.

FEEDBACK SFX: the signature sound is a short 'blip' each time a point bubble is created or processed, so the soundscape is literally the sound of work. This splits opinion. GamePitt finds hundreds of blips relaxing; Switch Player says 'the repetitive blips as attribute bubbles pop gets on your nerves far too quickly' and calls the audio 'underwhelming at best and annoying at worst'.

OTHER: UI button clicks (v1.6 fixed buttons that made no sound), animation sounds (v1.6 fixed sounds that kept playing after starting a new game), and the intro typewriter. Audio is a minor part of the design and its most criticised element. Lesson: a high-frequency feedback sound needs pitch and timing variety, rate limits and its own volume control.

## How it was made

PROCESS:
- 'Started, as many games do, on a single piece of paper' (late 2011), openly inspired by Game Dev Story but aiming for 'finer control over what the player focuses on during development'.
- First came a turn-based C# phone prototype with almost no graphics, where they spent months on the points, decisions and review algorithms.
- Mobile looked too hard to break into without a marketing partner, so they 'pivoted hard towards Windows' 8 to be an early simulation game on its store. Touch tablets turned the design into a real-time isometric office.
- They chose HTML5 over C++/XAML (they disliked XAML and didn't want to bet on one ecosystem), despite never having written HTML5. The HTML5 build ran by May 2012.
- A free Lite version (first level only) went out months before launch: 10K downloads, 200+ ratings, early balance feedback, and later more than 30% trial-to-purchase conversion. Then the 3D-to-2D art overhaul.
- They shipped through store certification (about 5 days at first, later about 12 h for patches), with 3 hotfixes in the first 2 weeks.
- They added diagnostic logging for save errors they could not reproduce, and anonymous usage data, which also measured piracy.
- After weak Windows 8 store adoption: cross-platform DRM-free release (the HTML5 choice 'proved crucial'), the viral piracy stunt ('500 emails', site down), Steam Greenlight, and a feedback-driven Steam update (game reports, company expertise, rebalanced reviews, longer story).
- Then: modding API and Modding Agreement (mods must stay free; donations allowed), open-sourced Greenworks, Steam Workshop (2014).

MOBILE AND LATER PORTS:
- Mobile was outsourced to Rarebyte as a ground-up Unity/C# rewrite: 'a good port would probably take more than a year to do right'. It took 3,000+ hours, and the budget grew from $120K to about $190K.
- Switch was also done by Rarebyte. Cross-saves were 'quite the hassle' because the PC and mobile save formats differed.

PUBLIC POSTMORTEMS: they wrote day-by-day sales reports. Lessons stated there:
- Soft-launch next time (store listings took up to 24 h to appear).
- Newsletter open rates had fallen from about 40% to 13%; subject lines matter.
- Social followers are 'largely unreachable' without paid ads.
- Being featured (Game of the Day) and chart position drive revenue: 'if you are not in the Top 30, you are not very profitable'.
- Estimated piracy: about 55% on iOS and about 40% on Android at launch.
- Google silently removed about 77% of their genuine 5-star reviews.

SUPPORT AND SCALE: 58 updates and nearly 40K support emails answered by hand by 2018.

MODDING: JavaScript mods (package.json plus a main JS file in ./mods) with add-on calls such as GDT.addTopics, addPlatform, addEvent, addResearchItem, getDataStore and addSettingsTab, plus event hooks. Monkey-patching is the documented way to change behaviour. Community tools include UltimateLib, the no-code Ultimate Mod Editor, and the TAG total UI overhaul mod (v1.0, 2018). 943 Workshop mods as of June 2026.

NO TALKS FOUND: no GDC talk or YouTube devlog was found in this pass. The studio's blog is the de facto postmortem.

## Standout techniques

### Hidden fit tables on a five-step scale, revealed through play

- **Why it works:** Small hand-tuned tables drive a sim that feels deep. Topic x genre, topic x audience, platform x genre/audience and genre x focus-area weights all use 0.6-1.0 (--- to +++). The designers make sure every stage has one 'great' and one 'weak' area, so each choice matters. Players discover the tables through post-release Game Reports, and the findings then appear in the menus, so knowledge becomes mastery that carries across runs.
- **How we could adapt it:** Keep JSON tables for zone/building type x Hyderabad district type (heritage lanes, lakeside, tech corridor, cantonment), x era, and x neighbour (park, bus stop, market) on the same 5-step scale. After a neighbourhood has grown for a few in-game weeks, show a short 'neighbourhood report' giving the reason ('IT offices: +++ near the metro, - without a bus stop'). Then put learned +/- badges permanently on the build menu. The owner can retune the tables without touching code.

### Making invisible work visible: point bubbles, blips, a live sales bar

- **Why it works:** Most of a management loop is waiting. Coloured balls popping from each worker with a sound turn abstract numbers into motion and tiny constant rewards. A persistent sales bar shows the payoff in real time, and the star-filled review reveal adds a big moment at the end.
- **How we could adapt it:** On each sim tick, pooled sprite icons (coins from shops, hearts from happy homes, sparks from IT offices) rise from buildings. Add one always-visible city income/happiness bar. Use a soft blip with random pitch and a rate limit, a hard cap on live particles for cheap phones, separate SFX volume, and a bigger celebration when a landmark unlocks.

### A few hard-tradeoff sliders per decision

- **Why it works:** Three sliders per stage across three stages make a quick, readable decision. Because the right mix depends on genre and topic, learning has a payoff, and the 'one high, one low' rule stops any single mix from always being best.
- **How we could adapt it:** Give each neighbourhood a three-way slider plan, e.g. housing density vs green space vs services, or a city budget split across roads, water and power. Each district type has its own ideal mix to discover. Use big touch handles with snap points and show the predicted effect while dragging.

### History as the progression spine, driven by dated data

- **Why it works:** Parody consoles enter and retire on dated market curves (start and end units plus keypoints). Every date is scaled by a game-length modifier, so pacing is a single option. Real history supplies nostalgia, humour and natural unlock pacing. Fictional names sidestep trademarks.
- **How we could adapt it:** Build a Hyderabad timeline in JSON: eras unlock districts, building styles and real public landmarks, and each zone gets demand keypoints (for example IT-office demand rising sharply in the tech-boom era). Offer short, normal and long pacing behind an 'advanced' cog, and keep sandbox play after the final era. Every company gets an invented, non-lookalike name.

### Data-defined events with 2-3 choices, delayed follow-ups and a non-blocking sidebar

- **Why it works:** Events are tiny data objects: id, trigger(state) or date, maxTriggers, notification text with {n} screens, up to 3 options, and complete(choice) effects on cash, hype and fans. They are cheap to write, add story and humour, and random spacing (36 + 48 x random weeks) stops them becoming spam. The v1.6 sidebar stopped popups interrupting play, with newcomer-friendly defaults.
- **How we could adapt it:** Write Hyderabad-flavoured events as JSON (monsoon waterlogging, festival crowds, cricket-match traffic, a street-food craze) with at most 3 choices and follow-ups days later. Show them as stacked chips at the screen edge: tap to open, swipe to dismiss. Only tutorial and milestone messages auto-open.

### Seeded RNG stored in the save

- **Why it works:** company.getRandom() uses the save's own seed, so the same actions after loading give the same results. Reloading cannot reroll outcomes, and bugs become reproducible.
- **How we could adapt it:** Keep one seeded PRNG (seed plus state in the save) for all sim randomness and a separate unseeded one for cosmetic effects. The AI coding assistant can then write replay tests ('load save X, run 52 weeks, expect cash Y'), and player bug reports can attach a save.

### Weekly sim tick decoupled from rendering, with time paused in menus

- **Why it works:** A coarse tick (about one in-game week per 5 s) plus once-a-second trigger polling keeps the simulation light and readable. Pausing while a menu is open removes time pressure from touch play.
- **How we could adapt it:** Run the city economy on a fixed 'day/week' tick (e.g. every 2-4 s) in a sim module separate from Phaser rendering, and check events at about 1 Hz. Pause the clock whenever the build drawer or an info card is open, which suits one-finger play and cheap CPUs.

### Data-first content and a small mod API

- **Why it works:** Topics, platforms, research and events are plain objects added through simple calls. That made 943 community mods possible with no engine work and kept the game alive for a decade.
- **How we could adapt it:** From day one, define every building, landmark, event and era as JSON content packs loaded at startup. Later the owner or community can add packs without code, and the AI assistant can generate content to a schema.

## Pitfalls to avoid

- Opaque verdicts: one-word reviewer comments ('Meh'), menus missing key info, and outcomes that feel like a 'slot machine'. Every bad result needs a reason and a hint at the fix.
- A thin late game: money piles up and choices stop mattering. Critics saw all the content in about 3 runs, or roughly 16 hours. Plan late-game goals and money sinks (mega-projects, landmark restorations, metro lines) and needs that keep changing.
- A slow opening: 60-90 minutes before customization unlocked. Our first 5 minutes must include building a road, zoning, and watching homes and shops appear.
- Punishing difficulty spikes. The devs admitted early balance was 'too punishing' and rebalanced. As a cozy sandbox with no fail state, avoid sudden walls.
- Era pacing out of step with content: console generations went by too fast, and the original 25-year game was too short (the number one request). Make pace a setting and playtest era lengths.
- Tutorial text that vanishes ('Fill Position' was the most confusing feature). Hints must be recallable, and locked buttons should explain themselves when tapped.
- Modal popups interrupting play. GDT had to retrofit a sidebar; build non-blocking notifications from the start.
- A repetitive feedback sound and art that 'lacks character'. Vary SFX pitch and timing, add a volume control, and give our characters clear personality.
- Desktop-first UI and performance. Phones were ruled out in 2013, ARM tablets choked on many characters in later levels, and mobile finally needed a roughly $190K, 3,000-hour rewrite that a hobby team cannot afford.
- Several save formats. PC-mobile cross-save was 'quite the hassle', and save codes that cannot be copied annoyed players.
- Touch lag and trimmed text on mobile (Pocket Gamer). Respond to every tap within a frame or two, and keep the flavour text that gives the game its charm.
- Arbitrary caps (one project at a time, a staff cap) that feel unexplained.
- Looking or playing too much like a famous predecessor (the Game Dev Story 'rip-off' accusations). Our look and names must be clearly our own.
- Tech restarts that kill time: game #2 went HTML5 to three.js to Unity and spent over a decade in development. Stay with one 2D stack and don't chase 3D mid-project.
- App store launch surprises (listings invisible for up to 24 h, review purges, mobile piracy of 40-55%). For later app releases, plan a soft launch and track ratings yourself.

## Lessons for our game

- Put all 'does X fit here?' logic in small JSON tables on GDT's 5-step scale (0.6/0.7/0.8/0.9/1.0, shown to players as --- to +++). Start with zone type x district type, zone x era, and zone x neighbour. Make sure each district type has a clearly great and a clearly weak option, so placement choices matter.
- Turn hidden rules into learnable mastery. After a neighbourhood has run for a few in-game weeks, show a 2-line report card with the reason for each result, then add permanent +/- badges in the build menu for what the player has learned. Never show a verdict without a 'because'.
- Make the economy visible and juicy but cheap. Use pooled rising icons (coins, hearts, sparks) per tick from buildings, one persistent income/happiness bar, and a celebratory moment for landmark unlocks. Cap live particles (e.g. 40) and vary blip pitch, with a separate SFX volume.
- Run the sim on a fixed coarse tick (a city 'day' every 2-4 s) separate from rendering. Poll events at about 1 Hz and pause the clock whenever a menu or info card is open. This is kind to cheap Android CPUs and to one-finger players.
- Store a seeded RNG (seed plus state) in the save and use it for all gameplay randomness. That gives reproducible bugs, replay tests the AI assistant can write, and no reload-scumming.
- Use a real Hyderabad timeline as the progression spine. Dated JSON entries unlock eras, districts, building styles and real public landmarks, with demand curves as keypoints. Offer a hidden short/normal/long pacing option and endless sandbox afterwards. Companies get invented names that are not near-homophones of real brands, which is stricter than GDT's 'Micronoft'-style parodies.
- Build the event system as data from the start: trigger or date, max triggers, up to 3 choices, delayed follow-ups, random spacing. Deliver events as stacked, non-blocking chips; only tutorial and milestone messages auto-open, and every hint can be reopened.
- Copy GDT's tap model for one finger: tap a building or citizen for its own actions and info, tap empty ground or a home button for city actions, show locked buttons early with a 'why locked' message, and use big hit areas with instant visual response.
- Design for the cheap phone now. Use 2D sprites in texture atlases, object pooling, off-screen culling, a hard cap on walking citizens and cars (simplify or hide them when zoomed out), and test on a low-end Android device at every milestone. GDT's late-game crowds froze ARM tablets, and its desktop UI forced a costly rewrite.
- Future-proof from day one: one versioned JSON save format for web, Android and iOS, with an export/share code and a copy button; all text in string tables (English, Telugu, Hindi, Urdu); content packs as JSON so new neighbourhoods and events need no code.

## Confidence and gaps

METHOD LIMITS: The shared web-search budget was used up before my first search ran, so everything here comes from direct fetches of known pages, with no search engines, proxies or archives. Blocked or unreadable sources:
- Fan wiki (Fandom): HTTP 402.
- Steam Community guides: HTTP 429.
- Ars Technica, TouchArcade, Destructoid, Eurogamer.de/.pl, Nintendo Life, PCGamingWiki, TV Tropes: 403.
- Reddit: blocked.
- YouTube channel page: did not render.
As a result, no YouTube devlogs, GDC Vault talks, Reddit threads or video transcripts were reviewed. I found no evidence of a GDC talk by the studio, but could not search for one.

HIGH CONFIDENCE: origins, tech stack, team, dates, prices, sales and piracy numbers from the studio's own blog; data-model details from the official modAPI wiki (weights, focus-area matrix, event timing, date scaling, seeded RNG, notification and sidebar behaviour).

UNVERIFIED OR SECOND-HAND:
- The 'review score is judged against your previous best (top score)' rule. I recall it from fan wikis but could not confirm it. Related verified facts: the developers rebalanced reviews to fix 'difficulty spikes', and a reviewer describes a penalty for releasing similar games.
- Bubble colours and exact staff stats (design, technology, speed, research per reviews and wikis); the size of the staff cap.
- Starting cash of 70K (Polish Wikipedia); first office move after about $1M (French Wikipedia and GamePitt).
- The four magazine names (Polish Wikipedia; only 'All Games' is confirmed by a dev post); about 5 s per in-game week (ZTGD); engine licensing income (GamePitt).
- Composer credits (English Wikipedia only); about 1.7M Steam players (Russian Wikipedia citing Ars Technica); the Brisbane location (I only saw 'Pty Ltd' and 'Australian developer' headlines).
- Whether the PC office scene renders to canvas or DOM. Absence of day/night and weather is inferred from silence in the sources.

INCONSISTENCIES:
- Windows Store day-1 sales: 470, ~450 and ~420 in different studio posts.
- Development time: 'a year', '1.5 years' and '8 months'.
- Steam launch: 29 vs 30 August 2013.
- One automated summary misread Switch Player's score as 4/10; Metacritic lists 80.

NOT FOUND: the size of the hand-tuned tables per release, art team credits, and any statement of what the developers would change about the PC design itself. Their stated regrets are about launches, porting cost and save formats.

## Sources

1. [Game Dev Tycoon - Wikipedia (English)](<https://en.wikipedia.org/wiki/Game_Dev_Tycoon>): wiki. Founding July 2012; engines NW.js (PC) and Unity (mobile); composer credits; Metacritic per platform; Netflix dates; 943 Workshop mods (June 2026); parody console names
2. [What happens when pirates play a game development simulator and then go bankrupt because of piracy?](<https://www.greenheartgames.com/2013/04/29/what-happens-when-pirates-play-a-game-development-simulator-and-then-go-bankrupt-because-of-piracy/>): dev-blog. 214 genuine vs 3,104 cracked players (93.6%); $7.99 DRM-free; two devs, over a year of work
3. [Game Dev Tycoon on Steam](<https://store.steampowered.com/app/239820/Game_Dev_Tycoon/>): official. Steam release 29 Aug 2013; 94% of 22,303 English reviews; tags; system requirements; 17 languages; India pricing
4. [About Greenheart Games](<http://www.greenheartgames.com/about/>): official. Remote team, anti-'slot machine' philosophy, Tavern Keeper, 4.8/5 aggregate rating
5. [Game Dev Tycoon official page](<https://www.greenheartgames.com/app/game-dev-tycoon/>): official. Feature list, hand-crafted garage, labs, no ads/IAP/loot boxes; the old changelog URL redirects here
6. [Greenheart Games blog archive 2012](<https://www.greenheartgames.com/2012/>): dev-blog. Windows 8 Store launch Dec 2012, Lite preview, quick hotfixes including a 'too much money' bug
7. [Game Dev Tycoon status update (Dec 2012)](<https://greenheartgames.com/2012/12/04/game-dev-tycoon-status-update/>): dev-blog. Feature complete after 'a year of hard work'; ARM slowdowns with many characters on screen; scope grew
8. [Game Dev Tycoon Lite 1.1.1 Release](<https://greenheartgames.com/2012/11/09/game-dev-tycoon-lite-1-1-1-release/>): dev-blog. Surface performance fixes (typewriter animation, slider preview); skip-all tutorials
9. [Game Dev Tycoon Preview: 10K downloads](<https://greenheartgames.com/2012/09/03/game-dev-tycoon-preview-10k-downloads-200-ratings-thank-you-all-for-your-support-2/>): dev-blog. Free preview, small up-front price, rejection of virtual-goods monetization
10. [Game Dev Tycoon 1.0.3 rolling out](<https://greenheartgames.com/2012/12/26/game-dev-tycoon-1-0-3-rolling-out/>): dev-blog. Lowered system requirements, Iconia Tab support
11. [Game Dev Tycoon - one month summary and outlook](<https://www.greenheartgames.com/2013/01/17/game-dev-tycoon-one-month-summary-and-outlook/>): dev-blog. 470 day-1 sales, 2,300+ in a month, >30% trial conversion; phone UI ruled out; ARM 'unplayable in later levels'
12. [Game Dev Tycoon 1.1.0](<https://www.greenheartgames.com/2013/02/17/game-dev-tycoon-1-1-0/>): dev-blog. Game length 25/30/35 options; 'Fill Position' confusion fix; hidden advanced options; translation prep
13. [Greenheart blog archive 2013 (pages 1-2)](<https://www.greenheartgames.com/2013/>): dev-blog. Post index: Greenlight, own store, Linux glibc, modding agreement, hiring; page 2 at /2013/page/2/
14. [Game Dev Tycoon - Steam Greenlight and responding to feedback](<https://www.greenheartgames.com/2013/05/23/game-dev-tycoon-steam-greenlight-and-responding-to-feedback/>): dev-blog. Developer admits balance 'too punishing' and unclear feedback; second founder goes full time
15. [Game Dev Tycoon is coming to Steam on August 29th](<https://www.greenheartgames.com/2013/08/22/game-dev-tycoon-is-coming-to-steam-on-august-29th/>): dev-blog. $9.99; game reports, company expertise, rebalanced reviews and topics for understandable results
16. [Celebrating Game Dev Tycoon with Workshop support](<https://www.greenheartgames.com/2014/08/12/celebrating-game-dev-tycoon-workshop-support/>): dev-blog. 'Written in HTML5'; Workshop launch; Greenworks; Ultimate Mod Editor
17. [A small recap of 2014 and some hints on our next projects](<https://www.greenheartgames.com/2015/02/10/small-recap-2014-hints-next-projects/>): dev-blog. Game #2 prototyped in HTML5, months in three.js, restarted in Unity; GDT2 is a long-term goal
18. [Greenheart blog archive 2017](<https://www.greenheartgames.com/2017/>): dev-blog. Index of the mobile release reports; day-7 proceeds about $110K
19. [Finally! Game Dev Tycoon is coming to iPhone, iPad, and Android](<https://greenheartgames.com/2017/10/17/finally-game-dev-tycoon-is-coming-to-iphone-ipad-and-android-along-with-a-content-update-for-all-platforms/>): dev-blog. Rarebyte partner; 'a good port would probably take more than a year'; no IAP/ads
20. [Game Dev Tycoon - Now Available on iPhone and iPad](<https://greenheartgames.com/2017/11/29/game-dev-tycoon-now-available-iphone-ipad/>): dev-blog. Rewritten from scratch for mobile; UI redesign; pirate mode; streaming; $4.99
21. [iOS Release - Day 1 Analysis: A Rough Start](<https://greenheartgames.com/2017/12/01/mobile-release-day-1-analysis-a-rough-start/>): dev-blog. 1,463 units day 1; newsletter 13% open rate; App Store listing delays; soft-launch lesson
22. [iOS Release Report: Day 2 and 3](<https://greenheartgames.com/2017/12/02/ios-release-report-day-2-3-steady-improvements/>): dev-blog. Over 30K lines of handwritten code, ~1.5 years of development, ~20K words; HTML5/JS to Unity/C#; 3,000+ hours
23. [iOS Release Report Nr. 4: Good News](<https://www.greenheartgames.com/2018/01/15/ios-release-report-nr-4-good-news/>): dev-blog. 66,520 units, $241,615 proceeds; ~55% piracy gap; chart-position economics
24. [Android Release - Day 1 Report](<https://www.greenheartgames.com/2018/02/02/android-release-day-1-report-reaction/>): dev-blog. 2,218 units day 1; ~40% piracy estimate; 647 reviews, 97.7% 5-star
25. [The curious case of Google removing over 77% of all our positive reviews](<https://www.greenheartgames.com/2018/02/13/curious-case-google-removing-77-positive-reviews/>): dev-blog. Play Store review purge on a premium game; store-risk lesson
26. [v1.6 Released: New Pirate Mode, New Game Content and Better UI](<https://www.greenheartgames.com/2018/03/09/v1-6-released-new-pirate-mode-new-game-content-better-ui/>): dev-blog. Notification sidebar, review screen redesign, kinetic scrolling, 15 topics, GSAP, women-in-tech fix
27. [Happy 5th Steam Release Anniversary](<https://www.greenheartgames.com/2018/08/31/happy-5th-steam-release-anniversary/>): dev-blog. Origins: paper, C# prototype, HTML5 pivot for Windows 8, 3D-to-2D art switch, 7-person studio, 58 updates, ~40K emails
28. [Greenheart blog archive 2020 (Switch announcement)](<https://www.greenheartgames.com/2020/>): dev-blog. Switch port by Rarebyte; cross-save codes 'quite the hassle' because of different save formats
29. [Greenheart blog archives 2014, 2016, 2018](<https://www.greenheartgames.com/2018/>): dev-blog. Post indexes used to find the modding, Tavern Keeper and mobile report posts (/2014/ and /2016/ as well)
30. [Steam News API: Game Dev Tycoon announcements](<https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=239820&count=25&maxlength=800&feeds=steam_community_announcements>): official. Patch timeline 2017-2026: node-webkit rollback, v1.7.0 cross-save, Netflix edition features, dev tips on bankruptcy, Tavern Keeper EA
31. [The Game Dev Tycoon F.A.Q. (official forum archive)](<https://forum.greenheartgames.com/t/game-dev-tycoon-f-a-q/10127>): forum. Background vs character menus, play past end date, team-of-3 tip, node-webkit troubleshooting, mods
32. [greenheartgames/gdt-modAPI (official modding API repo)](<https://github.com/greenheartgames/gdt-modAPI>): repo. Official JS mod API shipped with v1.5+; wiki is the main technical source
33. [gdt-modAPI wiki: Weightings](<https://github.com/greenheartgames/gdt-modAPI/wiki/Weightings>): repo. 0.6-1.0 weight scale with ---/+++ labels; genre and audience arrays
34. [gdt-modAPI wiki: missionOverrides](<https://github.com/greenheartgames/gdt-modAPI/wiki/missionOverrides>): repo. 9 focus areas in 3 stages; default genre x area weight matrix; 'one 1.0, one <=0.8 per stage' rule
35. [gdt-modAPI wiki: GDT.addEvent()](<https://github.com/greenheartgames/gdt-modAPI/wiki/GDT.addEvent()>): repo. Random events every 36 + 48*random() weeks; triggers polled about once a second
36. [gdt-modAPI wiki: GDT.addPlatform()](<https://github.com/greenheartgames/gdt-modAPI/wiki/GDT.addPlatform()>): repo. Platform market model: start and end units, marketKeyPoints, licence fee, dev cost, techLevel 1-7
37. [gdt-modAPI wiki: Date](<https://github.com/greenheartgames/gdt-modAPI/wiki/Date>): repo. y/m/w dates; game length modes 30/35/42 years with modifiers
38. [gdt-modAPI wiki: Notification](<https://github.com/greenheartgames/gdt-modAPI/wiki/Notification>): repo. Notification fields, multi-screen text, up to 3 options, sidebar vs auto-popup types, cash/hype/fans effects
39. [gdt-modAPI wiki: GSAP animations](<https://github.com/greenheartgames/gdt-modAPI/wiki/GSAP-animations>): repo. GSAP bundled since 1.6.0; tweens tied to game time
40. [gdt-modAPI wiki: Creating Mods / Advanced Modding / GDT / Game / GameManager.company / Adding Topics](<https://github.com/greenheartgames/gdt-modAPI/wiki/Creating-Mods>): repo. 'Written using HTML/JavaScript and CSS'; codeNw.js; event keys incl. weekProceeded; seeded getRandom; office levels 1-4; topic definitions
41. [gdt-modAPI examples.js](<https://raw.githubusercontent.com/greenheartgames/gdt-modAPI/master/examples/examples.js>): repo. Example event (neighbourhood kid), platform values, getMissionLevel prerequisite, randomized hype ranges
42. [greenheartgames/greenworks](<https://github.com/greenheartgames/greenworks>): repo. Open-source (MIT) Steamworks addon for NW.js/Electron, originally built for Game Dev Tycoon
43. [Metacritic: Game Dev Tycoon PC critic reviews](<https://www.metacritic.com/game/game-dev-tycoon/critic-reviews/?platform=pc>): review. 68 from 21 critics; review excerpts (Pelit, GamingTrend, Vandal, XGN, Games.cz)
44. [Metacritic: iOS critic reviews](<https://www.metacritic.com/game/game-dev-tycoon/critic-reviews/?platform=ios-iphoneipad>): review. 89 from 6 critics; Pocket Tactics, TouchArcade, Pocket Gamer, 148Apps, IGN Spain
45. [Metacritic: Switch critic reviews](<https://www.metacritic.com/game/game-dev-tycoon/critic-reviews/?platform=nintendo-switch>): review. 81 from 5 critics; confirms Switch Player gave 80
46. [Metacritic: PC user reviews](<https://www.metacritic.com/game/game-dev-tycoon/user-reviews/?platform=pc>): review. 7.9 user score from 1,388 ratings; late-game ease, repetition, slot-machine feel, staff cap
47. [Switch Player review](<https://switchplayer.net/2020/10/29/game-dev-tycoon-review/>): review. Touch UI praised; repetitive blips, art lacks character, Switch price high
48. [148Apps review (iOS)](<https://www.148apps.com/reviews/game-dev-tycoon-review/>): review. Tap-to-open context menus, time stops in menus; menus missing information
49. [Pocket Gamer review (iOS)](<https://www.pocketgamer.com/game-dev-tycoon/review/>): review. Addictive, frequent bankruptcy, sales bar on the right; touch occasionally slow; shorter reviews
50. [ZTGD review (PC, 2013)](<https://ztgd.com/reviews/game-dev-tycoon/>): review. A week lasts about 5 s; reviewers just say 'Meh'; slow start; limited replay
51. [Use a Potion! review (Switch)](<https://www.useapotion.com/2020/10/game-dev-tycoon-review/>): review. 8.2; touch in handheld 'a million times simpler'; intuitive UI; repetitive
52. [GamePitt review (Switch)](<https://www.gamepitt.co.uk/game-dev-tycoon-switch-review/>): review. 9.5; bouncing coloured balls and blips; nostalgic music; Switch button mapping; cross-save code complaint
53. [Troublmaker review (2013)](<https://troublmaker.wordpress.com/2013/08/30/review-game-dev-tycoon/>): review. Similar-game penalty, short length, fast console pacing, R&D lab contents, end score screen
54. [Android Authority: Game Dev Tycoon on Android for $4.99](<https://www.androidauthority.com/game-dev-tycoon-combines-gaming-business-android-4-99-834386/>): article. Android price, no ads or IAP, phone UI changes
55. [What's on Netflix: Game Dev Tycoon departing Netflix](<https://www.whats-on-netflix.com/news/netflix-games/game-dev-tycoon-latest-mobile-game-to-depart-from-netflixs-library/>): article. Netflix edition March 2024 to 11 March 2026; separate app, separate saves
56. [Game Dev Tycoon - Wikipedia (Polish)](<https://pl.wikipedia.org/wiki/Game_Dev_Tycoon>): wiki. Second-hand mechanics: 70K starting cash, 4 review outlets, conventions, loans, publisher contract penalties
57. [Game Dev Tycoon - Wikipedia (Russian)](<https://ru.wikipedia.org/wiki/Game_Dev_Tycoon>): wiki. Parody company names; ~1.7M Steam players from the 2018 leak (second-hand); review scores
58. [Game Dev Tycoon - Wikipedia (German)](<https://de.wikipedia.org/wiki/Game_Dev_Tycoon>): wiki. 4Players 55, Eurogamer.de 6/10; criticism of thin feedback and lack of innovation
59. [Game Dev Tycoon - Wikipedia (French)](<https://fr.wikipedia.org/wiki/Game_Dev_Tycoon>): wiki. Office move after about 1M credits (second-hand); release dates
60. [Steam Community top-rated guides list for Game Dev Tycoon](<https://steamcommunity.com/app/239820/guides/?browsefilter=toprated>): forum. Only the listing was read (guide pages were rate-limited); shows community interest in combo tables, sliders and Pirate Mode
