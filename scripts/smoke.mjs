// Renders one still per storyboard shot (quarter res) to catch errors + build contact sheets.
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const out = path.resolve('out/shots');
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'CrushTimer', inputProps: {audio: false, captions: false}});
const src = fs.readFileSync('src/data/storyboard.ts', 'utf8');
const times = [...src.matchAll(/^\s*S\((\d+),/gm)].map((m) => +m[1]);
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : times;
let fail = 0;
for (const t of only) {
  const frame = Math.min(comp.durationInFrames - 1, t * 30 + 20);
  try {
    await renderStill({composition: comp, serveUrl, frame, scale: 0.25, output: `${out}/s${String(t).padStart(4, '0')}.png`, inputProps: {audio: false, captions: false}});
  } catch (e) {
    fail++;
    console.log('FAIL', t, String(e.message).slice(0, 200));
  }
}
console.log('done', only.length, 'shots,', fail, 'failures');
