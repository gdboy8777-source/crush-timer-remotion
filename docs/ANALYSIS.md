# Reverse-engineering report — "What If You Could See How Long Someone Has a Crush on You"

Source: 1920×1080 · 30 fps · 13:44 (823.9 s) · VP9 + Opus, plus a Bengali `.srt` (380 rolling cues).
Everything below was derived from frame sampling (1 frame / 6 s, kept locally – the original frames are not redistributed) and the SRT, then rebuilt procedurally in Remotion (`docs/sheets/recreation_*.jpg`).

## 1. Format & narrative structure
Second-person "what if" story-explainer: narrator addresses **"you"**, interleaves a romance plot with real-sounding psychology citations (lower-left source tag).
| Act | Time | Environment(s) | Beat |
|---|---|---|---|
| 1 | 0:00–1:36 | Cafeteria | Cold open: golden lights + stopwatches over heads. Title card `WHAT IF YOU COULD SEE WHO FINDS YOU ATTRACTIVE…` at 0:51 |
| 2 | 1:36–2:18 | 310 bus (dusk → night/snow), winter showcase memory | Tess falls asleep on your shoulder — the 3y 2m 11d timer explained |
| 3 | 2:18–7:48 | Hallway, library, lecture hall, notebook, phone, bonfire, cafe, booth | The "experiments": library chair ×15 days, guitar case, rule "one change at a time" |
| 4 | 7:48–12:36 | Auditorium, lighting booth, prom hallway, bus stop, notebook | Spring showcase, cue sheet line, the spotlight, Camille's timer, the confession |
| 5 | 12:36–13:44 | Bus interior → rain exterior → bus stop | Tess's light turns on; `0 YEARS / 0 MONTHS / 0 DAYS`; closing question |

## 2. Visual style bible (`src/theme.ts`)
* Look = **2.5D cel-shaded "paper-diorama"**: flat vector characters inside deep one-point-perspective rooms with shallow depth of field.
* Palette: desaturated blue-violet greys (`#4a4c63`, `#262740`, lockers `#36486a`), **single warm accent: crush-gold `#ffc83a`**. Night/stage scenes push to indigo `#14152b`, bus-stop scenes to dusk mauve→peach.
* Heavy ink outline `#191526` (7–9 px) on every character and prop; soft inner rim-light (gold) when a character stands near an orb or a spotlight.
* Post: blue multiply tint, radial vignette (0.5–0.8), animated film-grain overlay, 5-frame cross-dissolves, subtle handheld camera noise.

## 3. Characters (`src/components/Character.tsx`)
Procedural SVG rig, local origin = head centre, radius 100.
* **Head**: huge pale-lilac "egg" circle (radial gradient), tiny dot eyes with heavy lids, thin brows, blush on female cast. Antenna-curl hair = "You" (yellow hoodie, backpack); bun + pencil, teal jacket = **Tess**; long ginger hair, coral jacket = **Camille**. ~20 extras in `CAST`.
* **Expressions** (10): neutral, smirk, sly, smile, laugh, surprise, bored, flat, sad, sing, sleep. Lids/brows/mouth are parametrised; auto-blink every ~100 frames; lip-flap when `talk`.
* **Body**: hoodie / open jacket / shirt; arms with 8 poses (rest, point, wave, hold, guitar, write, cross, pocket); legs + shoes + contact shadow when `legs`.
* **Idle motion**: noise-driven head sway, breathing, body bob — keeps every held shot alive.

## 4. Environments (`src/envs/*`) — 17 sets
Cafeteria (+ high-angle crowd variant), hallway (lockers/doors/prom poster/glass/dark/stairs), library (reading room + stacks aisle), lecture hall, empty classroom, auditorium (house, gold-orb house, empty, stage, spot, screen), lighting booth (+ beam), bonfire, bus interior (dusk/night), bus exterior (stop, side, street, rain, final), top-down notebook (7 page variants), phone close-up, portrait slides, `STRANGERS` bookshelf, cafe date, psych lab, winter-showcase screen. Interiors use `makeBox()` — a tiny one-point-perspective projector — so lockers, floor checkers, ceiling lights and seat rows all converge correctly.

## 5. Signature FX (`src/components/FX.tsx`)
* **Crush-light (`Orb`)**: gold radial glow, pulsing, orbiting sparks, stopwatch `H:MM:SS` in Montserrat 800 with dark stroke, counts up live.
* Age stamp: `3 YEARS · 2 MONTHS · 11 DAYS` + running clock (`AgeStamp`).
* Dust motes / gold fireflies, snow, rain, volumetric light shafts, bokeh discs, stage-spot disc, film grain, vignette, colour grades (`cool / warm / dusk / night / gold`).
* Gold audience: 250+ heads each with its own orb (`Audience orbs`) for the showcase payoff at 7:30.

## 6. Camera & motion (`src/components/Camera.tsx`)
`push · pushFast · pull · panL · panR · tiltUp · tiltDown · drift · static` + handheld noise (≈3 px, 0.12°). Shot rhythm ≈ 5–7 s, CU ↔ wide alternation, rack-focus feel via blurred foreground characters (`blur` prop).

## 7. Typography & graphics (`src/components/Overlays.tsx`)
Montserrat 600–900 for English titles (word-by-word pop-in, highlight word in gold), Caveat for handwritten notebook text, Noto Sans Bengali for burned-in captions from the SRT (rolling 2-line, speaker marker `»` for `>>`). Citation tags bottom-left, 15-day progress dots, outlined big-number card.

## 8. Timeline data
`src/data/storyboard.ts` is the full shot list (142 shots, second-accurate start times). `src/data/subtitles.json` is generated from `data/source.bn.srt` by `npm run srt`.

## 9. Audio (not committed)
The original narration/music is someone else's recording, so it is **not** in the repo. Run `scripts/extract-audio.sh source/video.mp4` on your own copy and render with `--props='{"audio":true}'`.
