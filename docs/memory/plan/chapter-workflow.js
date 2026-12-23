export const meta = {
  name: 'game-plan-part-1',
  description: 'Write, review, fact-check and finalise plan chapters 1 (gameplay and goals) and 3 (the look)',
  phases: [
    { title: 'Draft', detail: 'one writer per chapter' },
    { title: 'Review', detail: 'owner advocate, buildability critic and fact-checker per chapter' },
    { title: 'Revise', detail: 'one final rewrite per chapter' },
  ],
}

const R = args.repo
const DATE = args.date
const G = `${R}/docs/memory/research`

const CONTEXT = `You're helping plan a hobby game: a cute isometric city-builder and tycoon set in Hyderabad, India, played in a phone's web browser (Android and iPhone apps may come later). The owner is new to game development and builds it together with Claude.

Step 1 is already live: an isometric map with roads, three zone types (homes, shops, IT offices), money in rupees and bulldozing. It's built with Phaser 4.2.1, TypeScript and Vite; all its art is simple shapes drawn in code at start-up, and GitHub Actions publishes it to GitHub Pages. The owner found it "very simple" and "not nice" and wants it more realistic and nicer, while staying cute and fun.

A local copy of the game's repository is at ${R}. Read these first:
- ${R}/docs/memory/decisions.md: the owner's decisions. Treat them as requirements, not suggestions.
- ${R}/docs/memory/README.md: where the project stands.
- ${G}/README.md: the index of the research notes and the 8 biggest lessons.

The research notes were written by AI research agents from public web sources in December 2026 and have NOT been fact-checked: ${G}/games/*.md (24 games) and ${G}/topics/*.md (9 topics). Game notes have these sections: Summary, At a glance, Reception, Core loop and progression, Economy and simulation, Characters and agents, Art and visuals, UI, UX and controls, Audio, How it was made, Standout techniques, Pitfalls to avoid, Lessons for our game, Confidence and gaps, Sources. Topic notes have: Summary, Key findings, Options compared, Recommendations for our game, Pitfalls, Resources, Confidence and gaps. The notes are long (25 to 65 KB each), so when you need only some sections, find the "## " headings with Grep and Read just those line ranges.

The plan has 9 chapters, and this work is about one of them. So you know what belongs elsewhere:
1. Gameplay and goals: the fantasy, core loops, progression, goals, sessions, and how the 21 features fit.
2. Simulation and money: number maps, demand, services, power and water, traffic, the two wallets in numbers, costs, loans, balance.
3. The look: art direction, the art pipeline, buildings, landmarks, terrain, effects, day and night, the UI's look, the art's performance budget.
4. Characters: citizens, the advisor, thought bubbles, vehicles and crowds.
5. Controls and onboarding: touch controls, the building flow, undo, overlays, the tutorial, saving.
6. Sound: effects and music.
7. Engine and tech: Phaser 4 structure, the simulation tick, workers, saves, testing, performance, app stores later.
8. The Hyderabad layer: eras, landmarks, monsoon and lakes, festivals, language, sensitivities.
9. How to build it step by step: the roadmap of playable steps.
When something belongs to another chapter, give it one line and name that chapter.

The owner's fixed rules:
- The player is both the mayor (city budget, taxes, services) and a business owner who gets rich (owns cafés, malls, hotels, Metro lines, an airport stake and more).
- The 21 accepted features and the rules in decisions.md. No ads, no pay-to-progress, no energy meters, no premium currency. Small timers are fine, but there is never a way to pay to skip them. No multiplayer for now.
- Free tools and free assets only (CC0 or similarly permissive licences). No AI-generated art.
- Phone first: one finger, big buttons, and it must run smoothly on a cheap Android phone and on an iPhone in Safari.
- Every build step must be playable.
- Respect for Hyderabad: never harm or demolish religious sites in the game; use neutral wording about history (for example 1948 and 2014); real public landmarks are fine; real companies and brands get made-up names.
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
    key: 'gameplay',
    num: 1,
    title: 'Gameplay and goals',
    brief: `Chapter 1: Gameplay and goals. Answer these concretely:
1. The fantasy in one short paragraph: who you are, what you do, why it's fun, and what makes it feel like Hyderabad.
2. The two roles and how they connect. The mayor runs the city treasury (taxes, upkeep, services, loans). The business owner builds a personal fortune (owns businesses and stakes). Show how money moves between them (for example business tax, a mayor's salary that rises with happiness, investing your fortune in public projects, loans) and how the two roles help each other. Keep it cute and fair: no corruption or bribery mechanics. Exact formulas belong to chapter 2; give the shape and a few example numbers.
3. The core loops: what you do in one minute, in a 5 to 10 minute phone session, and over a week of play. Include a "first 10 minutes" walk-through, step by step (what the player sees, taps and feels), and a "first hour" outline.
4. Progression: net-worth milestones from lakhs to crores that unlock businesses and transport (the starting ladder is ₹1 lakh tea stall, ₹10 lakh restaurant, ₹50 lakh hotel, ₹1 crore mall, ₹5 crore tram or bus company, ₹10 crore Metro, ₹50 crore airport stake, ₹100 crore landmarks; improve it if the research supports something better), city population tiers, homes that upgrade when their needs are met (feature 4), and how the eras (feature 10: 1591 to today) fit together with a modern tycoon. Propose exactly how eras work in play.
5. Goals: how the goal system works (feature 6), 15 to 20 concrete example goals across the whole progression, the "what needs fixing" card (feature 7), and rewards.
6. Timers and pacing: the allowed small timers (builds that take a few seconds, monthly payouts, festival seasons), earnings while you're away, game-speed controls, and how to avoid both grind and boredom. Never a way to pay to skip.
7. Failure and difficulty: what happens when money runs out or people are unhappy, a gentle default with an optional harder challenge (feature 20), and free-build mode (feature 18) as a separate kind of city.
8. A table of all 21 accepted features: feature, when and where it appears in play, and why it matters to the loop.
9. What we keep and what changes from step 1 (read src/sim/city.ts, src/sim/format.ts, src/config.ts and docs/GAME_DESIGN.md).
10. At most two decisions for the owner, each with options, a recommended default and why.
11. Risks and how we avoid them.`,
    read: `Read in full: ${G}/topics/money-design.md and ${R}/docs/GAME_DESIGN.md.
Read the Summary, Key findings and Recommendations for our game sections of: ${G}/topics/talks-player-trends-and-process.md, ${G}/topics/transport.md, ${G}/topics/extras.md, ${G}/topics/hyderabad.md and ${G}/topics/simulation.md.
Read the Summary, Core loop and progression, Economy and simulation, Standout techniques, Pitfalls to avoid and Lessons for our game sections of these game notes in ${G}/games/: pocket-city-2.md, theotown.md, mobile-city-builders.md, idle-miner-tycoon-and-adventure-capitalist.md, anno-117.md, citystate-metropolis.md, tropico-6.md, two-point-hospital-and-museum.md, cozy-builders.md.
Code: ${R}/src/sim/city.ts, ${R}/src/sim/format.ts, ${R}/src/config.ts, and skim ${R}/src/ui/hud.ts.`,
    factFocus: `Typical claims to check for this chapter: facts about other games used as precedent (for example how a game handles offline earnings, cost growth, goals or needs-based upgrades), numbers quoted from sources, Hyderabad facts the progression relies on (dates of eras and landmarks, monsoon months, festival months), and any platform rule the design leans on.`,
  },
  {
    key: 'look',
    num: 3,
    title: 'The look',
    brief: `Chapter 3: The look. The owner's main complaint about step 1 is how it looks: simple shapes drawn in code. They want it more realistic and nicer while staying cute. Answer these concretely:
1. The target look in plain words: describe a finished screen (for example a busy neighbourhood at dusk during the monsoon), the style (how realistic versus toy-like, proportions, outlines or none, shadows, lighting, palette), and 3 to 5 games to use for mood only (we never copy their art).
2. The art route. Compare: (a) rendering free CC0 3D models (kits such as KayKit, Kenney and Quaternius) into isometric pictures with Blender, then drawing those pictures in Phaser; (b) real-time 3D (for example Three.js); (c) hand-drawn 2D or pixel art; (d) better art drawn in code. Recommend one, judged on looks, effort for a beginner working with Claude, phone performance, cost, consistency and licences.
3. The art pipeline for the recommended route, step by step: free tools; a Blender scene template (camera angle and projection that match our 2:1 isometric tiles, so check the maths against src/render/iso.ts and src/config.ts: TILE_W 128, TILE_H 64, TILE_TALL 64); lighting and baked shadows; render sizes for phone screens, zoom levels and high-density displays; recolouring to one palette; variants and rotations; packing pictures into texture atlases (one big image holding many small pictures); naming; and loading into Phaser 4. Include how much work it is: how many pictures a first nice-looking version needs and roughly how long each takes.
4. What gets drawn: terrain and water (the Musi river, lakes, Deccan boulders), roads and junctions, zoned buildings with upgrade levels (homes 1 to 5, shops, offices, factories), the businesses the player owns (tea stall, café, restaurant, hotel, mall), services, transport (Metro on pillars and its stations, trams, buses, autos, the airport), parks and trees, landmarks (built from simple shapes in Blender, never AI art), and construction stages for the short build timers.
5. Life and effects: small animations (steam from tea, flags, fountains, traffic), day and night with glowing windows, monsoon rain and puddles, festival decorations, and how "the city looks nicer the better you run it" (feature 17) shows on screen.
6. Hyderabad character in the art: architectural details by era and area (the Old City, Nizam-era buildings, the modern IT district), colours, shop signs with made-up names, trees and plants. Avoid stereotypes and follow the respect rules.
7. The UI's look: how the HTML toolbar and panels match the art (palette, rounded shapes, icons), readable on small phones, overlays that don't rely on colour alone. (Controls themselves belong to chapter 5.)
8. The performance budget for art on a cheap Android phone and on iPhone Safari: texture sizes, number of atlases, memory, how many sprites on screen, draw calls, and a low-quality setting for weak phones.
9. The first "look slice": the smallest set of art that makes the game look much nicer, to prove the route before making everything (a handful of hero pictures), and how we'll judge it (a side-by-side screenshot with step 1, and the owner's verdict).
10. What we keep and what changes from step 1 (read src/render/iso.ts, src/render/textures.ts, src/config.ts, src/scenes/CityScene.ts and src/style.css).
11. At most two decisions for the owner, each with options, a recommended default and why.
12. Risks and how we avoid them.`,
    read: `Read in full: ${G}/topics/art-characters-and-crowds.md and ${G}/topics/engine-and-open-source.md.
Read the Summary, Key findings and Recommendations for our game sections of: ${G}/topics/extras.md, ${G}/topics/hyderabad.md and ${G}/topics/controls-app-stores-and-sound.md.
Read the Summary, Art and visuals, How it was made, Standout techniques, Pitfalls to avoid and Lessons for our game sections of these game notes in ${G}/games/: pocket-city-2.md, theotown.md, two-point-hospital-and-museum.md, parkitect.md, cozy-builders.md, mobile-city-builders.md, manor-lords.md, anno-117.md, cities-skylines-2.md.
Code: ${R}/src/config.ts, ${R}/src/render/iso.ts, ${R}/src/render/textures.ts, ${R}/src/scenes/CityScene.ts, ${R}/src/style.css, and skim ${R}/src/ui/hud.ts.`,
    factFocus: `Typical claims to check for this chapter: the licences of the free 3D kits (KayKit, Kenney, Quaternius and any others named), Phaser 4 features the chapter relies on (filters, lighting, texture atlases, any GPU sprite layers, snapshot), Blender camera settings for 2:1 isometric renders, phone browser limits (WebGL texture sizes, iPhone Safari memory), free texture-packing tools and their licences, and facts about the reference games.`,
  },
]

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

function draftPrompt(ch) {
  return `${CONTEXT}

${STYLE}

YOUR TASK: write the first draft of ${ch.title} (chapter ${ch.num} of 9).

${ch.brief}

What to read:
${ch.read}

Work from the research notes, the owner's decisions and the code. Don't do web research: a separate fact-checker will verify the facts you rely on. The notes aren't fact-checked, so whenever a fact matters (licences, engine features, phone limits, numbers, facts about other games or about Hyderabad), list it in "claims" so it gets checked, and mark how important it is.

Start the chapter with "# Chapter ${ch.num}: ${ch.title}". Return the whole chapter in "markdown", the 10 to 25 load-bearing facts to check in "claims", the owner decisions in "owner_decisions" (at most two), and anything you couldn't settle in "open_questions".`
}

function ownerCriticPrompt(ch, d) {
  return `${CONTEXT}

YOUR TASK: review a draft of ${ch.title} (chapter ${ch.num} of 9) as the owner's advocate. Read ${R}/docs/memory/decisions.md first.

What the chapter was asked to cover:
${ch.brief}

Check, and be specific:
- Does it deliver what the owner asked for? In particular: both roles (the mayor, and a business owner who gets rich), building what they want (roads, Metro lines elevated and underground, trams, buses, suburban trains, the airport, cafés, malls, hotels, parks and the rest of the build list), all 21 features in the right place, and a look that is clearly nicer and more realistic than step 1 while staying cute.
- Does anything break the rules: ads, pay-to-progress, energy meters, premium currency, paying to skip timers, multiplayer, paid tools or assets, AI-generated art, harming religious sites, non-neutral history wording, real brand names, or copying another game's names, characters, art, music or maps?
- Would a beginner understand it? Flag unexplained jargon, walls of text, vague advice where a concrete example is needed, more than two decisions left to the owner, and any decision without a recommended default.
- Is it fun, and does it feel like Hyderabad rather than generic?
- Does it stay inside its chapter and point to the other chapters correctly?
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

Read the code in ${R}/src/ to see what exists. Check, and be specific:
- Technical mistakes: features Phaser 4 or browsers don't have, wrong maths (for example the isometric camera or tile sizes), wrong assumptions about phones.
- Performance and memory: texture sizes and counts, sprites on screen, simulation cost, battery, iPhone Safari's memory limits and storage rules.
- Effort and scope: is the amount of art, content and systems realistic for a hobby project? Is anything far bigger than it looks? What should be cut, simplified or moved later?
- Order and risk: is the riskiest thing tested early with something small? Is every step playable?
- Testability: can the rules be unit-tested apart from Phaser, as step 1 does?
- Anything a builder would need that is missing.
You may use at most 8 web searches or page fetches in total, and only to settle a technical doubt (for example whether a Phaser 4 feature exists). Quote or name the section for each issue and give a concrete fix. Put strengths the rewrite must keep in "keep". Don't rewrite the chapter.

THE DRAFT:
<draft>
${d.markdown}
</draft>`
}

function factsPrompt(ch, d) {
  const claims = (d.claims || [])
    .map((c, i) => `${i + 1}. [${c.importance}] ${c.claim}${c.where_from ? ` (from: ${c.where_from})` : ''}`)
    .join('\n')
  return `${CONTEXT}

YOUR TASK: fact-check a draft of ${ch.title} (chapter ${ch.num} of 9) against official and primary sources on the web.

The writer listed these claims to check:
${claims || '(none listed)'}

${ch.factFocus}

Also skim the draft below for any other load-bearing factual statement the writer didn't list, and check the most important ones.

Rules:
- HARD LIMIT: at most 30 web calls in total (searches plus page fetches). Check high-importance claims first; if you run out, mark the rest "unverified".
- Prefer official and primary sources: licence pages and files, official documentation, API references and release notes, official game sites and developer posts, standards bodies, government or weather-office pages. Use general references such as Wikipedia only when nothing better exists, and say so.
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
  return `${CONTEXT}

${STYLE}

YOUR TASK: write the final version of ${ch.title} (chapter ${ch.num} of 9), using the draft, two reviews and a fact-check.

What the chapter was asked to cover:
${ch.brief}

How to revise:
- Fix every "must_fix" issue. Fix "should_fix" issues unless you have a good reason not to; list any you skip, with the reason, in "not_fixed". Use "nice_to_have" items when they're cheap. Keep the strengths listed under "keep".
- Correct every claim the fact-check marked "wrong" or "partly_true". For "unverified" claims, drop them when the plan doesn't need them, or keep them and mark them "(not confirmed yet)" in the text.
- You may read the files in ${R} again if you need to. No web research.
- Keep at most two decisions for the owner, each with options, a recommended default and the reason.
- Start with "# Chapter ${ch.num}: ${ch.title}", then this line: "> Part of the game plan, chapter ${ch.num} of 9. Written ${DATE} by AI agents from the research notes, then reviewed by two critics and fact-checked against official sources. Status: draft for the owner to review."
- End with these sections:
  - "## Checked facts": a table with the columns Claim, Result and Source. Results are Confirmed, Corrected (say what changed) or Not confirmed yet. Use the fact-check's URLs as Markdown links.
  - "## Review notes": 3 to 8 bullets on what changed after review.
  - "## Sources": the research notes used, as relative links such as ../../research/games/pocket-city-2.md (this file will live in docs/memory/plan/chapters/), and the external sources the text relies on.
Return the whole chapter in "markdown", plus "owner_decisions", "change_log" and "not_fixed".

THE DRAFT:
<draft>
${d.markdown}
</draft>

THE OWNER'S-ADVOCATE REVIEW:
${review(rv.owner)}

THE BUILDABILITY REVIEW:
${review(rv.build)}

THE FACT-CHECK:
${facts}`
}

phase('Draft')
const out = await pipeline(
  CHAPTERS,
  (ch) => agent(draftPrompt(ch), { label: `draft:${ch.key}`, phase: 'Draft', schema: DRAFT_SCHEMA, effort: 'high' }),
  async (d, ch) => {
    if (!d || !d.markdown) throw new Error(`draft failed for ${ch.key}`)
    log(`${ch.title}: draft ready (${d.markdown.length} characters, ${(d.claims || []).length} claims to check); reviewing`)
    const [owner, build, facts] = await parallel([
      () => agent(ownerCriticPrompt(ch, d), { label: `critic-owner:${ch.key}`, phase: 'Review', schema: CRITIQUE_SCHEMA, effort: 'high' }),
      () => agent(buildCriticPrompt(ch, d), { label: `critic-build:${ch.key}`, phase: 'Review', schema: CRITIQUE_SCHEMA, effort: 'high' }),
      () => agent(factsPrompt(ch, d), { label: `facts:${ch.key}`, phase: 'Review', schema: FACTS_SCHEMA, effort: 'high' }),
    ])
    log(`${ch.title}: reviews in (owner ${owner ? owner.verdict : 'failed'}, build ${build ? build.verdict : 'failed'}, facts ${facts ? (facts.results || []).length + ' checked' : 'failed'}); rewriting`)
    return { d, owner, build, facts }
  },
  async (rv, ch) => {
    const fin = await agent(revisePrompt(ch, rv.d, rv), { label: `revise:${ch.key}`, phase: 'Revise', schema: FINAL_SCHEMA, effort: 'high' })
    if (!fin || !fin.markdown) throw new Error(`revise failed for ${ch.key}`)
    log(`${ch.title}: final chapter ready (${fin.markdown.length} characters)`)
    return {
      num: ch.num,
      key: ch.key,
      title: ch.title,
      final: fin,
      draft_claims: rv.d.claims,
      draft_decisions: rv.d.owner_decisions,
      owner_review: rv.owner,
      build_review: rv.build,
      facts: rv.facts,
    }
  },
)
const done = out.filter(Boolean)
const failed = CHAPTERS.filter((c, i) => !out[i]).map((c) => c.key)
log(`${done.length} of ${CHAPTERS.length} chapters finished${failed.length ? '; failed: ' + failed.join(', ') : ''}`)
return { chapters: done, failed }
