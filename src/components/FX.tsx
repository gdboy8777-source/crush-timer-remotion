import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, W, H} from '../theme';
import {fmtTimer, noise, rng} from '../lib/anim';
import {montserrat} from '../fonts';

/** Golden "crush light" + running stopwatch (the signature motif of the video). */
export const Orb: React.FC<{x: number; y: number; s?: number; timer?: number | null; seed?: number; big?: boolean; rate?: number; timerGap?: number}> = ({x, y, s = 1, timer = null, seed = 1, rate = 1, timerGap = 70}) => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 9 + seed) * 0.08;
  const bob = Math.sin(f / 24 + seed * 3) * 5 * s;
  const sparks = useMemo(() => {
    const r = rng(seed * 13);
    return Array.from({length: 7}, () => ({a: r() * 6.28, d: 14 + r() * 24, sp: 0.02 + r() * 0.04, sz: 1.2 + r() * 2}));
  }, [seed]);
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
      <circle r={96 * pulse} fill="url(#orbGlow)" />
      <circle r={30 * pulse} fill="url(#orbGlow2)" opacity={0.85} />
      <circle r={9} fill="#fffbe6" />
      {sparks.map((p, i) => (
        <circle key={i} cx={Math.cos(p.a + f * p.sp) * p.d} cy={Math.sin(p.a + f * p.sp) * p.d - ((f * 0.4 + i * 8) % 30)} r={p.sz} fill={C.goldSoft} opacity={0.7} />
      ))}
      {timer !== null && (
        <text x={0} y={timerGap} textAnchor="middle" fontFamily={montserrat} fontWeight={800} fontSize={44} fill="#fff" stroke="#14122a" strokeWidth={9} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2} opacity={0.97}>
          {fmtTimer(timer + (f / 30) * rate)}
        </text>
      )}
    </g>
  );
};

export const OrbDefs: React.FC = () => (
  <defs>
    <radialGradient id="orbGlow">
      <stop offset="0%" stopColor="#ffe28a" stopOpacity="0.95" />
      <stop offset="25%" stopColor="#ffc83a" stopOpacity="0.55" />
      <stop offset="60%" stopColor="#ff9d1c" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#ff9d1c" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="orbGlow2">
      <stop offset="0%" stopColor="#fffbe0" />
      <stop offset="100%" stopColor="#ffc83a" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** drifting dust motes / fireflies */
export const Dust: React.FC<{n?: number; color?: string; seed?: number; size?: number; gold?: boolean}> = ({n = 40, color = '#fff', seed = 3, size = 3, gold}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * W, y: r() * H, z: 0.3 + r() * 1, ph: r() * 100}));
  }, [n, seed]);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {pts.map((p, i) => (
        <circle
          key={i}
          cx={(p.x + f * 0.25 * p.z + noise(f / 60 + p.ph) * 30 + W) % W}
          cy={(p.y - f * 0.35 * p.z + noise(f / 70 + p.ph, 2) * 24 + H) % H}
          r={size * p.z}
          fill={gold ? C.gold : color}
          opacity={0.15 + 0.35 * Math.abs(Math.sin(f / 30 + p.ph))}
        />
      ))}
    </svg>
  );
};

export const Snow: React.FC<{n?: number; seed?: number}> = ({n = 90, seed = 5}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * W, y: r() * H, z: 0.4 + r() * 1.3, ph: r() * 50}));
  }, [n, seed]);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {pts.map((p, i) => (
        <circle key={i} cx={(p.x + Math.sin(f / 40 + p.ph) * 30 - f * 0.6 * p.z + W * 2) % W} cy={(p.y + f * 2.2 * p.z) % H} r={2.4 * p.z} fill="#fff" opacity={0.35 + p.z * 0.3} />
      ))}
    </svg>
  );
};

export const Rain: React.FC<{n?: number; seed?: number}> = ({n = 120, seed = 8}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * W, y: r() * H, z: 0.5 + r()}));
  }, [n, seed]);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {pts.map((p, i) => {
        const y = (p.y + f * 26 * p.z) % H;
        const x = (p.x - f * 5 * p.z + W) % W;
        return <line key={i} x1={x} y1={y} x2={x - 6 * p.z} y2={y + 34 * p.z} stroke="#cfd8ff" strokeWidth={1.6 * p.z} opacity={0.35} />;
      })}
    </svg>
  );
};

/** volumetric light shafts (windows, spotlights) */
export const Beams: React.FC<{x: number; y?: number; angle?: number; spread?: number; len?: number; color?: string; opacity?: number}> = ({x, y = 0, angle = 18, spread = 22, len = 1300, color = '#fff6d8', opacity = 0.18}) => {
  const f = useCurrentFrame();
  const o = opacity * (0.85 + Math.sin(f / 40) * 0.15);
  const a1 = ((angle - spread / 2) * Math.PI) / 180, a2 = ((angle + spread / 2) * Math.PI) / 180;
  const p = `${x},${y} ${x + Math.sin(a1) * len},${y + Math.cos(a1) * len} ${x + Math.sin(a2) * len},${y + Math.cos(a2) * len}`;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={`bm${x}${angle}`} gradientUnits="userSpaceOnUse" x1={x} y1={y} x2={x + Math.sin((a1 + a2) / 2) * len} y2={y + Math.cos((a1 + a2) / 2) * len}>
          <stop offset="0" stopColor={color} stopOpacity={o} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={p} fill={`url(#bm${x}${angle})`} />
    </svg>
  );
};

/** big blurred bokeh discs in foreground */
export const Bokeh: React.FC<{n?: number; seed?: number; gold?: boolean; opacity?: number}> = ({n = 8, seed = 11, gold, opacity = 0.25}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: n}, () => ({x: r() * W, y: r() * H, r: 30 + r() * 80, ph: r() * 10}));
  }, [n, seed]);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', filter: 'blur(6px)', mixBlendMode: 'screen'}}>
      {pts.map((p, i) => (
        <circle key={i} cx={p.x + noise(f / 80 + p.ph) * 18} cy={p.y + noise(f / 90 + p.ph, 3) * 14} r={p.r} fill={gold ? '#ffcf5a' : '#c8d4ff'} opacity={opacity * (0.6 + 0.4 * Math.sin(f / 40 + p.ph))} />
      ))}
    </svg>
  );
};

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='256' height='256' filter='url(%23n)'/></svg>\")";

/** film grain + vignette + cinematic colour grade, applied on top of every shot */
export const Finish: React.FC<{tint?: string; vignette?: number; warm?: number}> = ({tint = 'rgba(40,40,90,0.14)', vignette = 0.55, warm = 0}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: tint, mixBlendMode: 'multiply'}} />
      {warm > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 30%, rgba(255,190,80,${warm}), transparent 60%)`, mixBlendMode: 'screen'}} />}
      <AbsoluteFill style={{backgroundImage: GRAIN, backgroundPosition: `${(f * 53) % 256}px ${(f * 97) % 256}px`, opacity: 0.07, mixBlendMode: 'overlay'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 55%, rgba(5,5,18,${vignette}) 100%)`}} />
    </AbsoluteFill>
  );
};
