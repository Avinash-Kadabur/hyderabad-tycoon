# Chapter 5: Controls and onboarding

> Part of the game plan, chapter 5 of 9. Written 24 December 2026 by AI agents from the research notes, then reviewed by three critics and fact-checked against official sources. Status: draft for the owner to review.

This chapter covers how you play with your fingers: moving the map, building, undoing, reading the city, learning, settings, and saving as you see it. The rules belong to chapter 2, the look to chapter 3 and the code underneath to chapter 7.

**Words used below.**
- **Ghost:** a see-through preview of what you're about to build, with its price.
- **Look mode:** no tool is picked.
- **Tap target:** the area a button answers to.
- **Safe area:** the part of an iPhone screen clear of the notch and the home bar.
- **Pill:** a small rounded label you can tap. **Chip:** a small choice button.
- **Tray:** the row of tools above a toolbar tab.
- **Toast:** a message that fades by itself.
- **Plot:** a building site waiting for its timer.

## 1. The plain picture

You hold the phone upright and play with one thumb. With no tool picked, dragging moves the map and a tap tells you about whatever you touched. Two fingers pinch to zoom, and the **+** and **−** buttons do the same one-handed.

To build, pick a tool from the bar at the bottom and drag across the map. A ghost shows what you'll get, its price and which wallet pays. Lift your finger and tap the big ✓.

Dragging only draws a ghost, and ✓ is the only thing that spends money, so nothing gets built by accident. To put a tool down, tap its tab again. Undo gives the money back for anything since the last payday.

The top of the screen is for reading: two wallets, the date, pause and speed, and your city's size. The bottom, where the thumb reaches, holds everything you touch every minute.

Nobody reads a manual. The advisor gives one small task at a time, and each tool appears only when it's needed. Ten minutes in, you've built a street, opened a chai stall and fixed your first problem.

**Shared with chapters 4 and 6.**
- This chapter decides where the advisor appears (a message slot above the toolbar, and a round button on the top bar), when they speak during the tutorial, and that tapping their bubble moves on. Chapter 4 decides who they are and how they look, their speaking rules outside the tutorial (in chapter 8's voice), and what people and vehicles do.
- This chapter decides which actions give feedback (section 4) and the volume settings. Chapter 6 makes the sounds and music.

## 2. Gestures and input

| You do | Look mode | Drawing tool (roads, zones, bulldoze) | Placing tool (business, service, station, landmark) |
|---|---|---|---|
| Drag one finger | Move the map | Draw a ghost | On the ghost: move it. Elsewhere: move the map |
| Tap | Open that thing's card | Start a ghost; a second tap stretches it there | Place a ghost; on a building, open its card |
| Two fingers | Pinch to zoom; move both to pan | Same; the ghost waits | Same |
| Tap the lit tab, **Done**, back or Esc | – | Put the tool down | Same |

- **Two taps work as well as a drag.** Tap a start tile, then an end tile, and the ghost fills the line or rectangle between them. That helps shaky hands, and WCAG 2.2 (the web's accessibility rules) asks for a way to act without dragging.
- **No long-press and no double-tap zoom.** Many players hold still for a moment before they drag, so a long-press would fire in the middle of a stroke. A double-tap would make every tap wait a third of a second, and it would clash with tapping Metro stations quickly.
- **The view never rotates.** Chapter 3 draws each building from one angle; the see-through button handles tall buildings.
- **Straight roads.** Step 1's road line zigzags when your finger moves straight up the screen, because the map's axes run diagonally. Now a stroke snaps to the map direction nearest your finger, with at most one bend.
- **Small tiles.** At the default zoom a tile is about 31 points wide on a 390-point iPhone and 29 on a 360-point Android, narrower than a fingertip.
  - So the first tap with a one-tile placing tool, while zoomed far out, glides the camera in on that tile until tiles are about 45 points wide. It happens once per tool pick.
  - A business ghost snaps to the nearest roadside tile and is drawn a little above your finger, so you can see it.
- **On a computer:** wheel zoom, right- or middle-drag to pan and hover, as in step 1. Keys:
  - **Space** pause and **0–3** speed;
  - **R Z S T B L** the tabs, **X** bulldoze, **C** colour maps;
  - **Enter** ✓, **Esc** cancel or close;
  - **Ctrl/Cmd+Z** undo, **Ctrl/Cmd+Shift+Z** redo;
  - the arrow keys pan. There's no WASD, because S is Services.

### For the builder: thresholds and picking

| Gesture | Rule |
|---|---|
| Tap | Lifts having moved under 10 CSS px (step 1's `DRAG_THRESHOLD`), however long it was held |
| Drag | 10 CSS px or more; the ghost starts at the first touched tile |
| Second finger | The stroke freezes as a ghost (step 1 built it); pinch and pan from the midpoint (`zoomAt`); then ignore fingers until all lift (step 1's `wait`) |
| Fling (a flick that keeps the map gliding) | Look mode only: released faster than 0.3 px/ms, speed halving every 120 ms; off in reduced motion |
| Edge scroll | While drawing, within 40 px of the **visible map area's** edge (inside the HUD): speed rises from 0 to 400 px/s, half that in reduced motion |
| Screen edges | A drag that starts in the outer 16 px pans and never draws (iPhone Safari's back swipe lives there) |
| Road snap | The map axis nearest the finger's direction; one bend once the finger is 1.5 tiles off it |
| Zoom buttons | ×1.4 a press over 200 ms; chapter 3's limits, 0.3 to 1.5 (1.0 on Low), read live, because chapters 3 and 7 can raise the minimum to 0.4 |
| Placing glide | First tap of a 1×1 placing tool below zoom 0.62: glide to 0.7 on the tapped tile in 300 ms (a fade in reduced motion). It never springs back |

- `src/scenes/city/gestures.ts` (chapter 7's split) is a pure `classify(state, input) → { state, actions }`.
  - `input` is a pointer event or `{ type: 'frame', nowMs }` from `update()`, so edge scroll can be tested. Positions arrive in CSS px.
  - Write one Vitest test per row, plus "pick a tool, tap its tab: the mode is look" and "hold 700 ms, then drag 40 px with roads: a ghost and no card".
- **Picking what you tapped** (`src/scenes/city/pick.ts`, a proposed addition to chapter 7's split). Step 1 finds the ground tile under the finger, but a tower drawn on one tile covers the ground behind it. `pick(state, manifest, worldPoint)` works in this order:
  1. Take a thought bubble first, within its 48 px tap area. Failing that, and only from zoom 0.9 (chapter 4), take the nearest mover within 24 CSS px.
  2. Walk the tiles in front of the touched one (x+k, y+k and their neighbours, with k up to the tallest building's height).
  3. Test each sprite's box from chapter 3's manifest anchors and take the front-most.
  4. If nothing matches, fall back to the ground tile.
  - Don't make 3,000 sprites interactive. A tapped mover freezes while its card is open.

## 3. The screen layout

**Portrait first.** People hold phones upright, with a hand free. A web page can't force portrait, though:
- iPhone Safari has no orientation lock;
- Android allows one only in full screen;
- iPhone is reported to ignore the Home Screen manifest's portrait setting (reported, but no official source found).

So sideways phones and computers get a wide layout (decision 2).

**The smallest screen** is 360 by 550 CSS px: a 360-wide Android in Chrome, or an iPhone SE in Safari with its bars showing.

**The rule:**
- Fixed controls take at most 35% of the height when no tray is open.
- The map keeps at least half the screen while you build.
- Bars replace each other instead of stacking: the confirm bar takes the tray's place, and the advisor and toasts share one message slot.
- The toolbar never scrolls sideways, at 360 px, at 115% text or in a longer language.

Check this in Chrome's device mode at 360×640 and 375×550.

```
+--------------------------------------+
| (Rs 9.84 L)   (Rs 50,000)       [=]  |  city budget (blue), Tijori (gold), menu
| [Y1 Jan | Mohalla 40]  [||]  [x1]    |  date and size; pause; speed
| [Goal 1/3]                 [! 1 fix] |  small pills on the map's corners
|                                 [+]  |
|              the map            [-]  |  zoom
|                               [see]  |  see-through
| [undo 3]                     [maps]  |  thumb corners
| [doze]                               |
|                                      |  (16 px clear)
| (advisor) "Paint homes beside        |  message slot: advisor or toast
|            the road."                |
| Roads Zones Services Transit Biz ... |  toolbar: icon + one short word
+--------------------------------------+
 A tray:          | [Done] Homes Rs 500 | Shops Rs 500 | IT Rs 500 | wants: H### S## I# |
 Ghost waiting:   | [ X ]   8 tiles . Rs 16,000 . City budget   [ tick ] |
```

- **The top has two rows.**
  - Row 1: the blue city-budget pill (tap for the budget panel), the gold Tijori pill (tap for your businesses) and the menu.
  - Row 2: the date and tier pill, **pause**, and one **speed** button that cycles ×1, ×2, ×3. All four speeds stay one tap away, but in two buttons instead of four, which fits 360 px and longer Telugu words.
  - Maina's round button (chapter 4) ends row 2: tap her for **What next?** or **Explain this**, or **Hush** her. Her speech cards still open in the message slot above the toolbar.
  - The goals and fix pills float on the map's top corners.
- **Before the calendar starts** (chapter 7), the date pill shows a house with a clock and "Starts with your first home". When that home finishes, the pill flips to "Year 1 · Jan", and pause and speed slide in. If you skipped the lessons, they're there from the start.
- **Pausing, shown clearly.** While paused, plots wear a pause badge and the confirm bar adds "Builds when you press play". Roads and city services still appear at once. Big panels pause the game and grey out the speed button. Closing the panel restores your speed, and a game you paused yourself stays paused.
- **Tap targets:** at least 48 by 48 CSS px (chapter 3), with 8 px between targets, or 12 where there's room. That meets Apple's 44-point default and Android's 48 dp. All bars sit inside `env(safe-area-inset-*)`, as in step 1. The advisor's bubble stays at least 16 px clear of the corner buttons.
- **Small cards** (inspect, "why" tips, the fix card) open at the bottom, cover at most 45% of the screen and don't pause the game. **Big panels** (budget, businesses, goals, menu, settings) do pause it. Close anything with ✕, back or a tap outside; swiping down to close comes later.
- **Nothing pops up while you're busy.** While a finger is down, a ghost waits, a line is half tapped out or a big panel is open, fix cards, nudges and milestone screens wait their turn.
- **Android's back button** (chapter 7):
  - It closes the top card, panel, menu, photo mode or half-tapped line, or puts the tool down.
  - With a ghost waiting, back drops it like ✗ and says "Road plan dropped".
  - With nothing open, back leaves the page; the game has already saved.
- **Wide screens** (computers, tablets, sideways phones): one top row, the toolbar as a column on the right, and sheets (panels that slide in) on the right, at most 400 px wide.

### The toolbar

There are six tabs at most, about 56 px each on a 360 px phone. Bulldoze sits in the corner under undo, because it only draws ghosts too. Trays list tools in unlock order. Locked tools are **hidden**, except the next business rung, which shows greyed out with its price.

| Tab | Tray, in unlock order | Who pays |
|---|---|---|
| Roads | Lane; main road (Village); bridge (history chapter 1); flyover (Big City); ring road (Mahanagar) | City |
| Zones | Homes, shops, IT offices; factories (Town). Demand bars sit at the tray's end, and the tab's icon has three tiny bars | City |
| Services | Lakeside or borewell water tank; school, clinic, police post (Village); storm drain (the May before the first monsoon at Village tier; chapter 9); power station (when the substation fills); fire station (Town); hospital, college, sewage plant (City); stadium (Big City). A **Parks** group: park and lake promenade; wetland park (Village); immersion pond (year 3); free decorations from goals | City, or a gift |
| Transit (Town) | City bus line and depot, auto stand; MMTS station (City); your trams or express buses (₹5 crore); Metro (₹10 crore); airport stage 1 and the underground view (Big City) | City; your own lines wear a gold coin and frame |
| Business | Tijori and net worth on top; your businesses by rung; the greyed next rung ("Tiffin centre at ₹1 lakh net worth") | Tijori |
| Landmarks (bridge goal) | Monuments; small heritage pieces; one **Places of worship** group, every card the same size, in alphabetical order of their English names | City |

Business is the only gold tab, because gold means "yours" (chapter 3). Your own trams and Metro sit in Transit, because that's where people look for transport, and their gold frame says who pays.

## 4. Building

### The flow (feature 8)

1. **Pick a tool.** The tray shows its picture, price and wallet coin. If the tool has a colour map, it turns on (the water tank shows water).
2. **Drag, or tap twice.**
   - Roads snap straight, and dragging back erases.
   - Zones and bulldozing draw a rectangle, up to 16 by 16.
   - Tiles that can't take the tool are hatched, and the tag says why in words ("2 tiles left out: water").
   - Buildings go down with a tap.
3. **The ghost and its price.**
   - A tag floats above the ghost, never under your finger: "8 tiles · ₹16,000 · City budget" with a blue coin, or a gold coin for the Tijori.
   - If the wallet is short, the tag turns red ("City budget short by ₹4,000") and ✓ greys out.
   - Chapter 2's warnings, such as "low ground", show here too.
4. **Add more.**
   - A new stroke while a ghost waits **adds to it**: one plan, one total, one ✓, with **Remove last**.
   - A drag that starts within a tile of a road's end extends it. The ends have 48 px handles.
   - If you pick another tool while a ghost waits, the bar pulses: "Build these 8 tiles first, or tap ✗."
   - Nothing ever vanishes without a word.
5. **✓ or ✗.** All or nothing (chapter 1). The tool stays picked for the next street, because having to reopen a menu for every placement is a top complaint about phone city builders (a research note).
6. **Timers.** Roads and city services work at once, even while paused. Growing zones, your businesses, stations and landmarks appear as plots whose scaffolding rises with the timer (chapter 3). The tag says which kind it is: "Road: works at once" or "Chai stall: builds in 5 s of play".

Your first road takes three taps and a drag: Roads, Lane, drag, ✓. After that, a road is just a drag and ✓. Putting a tool down takes one tap.

- **Who pays.** Once you own a business, public buildings and parks get a **Who pays** switch on the tag: City budget, or Gift from your Tijori. Before ✓, a gift shows chapter 2's preview ("about 170 more visits a month at Café Shirin") and the line "Gifts can't be undone".
- **When a wallet is below zero** (chapter 1):
  - If the city budget is below zero, its blue pill turns red and the ✓ on public buildings greys out: "The city budget is below zero: new public building is on hold." The fix card then offers **Raise home tax**, **Take a bond** and **Give from your Tijori**, and each opens its panel.
  - If the Tijori is below zero, the gold pill turns red and your business tools grey out: "Your Tijori is below zero."
- **The highway and the substation** can't be cleared: "The highway keeps your city connected. It stays."
- **Spending outside the ghost** (upgrades, trains, Metro rights, stakes, loans) follows one rule: the button turns into a confirm row with the price and the wallet's coin, then ✓. Loans add one line: "Take ₹5 lakh from Patang Bank? About ₹12,500 a month in interest. Repay any time."

### Feedback for every action

Chapter 6 makes the sounds and owns the cue ids. These names are a proposal, and where chapter 6 already names a cue, its name wins: `build.pop` for a finished build, `payday.everyday` or `payday.big`, `sting.goal`, and `ui.headsUp` for a new fix card.

| Action | On screen | Sound event | Buzz |
|---|---|---|---|
| Pick a tool; ✗ | Tab lights up; the ghost fades | `ui.tool`; `ui.cancel` | – |
| Ghost grows, or a tile is refused | Hatching and words | `ghost.step` (soft, throttled) | – |
| ✓ | Dust puff; the price floats from the pill | `build.confirm` | 15 ms |
| Build finished; undo or redo | Sparkle; a toast naming the refund | `build.done`; `ui.undo` | – |
| Payday; goal or unlock | Coins fly to the pills; the goal pill ticks; confetti | `money.payday`; `goal.done` | 20 ms for unlocks |
| Refused; protected site | A toast with the reason; a gentle card | `ui.refuse`; `ui.protected` (a soft wooden tone, never bell-like; chapter 6) | – |
| New fix card | The pill pulses | `fix.new` | – |

### Your businesses

- **Placing:** tap a tile, and the ghost faces the nearest road (**Flip** swaps between chapter 3's two facings). A circle shows the customer area, and the tag shows chapter 2's estimate: "about ₹3,900 profit a month · pays back in about 11 months". Budget, Standard and Premium chips sit below, with Standard picked.
- **Light moments** (chapter 1): a "busy corner" card with **Show me** when a station opens, and a choice between two sites ("Lakeside or the bazaar?") whose buttons fly the camera to each.
- **The business's card:**
  - last month's profit and customers;
  - price chips (free to change, from the next day);
  - **Upgrade to kiosk · ₹60,000**;
  - the seasonal special during its festival;
  - **Rename**;
  - **Sell**: "Sell Pauna Point for ₹28,000 (70% of its value)?"

### Lines and the airport

Dragging lines is fiddly on a phone, so you tap stations in order.
1. **New line** shows "Tap stations in order", with **Remove last**, an **Elevated / Underground** switch for the next section (from Big City) and **Done**.
2. Each tap adds a numbered station, and the game lays track between the taps, with a running price.
3. Elevated track is hatched within 2 tiles of a heritage monument: "Too close to Charminar. Go underground here." (chapter 2). Before underground sections unlock at Big City (chapter 1), it says "Too close to Charminar. Go around it for now."
4. **Done** opens the confirm card: price and wallet, trains (2 to start), fare chips and colour. Metro stations then build on their 20-second timers.

Some modes need one more thing:
- **City bus:** your first bus line asks you to place a depot (₹5 lakh).
- **MMTS:** the rail line from edge to edge glows, and you tap stations on it.
- **₹5 crore:** a once-only choice between two cards, **Trams** or **Express buses**, then a depot. The company is called "<your company> Trams" or "<your company> Express" (chapter 8).
- **Metro:** a **Buy Metro rights · ₹1 crore** card comes first.
- **Colours** come in chapter 8's order: Red, Blue, Green, Purple. Goals 18 and 19 (chapter 1) unlock choosing your own.
- **Airport stage 1** (Big City, city budget): a 10×4 ghost slides along the hint glow on the south edge. Tap, then ✓. The stake lives in the business panel.
- **The underground view:** a Transit button, or the switch, darkens the surface and shows the tunnels glowing. Tap again or press back to return.
- **A line's card:** riders, profit, trains (**+** and **−**), fare chips, **Rename** and **Delete line**. Route editing comes later; until then, undo and redraw before payday.
  - **A proposed change to chapter 2,** which owns this rule: deleting your own line after payday sells it like a business, at 70% of its book value, and deleting a city line gives no refund.

### Bulldozing, landmarks and places of worship

- **The bulldozer** draws a red rectangle, at step 1's ₹200 a tile.
  - A second question comes for a service, a station, a bridge, a building at level 3 or more, or more than ₹20,000 of value knocked down: "Clear the school and 6 homes? 74 people will settle elsewhere in your city."
  - Removing roads adds "12 homes will lose their road."
  - Chapter 8's reviewers check this wording.
- **Landmarks and places of worship can never be bulldozed, moved or zoned over** (chapter 8).
  - In any ghost, their tiles show a soft cream outline, a lock and the word "Protected". The outline is never red, and never gold, because gold means "yours".
  - Tapping one with the bulldozer opens a gentle card with a soft wooden tone (never bell-like; chapter 6), instead of step 1's "bonk": **"This belongs to everyone. It stays."**
  - Their cards have no bulldoze or move button.
- **Undo still works before payday** (chapters 1 and 8). The plot fades quietly back to grass, with no dust and no demolition sound: "Plans put away: Charminar. Refunded in full to the city budget."

### For the builder: building

- `src/render/ghost.ts` draws from `preview(state, cmd)` and re-runs only when the ghost's tiles change. It uses fixed pools of ghost and hatch sprites (256, plus a line's length).
- The price tag moves with `transform: translate3d()` only. HTML over the canvas animates only `transform` and `opacity`.
- **Proposed additions to chapter 7:**
  - `preview` gains `tiles?: { i: number; ok: boolean; reason?: MsgKey }[]`;
  - new commands: `setTrains`, `setFare`, `deleteLine`, `rename { target, name }`, `buyRights` and `chooseTransitCompany`.
- `confirmRule(cmd, preview): 'tick' | 'sure'` decides when to ask the second question.
- A waiting ghost and a half-tapped line are UI state, never part of the save. They are kept in `sessionStorage`, so a phone call doesn't lose them.
- A line is one `drawLine` command, sent on **Done**. A pure function in `src/sim/transit.ts` routes it, so `preview` can price it.
- **The underground view** keeps the surface as it is and draws one full-screen dark layer at about 80% opacity over it, with the tunnels and stations on top. That's one extra draw call. Movers, rain and props hide while the view is open, and it counts as ambient motion under chapter 7's 30 or 60 fps rule.

## 5. Undo

**The rule (chapter 1):** you can undo anything since the last payday, refunded to the wallet that paid. Loans and gifts can't be undone.

- **The button** sits bottom-left from your first build and shows how many steps you can undo. One tap undoes the latest step: "Undone: 8 road tiles. +₹16,000 to the city budget. **Redo**".
- **One step is one ✓.** An 8-tile road is one step.
- **The payday ring.** A ring around the button fills through the month. At payday it flashes, the count drops to zero and the button greys out: your work is locked in. It's the game's only month ring; the date pill shows plain text.
- **How many steps:** everything since payday, up to 100 steps or 64 KB of records, dropping the oldest. The cap exists because a paused game never reaches payday.
- **What can be undone:** roads, zones, services, bulldozing (tiles come back as they were), businesses placed, upgraded or sold (a sale is bought back at its sale price), landmarks, lines, trains, stakes and rights.
- **What can't:** loans, repayments and gifts; their confirm rows say so first. Tax rates and price levels can simply be changed back.
- **Goal rewards stay.** A goal pays once and stays done, even if you undo what finished it. That way undo never takes money from a beginner, and the sums are small.
- **Redo, one step.** The toast's **Redo** sends the same command through `preview()` again. If it no longer fits the money or the map, it says why.
- **After a reload,** the undo list survives (chapter 7 saves it). Later effects stay, though: undo a road and the homes beside it show "not connected" (chapter 2).

*For the builder:*
- `src/host/undo.ts` holds chapter 7's `UndoRecord[]`, each `{ cmd, labelKey, vars, refund: { payer, amount } }`.
- Bulldoze records keep the tiles' earlier layers. The list empties on the `payday` event.
- Test every command type: apply, then undo, and check the state fingerprint and wallets are back where they were.

## 6. Colour maps and the fix card (feature 7)

Each colour map paints one of chapter 2's number maps, so what you see is what the game uses. Reach along roads is never drawn as a circle.

| Map | Shows | Appears |
|---|---|---|
| Water | Taps: none, short, OK | 4:30, through **Show me** |
| Power, Happiness, Traffic, Looks (tired, normal, lovely) | One number each | Village |
| Services | School, clinic and police reach along roads (fire from Town) | Village, or with their tools |
| Needs | Food, Leisure and Transport reach | With a business, park or stop tool |
| Rain | Where water would stand on a 100 mm day; when it rains, where it stands now | With the storm drain, in the May before the first monsoon at Village tier (chapter 9) |
| Pollution | Smoke and noise | Town |

- **Switching:** the colour-map button (Village) opens a strip of chips with icons and words. The legend sits in the strip ("No water · Short · OK"). One map shows at a time; tap the button again for the normal view. Picking a tool turns on its map.
- **Colours** follow chapter 3: a colour-blind-safe blue-yellow-red ramp, hatching on bad tiles and an icon on the worst. Turning on a map also turns on the see-through stubs (buildings cut to one storey), so towers don't hide the colour.
- **"Why" tips:** with a map on, tap a tile. The parts always add up, biggest first: "Happiness 62 = start 60 · −8 jammed road · +5 power · +5 chai nearby · −2 home tax 11% · +2 neighbourly". It shows up to five parts, then "others". If the biggest minus has a fix, **Fix** picks the tool.

**The fix card** starts as a pill on the map's top-right corner ("! 1 to fix", or a smile when all is well).
- When a new worst problem arrives (chapter 2 refreshes it at payday and mid-month), the card opens **at the bottom**, above the toolbar, for 8 seconds. That puts **Show me** and **Fix** under your thumb.
- **Show me** glides the camera to the problem in 0.6 s (a fade in reduced motion), zooms to at least 0.8 and turns on the matching map.
- **Fix** picks the right tool, or says why it can't.
- **‹** and **›** buttons show the next two problems. Chapter 1 says to swipe; buttons come first because a swipe would fight the map's own gestures, and swiping can be added later.
- It never stacks alerts. When nothing's wrong: "All good, Mayor. Chai?"

*For the builder:*
- `src/render/overlays.ts` draws each map as **one 64×64 CanvasTexture**, one pixel per tile.
  - It is refilled with `putImageData` only when the map's `version` changes, with nearest-neighbour filtering.
  - It is shown as one Image rotated 45° inside a Container squashed to half height, which turns the square into the diamond map: one draw call and 16 KB.
- Hatching and icons are pooled sprites, on bad tiles only. Dimming the buildings goes through `daynight.ts`'s one tint function.
- Suggested ramp: the Okabe-Ito colours `#0072B2`, `#F0E442` and `#D55E00` at 55% opacity. Run chapter 3's colour-blindness test on the blended result.
- `OverlayDef { id, mapKey, bands: { max, colour, labelKey, hatch?, icon? }[], unlock, autoForTools }` lives in `src/data/overlays.ts`.
- Test that a tip's parts add up to its value.

## 7. Cards and panels

| Tap | The card shows |
|---|---|
| Home | Level, people, happiness with a face, the five need groups ticked or not ("Services: no school on your roads"), what the next level needs, **Why?** |
| Shop, office, factory | Level, jobs, what the next level needs, pollution |
| City service | Its reach lit up on the map, homes served out of its capacity, upkeep |
| Landmark; place of worship | Its plaque line ("Built in 1591") and **Protected**. Monuments add their upkeep and tourists; places of worship show no money or visitors at all (chapter 8), though their upkeep still counts in the budget panel. Tapping Golconda's gate also plays chapter 6's clap echo |
| Road; lake; neighbourhood name | Traffic and standing water; the lake's fill and cleanliness; **Rename** for lakes and neighbourhoods (chapter 8) |
| Person, vehicle, thought bubble | Chapter 4 decides the words; a request bubble offers **Accept** (chapter 1) |

- **Your businesses** (the gold pill):
  - your Tijori and net worth;
  - the next rung as a bar ("Hotel unlocks at ₹50 lakh: you're 80% there");
  - each business with last month's profit (tap one to fly there);
  - **Your transport**;
  - **Stakes and rights**, with **Buy** buttons and a payback estimate: Metro rights for ₹1 crore, and 40% of the airport for ₹50 crore;
  - personal loans, from ₹3 lakh net worth, with **Take** and **Repay**;
  - the mayor's salary;
  - your company name, with **Rename**.
- **The city budget** (the blue pill):
  - this month's money in and out, as plain rows;
  - **tax sliders** (Village): 0 to 20% in 1-point steps, with **−** and **+** beside each and chapter 2's preview as you move ("Home tax 12%: +₹1,800 a month · happiness −4");
  - **city bonds** (Town): the limit always shown, an amount stepper, **Take** and **Repay**.
- **Goals and history:**
  - The goals pill shows the first goal's progress bar. Tap it for the three pinned goals, with **Swap**.
  - **All goals** has four tabs: Goals; History (stars, and story cards to reread); Badges; and chapter 8's "Words of the city".

## 8. The tutorial (feature 15)

The advisor gives one small task at a time.
- **A step is done when the city shows it, not when a button is pressed.** So doing it your own way counts, and doing a later step early skips ahead.
- **Steps never go backwards.** Undo the road during the homes step, and the advisor's line becomes "Draw a road first". Nothing already shown is hidden again.

| Time | Task (the advisor) | Highlighted | Appears |
|---|---|---|---|
| 0:00 | Name your city (a made-up name is offered), then **Start**. Language chips once a second language exists. Link: "I've played city games before" | Name field | Wallets, menu, zoom, see-through |
| 0:15 | "Welcome, Mayor! Let's build your first street." | Roads tab; an arrow from the highway | Roads (lane); goals pill with goal 1 |
| 0:30 | Drag along the arrow, lift, ✓. "Shabaash, Mayor!" | The arrow, then ✓ | Undo; goal 1's ₹20,000 flies in a moment later |
| 1:00 | "Paint homes beside the road." | Zones; roadside tiles | Zones (homes) |
| ~1:05 | The first home stands, and its family's scripted bubble says "Hau! Nice place." (chapter 4). Then: "This is the clock. Pause any time: you can still build." | Date pill, pause | Pause, speed |
| 1:30 | "People want shops. Paint 4 shop tiles." | Demand bars | Shops, demand bars |
| 2:00 | Payday. "This is *your* money: your Tijori." | Gold pill | Business tab |
| 2:20 | "Open a chai stall on a busy corner." Then "Name your company", with Imli Chai Company already filled in: one tap on **OK** | Chai stall; the busiest corner glows | Chai stall; the greyed tiffin centre |
| 3:00 | Payday: the ₹3,900 profit label, ₹390 of tax trailing to the city, +₹3,510 to the Tijori, "Mayor's pay +₹750" | Both pills, in turn | – |
| ~4:00 | Payday. "Payday locks in what you built. Before it, undo gives it all back." | Undo's ring | Bulldoze |
| 4:30 | The dry homes' scripted bubble says "Nakko! No water in my tap." (chapter 4), and Maina flies to them. | Fix card, **Show me**, **Fix** | Fix pill, water tank, Water map |
| 6:00 | "Bhale! Your stall helped this home grow. Tap it to see why." If a tool is still picked, first: "Tap Services again to put it down." | The tab, then the house | (Inspecting, and putting tools down) |
| 7:00 | "IT firms want to come. Paint 3 IT tiles." | IT tool | IT offices; the Parks group |
| 8:00 | "Your Tijori can open a second chai stall." | Business tab | – |
| ~9:30 | ₹1 lakh: confetti, the tiffin centre, history chapter 1's story cards and a faded Charminar outline | – | Bridge in Roads; goal 8 pinned |
| 10:00 | "Saved!" | – | – |

- **At ₹1 lakh,** chapter 7 asks the browser to keep the game's data, and iPhone Safari gets the Home Screen card. Cards come one at a time: confetti, story cards, then the Home Screen.
- **Off script:**
  - After 20 idle seconds the highlight pulses and the line repeats once. After 60, the bubble shrinks to a "?".
  - Nothing ever blocks the map.
  - A road that misses the highway gets "Roads must reach the highway to bring power". Any 3 tiles joined to the highway complete the step.
  - After ✗: "No problem, draw it again."
- **Skipping:** "I've played city games before" opens the whole Mohalla tier at once, and the advisor says one line the first time you open each new tool. The advisor's bubble also has a small **Skip lessons** link, which asks once before skipping.
- **Tips that come back:**
  - A **Tips** window in the menu keeps every lesson as a card with a picture. A well-known factory game found that tips shown only once were "rarely read", and fixed it with a tips window you can reopen.
  - Settings has **Advisor tips** (All; New things only, the default; Off) and **Replay the lessons**.
  - How chatty the advisor is within that setting is chapter 4's to tune.

### What appears later, one small task each

| When | Appears | Lesson |
|---|---|---|
| Village (300 people, ~15 min) | School, clinic, police, main road, wetland park, colour-map button, tax sliders | "Pick Happiness on the maps, then move home tax" |
| ₹3 lakh | Irani café; personal loans | – |
| The May before the first monsoon at Village tier (year 2; at once if Village comes during a monsoon) | Storm drain, Rain map | "The monsoon is coming. The Rain map shows where water will stand." Then "Lay a drain where water would stand" |
| Bridge goal (~22 min) | Landmarks tab, Charminar | "Place Charminar on the glow" |
| Town (2,000) | Fire station, factories, Transit with buses and the auto stand, bonds, Pollution map | "Tap out a bus line"; take and repay a bond (goal 12) |
| City (8,000) | Hospital, college, MMTS | "Tap two stations on the rail line" |
| ₹5 crore; ₹10 crore | Trams or express buses; Metro rights | The two-card choice; "Buy the rights, then tap a line" |
| Big City (25,000) | Flyover, stadium, underground sections, airport stage 1 | "Take one section underground" |
| ₹50 crore; Mahanagar | Airport stake; ring road | – |

*For the builder:*
```ts
// src/data/tutorialSteps.ts
interface TutorialStep {
  id: string; sayKey: MsgKey;
  highlight: { ui?: UiTarget; tiles?: TileHint };
  reveal: UiTarget[];                                   // tools that appear now
  done: (s: Readonly<State>, ui: UiFacts) => boolean;   // checked 4 times a second
  needs?: (s: Readonly<State>) => boolean; needsKey?: MsgKey;  // lost precondition
  nudgeAfterS?: number; shrinkAfterS?: number;          // 20, 60
}
```
- `src/ui/tutorial.ts` runs the steps.
- Progress (`tutorialStep`, `revealed`, `tipsSeen`) goes in chapter 4's small `ui` record, saved with each city beside `State`, not inside it, so it never changes the fingerprint. It is the `ui` field of chapter 7's `SaveFile`.
- `?perf` shows the step reached, so playtests reveal where people get stuck.
- Highlights, pulses and the payday ring count as ambient motion under chapter 7's 30 or 60 fps rule.

## 9. Settings

- **Graphics quality:** High or Low, with "The game will save and restart (about 5 seconds)" (chapter 7). If the game chose Low, it says why: "Picked for your phone".
- **See-through buildings:** on or off. The map's button does the same (chapter 3's one-storey stubs).
- **Music, Effects, Ambience:** 0 to 100 each, plus **Mute all**. Chapter 6 keeps this split.
- **Music style:** **Mix** (the default: the styles take turns, and new ones join as the city grows) or one style, as chips, each with a short line about its instruments: Café (flute and tabla), Folk (plucked strings and dholak), Heritage (bowed and plucked strings), Modern (soft synths and beats), Cosy (harp and soft strings). Styles not in this version show as "coming in a later update", and a change is heard in about 4 seconds. A toast names each new style once, as its first piece starts; only the first mentions this setting (chapter 6).
- **Play sound when my iPhone is on silent:** iPhone only, off by default (chapter 6). After the first tap, iPhones show chapter 6's one-time hint as a toast, "No sound? Your iPhone may be on silent", with a button that turns this on.
- **Language:** English; తెలుగు and हिन्दी when they're ready (feature 21), each shown in its own script. Changing language saves and reloads.
- **How should Maina address you?** Arrives with Hindi, as an optional choice, because some Hindi sentences change with the listener's gender (chapter 4).
- **Vibration:** shown only where the browser supports it (Android Chrome).
- **Motion:** Follow my phone, Full or Reduced. Reduced turns glides into fades and drops bounces and flings.
- **Text size:** 100, 115 or 130%.
- **Colour maps:** Standard, or Extra patterns, with hatching and numbers on every band.
- **Advisor tips:** see section 8. Hush (on Maina's button) works like New things only until you tap her again (chapter 4).
- **Thought bubbles:** All, Only problems or Off (chapter 4). Requests always show.
- **Backups and About:** backups as in section 11; the version, privacy, credits and **Copy debug info** (chapter 7).
- **Later:** a left-handed layout, and decision 1's "only for big things".

**Suggesting Low.**
- A phone that reports 2 GB of memory or less starts on Low (chapter 7).
- Later, a slow phone sees: "Things look a bit slow. Switch to Low for a smoother game? **Switch** · **Not now**". This appears at most once a session, and never again after two "Not now"s.

**A correction for chapters 3 and 7.** Both suggest Low "when 20 seconds average under 40 fps". But chapter 7 holds High at 30 fps whenever nothing moves, so every phone would average 30 to 40 fps and everyone would get the toast.
- **The rule here:** count only frames drawn in 60 fps mode (a finger down or the camera moving), after the first 5 seconds.
- Once 20 seconds of those frames have been seen, suggest Low if more than 25% of them took longer than 25 ms.
- The cross-check should copy this back to both chapters.

*For the builder:*
- `src/ui/settings.ts` keeps one `localStorage` key, `settings.v1`: `{ quality, qualityReason, seeThrough, music, effects, ambience, muted, playOnSilent, silentHintShown, musicStyle, musicRecent, language, vibration, motion, textScale, mapPatterns, tips, hush, bubbles, slowToastDeclines, lastBackupAt }` (`playOnSilent`, `silentHintShown`, `musicStyle` and `musicRecent` are chapter 6's; `hush` and `bubbles` are chapter 4's).
- Buzzes last 15 to 20 ms, because shorter ones are hard to feel on cheap phones' motors. They start only after the first tap, as Chrome requires. Firefox for Android accepts the call without buzzing, which is harmless.

## 10. The menu, photo mode, free-build and challenges

There's no title screen: a returning player lands straight in their city. **☰** opens the menu and pauses the game. It holds:
- **Continue**;
- **My cities**: up to 3, each with its name, year, people and net worth;
- **New city**: Career (with Relaxed or Challenge difficulty once feature 20 exists) or Free-build (feature 18);
- **Challenges**, marked "Coming in a later update" until they're built, as chapter 1 asks;
- **Photo mode**;
- **Goals and history**;
- **Tips**;
- **Settings**;
- **Play from Home Screen** (iPhone Safari only);
- **Credits**.

**Free-build** (chapter 1): everything unlocked, no timers and no goals, wallets shown as "∞", and a "Free-build" badge in the top bar.

**Photo mode** (feature 19; chapter 3 sets the look, chapter 8 the sharing).
- All the HTML hides except one slim bar: **Time of day** (dawn, noon, dusk, night), **Rain** (off, drizzle, heavy), **Frame** (none, kite, jaali), **Take photo** and **✕**.
- The city pauses. Pan and zoom still work, but taps open nothing.
- **Take photo** shows chapter 8's preview, with **Share** and **Download**.
- Leaving restores the real time and weather. Milestone screens offer **Take a photo** too.

## 11. Saving, as the player sees it

Chapter 7 saves after every ✓, at payday and when you leave. What you see:

- **The autosave sign:** a small chai cup with a tick and "Saved", beside the date, at each payday. Showing it after every action would make it flicker.
- **Up to 3 cities.**
  - Deleting one asks first and offers **Save a copy first**.
  - **Save a copy** makes a small file to keep in Files or send yourself on WhatsApp. If the phone can't share it, it downloads instead.
  - **Copy city code** copies the same city as text.
  - **Load a copy** takes either, and asks before replacing a city.
- **The iPhone reminder** appears in Safari when the last copy is more than 7 days old (or, if there's no copy, the city is): "It's been 12 days since you saved a copy of Gulmohar Nagar. iPhone can clear website data, so a copy keeps your city safe. **Save a copy** · **Later**".
- **The Home Screen card** (iPhone Safari, at ₹1 lakh): "Play from your Home Screen to keep your city safe."
  - Three drawings show the taps: Share, Add to Home Screen, Add.
  - **Move to Home Screen** copies your city (chapter 7's "Bring my city"), and the Home Screen game opens on **Paste my city**.
  - Android Chrome gets an **Install** menu entry whenever the browser offers one.
- **Welcome back** (after 10 minutes or more away): "While you were away (3 h 20 min), your businesses earned ₹58,500."
  - Then your top three earners, one headline ("Bonalu is next month!") and "The city waited for you: no taxes or upkeep ran."
  - **Play** sends the coins to the gold pill. That tap also starts the sound.
- **Another tab** (chapter 7): "Your city is open in another tab. **Play here instead**". The old tab then says "Your city was opened somewhere else. Tap to reload."
- **Storage full:** "Your phone is short of space, so I cleared old backups. Please save a copy of your city. **Save a copy**".
- **After a crash**, chapter 7's line: "The game closed unexpectedly last time, so I switched to Low quality to keep it smooth. You can change this in Settings."
- **A broken save:** "We couldn't open your latest save, so we loaded a backup from 2 days ago (Year 4, March). The broken one is kept safe in case an update can fix it. **OK** · **Load a copy instead**".
  - The time and date are read from the backup itself.
  - If nothing opens: "Your city couldn't be opened, but it's kept safe. **Load a copy** · **New city**".

## 12. Accessibility and comfort

- **Text:** at least 16 px, and small labels at least 13 px (15 px in Telugu and Hindi, whose small marks blur). Text can grow to 130%. Text inputs are at least 16 px, or iPhone zooms in when they get focus.
- **Contrast:** at least 4.5 to 1, or 3 to 1 for bold text of 18.66 px and up.
  - Step 1 misses this twice (by a reviewer's measurement): the gold `#b86b14` on cream `#fffaf2` is about 3.9 to 1, and white on the orange `#ff9f5a` is about 2 to 1.
  - So gold text darkens to about `#8A4F0A`, orange buttons get dark ink, and CI (the checks that run on every change) tests every text-and-background pair in `palette.json`.
- **Colour is never the only clue:** there are always hatching, icons, words or pennants too (chapter 3). Sound is never the only signal either (chapter 6).
- **No time pressure in menus:** big panels pause the game. Toasts last 3 seconds plus 60 ms a letter, up to 7 seconds; step 1's 2.4 seconds is too short.
- **Motion** follows the phone's own setting, and nothing flashes. The camera moves only when you ask, or once when you place a small building while zoomed far out.
- **Room for Telugu and Hindi:**
  - Labels wrap to two lines rather than being cut off, with a line height of 1.5 for tall marks.
  - No words go inside pictures, and digits stay Western (chapter 7).
  - Short labels can grow to two or three times their English length. So a `?pseudo` test mode doubles strings under 10 letters, stretches longer ones by 40% and mixes in Telugu letters.
  - The CSS uses logical properties (`inline-start`, `inline-end`), so right-to-left Urdu (chapter 8) and a left-handed mirror can come later.

## 13. For the builder: the HTML layer and input

- **Files** in `src/ui/`: `hud.ts`, `toolbar.ts`, `confirmBar.ts`, `layers.ts` (the layer stack and back button), `inspect.ts`, `budgetPanel.ts`, `businessPanel.ts`, `goalsPanel.ts`, `fixCardView.ts` (not `fixcard.ts`, which is the sim's name), `overlayPicker.ts`, `tutorial.ts`, `settings.ts`, `menu.ts`, `photoMode.ts`, `saveScreens.ts`, `keys.ts` and `el.ts`. Panels refresh at most 4 times a second (chapter 7).
- **Pictures in HTML** come from their own small icon sheet: one 1024² WebP or smaller, made by chapter 3's `art:pack`. Never point HTML at the 2048² map atlases, because the browser would decode them a second time. Count the sheet in chapter 3's memory table.
- **Sharing input with the map:**
  - `#game` keeps `touch-action: none`, and the page never scrolls.
  - HUD containers are `pointer-events: none` and their buttons `auto` (step 1's pattern), so empty HUD space passes touches through to the map.
  - Gestures stay hand-written: step 1's pointer code already pans, pinches and drags in Phaser 4.2.1, so no library is needed.
- **Keeping the browser's own zoom and scroll out:**
  - These all stay from step 1: the viewport tag (keep `maximum-scale=1`), the `gesturestart` guard, `user-select: none`, `-webkit-touch-callout: none`, `overscroll-behavior: none`, and `touch-action: manipulation` on buttons.
  - Scrolling panels add `touch-action: pan-y` and `overscroll-behavior: contain`.
  - iPhone Safari ignores `user-scalable=no`, and `overscroll-behavior` may do nothing on a page that doesn't scroll. So `touch-action` and the guard do the real work.
- **Keys:** `keys.ts` holds the key map, with a test that no key does two jobs. Shortcuts are ignored while a text field has focus (step 1's handler doesn't check this), and Space calls `preventDefault()`.
- **Pausing:** the host keeps `pausedBy: Set<'player' | 'panel' | 'hidden'>`. The city runs only when the set is empty, and closing a panel removes only `'panel'`.
- **The back button:**
  - `layers.ts` calls `history.pushState` only inside a tap handler. It pushes for cards, panels, the menu, photo mode, line drawing and holding a tool, but not for trays or ghosts.
  - `popstate` closes the top layer.
  - A layer closed any other way (✕, ✓, a tap outside, Esc) calls `history.back()`, and a counter ignores the `popstate` that follows, so entries never pile up.
  - Never push without a tap: Chrome then marks the page's history entries as skippable, and back could close the tab.
  - Test with a fake history, and on a real Android phone.
- **Testing:**
  - Most gesture coverage comes from the pure `classify()` and `pick()` tests.
  - A Playwright smoke test (an automated browser test) drags a road with `page.mouse`, which Phaser treats as a pointer, and checks that no money moves before ✓.
  - Playwright's touchscreen can only tap, so one touch drag and one pinch go through the DevTools Protocol's `Input.dispatchTouchEvent`.
  - Chrome's device mode is for quick checks only. Every controls change is tried one-thumbed on real phones over home Wi-Fi (`npm run dev -- --host`).
  - Then 3 to 5 people play the first ten minutes with nobody helping.

### When each piece arrives

| When | Controls pieces |
|---|---|
| **First: a controls spike** (1 to 2 sessions, on both test phones, before any panel is built) | `gestures.ts` and its tests; look mode; the ghost and ✓ for roads and zones; freezing on a second finger; the back stack; the height budget at 360×640 and 375×550 |
| **The next step** | Two wallet pills; the date pill before the calendar starts; pause and speed; undo with its count, ring and Redo; `pick()` and a basic card; toasts; keys |
| **The first loop** | Tabs and trays; demand bars; businesses and gifts; the budget, business and goals panels; the fix card; the Water, Power, Happiness, Services and Rain maps with "why" tips; the tutorial and reveals; basic settings; the save screens (with chapter 7's saving step); the wide layout; protected-site controls; one city bus line with its depot (chapter 9's step 17) |
| **Later** | Other lines and depots, and the underground view; line editing; photo mode; free-build and challenges; left-handed layout; "only for big things"; swipe-down sheets; Telugu and Hindi, with `?pseudo` |

## 14. What we keep and what changes from step 1's controls

**What we keep:**
- one-finger pan, pinch with a midpoint pan, the 10 px threshold and the wait after a pinch;
- wheel zoom, right-drag pan and hover;
- keeping the camera over the map;
- the `gesturestart` guard, the `touch-action` rules and the safe-area padding;
- the tool staying picked after building;
- the cream cards, `aria-pressed` tools and the `aria-live` toast;
- the sparkle, the puff, the cost label and the throttled sounds.

**What changes:**
- The **Move** tool goes, and look mode replaces it.
- A tap or drag with a tool used to build at once. Now both make a ghost, and only ✓ builds. A second finger used to build the stroke; now it freezes it.
- Roads snap straight instead of zigzagging.
- Keys 1 to 6 used to pick tools; now 0 to 3 set the speed.
- One money pill becomes two wallets, and the sound button moves into Settings.
- Six flat 76 px tool buttons become tabs with trays, and emoji become rendered icons (chapter 3).
- The 11 px cost label becomes 13 px, and toasts last longer.
- `MAX_ZOOM` drops from 2 to 1.5 (1.0 on Low).

## 15. Decisions for the owner

**Decision 1: Should every build ask for a tick?**
- (A) Always: every road, zone and building waits for ✓, as chapter 1 describes.
- (B) Always while you're learning. Afterwards, strokes under ₹20,000 build when you lift your finger, with undo as the safety net.
- (C) Never: everything builds when you lift your finger, and undo fixes mistakes.

*Recommended: A as the default, with B as a later switch in Settings.* Missing undo and building by accident are the most common complaints about phone city builders (from reviews of one game, so not a proven pattern), and one extra tap is cheap.

**Decision 2: What happens when a phone is turned sideways?**
- (A) Nothing special: the upright layout sits in the middle, with map on both sides.
- (B) A simple sideways layout from the first loop: one top row and the tools in a column on the right. It's the same layout computers and tablets use, and it's checked once per step.
- (C) A full, separately polished sideways layout.

*Recommended: B.* Computers and tablets need a wide layout anyway, so sideways phones get one almost for free, and checking it once per step keeps the testing small.

## 16. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Building or spending by accident | Drags only draw ghosts; ✓ is the only thing that spends; a second finger freezes the ghost; confirm rows for every other spend |
| Stuck in build mode | Tap the lit tab or **Done**; placing tools pan away from the ghost; taught at 6:00 |
| Losing a plan, or a stray undo | New strokes add to a waiting ghost; switching tools asks first; plans kept in `sessionStorage`; one-step Redo |
| Fat fingers on 31-point tiles | One glide in for small buildings; snapping; 48 px handles; two-tap lines; `pick()` |
| Too little map on a small phone | The 35% height budget at 360×550; bars that replace each other |
| The browser zooms, scrolls or goes back | `touch-action`, the guard, screen edges that never draw, a synced back stack; tested on both phones |
| The tutorial breaks when players wander | Steps check the city; doing a step early skips ahead; steps never go backwards; nothing blocks the map |
| A religious site looks refused, or looks owned | A cream outline and lock, never red or gold; a gentle card; a quiet undo |
| A lost city on iPhone | The Home Screen hint, Save a copy and the 7-day reminder |
| Too much to build at once | The controls spike first, then section 13's order |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| Apple asks for 44-point tap targets, Android for 48 dp | Corrected: 44 pt is Apple's default control size and 28 pt its minimum; Android's 48 dp is right. Our 48 px meets both | [Apple HIG](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/accessibility.json), [Android](https://developer.android.com/guide/topics/ui/accessibility/apps) |
| iPhone Safari ignores `user-scalable=no` (since iOS 10) | Confirmed. `gesturestart` exists only in WebKit (Safari's engine) | [WebKit](https://webkit.org/blog/7367/new-interaction-behaviors-in-ios-10/) |
| `touch-action: none` and `manipulation` stop the browser's own pan, zoom and double-tap zoom | Confirmed (`none` works from iOS 13) | [MDN data](https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.touch-action.json), [WebKit](https://webkit.org/blog/5610/more-responsive-tapping-on-ios/), [Chrome](https://developer.chrome.com/blog/300ms-tap-delay-gone-away) |
| `overscroll-behavior: none` stops pull-to-refresh | Corrected: Safari supports it only partly, and it has no effect on a page with nothing to scroll | [MDN data](https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.overscroll-behavior.json) |
| iPhone Safari has no install prompt; Android Chrome fires `beforeinstallprompt` | Confirmed | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event) |
| Safari clears a site's storage after 7 days of Safari use without the player interacting with the site, but not a Home Screen app's | Confirmed, with tighter wording: only days on which Safari is used count, and visiting without interacting doesn't reset the clock. It covers IndexedDB, LocalStorage, SessionStorage, media keys and service worker registrations and caches. Home Screen web apps have their own count of days of use, and WebKit doesn't expect their first-party data to be deleted. Chapter 1 now matches | [WebKit blog: Full Third-Party Cookie Blocking and More](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) |
| Vibration works in Chrome for Android but not in iPhone Safari | Confirmed. It needs a tap first, and Firefox for Android says yes without buzzing | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate) |
| Chrome skips history entries added without a tap | Corrected: a single push without a tap makes all of the page's entries skippable, and back may then close the tab | [Chromium](https://chromium.googlesource.com/chromium/src/+/127.0.6533.99/docs/history_manipulation_intervention.md) |
| A web page can't lock portrait on iPhone | Confirmed | [MDN data](https://bcd.developer.mozilla.org/bcd/api/v0/current/api.ScreenOrientation.lock.json) |
| iPhone ignores the manifest's orientation setting | Still not confirmed (searched 25 December 2026): MDN says support varies by device and gives no iOS answer | [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/orientation), [forum](https://meta.discourse.org/t/any-way-to-set-orientation-in-manifest-webmanifest-to-portrait/181948?tl=en) |
| The Okabe-Ito colours stay distinct for colour-blind players | Confirmed. Test them blended at 55% over the ground | [Okabe and Ito](https://jfly.uni-koeln.de/color/) |
| Sharing and copying need a tap | Corrected: sharing needs one in every browser, not just Safari; check `canShare({ files })` first | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share), [WebKit](https://webkit.org/blog/10855/async-clipboard-api/) |
| Sound can start only after a tap | Corrected: a safe rule, though Chrome sometimes allows sound earlier | [Chrome](https://developer.chrome.com/blog/autoplay) |
| A tile is about 31 CSS px wide at step 1's default zoom | Confirmed in the code: 31.2 px on a 390 px phone, 28.8 px on a 360 px one | Step 1's `config.ts` and `CityScene.ts` |
| UI text grows about 40% in translation | Corrected: strings under 10 letters often grow to 200 to 300% | [W3C](https://www.w3.org/International/articles/article-text-size) |
| Asking players to rotate the phone makes many leave | Still not confirmed (searched 25 December 2026), so dropped from the text; Poki only says portrait games see more players start playing | [Poki](https://developers.poki.com/guide/easy-access) |
| A factory game found that tips shown once were "rarely read" | Confirmed; its fix was a tips window you can reopen | [Factorio FFF #208](https://factorio.com/blog/post/fff-208) |
| Missing undo and accidental placement are the top complaints about phone city builders | Still not confirmed (searched 25 December 2026): only reviews of one game, Pocket City, mention missing undo | [Controls note](../../research/topics/controls-app-stores-and-sound.md) |
| Playwright's touchscreen can only tap | Confirmed | [Playwright](https://playwright.dev/docs/api/class-touchscreen) |
| WCAG 2.2 asks for 24 px targets (level AA) and 4.5 to 1 contrast | Confirmed | [W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |

## Review notes

- **One-thumb play:** tapping the lit tab or **Done** returns to look mode, placing tools pan when you drag away from the ghost, the tutorial teaches this, and long-press is gone.
- **Small screens:** a smallest screen of 360×550 with a 35% height budget, two top rows, a two-button speed control, bars that replace each other, and the fix card under the thumb.
- **Nothing lost by mistake:** new strokes add to a waiting ghost, confirm rows cover every other kind of spending, there's a one-step Redo, roads snap straight, lines can be drawn with two taps, and `pick()` finds towers and moving things.
- **The owner's wishes:** a full map of the toolbar, gifts, stakes and Metro rights, depots, MMTS, the choice between trams and express buses, the airport, what happens below zero, company and neighbourhood names, and a table of what appears when, up to Mahanagar.
- **Agreement with chapters 1, 3, 7 and 8:** goals from 0:15, chapter 1's 3:00 lesson on the two wallets, the language picker on the first screen, sales that can be undone, a cream "Protected" outline instead of gold, the Landmarks tab arriving with the bridge goal, and chapter 7's save screens and button names. The fix card's ‹ › buttons openly replace chapter 1's swipe for now.
- **Flagged for other chapters:** a fixed rule for suggesting Low (chapters 3 and 7), proposed commands and `pick.ts` (chapter 7), and what deleting a line refunds (chapter 2).
- **Cheaper to build:** single-texture colour maps, a dark-layer underground view, a separate icon sheet for HTML, pooled ghost sprites, a back stack that stays in sync, and an order in which each piece arrives.
- **Follows chapter 9's accepted review proposals (25 December 2026):** Settings gets an **Always day** switch, which keeps the light at day (built in step 6, shown in Settings from step 7), and nights never get darker than a set limit, so the city stays readable. Step 6 sets the exact limit.

## Sources

Research notes: [controls, app stores and sound](../../research/topics/controls-app-stores-and-sound.md), [talks and player trends](../../research/topics/talks-player-trends-and-process.md), [transport](../../research/topics/transport.md), [money design](../../research/topics/money-design.md), [extras](../../research/topics/extras.md), [mobile city builders](../../research/games/mobile-city-builders.md), [Pocket City 2](../../research/games/pocket-city-2.md), [TheoTown](../../research/games/theotown.md), [Factorio](../../research/games/factorio.md), and the [research index](../../research/README.md).

Plan: [chapter 1](01-gameplay-and-goals.md), [chapter 2](02-simulation-and-money.md), [chapter 3](03-the-look.md), [chapter 7](07-engine-and-tech.md), [chapter 8](08-the-hyderabad-layer.md), the [plan README](../README.md) and [decisions](../../decisions.md).

Step 1 code: `index.html`, `src/style.css`, `src/main.ts`, `src/scenes/CityScene.ts`, `src/ui/hud.ts`, `src/render/iso.ts` and `src/config.ts`.

External sources: the links in "Checked facts".
