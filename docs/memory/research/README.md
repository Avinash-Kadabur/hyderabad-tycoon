# Research notes

These are the research notes behind the game's plan. In December 2026, AI research agents read developer
blogs, talks, interviews, official wikis, reviews, player discussions, GitHub repositories and documentation
about 24 tycoon and city-builder games and 9 topics. Each game file covers how the game was made, its look,
its characters, its gameplay and money, its controls and sound, what it does best, its pitfalls, and lessons
for our game, with sources.

**Status:** not fact-checked yet. The plan step will check the game summaries and every fact the plan relies on.
Facts checked so far are in the "Checked facts" table at the end of each plan chapter in
[../plan/chapters/](../plan/chapters/).

## The biggest lessons

1. **Simulate the city as numbers, and show only a few cute people and vehicles.** Nearly every game agrees
   (Cities: Skylines, Manor Lords, Tropico 6, Citystate Metropolis, Timberborn). Cities: Skylines II shows what
   happens otherwise: it ran badly at launch because it drew detail nobody could see.
2. **Make the city explain itself:** thought bubbles, an advisor, colour overlays, "why" tips and one
   "what needs fixing" card (RollerCoaster Tycoon, Two Point, Oxygen Not Included, Tropico 6, Frostpunk 2).
3. **Design for one finger from day one:** a preview with the price before building, confirm, undo, big
   buttons (RollerCoaster Tycoon Classic and Game Dev Tycoon suffered from desktop-first controls).
4. **Charm comes from a strict palette, variety and small animations, not expensive detail** (Two Point,
   Parkitect, Townscaper, Islanders, Dorfromantik, Mini Motorways, Manor Lords).
5. **Stay on Phaser and invest in real artwork.** The first Pocket City was made with Phaser and hand-drawn
   isometric tiles (not confirmed yet). Free CC0 3D models (KayKit, Kenney) can be rendered to isometric
   pictures in Blender and recoloured to one palette. (Quaternius has since moved to its own licence, which
   forbids sharing its model files.)
6. **Give the game a signature system:** for Hyderabad, water and the monsoon (Timberborn does this with droughts).
7. **Homes upgrade when their needs are met, which unlocks new buildings** (Anno).
8. **Phone players hate ads, pay-to-progress and timers you pay to skip, and they want goals**
   (mobile city builders, player trends). No city builder set in Hyderabad exists.


## Games (24)

### Theme parks, hospitals and other management games

- [RollerCoaster Tycoon Classic](games/rollercoaster-tycoon-classic.md): RollerCoaster Tycoon Classic is a faithful re-release of two famous theme-park building games from 1999 and 2002, for phones, PC and consoles.
- [Planet Coaster 2 (2024) and Planet Zoo (2019) by Frontier Developments, with Planet Coaster 1 (2016) and Planet Zoo 2 (Oct 2026) as context](games/planet-coaster-2-and-planet-zoo.md): Planet Coaster 2 (2024) and Planet Zoo (2019) are 3D building-and-management games from Frontier, a UK studio.
- [Two Point Hospital (2018) and Two Point Museum (2025), with bridging notes on Two Point Campus (2022)](games/two-point-hospital-and-museum.md): Two Point Hospital (2018) and Two Point Museum (2025) are cosy British management games by Two Point Studios, a small team led by makers of the 1997 classic Theme Hospital, published by SEGA and built in Unity.
- [Parkitect](games/parkitect.md): Parkitect is a theme park building and management game for computers and consoles, made by Texel Raptor, a tiny indie team of about three core people using the Unity engine.
- [Prison Architect](games/prison-architect.md): Prison Architect is a 2D, top-down management game from the small British studio Introversion Software, sold as a paid 'alpha' from 2012 and finished in 2015.
- [Oxygen Not Included](games/oxygen-not-included.md): Oxygen Not Included is a 2D space-colony game from Klei Entertainment, the studio behind Don't Starve.
- [Game Dev Tycoon (Greenheart Games, 2012)](games/game-dev-tycoon.md): Game Dev Tycoon (2012) is a small business game made by two brothers at Greenheart Games.

### Transport and industry

- [Factorio (with the Space Age expansion)](games/factorio.md): Factorio is a PC and Nintendo Switch game by Wube Software, a small studio in Prague.
- [Railroad Tycoon II (1998), Railroad Tycoon 3 (2003) and OpenTTD (2004-present)](games/railroad-tycoon-and-openttd.md): Railroad Tycoon II (1998) and Railroad Tycoon 3 (2003) are train-business games from PopTop, a small American studio.
- [Transport Fever 2](games/transport-fever-2.md): Transport Fever 2 (Urban Games, Switzerland, 2019) is a calm transport tycoon game.

### City builders

- [Cities: Skylines (2015), with a short section on Cities: Skylines II (2023)](games/cities-skylines.md): Cities: Skylines (2015) is a PC city-building game made by a tiny Finnish studio of about nine people.
- [Cities: Skylines II](games/cities-skylines-2.md): Cities: Skylines II (Colossal Order and Paradox, PC, October 2023) is a very detailed city builder.
- [Citystate Metropolis (Steam Early Access, 2026)](games/citystate-metropolis.md): Citystate Metropolis is a PC city-building game made by one developer in Unity over four years.
- [Anno 117: Pax Romana (with lessons from Anno 1800)](games/anno-117.md): Anno 117: Pax Romana (Ubisoft Mainz, November 2025, PC/PS5/Xbox) is a big, detailed city builder set in the Roman Empire.
- [Tropico 6](games/tropico-6.md): Tropico 6 (2019, Limbic Entertainment, published by Kalypso Media) is a city-builder where you play a comic island dictator.
- [Manor Lords](games/manor-lords.md): Manor Lords is a medieval city-builder for PC, made mostly by one developer over about seven years using Unreal Engine, with contractors helping on art, animation and music.
- [Frostpunk 2](games/frostpunk-2.md): Frostpunk 2 (11 bit studios, 2024, Unreal Engine 5) is a serious PC and console city-builder set in a frozen world.
- [Timberborn (Mechanistry)](games/timberborn.md): Timberborn is a city-building game made by Mechanistry, a small Polish studio of about 7 people at first and later about 13.
- [Against the Storm](games/against-the-storm.md): Against the Storm is a city-building game by Eremite Games, a tiny studio of about five or six people in Poland.

### Phone, cozy and idle games

- [Pocket City 2 (and Pocket City 1 for context)](games/pocket-city-2.md): Pocket City 2 is a small, cheerful city builder for phones made by essentially one developer in Canada.
- [TheoTown](games/theotown.md): TheoTown is a pixel-art city builder from a tiny German studio.
- [Mobile city builders (SimCity BuildIt, Designer City, Megapolis) and India-themed city/tycoon games](games/mobile-city-builders.md): These are the most popular city-building games on phones.
- [Small-team cozy builders: Townscaper, Islanders, Dorfromantik, Mini Motorways](games/cozy-builders.md): These four small games show that a tiny team can make a building game feel beautiful.
- [Idle Miner Tycoon (Kolibri Games) and AdVenture Capitalist (Hyper Hippo)](games/idle-miner-tycoon-and-adventure-capitalist.md): Idle Miner Tycoon (Kolibri Games, Germany, 2016) and AdVenture Capitalist (Hyper Hippo, Canada, 2014) are two of the biggest 'idle' or 'tycoon' phone games, with over 150 million and over 50 million downloads.

## Topics (9)

- [Engine choice and open-source city builders (Part A: engine and rendering, late 2026; Part B: open-source city builders on GitHub)](topics/engine-and-open-source.md): Part A (engine): Our current engine, Phaser 4, is a good choice and we should keep it.
- [Art, characters and crowds for a nicer-looking phone city (Part A: art pipeline and free assets; Part B: characters and crowds)](topics/art-characters-and-crowds.md): To make the city look nicer without making phones slow, the best path is to stay in 2D with Phaser but swap the shapes drawn in code for real pictures.
- [Simulation design and algorithms for a phone city builder (Micropolis-style number maps, a few cheap animated people and vehicles, water and monsoon, tick loop, Web Worker, determinism, saves, cheap-phone budgets)](topics/simulation.md): A city game does not need thousands of real little people.
- [Money design: getting rich as both mayor and business owner (two wallets, business income, loans, net-worth milestones, tourism, cost curves, offline earnings, fair timers)](topics/money-design.md): Most good tycoon games keep two pots of money.
- [Transport on a phone: Metro (including underground), trams, buses, trains and the airport in a 2D isometric Hyderabad city builder](topics/transport.md): The best-tested way to show underground Metro lines on a 2D map comes from old SimCity games: a separate 'underground view'.
- [Phone controls, onboarding, app stores, and sound (Part A: UX, saving, PWA, Capacitor and stores; Part B: sound and music)](topics/controls-app-stores-and-sound.md): Phone controls: players should move the map with one finger and zoom with two.
- [Hyderabad: content and authenticity for an affectionate city game (landmarks, eras, neighbourhoods, economy, transport, festivals, food, language, urban issues incl. water/monsoon, sensitivities, free reference images)](topics/hyderabad.md): Hyderabad has more than enough real material for a warm, original city game.
- [Extras: photo sharing, Telugu and Hindi text, free-build (sandbox) mode, festival events, day/night and monsoon rain on cheap phones (Phaser 4 + TypeScript, mobile browser)](topics/extras.md): This report covers five extras.
- [Talks and videos, player trends 2025-2026, and how small teams ship (with AI-assisted development)](topics/talks-player-trends-and-process.md): Part A (talks and videos): The most useful lessons came from game designers' own talks.
