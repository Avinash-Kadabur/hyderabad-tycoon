# Step 0 results (version 0.1.1)

Fill in one row per try. Use a published or preview build, never `npm run dev` (numbers from the development server mean nothing).
The cheap Android runs on Low, the oldest iPhone on High. Pixel ratio is how sharply the phone draws (shown in `?perf`).
`?perf` has a **Copy results** button: paste its text under the table or send it on WhatsApp.

Add `?perf` to any address below to see the numbers. Add `?quality=low` or `?quality=high` to force a quality.
Base address: the published page, for example `https://avinash-kadabur.github.io/hyderabad-tycoon/`.

## Save on leaving (`?saveprobe&perf`)

Open the page, wait 10 seconds, then leave it one way: switch apps, lock the phone, or swipe the app away. Reopen the same address and read "seconds lost". Pass: at most 2 s, 10 tries out of 10 for each way of leaving. The page keeps the last 10 results.

| Device | Browser | Build | Quality | Pixel ratio | Date | How I left | Seconds lost (10 tries) |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## Sound (`?soundprobe&perf`)

Tap once and use "Play test sound". Check: plays from the first tap; the silent switch works both ways (iPhone); sound comes back after a call or Siri (tap once); the 24 kHz rate is granted (shown on the panel).

| Device | Browser | Build | Quality | Pixel ratio | Date | First tap plays | Back after call | Silent switch | Rate granted |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

## Memory probe (`?memprobe&perf`)

Leave it running for 10 minutes. Pass: the tab is never killed (Android) or Safari never reloads (iPhone). On the iPhone also do a run at twice the pages and record the headroom.

| Device | Browser | Build | Quality | Pixel ratio | Date | Pages | Survived 10 min | JS heap | Notes |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

## `?demo`: 60 s of panning and pinching (`?demo&perf`)

Targets: Low (cheap Android) median ≤ 33 ms, slowest 5% ≤ 50 ms, pixel ratio 1.5. High (iPhone) median ≤ 20 ms, slowest 5% ≤ 33 ms, pixel ratio 2. Also look for shimmer when panning at the farthest zoom.

| Device | Browser | Build | Quality | Pixel ratio | Date | Median ms | Slowest 5% ms | Refresh Hz | Shimmer? |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

## Early `?stress` (`?stress&perf`)

Low's cap is 50 movers (150 for information), High's is 150. Record sort time and draw calls.

| Device | Browser | Build | Quality | Pixel ratio | Date | Movers | Median ms | Slowest 5% ms | Sort ms | Draw calls |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |

## Comfort after 10 minutes of `?stress`

| Device | Browser | Build | Quality | Pixel ratio | Date | Comfortable to hold? | Notes |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## Frame pacing (`?demo&perf`)

Read the refresh rate and how even the frames are (median against slowest 5%). Step 3 picks the frame rates from this.

| Device | Browser | Build | Quality | Pixel ratio | Date | Refresh Hz | Median ms | Slowest 5% ms | Even? |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

## Tap the link to the first frame

Time it from tapping the link to the first picture, on Wi-Fi and on mobile data (page: the base address, no flags).

| Device | Browser | Build | Quality | Pixel ratio | Date | Wi-Fi (s) | Mobile data (s) |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## Art risk: the auto, the walker, the quick Charminar (`?spike`)

Record the hours each picture took, for step 3's re-estimate.

| Device | Browser | Build | Quality | Pixel ratio | Date | Looks right on the phone? | Hours: auto | Hours: walker | Hours: Charminar |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

## The look (`?spike` and `?demo`)

Three questions: is it much nicer, is it still cute, does it feel like Hyderabad?

| Device | Browser | Build | Quality | Pixel ratio | Date | Nicer? | Cute? | Hyderabad? |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
