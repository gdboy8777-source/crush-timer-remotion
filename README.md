# crush-timer-remotion

A **fully procedural Remotion re-creation** of the video *"What If You Could See How Long Someone Has a Crush on You"* — characters, environments, camera, FX, typography and Bengali captions are all code. Use it as a **template** to produce many more videos in the same style.

* 1920×1080 · 30 fps · 24 780 frames (13:46)
* 142 shots · 17 environments · 20+ characters · golden-orb stopwatch FX
* Read `docs/ANALYSIS.md` for the full reverse-engineering report; `docs/sheets/` has contact sheets of the recreated shots.

## Quick start
```bash
npm install
npm run dev                # Remotion Studio (live preview, scrub the timeline)
npm run render:preview     # first 30 s, half-res
npm run render:full        # full 13-min video -> out/crush-timer-full.mp4
node scripts/smoke.mjs     # one still per shot -> out/shots (QA)
```
Cloud render: **Actions → "Render full video" → Run workflow** (8 parallel chunks, stitched, published as a GitHub Release).

## Make your own video in this style
1. Put your subtitles in `data/source.bn.srt` → `npm run srt`.
2. Edit `src/data/storyboard.ts` — each shot is one line:
   ```ts
   S(22, 'cafeteria', {cam:'drift', fg:'cTable', cast:[K('you',540,540,1.5,'smile'), K('tess',1260,540,1.5,'smirk',{orb:true})]})
   ```
   `S(startSeconds, env, {cam, cast, orbs, fx, over, grade})`, `K(character, x, y, scale, face, {pose, orb, rim, blur…})`.
3. New character → add a row in `CAST` (`Character.tsx`). New set → add a component in `src/envs/` and register it in `ShotView.tsx`.
4. Narration: `scripts/extract-audio.sh your.mp4`, then render with `--props='{"audio":true}'`.

## Structure
```
src/components/  Character (rig) · Camera · FX (orb, dust, snow, rain, beams, grain) · Overlays (titles, age stamp, captions) · ShotView
src/envs/        school · theatre · transit · props
src/data/        storyboard.ts · subtitles.json
scripts/         parse-srt · smoke · extract-audio
```
