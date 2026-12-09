import React, {useMemo} from 'react';
import {Character, CAST, Face} from '../components/Character';
import {C} from '../theme';
import {lerp, rng} from '../lib/anim';

export type Pt = [number, number];
export const poly = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

/** SVG canvas slightly larger than 1920x1080 so camera moves never reveal edges */
export const EnvSvg: React.FC<{children: React.ReactNode; blur?: number}> = ({children, blur = 0}) => (
  <svg
    width={2240}
    height={1260}
    viewBox="-160 -90 2240 1260"
    style={{position: 'absolute', left: -160, top: -90, filter: blur ? `blur(${blur}px)` : undefined}}
  >
    {children}
  </svg>
);

/** one-point-perspective room box. d: 0 near .. 1 far, u: 0 left..1 right, v: 0 floor..1 ceiling */
export interface BoxDef {nl: number; nr: number; nt: number; nb: number; fl: number; fr: number; ft: number; fb: number}
export const makeBox = (o: BoxDef) => {
  const p = (d: number) => (1 - 1 / (1 + 4 * d)) * 1.25;
  return (d: number, u: number, v: number): Pt => {
    const q = p(d);
    const L = lerp(o.nl, o.fl, q), R = lerp(o.nr, o.fr, q), T = lerp(o.nt, o.ft, q), B = lerp(o.nb, o.fb, q);
    return [lerp(L, R, u), lerp(B, T, v)];
  };
};
export const HALL: BoxDef = {nl: -140, nr: 2060, nt: -140, nb: 1220, fl: 800, fr: 1120, ft: 380, fb: 560};

export const Lamp: React.FC<{x: number; y: number; s?: number; on?: boolean}> = ({x, y, s = 1, on = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={0} y1={-400} x2={0} y2={0} stroke="#15142a" strokeWidth={3} />
    <path d="M-48,40 Q-44,-18 0,-26 Q44,-18 48,40 Z" fill="#2a2b45" stroke={C.ink} strokeWidth={4} />
    <ellipse cx={0} cy={40} rx={48} ry={8} fill={on ? '#ffe9b0' : '#33344f'} />
    {on && <ellipse cx={0} cy={80} rx={120} ry={60} fill="url(#lampGlow)" />}
  </g>
);

export const CommonDefs: React.FC = () => (
  <defs>
    <radialGradient id="lampGlow">
      <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.45" />
      <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#555873" />
      <stop offset="1" stopColor="#383a53" />
    </linearGradient>
    <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6d6f8c" />
      <stop offset="1" stopColor="#3e405a" />
    </linearGradient>
    <linearGradient id="winG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e4e9fb" />
      <stop offset="1" stopColor="#9aa4cf" />
    </linearGradient>
    <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0f1126" />
      <stop offset="1" stopColor="#2a3566" />
    </linearGradient>
    <linearGradient id="duskG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a3a78" />
      <stop offset="0.55" stopColor="#c0709a" />
      <stop offset="1" stopColor="#f0b070" />
    </linearGradient>
  </defs>
);

const EXTRAS = ['lilac', 'purple', 'blonde', 'braids', 'glasses', 'trevor', 'boyBlue', 'boyGreen', 'redhead', 'dark', 'suit', 'grey', 'guyPlaid', 'swim', 'gk', 'camille'];
const FACES: Face[] = ['flat', 'neutral', 'smile', 'bored', 'smirk'];

/** background extras: deterministic crowd placed by a layout function */
export const Crowd: React.FC<{pts: {x: number; y: number; s: number}[]; seed?: number; blur?: number; legs?: boolean; dim?: number}> = ({pts, seed = 1, blur = 0, legs = false, dim = 0}) => {
  const items = useMemo(() => {
    const r = rng(seed);
    return pts.map((p, i) => ({...p, c: EXTRAS[Math.floor(r() * EXTRAS.length)], face: FACES[Math.floor(r() * FACES.length)], flip: r() > 0.5, i}));
  }, [pts, seed]);
  return (
    <g style={{filter: blur ? `blur(${blur}px)` : undefined}} opacity={1 - dim}>
      {items.map((p) => (
        <Character key={p.i} c={p.c} x={p.x} y={p.y} s={p.s} face={p.face} flip={p.flip} legs={legs} shadow={false} seed={p.i + seed} look={(p.i % 3) - 1} />
      ))}
    </g>
  );
};

/** light-weight audience: just heads + hair, hundreds of them */
export const Audience: React.FC<{rows: number; cols: number; gold?: boolean; seed?: number; base?: Pt; near?: number; far?: number; orbs?: boolean}> = ({rows, cols, gold, seed = 2, near = 1, far = 0.2, base = [960, 1000], orbs}) => {
  const heads = useMemo(() => {
    const r = rng(seed);
    const hairs = ['#6a4630', '#3a2a26', '#1f1c28', '#b8552c', '#e5c46a', '#8c3d26', '#e0672a'];
    const shirts = ['#4a4d79', '#8c6bd0', '#3f5c8f', '#a9503c', '#5d8a62', '#d9553f', '#58597a'];
    const out: {x: number; y: number; s: number; hair: string; shirt: string; sm: boolean}[] = [];
    for (let row = 0; row < rows; row++) {
      const t = row / Math.max(1, rows - 1);
      const k = (1 / (1 + 3 * t) - 0.25) / 0.75; // 1 = nearest row, 0 = farthest
      const s = lerp(far, near, k);
      const y = base[1] - (1 - k) * 560;
      const span = cols * s * 170;
      for (let c = 0; c < cols; c++) {
        const x = base[0] + ((c + 0.5) / cols - 0.5) * span + (r() - 0.5) * 20 * s;
        out.push({x, y: y + (r() - 0.5) * 12 * s, s, hair: hairs[Math.floor(r() * hairs.length)], shirt: shirts[Math.floor(r() * shirts.length)], sm: r() > 0.7});
      }
    }
    return out.sort((a, b) => a.y - b.y);
  }, [rows, cols, seed, near, far, base]);
  return (
    <g>
      {heads.map((h, i) => (
        <g key={i} transform={`translate(${h.x},${h.y}) scale(${h.s})`}>
          <path d="M-70,160 C-70,100 -40,86 0,86 C40,86 70,100 70,160 Z" fill={h.shirt} stroke={C.ink} strokeWidth={8} />
          <circle r={70} fill={C.skin} stroke={C.ink} strokeWidth={9} />
          <path d="M-72,-6 C-80,-92 80,-92 72,-6 C40,-44 -40,-44 -72,-6Z" fill={h.hair} stroke={C.ink} strokeWidth={6} />
          <ellipse cx={-26} cy={6} rx={6} ry={8} fill={C.ink} />
          <ellipse cx={26} cy={6} rx={6} ry={8} fill={C.ink} />
          {h.sm && <path d="M-16,30 Q0,46 16,30" stroke={C.ink} strokeWidth={5} fill="none" />}
          {orbs && <circle cy={-130} r={22} fill="url(#orbGlow)" />}
          {orbs && <circle cy={-130} r={6} fill="#fffbe6" />}
        </g>
      ))}
    </g>
  );
};

export const PlaceChars: React.FC<{ids: string[]}> = ({ids}) => <>{ids.map((i) => CAST[i] && null)}</>;
