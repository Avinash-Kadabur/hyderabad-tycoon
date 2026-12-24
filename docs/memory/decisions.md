# Decisions

What the owner has decided so far (December 2026). Things the research recommends but the owner hasn't decided
yet are listed at the end as proposals.

## The player

- The player is **both the mayor and a business owner**.
  - As mayor: collect taxes, pay for services and upkeep, and keep people happy.
  - As a business owner: earn money and get rich by owning businesses such as cafés, malls, hotels, Metro lines
    and the airport.
- The aim: earn money, get rich, and build the city however you like, as in other tycoon games.

## What players can build

Roads, Metro lines (elevated and underground), trams, buses, suburban trains (like MMTS), an airport, cafés,
shopping malls, hotels, parks, homes, offices, factories, schools, hospitals, police and fire stations, and
Hyderabad's landmarks.

## Features (all accepted)

**Must-haves**

1. Homes, offices and factories that grow by themselves, with bars showing what the city wants. Factories pay
   well but pollute nearby homes.
2. Power and water, kept simple: roads carry them.
3. Schools, hospitals, police and fire stations that serve the area along their roads.
4. Homes that upgrade when their needs are met (chai, a school, a park, a Metro stop nearby), which unlocks new
   buildings.
5. Two kinds of money: the city's budget and your own fortune. Loans to grow faster. Net-worth milestones, from
   lakhs to crores, that unlock bigger things.
6. Goals, such as "open your first Metro line" or "earn your first crore".
7. Tools that explain the city: colour maps for traffic, water and happiness, "why" tips, and one "what needs
   fixing" card.
8. Undo, a preview with the price before you build, and autosave.

**The Hyderabad layer**

9. Monsoon and lakes as the signature system: rain fills lakes, bad drains flood streets, clean lakes make
   people happy.
10. Eras from 1591 to today, each with its own buildings and landmarks.
11. Landmarks that do something: Charminar and Golconda bring tourists, who spend money at hotels and cafés;
    the airport brings more.
12. Festivals: Bonalu, Bathukamma, Ganesh immersion, Ramzan nights and Sankranti kites, as temporary boosts
    and decorations.
13. Local traffic: autos, buses and MMTS trains, with Metro lines as the way to beat the jams.

**Life and charm**

14. Citizens with thought bubbles in Hyderabadi style, like "Nakko, so much traffic!"
15. A friendly advisor character who teaches by giving small tasks instead of tutorial text.
16. Day and night, monsoon rain, small animations, happy sounds and light Hyderabadi music.
17. The city looks nicer the better you run it.

**Later**

18. Free-build mode with unlimited money.
19. A photo mode to share your city, for example on WhatsApp.
20. Short challenges, such as rescuing the city from a flood.
21. Telugu and Hindi.

## Rules

- No ads and no paying to progress, for now.
- Small timers are fine: a building taking a few seconds to go up, a café paying out every game month, a
  festival lasting a season. There is never a way to pay to skip them.
- No multiplayer for now.
- Never harm religious sites in the game, and use neutral wording about history (for example 1948 and 2014).
- Real public landmarks are fine; real companies and brands get made-up names.
- Borrow mechanics and lessons from other games, never their names, characters, art, music or maps.

## Plan decisions

Made on 23 December 2026, after plan chapters 1 and 3:

- **History works as a modern city with five history chapters.** You play in today's city from minute one.
  History arrives as story chapters that add landmarks (such as Charminar and Golconda) and old building styles,
  on landmarks and public buildings first. Not chosen: starting in 1591 and moving through time, or separate
  history maps. See [plan chapter 1](plan/chapters/01-gameplay-and-goals.md).
- **Claude may build the 3D models and landmarks by writing Blender scripts.** The scripts place simple shapes
  (boxes, arches, domes) in code, the same way step 1's art was drawn in code, and the owner reviews every
  picture. No AI image generator or AI 3D generator is used. See [plan chapter 3](plan/chapters/03-the-look.md).

Made on 24 December 2026, after plan chapter 6:

- **Claude may compose the music.** Claude writes each tune as notes in a text file, like sheet music, and the
  game plays them with free (CC0) recordings of real instruments and sounds made in code. No AI tool generates
  any audio. The owner approves every piece by ear; each piece is checked for any likeness to film songs, other
  games' music or well-known tunes, and any traditional folk tune used is named in the credits. See
  [plan chapter 6](plan/chapters/06-sound.md).
- **The game has 3 to 5 different types of music,** instead of a single style. Chapter 6 sets which types and
  when each plays. It now has five that take turns (Café, Folk, Heritage, Modern and Cosy), and players can pick
  one in Settings; any type that fails the owner's listening test is dropped, keeping at least three.

Made on 24 December 2026, after plan chapter 9:

- **Version 1.0 is lean:** two palettes, three models for the chai stall and add-on props for the other
  businesses' upgrades, with the festival crowds arriving just after 1.0. The owner plays and tests 1.0, friends
  test it too, and their reviews and suggestions shape what changes or comes back after it. See
  [plan chapter 9](plan/chapters/09-how-to-build-it.md).
- **Web only until the full game is released,** then phone apps (Android and iPhone).

Made on 25 December 2026, after reading `PLAN.md`:

- **Every recommended default is accepted.** In short: light business control; a detailed miniature look picked
  from real test pictures in step 0; Mahanagar at 50,000 people; a balanced budget (taxes about 1.3 times
  upkeep); one cheap 3 GB Android test phone plus a borrowed older iPhone; all rights reserved for now; five real
  places of worship that you choose to build, all equal and protected; two Hyderabadi reviewers the owner knows;
  the advisor is called Maina; everyday clothes for the first 8 looks, with the reviewers' comparison in step 12;
  every build waits for a ✓ tap; a simple sideways layout from the start; changes nobody can see, hear or touch
  go live once their checks pass. The full list is in [plan/README.md](plan/README.md).
- **Hospitals and fire stations come after 1.0,** in chapter 9's step 22.
- **The rooftop kite shows only in January,** so no festival owns anything all year.
- **Six of the plan reviewers' seven proposals are accepted:** a 1.0 test stage with friends, an early art-risk
  test, cuts kept ready in case 1.0 runs long, easier art work (models as scripts, Claude checks its own renders,
  a gallery page for approving pictures on the phone, test cities), smoother motion on cheap phones, and the
  smaller ideas (an "Always day" setting, all music styles loaded once on High, reviewers' work in about six
  rounds). Each is sized and added to chapter 9 before the step that needs it. **Not chosen:** bringing people
  and autos forward to step 4. See [plan/PLAN.md](plan/PLAN.md).

## Proposed by the research (to confirm in the plan)

The plan's chapters (1 to 9) turn these proposals into a concrete design: see
[plan/README.md](plan/README.md).

- **Engine and look:** stay on Phaser 4 and replace the drawn-in-code shapes with real artwork. Free CC0 3D
  models (KayKit, Kenney) get rendered to isometric pictures in Blender and recoloured to one palette.
  Quaternius was dropped: its models now use its own licence, which forbids sharing the model files.
  Landmarks get built from simple blocks in Blender. Real-time 3D with Three.js is the fallback. See
  [research/topics/engine-and-open-source.md](research/topics/engine-and-open-source.md) and
  [research/topics/art-characters-and-crowds.md](research/topics/art-characters-and-crowds.md).
- **Simulation:** the city runs as number maps (SimCity-style), with only a few animated people and vehicles on
  top. See [research/topics/simulation.md](research/topics/simulation.md).
- **Money:** a city treasury and a personal fortune, linked by business tax, investing in public projects, and a
  mayor's salary that rises with happiness. See [research/topics/money-design.md](research/topics/money-design.md).
- **Transport:** a separate underground view for underground lines, a mostly elevated Metro like Hyderabad's,
  lines built by tapping stations in order. See [research/topics/transport.md](research/topics/transport.md).
