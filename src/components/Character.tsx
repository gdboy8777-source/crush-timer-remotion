import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HAIR} from '../theme';
import {noise, rng} from '../lib/anim';

/**
 * Procedural "egg-head" character rig (reverse-engineered from the reference video).
 * - big pale lilac round head, thick ink outline, tiny dot eyes with heavy lids
 * - hair/outfit presets, 9 facial expressions, blink, lip-flap, breathing, head sway
 * - warm rim-light that appears when a character stands near a golden orb
 * Local coordinate system: head centre = (0,0), head radius = 100.
 */
export type Face = 'neutral' | 'smirk' | 'smile' | 'laugh' | 'surprise' | 'bored' | 'sad' | 'sly' | 'flat' | 'sing' | 'sleep';
export type Pose = 'rest' | 'point' | 'wave' | 'hold' | 'guitar' | 'write' | 'cross' | 'pocket';
export type HairStyle = 'curl' | 'bun' | 'long' | 'short' | 'spiky' | 'curly' | 'bald' | 'braids' | 'bob' | 'sidepart' | 'afro';

export interface Look {
  hair: HairStyle;
  hairColor: string;
  shirt: string;
  pants: string;
  hoodie?: boolean;
  glasses?: boolean;
  pencil?: boolean;
  blush?: boolean;
  jacket?: string; // open jacket colour over shirt
  pack?: boolean;
}

export const CAST: Record<string, Look> = {
  you: {hair: 'curl', hairColor: C.ink, shirt: '#e3a21a', pants: '#3d4f86', hoodie: true, pack: true},
  tess: {hair: 'bun', hairColor: HAIR.brown, shirt: '#1d8074', pants: '#2b2b45', pencil: true, blush: true, jacket: '#1d8074'},
  camille: {hair: 'long', hairColor: HAIR.ginger, shirt: '#d9553f', pants: '#464b7a', blush: true},
  gk: {hair: 'spiky', hairColor: HAIR.black, shirt: '#8a8a9e', pants: '#3a3a52', hoodie: true},
  lilac: {hair: 'bob', hairColor: HAIR.darkBrown, shirt: '#a58ad6', pants: '#3c3c58', blush: true},
  purple: {hair: 'long', hairColor: HAIR.brown, shirt: '#8c6bd0', pants: '#3a3a56', blush: true},
  blonde: {hair: 'curly', hairColor: HAIR.blond, shirt: '#6a7aa8', pants: '#3b3b55'},
  braids: {hair: 'braids', hairColor: HAIR.blond, shirt: '#7c9a6e', pants: '#3b3b55', blush: true},
  glasses: {hair: 'long', hairColor: HAIR.darkBrown, shirt: '#8362c4', pants: '#38384f', glasses: true, blush: true},
  trevor: {hair: 'sidepart', hairColor: HAIR.brown, shirt: '#a9503c', pants: '#34344d', jacket: '#a9503c'},
  boyBlue: {hair: 'short', hairColor: HAIR.darkBrown, shirt: '#3f5c8f', pants: '#2f3048'},
  boyGreen: {hair: 'short', hairColor: HAIR.brown, shirt: '#5d8a62', pants: '#2f3048'},
  redhead: {hair: 'curly', hairColor: '#e0672a', shirt: '#6c4aa8', pants: '#34344d'},
  dark: {hair: 'afro', hairColor: HAIR.black, shirt: '#4a4d79', pants: '#2f3048'},
  suit: {hair: 'long', hairColor: HAIR.black, shirt: '#252a52', pants: '#252a52', blush: true},
  grey: {hair: 'short', hairColor: HAIR.grey, shirt: '#58597a', pants: '#2f3048'},
  teacher: {hair: 'bun', hairColor: HAIR.grey, shirt: '#57775f', pants: '#2f3048', glasses: true},
  prof: {hair: 'short', hairColor: HAIR.darkBrown, shirt: '#8a8f9c', pants: '#303047', glasses: true},
  guyPlaid: {hair: 'sidepart', hairColor: HAIR.darkBrown, shirt: '#b25b3b', pants: '#34344d'},
  swim: {hair: 'bob', hairColor: HAIR.blond, shirt: '#4d8fb0', pants: '#34344d', blush: true},
};

export interface CharProps {
  c: string;
  x: number;
  y: number; // head centre
  s?: number;
  face?: Face;
  look?: number; // -1..1 pupil direction
  flip?: boolean;
  talk?: boolean;
  pose?: Pose;
  rot?: number;
  rim?: string; // rim light colour
  legs?: boolean;
  blur?: number;
  opacity?: number;
  seed?: number;
  shadow?: boolean;
  tilt?: number; // head tilt deg
}

const O = C.ink;
const SW = 7;

const Hair: React.FC<{look: Look; back?: boolean}> = ({look, back}) => {
  const hc = look.hairColor;
  const dark = 'rgba(0,0,0,0.25)';
  const st = {stroke: O, strokeWidth: SW, strokeLinejoin: 'round' as const};
  switch (look.hair) {
    case 'curl':
      if (back) return null;
      return <path d="M0,-98 C-4,-132 22,-138 26,-158 C30,-182 2,-186 6,-166" fill="none" stroke={O} strokeWidth={9} strokeLinecap="round" />;
    case 'bun':
      return back ? (
        <g>
          <circle cx={84} cy={-72} r={36} fill={hc} {...st} />
          <path d="M70,-80 q14,14 30,0" stroke={dark} strokeWidth={5} fill="none" />
          {look.pencil && <line x1={92} y1={-110} x2={122} y2={-52} stroke="#e8c14a" strokeWidth={9} strokeLinecap="round" />}
          {look.pencil && <line x1={92} y1={-110} x2={96} y2={-104} stroke="#f2a3a3" strokeWidth={9} strokeLinecap="round" />}
        </g>
      ) : (
        <g>
          <path d="M-98,-18 C-110,-120 100,-130 98,-14 C80,-50 60,-62 20,-66 C-20,-48 -60,-52 -98,-18 Z" fill={hc} {...st} />
          <path d="M-60,-76 q30,-26 80,-14" stroke="rgba(255,255,255,0.18)" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'long':
      return back ? (
        <path d="M-108,-10 C-118,-140 118,-140 108,-10 C116,60 112,150 70,190 L-70,190 C-112,150 -116,60 -108,-10 Z" fill={hc} {...st} />
      ) : (
        <g>
          <path d="M-100,10 C-116,-126 106,-136 100,-6 C92,-52 40,-72 4,-70 C-30,-52 -76,-40 -100,10 Z" fill={hc} {...st} />
          <path d="M-70,-84 q40,-30 90,-18" stroke="rgba(255,255,255,0.2)" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'bob':
      return back ? (
        <path d="M-106,-6 C-118,-136 118,-136 106,-6 C110,40 100,66 80,72 L-80,72 C-100,66 -110,40 -106,-6 Z" fill={hc} {...st} />
      ) : (
        <path d="M-100,-6 C-110,-118 104,-120 100,-6 C70,-52 -50,-52 -100,-6 Z" fill={hc} {...st} />
      );
    case 'short':
      if (back) return null;
      return <path d="M-100,-12 C-112,-124 112,-124 100,-12 C70,-58 20,-50 -14,-68 C-40,-42 -78,-46 -100,-12 Z" fill={hc} {...st} />;
    case 'sidepart':
      if (back) return null;
      return <path d="M-102,-8 C-116,-128 112,-130 102,-14 C84,-44 30,-60 -30,-72 C-48,-40 -82,-34 -102,-8 Z" fill={hc} {...st} />;
    case 'spiky':
      if (back) return null;
      return <path d="M-100,-20 L-112,-92 L-72,-70 L-62,-136 L-24,-92 L2,-150 L28,-92 L66,-134 L72,-70 L112,-92 L100,-20 C60,-50 -60,-50 -100,-20 Z" fill={hc} {...st} />;
    case 'curly':
      if (back) return null;
      return (
        <g fill={hc} {...st}>
          {[-82, -50, -14, 22, 56, 86].map((px, i) => (
            <circle key={i} cx={px} cy={-72 - (i % 2) * 14 + (i === 0 || i === 5 ? 26 : 0)} r={34} />
          ))}
        </g>
      );
    case 'afro':
      return back ? <circle cx={0} cy={-34} r={136} fill={hc} {...st} /> : <path d="M-92,-30 C-70,-70 70,-70 92,-30 C60,-52 -60,-52 -92,-30Z" fill={hc} stroke="none" />;
    case 'braids':
      return back ? (
        <g fill={hc} {...st}>
          <path d="M-100,0 C-120,60 -110,150 -96,200 L-60,196 C-70,130 -72,60 -80,20Z" />
          <path d="M100,0 C120,60 110,150 96,200 L60,196 C70,130 72,60 80,20Z" />
        </g>
      ) : (
        <path d="M-100,-6 C-112,-126 112,-126 100,-6 C60,-56 -60,-56 -100,-6 Z" fill={hc} {...st} />
      );
    default:
      return null;
  }
};

const Eye: React.FC<{cx: number; lid: number; look: number; brow: number; browAng: number; wide?: boolean; closed?: boolean; happy?: boolean}> = ({cx, lid, look, brow, browAng, wide, closed, happy}) => {
  const base = wide ? 15 : 11.5;
  const open = Math.max(0.06, 1 - lid);
  const ry = base * open;
  const cy = -2 + (base - ry) * 0.9;
  return (
    <g>
      {closed || happy ? (
        <path d={`M${cx - 15},${cy + 3} Q${cx},${cy - 14} ${cx + 15},${cy + 3}`} stroke={O} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx={cx + look * 4} cy={cy} rx={wide ? 12 : 10} ry={ry} fill={O} />
          <path d={`M${cx - 16},${cy - ry - 1} Q${cx},${cy - ry - 7 + lid * 3} ${cx + 16},${cy - ry - 1}`} stroke={O} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      )}
      <line x1={cx - 17} y1={-30 - brow + browAng} x2={cx + 17} y2={-30 - brow - browAng} stroke={O} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

export const Character: React.FC<CharProps> = ({c, x, y, s = 1, face = 'neutral', look = 0, flip, talk, pose = 'rest', rot = 0, rim, legs = true, blur = 0, opacity = 1, seed = 1, shadow = true, tilt = 0}) => {
  const frame = useCurrentFrame();
  const L = CAST[c] ?? CAST.boyBlue;
  const r = rng(seed * 977 + c.length * 31);
  const blinkPhase = (frame + Math.floor(r() * 120)) % (96 + Math.floor(r() * 40));
  const blink = blinkPhase < 5 ? 1 - Math.abs(blinkPhase - 2) / 3 : 0;
  const sway = noise(frame / 50, seed) * 2.2 + tilt;
  const breathe = Math.sin(frame / 22 + seed) * 2.2;
  const bob = Math.sin(frame / 15 + seed * 2) * 1.2;

  let lid = 0.38, brow = 6, browAng = 0, mouth = 'flat', wide = false, happy = false, cheeks = false;
  switch (face) {
    case 'smirk': lid = 0.45; brow = 9; browAng = -3; mouth = 'smirk'; break;
    case 'sly': lid = 0.5; brow = 10; browAng = -4; mouth = 'smirk'; break;
    case 'smile': lid = 0.2; brow = 9; mouth = 'smile'; cheeks = true; break;
    case 'laugh': happy = true; brow = 14; mouth = 'laugh'; cheeks = true; break;
    case 'surprise': lid = 0; wide = true; brow = 20; mouth = 'o'; break;
    case 'bored': lid = 0.62; brow = 3; mouth = 'flat'; break;
    case 'flat': lid = 0.3; brow = 5; mouth = 'flat'; break;
    case 'sad': lid = 0.35; brow = 12; browAng = 6; mouth = 'sad'; break;
    case 'sing': lid = 0.3; brow = 12; mouth = 'laugh'; cheeks = true; break;
    case 'sleep': lid = 1; brow = 4; mouth = 'flat'; break;
    default: lid = 0.38; mouth = 'flat';
  }
  lid = Math.min(1, lid + blink);
  const closed = blink > 0.7 || face === 'sleep';
  const flap = talk ? (Math.sin(frame * 0.9) * 0.5 + 0.5) * (0.6 + 0.4 * Math.sin(frame * 0.31)) : 0;

  const mouthEl = (() => {
    if (talk) {
      return (
        <g>
          <ellipse cx={0} cy={50} rx={13 + flap * 6} ry={3 + flap * 15} fill="#4a1e34" stroke={O} strokeWidth={4.5} />
          {flap > 0.5 && <ellipse cx={0} cy={58} rx={8} ry={4} fill="#d4727f" />}
        </g>
      );
    }
    switch (mouth) {
      case 'smile': return <path d="M-22,42 Q0,66 22,42" stroke={O} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'smirk': return <path d="M-20,50 Q4,52 24,38" stroke={O} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'laugh': return <path d="M-26,38 Q0,84 26,38 Z" fill="#4a1e34" stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      case 'o': return <ellipse cx={0} cy={54} rx={9} ry={12} fill="#4a1e34" stroke={O} strokeWidth={4.5} />;
      case 'sad': return <path d="M-18,58 Q0,40 18,58" stroke={O} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      default: return <line x1={-14} y1={50} x2={14} y2={50} stroke={O} strokeWidth={5.5} strokeLinecap="round" />;
    }
  })();

  const t = frame / 30;
  const armEl = (side: 1 | -1) => {
    const sx = side * 84, sy = 140;
    let hx = side * 108, hy = 300;
    if (pose === 'point' && side === 1) { hx = 280; hy = 110 + Math.sin(t * 3) * 4; }
    if (pose === 'wave' && side === 1) { hx = 170 + Math.sin(t * 9) * 26; hy = 10; }
    if (pose === 'hold') { hx = side * 52; hy = 262; }
    if (pose === 'guitar') { hx = side === 1 ? 190 : -20; hy = side === 1 ? 300 : 230; }
    if (pose === 'write' && side === 1) { hx = 40; hy = 300 + Math.sin(t * 8) * 4; }
    if (pose === 'cross') { hx = -side * 40; hy = 230; }
    if (pose === 'pocket') { hx = side * 70; hy = 290; }
    const ex = (sx + hx) / 2 + side * 24, ey = (sy + hy) / 2 + 10;
    const sleeve = L.jacket ?? L.shirt;
    return (
      <g key={side}>
        <path d={`M${sx},${sy} Q${ex},${ey} ${hx},${hy}`} stroke={O} strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d={`M${sx},${sy} Q${ex},${ey} ${hx},${hy}`} stroke={sleeve} strokeWidth={34} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={21} fill={C.skin} stroke={O} strokeWidth={6} />
      </g>
    );
  };

  const sc = flip ? -s : s;
  const gid = `g-${c}-${seed}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${sc},${s})`} style={{filter: blur ? `blur(${blur}px)` : undefined}} opacity={opacity}>
      <defs>
        <radialGradient id={gid} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor={C.skinHi} />
          <stop offset="60%" stopColor={C.skin} />
          <stop offset="100%" stopColor={C.skinShade} />
        </radialGradient>
        <linearGradient id={gid + 's'} x1="0" x2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.12)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.3)" />
        </linearGradient>
      </defs>
      {shadow && legs && <ellipse cx={0} cy={528} rx={110} ry={20} fill="rgba(10,10,25,0.4)" />}
      {legs && (
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={sd * 36 - 25} y={270} width={50} height={230} rx={22} fill={L.pants} stroke={O} strokeWidth={SW} />
              <ellipse cx={sd * 36 + sd * 6} cy={512} rx={36} ry={17} fill="#1e1d2f" stroke={O} strokeWidth={6} />
              <ellipse cx={sd * 36 + sd * 6} cy={505} rx={30} ry={6} fill="#fff" opacity={0.85} />
            </g>
          ))}
        </g>
      )}
      <g transform={`translate(0,${bob})`}>
        <g transform={`translate(0,${breathe * 0.4})`}>
          {pose === 'guitar' && (
            <g transform="translate(60,250) rotate(-24)">
              <ellipse cx={0} cy={0} rx={90} ry={72} fill="#c9843a" stroke={O} strokeWidth={7} />
              <ellipse cx={-10} cy={-40} rx={60} ry={46} fill="#d99a4e" stroke={O} strokeWidth={7} />
              <circle cx={-6} cy={-16} r={24} fill="#2a1d1a" stroke={O} strokeWidth={5} />
              <rect x={60} y={-46} width={230} height={26} fill="#5a3a2a" stroke={O} strokeWidth={6} transform="rotate(-6)" />
            </g>
          )}
          {L.pack && <rect x={-96} y={120} width={30} height={150} rx={14} fill="#2a2a3f" stroke={O} strokeWidth={6} />}
          <path d="M-96,150 C-96,104 -60,96 0,96 C60,96 96,104 96,150 L100,300 C60,312 -60,312 -100,300 Z" fill={L.shirt} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-96,150 C-96,104 -60,96 0,96 C60,96 96,104 96,150 L100,300 C60,312 -60,312 -100,300 Z" fill={`url(#${gid}s)`} />
          {L.hoodie && (
            <g>
              <path d="M-52,104 Q0,150 52,104" stroke={O} strokeWidth={6} fill="rgba(0,0,0,0.18)" />
              <path d="M-70,230 L70,230 L82,292 L-82,292 Z" fill="rgba(0,0,0,0.12)" stroke={O} strokeWidth={5} strokeLinejoin="round" />
              <line x1={-18} y1={128} x2={-20} y2={190} stroke="#f4eed0" strokeWidth={5} strokeLinecap="round" />
              <line x1={18} y1={128} x2={20} y2={190} stroke="#f4eed0" strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {L.jacket && !L.hoodie && (
            <g>
              <path d="M-26,100 L0,170 L26,100" fill="#f3f1fb" stroke={O} strokeWidth={5} />
              <line x1={0} y1={170} x2={0} y2={304} stroke={O} strokeWidth={5} />
              <rect x={-14} y={130} width={28} height={110} fill="#252540" opacity={0.55} />
            </g>
          )}
          {!L.jacket && !L.hoodie && <path d="M-26,98 Q0,128 26,98" fill={C.skin} stroke={O} strokeWidth={5} />}
          {armEl(-1)}
          {armEl(1)}
          <rect x={-18} y={80} width={36} height={30} fill={C.skinShade} stroke={O} strokeWidth={5} />
          <g transform={`rotate(${sway})`}>
            <Hair look={L} back />
            <circle cx={0} cy={0} r={100} fill={`url(#${gid})`} stroke={O} strokeWidth={9} />
            {rim && <path d="M60,-82 A104,104 0 0 1 98,10" stroke={rim} strokeWidth={6} fill="none" opacity={0.9} strokeLinecap="round" />}
            {rim && <path d="M-30,-100 A104,104 0 0 1 56,-86" stroke={rim} strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />}
            <ellipse cx={-98} cy={4} rx={9} ry={15} fill={C.skin} stroke={O} strokeWidth={5} />
            <ellipse cx={98} cy={4} rx={9} ry={15} fill={C.skin} stroke={O} strokeWidth={5} />
            <g transform={`translate(${look * 8},0)`}>
              <Eye cx={-38} lid={lid} look={look} brow={brow} browAng={browAng} wide={wide} closed={closed} happy={happy} />
              <Eye cx={38} lid={lid} look={look} brow={brow + (face === 'smirk' || face === 'sly' ? 6 : 0)} browAng={-browAng} wide={wide} closed={closed} happy={happy} />
              {(cheeks || L.blush) && <ellipse cx={-62} cy={26} rx={16} ry={9} fill="#ff8aa0" opacity={cheeks ? 0.45 : 0.22} />}
              {(cheeks || L.blush) && <ellipse cx={62} cy={26} rx={16} ry={9} fill="#ff8aa0" opacity={cheeks ? 0.45 : 0.22} />}
              {L.glasses && (
                <g stroke={O} strokeWidth={6} fill="rgba(200,220,255,0.15)">
                  <circle cx={-38} cy={-2} r={27} />
                  <circle cx={38} cy={-2} r={27} />
                  <line x1={-11} y1={-4} x2={11} y2={-4} />
                </g>
              )}
              {mouthEl}
            </g>
            <Hair look={L} />
          </g>
        </g>
      </g>
    </g>
  );
};
