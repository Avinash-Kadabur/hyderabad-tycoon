# Chapter 3: The look

> Part of the game plan, chapter 3 of 9. Written 23 December 2026 by AI agents from the research notes, then reviewed by two critics and fact-checked against official sources. Status: draft for the owner to review.

**The plain picture.** Step 1 draws every picture in code when the game starts: flat diamonds, circles and triangles. That is why it looks "very simple". We will replace those shapes with real pictures made from free 3D models. Blender, a free 3D program, "photographs" each model from exactly our isometric angle, with soft light already painted in. The phone then only shows flat pictures, the cheapest thing it can draw, so the city looks rich and still runs smoothly on a cheap phone. Everything is recoloured to one warm Hyderabad palette, so it all looks like one game. The look stays cute: a detailed miniature city, like a model on a table, not a photograph.

Before building the whole system, Claude will make about 10 test pictures in one or two sessions and put them into the game, so you can judge the new look with your own eyes (section 9).

A few words used below:
- **Sprite:** a small picture the game draws and moves.
- **Isometric:** the tilted bird's-eye view where each square of ground looks like a diamond, twice as wide as it is tall.
- **Render:** what Blender does when it turns a 3D model into a picture.
- **Texture atlas:** one big image holding many small pictures, so the phone loads and draws them together. One atlas image is a **page**.
- **Draw call:** one batch of drawing work sent to the phone's graphics chip. Fewer is smoother.

## 1. The target look

### A finished screen

It is a July evening in the game. Light monsoon rain slants across the screen, and the light has turned warm grey-violet. Along a lane beside a small lake stand two-storey houses in lime-wash cream, pale turquoise and rose pink. They have flat roofs with black water tanks, a washing line, a tulsi pot and a bougainvillea spilling over a wall. Their windows start to glow amber, house by house. On the corner is your chai stall: a little tin-roofed kiosk with a blue tarp awning, three plastic stools, steam curling from the kettle, and your company's pennant on a pole. Puddles shine where a drain is blocked, and an auto putters through them. Across the lake the Metro runs on grey pillars, and a three-car train with lit windows glides into a station. Neem and rain trees line the road, and a pile of rounded Deccan boulders sits in a park. Far off, the four minarets of the Charminar are lit warm white.

### The style in seven rules

1. **Detailed miniature.** Real things with real details (water tanks, balconies, shutters, awnings), simplified into clean low-poly shapes (models built from a few hundred flat faces) with flat colours. No photo textures.
2. **Slightly chunky proportions.** Buildings and vehicles are about 15% fatter than real. Doors and windows are a bit oversized so they read at small sizes. Landmarks are bigger than their true size so they feel important.
   - *Proposed by chapter 8:* draw the tallest landmarks at 60 to 70% of their true height, so they don't hide whole neighbourhoods, and keep them bigger than life only in footprint and next to their neighbours; the art test (step 0, section 9) tries both before you pick.
3. **No black outlines.** Shapes are separated by light and colour. The slice tests an optional faint 1-pixel rim in the UI's plum ink.
4. **One sun.** Light comes from the lower left of the screen, 50° high. Left walls are bright, right walls mid-tone, roofs brightest. Soft shading in corners and under eaves is painted into the pictures. Shadows are separate pictures on the ground (section 3). The phone does no lighting work.
5. **One palette.** About 40 warm, slightly muted colours with a few saturated Hyderabad accents (section 6).
6. **Readable first.** At the default phone zoom a tile is only about 31 screen points wide. A home, a shop and an office must be easy to tell apart at that size, and in greyscale too.
7. **Small motion everywhere, big motion nowhere.** Steam, flags, fountains, a few vehicles and glowing windows.

### Games we use for mood only

We never copy their art, names or assets. We only borrow the feeling.

| Game | The mood we want |
|---|---|
| Pocket City (first game) | Crisp isometric tiles on a phone, zones readable at a glance. The first game was made with Phaser, like ours (the sequel moved to Unity). |
| Parkitect | One warm, shared palette and hundreds of tiny night lights. Cute without being realistic. |
| Dorfromantik | Calm, limited colours and a gentle night. |
| Two Point Hospital | A chunky, toy-like look that reads from far away. |
| Mini Motorways | Bold simplification, important things drawn bigger than life. |

## 2. The art route

| | (a) Free 3D models rendered to pictures in Blender | (b) Real-time 3D (Three.js) | (c) Hand-drawn 2D or pixel art | (d) Better art drawn in code |
|---|---|---|---|---|
| Looks | Rich: real shading and depth | Richest; the camera can rotate | As good as the artist | Flat "vector" look |
| Effort for a beginner with Claude | Medium: Claude writes Blender scripts, you judge results | High: the whole renderer is rewritten and tuned for phones | Very high: needs a human artist; Claude cannot draw images | Low at first, but every detail is more code |
| Cheap-phone performance | Best: flat pictures, lighting is free | Risky on iPhone memory | Good | Good |
| Cost | Free | Free | Free only if you draw it | Free |
| Consistency | Strong: one camera, light and palette | Strong | Free 2D packs clash | Strong |
| Licences | CC0 kits: any use, no credit needed | Same kits | Free 2D city packs are thin | None needed |

**We choose (a).** It is the only route that gives a much nicer look, stays cheap on a cheap phone and needs no human artist. Route (d) stays for small effects: the cursor, sparkles, dust puffs and clouds. Route (b) is the fallback if a rotating camera ever becomes a must-have; because the simulation is kept apart from drawing (chapter 7), only the drawing would change. Phaser 4.3.0 came out on 10 December 2026 with a new 3D feature (so far described only in secondary coverage) and a breaking change: in WebGL it now draws Graphics and Shape objects with signed distance fields, which affects our code-drawn effects and step-1 fallback pictures. Chapter 7 decides whether to upgrade from 4.2.1.

**One fixed camera angle, no map rotation.** Rotation would need every building rendered four times. Instead each building has two facings (section 3). To stop tall buildings hiding things:
- Buildings in front of the cursor or the selected tile fade to about 35%.
- A "see-through" switch shows every building as a one-storey stub (the same picture, cropped). The button belongs to chapter 5.

## 3. The art pipeline

The plain version, in seven steps:

1. **Collect** free CC0 model kits and record each one's licence.
2. **Scale** every model so one map tile is one Blender unit.
3. **Recolour** every model to our palette, with a script.
4. **Render** each model in a ready-made Blender scene: fixed camera, fixed sun, see-through background. A script does them all in one go.
5. **Pack** the pictures into texture atlases.
6. **Load** the atlases in Phaser and look up each picture by name.
7. **Check** the result on real phones.

You run one command. Claude writes and maintains the scripts. Blender runs in the background without opening a window.

**Which kits.** KayKit City Builder Bits (free tier, CC0; its page asks that unmodified copies are not resold) and Kenney's City Kit Roads, City Kit Suburban and Car Kit (CC0) are confirmed. Other Kenney city kits, such as Commercial and Industrial, are used once their bundled licence file says CC0. **Quaternius is left out for now:** its packs now use its own licence, which forbids sharing the model files, and our repository is public. The free kits mostly look Western (pitched roofs), and no free auto or Charminar model exists, so most Hyderabad buildings are our own models built from simple shapes and kit parts.

### For the builder: files and tools

- **Tools:** Blender (pin one LTS version), Node, `free-tex-packer-core` (MIT) for atlases, `sharp` (Apache-2.0) for resizing and WebP. Both run only at build time and are never shipped with the game; sharp's prebuilt libvips binaries are usually LGPL (not checked), which is fine for a build tool. No paid tools.
- **Folders:**
  - `art/kits/<kit>/`: CC0 models we use plus each kit's licence file. Never commit non-CC0 files.
  - `art/models/*.blend`: our own models (Hyderabad houses, chai stall, landmarks).
  - `art/palette/palette.json`: colours by role, plus named palette sets.
  - `art/scene/iso_template.blend`: camera, sun, world light, shadow catcher.
  - `art/scripts/render.py`, `recolour.py`: Blender Python, with an `SPDX-License-Identifier: GPL-3.0-or-later` header, because published scripts that use the Blender API must be GPL. The pictures themselves are ours.
  - `art/catalog.json`: every picture to make.
  - `art/out/`: 2× masters, not committed (rebuildable).
  - `public/art/`: packed atlases, **committed** (GitHub Actions cannot run Blender), written only by `npm run art:pack`. Re-pack only in art pull requests and note the size change.
  - `ASSETS.md`: pack, URL, licence, date, files used. `REFERENCES.md`: reference photos.
- **Commands:** `npm run art:render -- --only town` runs `blender --background art/scene/iso_template.blend --python art/scripts/render.py -- <args>`; `npm run art:pack`. Fix the render seed so re-renders don't change bytes.
- **Catalog entry:**

```json
{ "id": "home-l2", "source": "art/models/hyd-house.blend#House_L2", "footprint": [1, 1],
  "heightUnits": 0.6, "atlas": "town", "facings": ["sw", "se"],
  "palettes": ["modern-a", "modern-b", "modern-c"], "passes": ["base", "lit", "shadow"],
  "sockets": ["roof", "door", "flag"] }
```

### For the builder: the camera maths (checked against `iso.ts` and `config.ts`)

- **Units:** one tile = 1×1 Blender unit. Map `+x` = Blender `+X` (screen down-right); map `+y` = Blender `−Y` (screen down-left), matching `tileToWorld`.
- **Camera:** orthographic, rotation (60°, 0°, 45°). The view looks down at 30°, and sin 30° = 0.5 gives exact 2:1 diamonds.
- **Scale:** 128 px across a diamond = 128/√2 = **90.51 px per unit** at 1×. `sensor_fit = 'HORIZONTAL'`, `ortho_scale = width_1x / 90.51`, render resolution `2 × width_1x` for masters. A 1×1 square renders 128×64 at 1×, matching `TILE_W` and `TILE_H`.
- **Heights:** one vertical unit = cos 30° × 90.51 = **78.4 px**. One storey = 0.25 units (about 20 px).
- **Canvas:** start from the footprint (`width = (w+d)·64 + 8`, `height = (w+d)·32 + ceil(H·78.4) + 8`), then grow it to the model's projected bounding box so awnings and bougainvillea fit. Round both up to multiples of 4, so anchors stay whole pixels in the 0.5× pack.
- **Anchor:** the footprint's ground centre, measured on the untrimmed canvas, stored in the manifest.
- **Camera placement:** `target + 50·(0.612, −0.612, 0.5)`, then shift along the camera's up axis by `(anchorY − height/2) / 90.51` units.
- **Acceptance tests:**
  - a 1×1 plane renders as an exact 128×64 diamond on the anchor;
  - a road grid shows no seams at zoom 0.3, 1 and 1.5, in every pack;
  - no non-transparent pixel touches any canvas edge;
  - a 1×1 box 2 units tall shows its whole shadow with no hard edge.
- **Seams:** ground pieces render 2 px oversize, like step 1's `GROW`.

### For the builder: light, shadow and colour

- **Renderer:** Cycles, about 64 samples, denoiser on, transparent film, view transform `Standard` (the default AgX shifts colours).
- **Sun:** 50° high, from Blender direction (0.33, −0.94) = screen lower-left. Roof about 0.77, left wall 0.60, right wall 0.21 of full light. Azimuth is one template parameter; the spike also tries light from the left, which shows more shadow.
- **Fill:** a warm white world light at low strength.
- **Shadows, as a separate `shadow` pass.** The model is hidden from the camera but still casts onto a shadow-catcher plane (the spike still checks it). Shadow pictures render at 0.5× and are drawn at double size in their own layer between ground and buildings. So nothing is clipped, and no shadow paints over a neighbour's wall. Where two shadows overlap the ground darkens a little more; at 30% strength this is accepted.
- **Recolouring** (`recolour.py`): for each face, read the colour from the kit's texture (KayKit uses one 1024×1024 gradient texture). Map it to a role (wall, roof, trim, glass, accent, ground, metal) with a per-kit `roles.json`; otherwise use the nearest palette colour in OKLab (a colour space that matches how people see). Assign material `pal_<role>`. A palette set fills the roles, so one model gives several colour variants free.
- **`lit` pass:** windows set to pale amber emission with a soft halo baked into the transparency; everything else is a holdout (an invisible mask that still hides what is behind it). Packed on the same page as its building.
- **Sockets:** empties such as `socket_roof` and `socket_flag` are projected to pixels and stored in the manifest. Steam, pennants, festival lights, era parts and thought bubbles (chapter 4) attach to them.

### For the builder: sizes, variants, packing, naming, loading

- **Packs:** masters at 2× are kept. Shipped packs: **0.75× (96-px tiles) for High**, **0.5× (64-px tiles) for Low**. At the default zoom a tile shows about 62 device pixels on a 2× screen, so 1× art (128 px) would be shrunk 2× and waste memory. At High's maximum zoom of 1.5, 0.75× art is stretched 2×, which soft rendered art tolerates. The slice compares 0.5×, 0.75× and 1× on your phone and may change this. No mipmaps (pre-shrunk copies): Phaser leaves them off because they bleed between atlas pictures, and they add 33% memory.
- **Facings:** buildings face the screen's lower left or lower right, whichever is nearest the road. Backs get a gate, back door or balcony so they look lived-in. Landmarks: one facing. Vehicles: 4 rendered directions, so light stays on the correct side.
- **Variants:** 3 palette sets per modern building (2 in version 1.0; the third comes after 1.0), 2 per era building. Ground uses 3 variants by `variant()`.
- **Atlas groups** (max 2048×2048, padding 2, extrude 1, trim on, **set `allowRotation: false`**, Phaser JSON-hash export):
  - `ground`: terrain, roads, water, rail and tram decals, construction, effects.
  - `town`: zoned buildings of every era, with lit passes.
  - `civic`: your businesses, services, parks, trees, transport, with lit passes.
  - `landmarks`: all landmarks.
  - `shadow`: all shadow passes (one 1024² page at 0.5×).
- **Names:** `kind-level-palette-facing-pass`, for example `home-l2-mda-sw`, `home-l2-mda-sw-lit`, `home-l2-sw-shadow`, `road-13`, `water-6`, `tree-neem-1`, `chaistall-t1-se`, `build-1x1-s2`.
- **Manifest:** `public/art/manifest.json` maps id → `{ atlas, frame, anchorX, anchorY, footprint, sockets }`.
- **Loading:**
  - New `PreloadScene` with a progress bar. Atlas files have hashed names, such as `town@0.75x.<hash8>.webp` and its JSON, so phones never download an unchanged atlas again (chapter 7). `art:pack` also writes `public/art/index.json`, which maps `town@0.75x` to the real names. The scene reads it first, then calls `this.load.atlas(key, <webp>, <json>)` under Vite's `BASE_URL`. Phaser 4.2.1's source sets a sprite's size and origin from the untrimmed size, so manifest anchors work on trimmed frames; one trimmed frame is still tested to confirm the renderer's trim offset on screen.
  - `addArt(layer, id, tx, ty)` in `src/render/art.ts` places, anchors and scales; it replaces `textureOriginY()` and `TILE_TALL`. **Any id missing from the manifest falls back to the step-1 code-drawn picture**, so every build stays playable.
  - **Layers:** ground (never sorted), puddle decals, shadows, objects (sorted), top effects.
  - **Depth key:** `(cx + cy) × 1000 + slot × 100 + tx`, where (cx, cy) is the footprint's centre (`x0 + y0 + size` for squares; this fixes ties between 2×2 and 1×1 buildings). Slots: 0 street props and movers, 1 buildings, 2 lit overlays, 3 Metro deck, 4 trains. Each train car is its own one-tile sprite. A mover's depth changes only when it enters a new tile.
  - **Culling:** ground and objects both live in 8×8-tile chunks; off-screen chunks are hidden.
- **Download:** WebP (Safari 14 and later) versus palette-quantised PNG, compared in the slice. Query `MAX_TEXTURE_SIZE` at start-up.

### How much work

Times are sessions with Claude; one session is about 3 hours.

| Kind of model | Examples | Time each | Count (whole game) | Hours |
|---|---|---|---|---|
| Kit, recolour only | grass, kit trees, car, truck, lamp posts | 15 to 30 min | about 40 | 10 to 20 |
| Kit plus our parts | roads, highway, flyover, water, rail, services, parks, Metro deck, depots, airport pieces | 1 to 2 h | about 65 | 65 to 130 |
| Our own Hyderabad models | homes, era homes, shops, auto, stations, college, stadium, scaffold | 1 to 3 h | about 60 | 60 to 180 |
| Landmarks | Charminar, Golconda Fort | 6 to 12 h | 12 (3 in version 1.0) | 72 to 144 |
| Small heritage pieces (chapter 8) | Clock Tower, Parade Ground, tamarind tree, reservoir dams, immersion pond, boat jetty | 1 to 3 h | about 6 | 6 to 18 |
| Pipeline, tests, effects, festival decorations | | | | 20 to 30 |

- **Spike:** about 10 pictures, 1 to 2 sessions.
- **Look slice:** about 60 base pictures plus about 30 automatic lit and shadow passes, from about 20 models: roughly 30 to 45 hours including the pipeline.
- **First full version** (all step-1 content, all zone levels in two palettes, the chai stall's three looks, services, a bus and an auto): about 175 pictures, another 60 to 90 hours.
- **Whole game:** about 580 base pictures plus about 400 automatic passes from about 180 models: **roughly 230 to 520 hours**, spread across the roadmap (chapter 9). At hobby pace that is many months, so chapter 9 orders it by what you see most.
- Re-rendering everything after a palette change: under 30 minutes, unattended.

## 4. What gets drawn

Counts are base pictures; lit and shadow passes are made automatically.

| Group | Contents | Pictures |
|---|---|---|
| Terrain and water | 3 grass, dry earth, dry grass, cracked lake bed; 16-piece water and bank set; lake-promenade steps; 4 boulder piles; 8 trees; decals (pothole, peeling paint, puddles, flower bed) | 40 |
| Roads | Lane and main road (16 each), 4 junction squares where they meet, zebra crossings, 4 bridge pieces; highway, also used for the ring road (16); flyover over a junction (6) | 64 |
| Zoned buildings | Homes 1 to 4, shops 1 to 3, offices 1 to 3, factories 1 to 2: 12 models, 2 facings, 3 palettes (2 in version 1.0; the third comes after 1.0) | 72 (48 in version 1.0) |
| Era homes (later, optional) | Homes 1 to 3 and one shop for four older eras: 16 models, 2 facings, 2 palettes, plus 12 era parts | 76 |
| Your businesses | Chai stall, tiffin centre, Irani café, biryani restaurant, cinema hall, hotel and mall, 3 looks each; pennant, company tower in 3 stages, livery stripes. In version 1.0 only the chai stall has 3 models; the other six have one model each, with add-on props for their upgrades, and their second and third models come after 1.0. The film studio, tech park and ₹100 crore projects come later, made like landmarks | about 50 |
| Services | School, clinic, hospital, college, police, fire, gas power station, substation, lakeside water tank, borewell tank, sewage plant, drain outfall, stadium (4×4, made like a landmark) | 26 |
| Transport | Metro deck (8), 2 stations, underground entrance, bus stop, depot, rail kit (8) and MMTS station, tram tracks (6), tram stop, tram depot, wire pole, express-bus stop and depot, auto stand, airport (12), 10 vehicles × 4 directions, with the scooter in 2 colour sets | 101 |
| Parks | Lawn, park with fountain, playground, big garden; lake promenade pieces for shore tiles, with lamps, benches and trees but no statues of people (a park from Mohalla tier, chapter 8); wetland park on a lake edge | about 14 |
| Landmarks | About 12 over the game | 12 |
| Small heritage pieces (chapter 8) | Secunderabad Clock Tower in its park, Parade Ground, tamarind tree with railing and plaque, the two reservoir dams, immersion pond, boat jetty | 7 |
| Construction | Plot, then scaffold at 3 heights, for 3 footprint sizes | 12 |
| Effects and festivals | Steam, smoke, flag (4 frames), fountain (6 frames), ripples, rain; chapter 8's 4 decorations for each of the 5 main festivals (such as kites, neem-leaf torans, bonam pots, pandals seen only from outside, Bathukamma flower cones and bazaar lights); the shared small-day kit (string lights, an icon banner) and its extra pieces | about 55 |
| Build-menu icons | 96×96 renders for the HTML menu | about 60 |

- **Terrain and water.** The map stays flat; slopes would multiply every piece. Height comes from boulders, trees and buildings.
  - The Musi and the lakes use one water set built on tile corners rather than edges ("dual grid": 16 pieces from 6 shapes, offset half a tile). That gives smooth inner and outer shore corners instead of step 1's notched edges. Roads keep step 1's edge-based pieces.
  - Monsoon lake fill changes which tiles are water (chapter 2). Lake cleanliness is a free colour tint, green-brown to clear blue.
  - Deccan boulders are rounded granite piles, including one balancing rock.
- **Roads.** Lanes and main roads are one family. Where they meet, a neutral paved square (a small chowk) takes arm pieces of either width. Bridges are straight pieces in both directions. The highway (on the map from the start) and the Mahanagar ring road share one wider family; a Big City flyover lifts one road over a junction, with ramps.
- **Zoned buildings,** one model per level at first:
  - Homes, matching chapter 1's four levels: (1) a one-storey cottage with a courtyard wall; (2) a two-storey flat-roof house with a water tank, a balcony and bougainvillea; (3) a five-storey apartment block; (4) a tower with a roof garden.
  - Shops: a kirana with an awning, a shop row with flats above, a shopping complex.
  - Offices: an office above a shop, a four-storey glass front, a glass IT tower.
  - Factories: a tin-roofed workshop, a saw-tooth shed with a chimney.
  - All 1×1 at first; merging lots is a later rule (chapter 2).
- **Eras** (feature 10). This follows chapter 1's decision 1, which the owner made on 23 December 2026: today's city with history chapters. So history styles go only on landmarks and public buildings at first: the modern style plus an Old City style. Each style is a palette set plus 2 or 3 parts on sockets (parapets and jaali for the Qutb Shahi style, colonnades and green shutters for the Nizam style, tiled roofs for the Cantonment). **Era homes are a later extra:** homes 1 to 3 and one shop in older styles, so an Old City neighbourhood can look old (the 76 pictures in the table above). The era list and what unlocks when are chapter 8.
- **Your businesses must read as yours, by shape and colour.** Each owned business flies a small pennant with your company emblem on its `socket_flag`, visible at 31 points and lit at night. Marigold gold is used only on things you own. Each business grows through three looks; the chai stall goes from cart, to kiosk, to small café. In version 1.0 only the chai stall gets three models; every other business keeps one model and shows its upgrades with add-on props, and its second and third models come after 1.0.
  - Metro lines you own get your livery stripe on the trains and your badge on the stations.
  - Your airport stake shows your badge on the terminal.
  - Your company tower in the IT district grows in three stages at big net-worth milestones, a trophy you can see from anywhere. Chapter 2 sets the milestones.
- **Transport.**
  - The Metro is an elevated deck on single pillars down the road's median, with straight, curve and station pieces. Underground lines show on the surface only as 1×1 entrances (a canopy and steps); the underground view is a dark tint with glowing lines drawn in code.
  - MMTS trains run on a rail kit in the ground atlas (straight, curve, junction, level crossing) with a platform station.
  - Trams run on track pieces laid over roads, with stops and optional wire poles.
  - The 10 vehicles: Metro car, MMTS car, tram, bus, express bus, auto, scooter with a helmeted rider (chapter 4's proposal, accepted in chapter 9), car, truck and plane. City buses get a made-up livery and your express buses your company's; the auto is modelled from reference photos, since it is a vehicle type, not a brand. Movement is chapter 4.
- **Landmarks** are built from simple shapes. The Charminar: a square block about 20 m a side with one big arch per side, four fluted minarets with small domes, and a clock on each face, on a 2×2 footprint. Claude makes these models with Blender scripts, and you review every picture (decision 2, made on 23 December 2026). No AI image or AI 3D generator is ever used.
- **Small heritage pieces** (chapter 8's list) are cheap models of 1 to 3 hours each: the Secunderabad Clock Tower in its park, the Parade Ground, the tamarind tree with its railing and plaque, the two reservoir dams, the immersion pond and a boat jetty for the lake promenade. Like landmarks, they are protected and never shown tired.
- **Construction** for the short build timers: a plot with string lines and bricks; bamboo scaffolding with green shade net; then the building revealed from the bottom up. One set covers every building of a size.

## 5. Life and effects

- **Small animations:**
  - Tweens (code that smoothly changes position, size or transparency): steam from the chai stall, factory smoke that thickens with pollution, bobbing boats, the water sparkle from step 1.
  - Short rendered loops: a flag (4 frames), a fountain (6 frames).
  - Birds over lakes and Sankranti kites: Phaser 4's SpriteGPULayer, which animates many simple sprites on the graphics chip in one draw call but can't react to the game.
- **Day and night.** Every sprite is tinted along a day curve: warm at dawn, neutral at midday, orange-pink at dusk, deep blue at night. Lit windows are not tinted, so they glow against the blue. Whole buildings light up or not, by a seeded random pick: about 40% of buildings in tired areas, 90% in lovely ones. A few street-lamp glows sit in a top layer.
- **Monsoon.** The tint turns cooler and greyer. Rain is one scrolling picture on Low, or at most 200 particles (tiny short-lived sprites) on High. Puddles and wet sheen appear on road tiles where the flood map (chapter 2) says water stands; lakes get ripples.
- **Seasons.** Gulmohars flower red in summer and the grass turns dry; winter mornings get a light haze tint.
- **Festivals** reuse the same parts: decorations on sockets (string lights, torans, lanterns, kites, Bathukamma stacks on lake shores) and a gentle festival tint. Which festivals and how they work is chapter 8.
- **Photo mode** (feature 19) hides the HTML UI, lets you pick time of day and rain, and adds an optional frame in the palette. Controls are chapter 5; sharing is chapter 8.

### "The city looks nicer the better you run it" (feature 17)

Each tile gets a "pleasantness" number from 0 to 100 from the simulation (chapter 2). The art shows three bands:

| Band | What you see |
|---|---|
| Tired (0–30) | A slightly faded tint, dry grass, a few potholes and peeling-paint patches, a murky lake, fewer lit buildings |
| Normal (30–70) | Standard pictures |
| Lovely (70–100) | Potted plants, flower beds, bigger street trees, a clear blue lake with birds, more lit buildings and festival lights |

"Tired" means "needs a coat of paint", never misery or slum imagery. Religious sites and landmarks are always shown in good repair.

### For the builder

- **No camera filter.** Day and night use per-sprite multiply tint on both qualities, updated every 250 ms for visible chunks only (a chunk coming into view takes the current tint). Bluish night tints stand in for lower saturation. Phaser's `ColorMatrix.night()` is a "night vision" look, and a camera filter would also darken the glows.
- **Lit overlays** use NORMAL blending, sit at slot 2 right after their building, and fade with alpha. Additive blending is only for at most 40 lamp glows in the top layer (none on Low), because a change of blend mode starts a new batch.
- `src/render/daynight.ts`: `dayCurve(t)` returns the tint. `setTimeOfDay(t)` applies it. A day of light lasts one game month (60 seconds at ×1), as chapter 9 settles: dawn at payday, night from 10 p.m. to 6 a.m. (about 20 seconds at ×1), and festival months keep chapter 4's long evening.
- `src/render/weather.ts`: rain, and puddle decals in their own small layer.
- `src/render/condition.ts`: pleasantness to band. Hysteresis (a band changes only 10 points past the boundary, held for one game month) stops flicker; changes cross-fade over 1 s. Tired = tint `0xE8DED2` plus shared decals, not an extra palette. Lovely props: at most 150 per screen, hidden below zoom 0.45.
- Construction: `setCrop` reveals the finished sprite bottom-up, tied to the build timer (chapter 1).
- Never use Phaser's per-sprite dynamic lighting: it changes the shader and breaks batches.

## 6. Hyderabad character

The city should feel like Hyderabad through everyday detail, not a "theme park India".

| Style | Walls and roofs | Details |
|---|---|---|
| Old City (Qutb Shahi feel) | Lime-wash white, turquoise, pink, ochre; flat roofs with parapets | Arches, chhajja overhangs, jaali screens, small domes, wooden balconies, rolling shutters |
| Nizam era | Cream and yellow ochre, white columns | Green shutters, colonnades, clock towers |
| Osman-era civic | Stone and granite; shades from reference photos | Domes and arches, in the spirit of the High Court and Osmania's Arts College |
| Cantonment (Secunderabad) | White walls, terracotta tiled roofs | Verandas, big trees, compound walls |
| Modern suburbs | Pastel paint | Black water tanks, steel railings, stilt parking, satellite dishes |
| IT district | Blue-green glass, white concrete | Landscaped campuses, lit lobbies |

**Key palette colours** (the full set lives in `palette.json`):

| Role | Hex | Role | Hex |
|---|---|---|---|
| Grass | `#A9CF6E` | Lime-wash white | `#F6F0E4` |
| Grass dark | `#6E9E48` | Sandstone | `#D9A86C` |
| Dry earth | `#D9B88A` | Turquoise (Old City) | `#5CC2B5` |
| Granite | `#BFAE9C` | Rose plaster | `#EFB3B0` |
| Lake | `#5FB8D6` | Red stone | `#C2553F` |
| Murky lake | `#7FA98A` | Terracotta roof | `#C8734F` |
| Neem leaf | `#5DAA5B` | IT glass | `#6FB2B8` |
| Gulmohar red | `#E0533D` | Asphalt | `#6E6A78` |
| Window glow | `#FFD98A` | Water tank | `#3A3640` |
| Your marigold | `#F5A623` | Festival orange | `#E2702F` |
| Ink (UI, rim) | `#3B2F4A` | | |

Window glow is paler and festival torans and flower beds are a deeper orange, so neither is mistaken for your marigold. The slice checks all three in greyscale and with a colour-blindness simulator.

- **Shop signs** show colour and an icon (a cup, bangles, a biryani pot), never readable text; text 5 pixels high can't be read anyway. Made-up shop names live in the HTML panels, where Telugu and Hindi come later (feature 21; Baloo Tammudu 2 covers Telugu).
- **Trees and plants:** neem, rain tree, banyan, coconut palm, gulmohar, tamarind, ashoka; bougainvillea, flower beds and mixed potted plants (tulsi, curry leaf, money plant, chillies), picked at random so no home reads as one faith (chapter 8).
- **Respect rules for art:**
  - Temples, mosques, churches, dargahs and the Buddha statue get the same care. They are never shown damaged, flooded, on fire or "tired".
  - No snake charmers, elephants everywhere, poverty spectacle or religious caricature.
  - Real public landmarks are fine. Companies, bus operators and shops get made-up names and liveries.
  - Reference photos are listed in `REFERENCES.md`, even though no pixels are copied.
  - A Hyderabadi player reviews the slice and every landmark.

## 7. The UI's look

The HTML toolbar and panels already feel right: cream cards, plum ink, rounded corners and the Baloo 2 font. We keep that and tie it to the art.

- **One palette, one source.** `palette.json` generates the CSS variables and the TypeScript colours at build time, replacing today's hand-kept `COLORS` and `:root` values, so the UI and map can't drift apart.
- **Icons:**
  - Emoji look different on every phone, so they go. Build buttons show a small render of the real building, so what you tap looks like what you get.
  - Function icons (undo, settings, overlays, sound) come from a CC0 icon set recoloured to ink; Kenney's CC0 Game Icons packs (with vector sources) are the first candidate. On download, check that they cover every icon we need and keep the bundled licence file.
  - The money pill gets a rendered coin.
- **Readable on small phones:** main text at least 16 px, small labels at least 13 px (today's 11 px cost label at 65% opacity is too faint), contrast at least 4.5:1, buttons at least 48 px, and the UI is never tinted at night.
- **Overlays never rely on colour alone:** a colour-blind-safe blue-yellow-red ramp, hatching on bad tiles, an icon on the worst, a legend in words. Empty zoned lots show an icon (a house, a bag, a laptop) as well as their colour.

How the controls work is chapter 5.

## 8. The performance budget

**The plain version.** Pictures cost the phone two things: memory, which iPhone Safari punishes by reloading the page, and drawing work. There are two quality settings. **High** is the default and suits most phones from the last few years. **Low** is for older or cheaper phones and looks a little softer. Phones that report 2 GB of memory or less start on Low the first time (chapter 7). Both are checked on real phones before any look step ships.

### For the builder

| Budget | High (default) | Low |
|---|---|---|
| Canvas pixel ratio (screen pixels per CSS pixel) | Up to 2 (today's cap) | Up to 1.5 |
| Art pack | 0.75× (96-px tiles) | 0.5× (64-px tiles) |
| Max zoom | 1.5 | 1.0 |
| Atlas pages resident | 4 × 2048² + 1 × 1024² shadow page, plus chapter 4's 1024² `movers` page and 256² sky page | 4 × 1024² + 1 × 512², plus a 512² `movers` page and the 256² sky page |
| GPU texture memory, counting chapter 5's 1024² icon sheet at 4 MiB on both (chapter 9) | about 76 MiB | about 22 MiB |
| Object sprites on screen (ground not counted) | at most 3,000 | at most 2,000, props hidden |
| Moving sprites (chapter 4) | at most 150 | at most 50 |
| Draw calls per frame, at night | at most 25 | at most 15 |
| Rain | at most 200 particles | one scrolling picture |
| Frame rate | 60 fps while touching or with movement in the last 3 s, else 30 | 30 cap |
| Art download | at most 8 MB | at most 3 MB |

- **Page estimate.** At 0.75×, the whole game's art is about 6.6 million pixels of trimmed pictures: about 2 pages packed tightly, 4 when split by group. The slice fits one page. Count GPU memory twice to allow for decoded image copies the browser may keep (about 152 MiB worst case on High). The research cites Safari's warning at 384 MB of canvas memory on iOS 15 (older versions warned at 224 to 256 MB; Apple publishes no figure). `?stress` reports pages resident.
- **Batching.** The object layer mixes `town`, `civic` and `landmarks`. Staying under 25 calls relies on Phaser batching several textures together, which Phaser's guide says is slow on some mobile devices. `?stress` measures it; the fallback merges groups into fewer pages.
- **Worst case covered:** zoom 0.45, portrait, a dense city at night: about 1,600 ground and 3,000 object sprites. Below 0.45, props and lit overlays hide, leaving about one sprite per tile. Walkers, road vehicles and bubbles hide below 0.40 instead (chapter 4, because the default zoom on a 360-point phone is exactly 0.45), and Metro and MMTS trains and planes stay at every zoom (at most 17 on High and 7 on Low), so `?stress` also runs at 0.40. If Low fails at 0.3, Low raises its minimum zoom to 0.4.
- **Ground:** plain images, culled by chunk. TilemapGPULayer can't be used (orthographic maps only). A SpriteGPULayer ground is an experiment in `?stress`, not the plan: it needs all ground on one single-image page, and changing members rewrites its whole buffer, while roads, zones, lake fill and puddles change often.
- **Choosing Low:** on the very first start, a phone whose `navigator.deviceMemory` is 2 or less (Chromium browsers only) starts on Low, so it never downloads the High pack (chapter 7). A toast suggests Low when, counting only frames drawn in 60 fps mode after the first 5 seconds, more than 25% of 20 seconds' worth of them took longer than 25 ms (chapter 5's rule: High holds 30 fps whenever nothing moves, so an average under 40 fps would catch every phone). Changing quality saves and reloads the page. The setting itself is chapter 5.
- **Stress scene `?stress`:** a full 64×64 dense map, 150 movers, rain and night. It shows fps, ms per frame, sprite count, draw calls, sort time and pages resident. It passes when:
  - Low holds 30 fps on a 2 to 3 GB Android phone (borrowed if possible; buying one needs your OK);
  - High holds 50 fps on the oldest iPhone we support (chapter 7 picks it; ideally a 3 GB model);
  - Safari does not reload in 10 minutes;
  - the phone stays comfortable to hold over 10 minutes.
  Results go in a table in `docs/` for every look step.
- **Unit tests (vitest, in CI):** `artId(tile, neighbours, level, palette, facing)`, the facing picker, the depth key, `dayCurve(t)`, band hysteresis. Also: every id the code can request exists in the manifest, anchors are whole numbers, and every kit in the catalog has an `ASSETS.md` row and a CC0 licence file.

## 9. The first look slice

### Step 0: the spike (1 to 2 sessions)

Before building the pipeline, Claude hand-sets the Blender camera and renders about 10 pictures with one plain script: no recolouring, catalog or atlas.
- 3 grass tiles, a straight road and a crossroad (plus the rotations `?demo` needs), and a neem tree.
- A level-2 Hyderabad home in two palettes, plus the same home in the "soft toy" style for decision 1.
- The home once more with light from the left, to compare shadows.
- A rough Charminar stand-in (plain boxes and four posts) beside level-3 homes, at both heights from style rule 2, so you can pick one.

They load as loose PNGs under step 1's own keys (`grass-0`, `road-5`, `homes`) in a new `preload()`, only behind `?spike` and `?demo`, so the live game keeps step 1's drawings until the slice ships in chapter 9's step 3. Step 1's `bake()` skips keys that exist, but `flat()` and `tall()` write their own anchor into the `origins` map before that check, so the PNGs' anchors are set after `createTextures()` runs, or those two return early for existing keys (chapter 9). You see `?demo` on your phone, give a quick verdict, and make decision 1. Only then do we build the pipeline.

### The slice

1. Ground: 3 grass and dry earth (4).
2. Lane road set (16 pieces from 6 models).
3. Lake water and bank set, corner-based (16 from 6).
4. Trees: neem and coconut palm (2); one boulder pile (1).
5. Level-1 home, kirana and small office, 2 facings and 2 palettes each (12).
6. Level-2 home, 2 facings and 2 palettes (4).
7. **The hero:** your chai stall with steam, marigold awning and pennant, 2 facings (2).
8. Scaffold (1) and pennant (1).
9. Automatic lit and shadow passes (about 30).

That is about 60 base pictures from about 20 models, plus `?dusk`, `?rain` and `?stress`.

**How it fits step 1's rules.** Step 1 zones are bare tiles with no levels or owners. In the slice, a zoned tile shows a level-1 building picked by `variant()`. The level-2 home and the chai stall appear only in `?demo` until chapters 1 and 2 add growth and ownership. Anything without art yet keeps its step-1 picture.

**How we judge it:**
- Side-by-side screenshots of the same `?demo` neighbourhood at the same camera on your phone: step 1 on the left, the slice on the right. Plus one dusk shot and one rain shot.
- Your verdict on three questions: Is it much nicer? Is it still cute? Does it feel like Hyderabad?
- The 0.5×, 0.75× and 1× packs side by side at default and maximum zoom, to fix the High pack.
- The stress test passes.
- If the answer is "not yet", we change palette and light first, which is cheap: up to two rounds. Only then would we rethink the route.

## 10. What we keep and what changes from step 1

| In plain words | Keep | Change |
|---|---|---|
| How the map is laid out | `iso.ts` (`tileToWorld`, `worldToTile`, `tileLine`); `TILE_W` 128, `TILE_H` 64, `ART_SCALE` 2, `MAP_SIZE` 64 | Nothing |
| The pictures | Neighbour masks for roads, `variant()` | New rendered pictures replace `textures.ts` drawing; water uses corner-based pieces |
| Where pictures sit | Depth by diagonal | Per-picture anchors replace `TILE_TALL` and `textureOriginY()`; separate ground, shadow and object layers; trees and rocks become objects |
| Moving around | Pan and pinch code | `MAX_ZOOM` 2 becomes 1.5 (1.0 on Low) |
| Little effects | Cursor, sparkle, puff, clouds, cloud shadows | None |
| The island edge | The diorama slab | A granite-and-earth edge from the palette |
| The panels | Baloo 2, cream cards, plum ink, toasts | Colours generated from `palette.json`; emoji become icons; bigger small text |
| Starting up | | A loading screen with a progress bar |
| Screenshots | The `?demo` neighbourhood | It becomes the standard comparison shot |

## 11. Decisions for the owner

**Decision 1: How realistic should it look?**
- (A) Soft toy: very rounded and simple, like step 1 but shaded.
- (B) Detailed miniature: real details such as water tanks, balconies and shutters, slightly chunky, warm colours.
- (C) Near-realistic: photo textures and muted colours.

*Recommended: B.* It is the middle of "more realistic but still cute". C needs textures the free kits don't have and reads badly when a tile is 31 points wide. The spike renders the same home in A and B, so you choose from pictures, not words.

**Decision 2: May Claude build models by writing Blender scripts?**
Such a script places boxes, arches and domes in code, the same way step 1's art was drawn in code.
- (A) Yes: Claude scripts the custom models and landmarks, and you review the renders.
- (B) No: you learn Blender and shape them by hand, with Claude guiding.
- (C) Claude makes a rough first version and you refine it by hand.

*Recommended: A.* No image generator or AI 3D generator is involved; every shape is plain code you can read, like step 1. A Charminar takes a few evenings (6 to 12 hours) this way, instead of weeks of learning Blender first. You can switch to C for any model you want to shape yourself.

*Decided on 23 December 2026: A.* Claude scripts the models and you review every picture.

## 12. Risks and how we avoid them

| Risk | How we avoid it |
|---|---|
| Kits from different makers look jumbled | One scale, recolour, light and camera; greyscale check; the style rules |
| A non-CC0 model slips in | CC0 only; `ASSETS.md` row and licence file per pack; a CI check; Quaternius left out |
| Blender scripts' licence | GPL headers on `art/scripts/`; pictures stay ours |
| Safari reloads from memory pressure | Page budget, no mipmaps, Low on first start for 2 GB phones, the 10-minute iPhone test |
| Too much art for a hobby pace | Spike first, palette variants, era parts on sockets, one model per level, generic construction, and a lean version 1.0: two palettes, one model for each business except the chai stall, and 3 landmarks |
| The pipeline is too hard for a beginner | Claude writes the scripts; you run one command; acceptance tests catch mistakes |
| Blurry or shimmering art | Pack chosen by side-by-side test, zoom caps, hiding props below 0.45, 2× masters kept |
| Sorting glitches | Centre-based depth key; separate shadow layer; per-car trains; test scenes with a 2×2 building among towers and a Metro deck over a busy road |
| Night breaks batching | Lit overlays on the same page with normal blending; draw calls at night in `?stress` |
| Phone heat and battery | 30 fps when idle; heat check in `?stress` |
| Repository grows heavy | Atlases only in art pull requests, WebP, pinned Blender and seed |
| Cultural missteps | Respect rules, no baked-in text, a Hyderabadi reviewer |
| Phaser 3 advice used for Phaser 4 | Pin 4.2.1 and check the v4 docs (chapter 7) |
| The new look disappoints | The spike before the pipeline; two cheap palette and light rounds |

## Checked facts

| Claim | Result | Source |
|---|---|---|
| KayKit City Builder Bits' free tier is CC0 and uses one 1024×1024 gradient texture | Confirmed: CC0 1.0, one 1024×1024 gradient atlas (can be shrunk to 128×128); don't resell unmodified copies. "Swap the texture to recolour" is our inference, not stated | [KayKit City Builder Bits (itch.io)](https://kaylousberg.itch.io/city-builder-bits) |
| Kenney's city kits and Car Kit are CC0 | Confirmed for City Kit Roads, City Kit Suburban and Car Kit (CC0 1.0); Commercial and Industrial not checked one by one, so check their bundled License.txt | [Car Kit (itch.io)](https://kenney-assets.itch.io/car-kit), [City Kit Roads (itch.io)](https://kenney-assets.itch.io/city-kit-roads), [City Kit Suburban (itch.io)](https://kenney-assets.itch.io/city-kit-suburban), [Kenney support (licence statement)](https://kenney.nl/support) |
| Quaternius packs are CC0 | Corrected: no longer CC0. They are now under the Quaternius Asset License v1.0, whose section 3(a) forbids redistributing the assets in any form (finished games may include them). Committing them to a public repository would count, so they are left out | [Quaternius Asset License](https://quaternius.com/license.html) |
| Camera (60°, 0°, 45°) gives 2:1 diamonds, 90.51 px per unit, 78.4 px per vertical unit | Confirmed by derivation against `src/config.ts` | Local check |
| Blender is free, its renders are ours, it runs headless | Corrected: scripts using its API must be GPL if published; headless command not checked online | [Blender FAQ](https://www.blender.org/support/faq/), [Blender manual: GPL](https://docs.blender.org/manual/en/2.90/getting_started/about/license.html) |
| Cycles shadow catcher and holdout work as described | Confirmed (25 December 2026): the Blender manual describes the Shadow Catcher option and a separate Shadow Catcher pass; the spike still tests our exact setup | [Blender manual: object visibility](https://docs.blender.org/manual/en/4.5/render/cycles/object_settings/object_data.html), [iRendering tutorial](https://irendering.net/blender-cycles-shadow-catcher-holdout-compositing/) |
| AgX default shifts colours; Standard keeps them | Confirmed (25 December 2026): AgX became the default in Blender 4.0 and pulls bright colours towards white; Standard adds no extra conversion | [Blender 4.0 colour management notes](https://wiki.blender.org/release_notes/4.0/color_management/), [Blender 4.0 manual: colour management](https://docs.blender.org/manual/en/4.0/render/color_management.html) |
| free-tex-packer-core is MIT with Phaser exporters | Confirmed: MIT, with Phaser3, PhaserHash and PhaserArray exporters; `allowRotation` defaults to true and must be set to false. sharp is Apache-2.0; its libvips binaries are not checked (build-time only) | [free-tex-packer-core README](https://unpkg.com/free-tex-packer-core/README.md), [free-tex-packer-core package.json](https://unpkg.com/free-tex-packer-core/package.json), [sharp package.json](https://unpkg.com/sharp/package.json) |
| Phaser 4 atlases anchor trimmed frames on the untrimmed size | Confirmed from the 4.2.1 source: size and origin use the untrimmed size; the renderer's trim offset is still tested visually | [Frame.js](https://unpkg.com/phaser@4.2.1/src/textures/Frame.js), [Size.js](https://unpkg.com/phaser@4.2.1/src/gameobjects/components/Size.js), [Origin.js](https://unpkg.com/phaser@4.2.1/src/gameobjects/components/Origin.js) |
| A camera ColorMatrix filter can do day and night | Corrected: exists, but `night()` is a "night vision" tone and each filter costs a framebuffer; we use tint | [Filters.ColorMatrix](https://phaser.io/oss/docs/api-documentation/class/filters-colormatrix), [ColorMatrix.js](https://unpkg.com/phaser@4.2.1/src/display/ColorMatrix.js) |
| Dynamic lighting breaks batching | Confirmed | [Rendering Concepts](https://unpkg.com/phaser@4.2.1/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md), [lighting news](https://phaser.io/news/2026/05/phaser-4-dynamic-lighting) |
| SpriteGPULayer: one draw call, one single-image texture, costly updates, WebGL only | Confirmed | [SpriteGPULayer docs](https://phaser.io/oss/docs/api-documentation/class/gameobjects-spritegpulayer) |
| Phaser 4 mipmaps work on WebGL2 atlases | Corrected: Phaser uses original WebGL (WebGL2 only a future possibility); `mipmapFilter` defaults to off because mipmaps don't work well with atlases and add 33% memory; dropped | [Rendering Concepts](https://unpkg.com/phaser@4.2.1/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md), [Config.js](https://unpkg.com/phaser@4.2.1/src/core/Config.js) |
| Sprites have multiply tint; tint keeps batching | Corrected: multiply is the default tint mode; batching claim not confirmed; blend changes split batches | [Tint.js](https://unpkg.com/phaser@4.2.1/src/gameobjects/components/Tint.js) |
| 2048×2048 textures are safe everywhere | Confirmed (25 December 2026): web3dsurvey shows WebGL 2 reports of 4096 or more on 100% of devices; still query `MAX_TEXTURE_SIZE` at run time (https://web3dsurvey.com/webgl2/parameters/MAX_TEXTURE_SIZE) | [Rendering Concepts](https://unpkg.com/phaser@4.2.1/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md) |
| A 2048² RGBA page is 16 MiB | Confirmed | [Rendering Concepts](https://unpkg.com/phaser@4.2.1/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md) |
| iOS Safari reloads texture-heavy pages, with no published limit | Confirmed (a user bug report, not Apple policy) | [WebKit bug 300782](https://bugs.webkit.org/show_bug.cgi?id=300782) |
| `navigator.deviceMemory` is Chromium-only | Confirmed (25 December 2026): MDN calls it non-standard with limited availability (Chromium browsers); written as "2 or less" | [MDN: deviceMemory](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory) |
| Pocket City 1 used Phaser; SimCity 4 used pre-rendered sprites | Corrected: Pocket City 1 used Phaser (developer's own post); Pocket City 2 moved to Unity; SimCity 4's buildings and props are pre-rendered, but its landscape, vehicles, roads and rail are real-time 3D | [Developer post (html5gamedevs)](https://www.html5gamedevs.com/topic/33199-wipphaser-pocket-city-a-mobile-city-building-game), [TouchArcade interview on Pocket City 2](https://toucharcade.com/2023/04/11/pocket-city-2-mobile-interview-price-legend-of-zelda-city-builder-game-future-codebrew-games/), [Wikipedia: SimCity 4](https://en.wikipedia.org/wiki/SimCity_4) |
| Pocket City (first game) was made with Phaser, like ours | Confirmed: the developer said in 2017 he had used Phaser for a year and a half; the sequel uses Unity | [Developer post (html5gamedevs)](https://www.html5gamedevs.com/topic/33199-wipphaser-pocket-city-a-mobile-city-building-game), [TouchArcade interview on Pocket City 2](https://toucharcade.com/2023/04/11/pocket-city-2-mobile-interview-price-legend-of-zelda-city-builder-game-future-codebrew-games/) |
| Parkitect and Dorfromantik palette techniques | Still not confirmed (searched 25 December 2026): Dorfromantik's team describes mood boards and naive-art shapes, but no source on Parkitect's palette technique; cited for mood only | [80.lv on Dorfromantik](https://80.lv/articles/how-dorfromantik-expands-its-cozy-world-through-minimalist-design) |
| Baloo 2 is OFL; Baloo Tammudu 2 covers Telugu | Confirmed | [Baloo2 on GitHub](https://github.com/EkType/Baloo2), [Fontsource](https://fontsource.org/fonts/baloo-tammudu-2/about) |
| Kenney has CC0 UI icons | Confirmed: Game Icons (105 icons, vector sources), Game Icons Expansion and Board Game Icons are CC0 (from search summaries; direct fetches blocked). Coverage of our exact icons not checked | [Kenney Game Icons](https://www.kenney.nl/assets/game-icons), [Kenney Game Icons Expansion](https://www.kenney.nl/assets/game-icons-expansion), [Kenney Board Game Icons (itch.io)](https://kenney-assets.itch.io/board-game-icons), [Game Icons on OpenGameArt](https://opengameart.org/content/game-icons) |
| Charminar: 20 m square, arch per side, four fluted minarets, clocks from 1889; Osman-era stone colours | Corrected: Charminar and Qutb Shahi tiles confirmed; Arts College is granite but "pink" not confirmed; High Court not checked | [Charminar](https://en.wikipedia.org/wiki/Charminar), [Architecture of Hyderabad](https://en.wikipedia.org/wiki/Architecture_of_Hyderabad), [Telangana Today](https://telanganatoday.com/tomb-of-muhammed-qutb-shah-adorned-with-green-glazed-tiles-after-centuries), [Deccan Chronicle](https://www.pressreader.com/india/deccan-chronicle/20170329/282179355919512) |
| Hyderabad Metro is fully elevated with 3-car trains | Confirmed | [Hyderabad Metro](https://en.wikipedia.org/wiki/Hyderabad_Metro), [L&T Metro Rail](https://www.ltmetro.com/?p=7) |
| Phaser 4.3.0 came out 10 December 2026 | Confirmed by the official release page. The World3D 3D feature comes only from secondary coverage; the release also has a breaking change (WebGL Graphics and Shape objects now drawn with signed distance fields) | [Phaser v4.3.0 GitHub release](https://github.com/phaserjs/phaser/releases/tag/v4.3.0), [newreleases.io: npm phaser 4.3.0](https://newreleases.io/project/npm/phaser/release/4.3.0), [Secondary coverage: Phaser 4.3 World3D](https://app.cinevva.com/news/2026-12-12-phaser-4-3-world3d) |

## Review notes

- Added a one-evening spike before the pipeline, and recounted the slice with facings and passes included.
- Shadows became a separate pass in their own layer, and the canvas grows to fit overhangs. This fixes clipping and shadows painting over neighbours.
- Lit windows now use normal blending on the building's own page, and day and night use per-sprite tint instead of a camera filter, so night keeps batching and glows.
- Mipmaps were dropped. The budget was rebuilt from page estimates, with a 0.75× pack for High and 0.5× for Low, both to be confirmed in the slice.
- Missing art was added: MMTS rail, underground Metro entrances, trams, era buildings, owned Metro and airport visuals, the company tower, and a pennant so ownership doesn't rely on colour alone.
- Fixed depth sorting for 2×2 buildings and the Metro deck, added object culling, a battery rule, named test devices and unit tests.
- Quaternius was removed (its licence changed), GPL headers were added for Blender scripts, and committed WebP atlases were planned.
- Added whole-game hours (about 200 to 400), corner-based shores, a see-through rule, photo mode and seasons.
- Updated on 24 December 2026 to match chapters 2, 7 and 8: atlases get hashed file names and phones with 2 GB of memory or less start on Low (chapter 7), chapter 8's landmark-height proposal is noted under style rule 2 for the art test, and the picture list gains the highway, ring road, flyover, the missing services, express buses, depots, the auto stand, the wetland park, lake promenade pieces, chapter 8's small heritage pieces and its festival decorations (about 580 pictures and roughly 230 to 520 hours in all).
- Brought in line with the owner's lean version 1.0 (decided 24 December 2026): on 25 December 2026, version 1.0 got two palettes (48 zoned-building pictures instead of 72, and about 175 pictures instead of 200 for the first full version), three models for the chai stall, one model with add-on props for each other business, and 3 landmarks. The third palette and the other businesses' second and third models are kept, marked as coming after 1.0.

## Sources

Research notes:
- [../../research/topics/art-characters-and-crowds.md](../../research/topics/art-characters-and-crowds.md)
- [../../research/topics/engine-and-open-source.md](../../research/topics/engine-and-open-source.md)
- [../../research/topics/hyderabad.md](../../research/topics/hyderabad.md)
- [../../research/topics/transport.md](../../research/topics/transport.md)
- [../../research/topics/simulation.md](../../research/topics/simulation.md)
- [../../research/games/pocket-city-2.md](../../research/games/pocket-city-2.md)
- [../../research/games/parkitect.md](../../research/games/parkitect.md)
- [../../research/games/cozy-builders.md](../../research/games/cozy-builders.md)
- [../../research/games/two-point-hospital-and-museum.md](../../research/games/two-point-hospital-and-museum.md)
- [../../decisions.md](../../decisions.md)

Project code read: `src/render/iso.ts`, `src/render/textures.ts`, `src/config.ts`, `src/scenes/CityScene.ts`, `src/main.ts`, `src/style.css`.

External:
- [KayKit City Builder Bits](https://kaylousberg.itch.io/city-builder-bits); [Kenney City Kit Roads](https://www.kenney.nl/assets/city-kit-roads); [Kenney Car Kit](https://kenney-assets.itch.io/car-kit); [Quaternius licence](https://quaternius.com/license.html)
- [Blender FAQ](https://www.blender.org/support/faq/); [Blender manual: GPL](https://docs.blender.org/manual/en/2.90/getting_started/about/license.html)
- [free-tex-packer-core README](https://unpkg.com/free-tex-packer-core/README.md)
- [Phaser 4 Rendering Concepts](https://unpkg.com/phaser@4.2.1/docs/Phaser%204%20Rendering%20Concepts/Phaser%204%20Rendering%20Concepts.md); [SpriteGPULayer](https://phaser.io/oss/docs/api-documentation/class/gameobjects-spritegpulayer); [Filters.ColorMatrix](https://phaser.io/oss/docs/api-documentation/class/filters-colormatrix); [Tint.js](https://unpkg.com/phaser@4.2.1/src/gameobjects/components/Tint.js); [Frame.js](https://unpkg.com/phaser@4.2.1/src/textures/Frame.js)
- [WebKit bug 300782](https://bugs.webkit.org/show_bug.cgi?id=300782)
- [Charminar](https://en.wikipedia.org/wiki/Charminar); [Hyderabad Metro](https://en.wikipedia.org/wiki/Hyderabad_Metro)
- [Baloo2](https://github.com/EkType/Baloo2); [Baloo Tammudu 2](https://fontsource.org/fonts/baloo-tammudu-2/about)
