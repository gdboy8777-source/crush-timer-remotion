// Parses data/source.bn.srt -> src/data/subtitles.json  (times in seconds)
import fs from 'node:fs';
const raw = fs.readFileSync(new URL('../data/source.bn.srt', import.meta.url), 'utf8').replace(/\r/g, '');
const ts = (s) => {
  const [h, m, r] = s.trim().split(':');
  const [sec, ms] = r.split(',');
  return +h * 3600 + +m * 60 + +sec + +ms / 1000;
};
const cues = raw.trim().split(/\n\n+/).map((b) => {
  const l = b.split('\n');
  const [a, z] = l[1].split('-->');
  let text = l.slice(2).join(' ').trim();
  const speaker = text.startsWith('>>');
  text = text.replace(/^>>\s*/, '');
  return { start: ts(a), end: ts(z), text, speaker };
});
fs.writeFileSync(new URL('../src/data/subtitles.json', import.meta.url), JSON.stringify(cues));
console.log(cues.length, 'cues; last end =', cues.at(-1).end);
