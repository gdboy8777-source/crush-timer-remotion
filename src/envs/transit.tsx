import React, {useMemo} from 'react';
import {C} from '../theme';
import {rng} from '../lib/anim';
import {CommonDefs, EnvSvg, makeBox, poly} from './common';

/* ==========================  BUS INTERIOR (310)  ========================== */
export const Bus: React.FC<{variant?: string}> = ({variant = 'night'}) => {
  const box = useMemo(() => makeBox({nl: -160, nr: 2080, nt: -160, nb: 1240, fl: 760, fr: 1160, ft: 340, fb: 640}), []);
  const sky = variant === 'dusk' ? 'url(#duskG)' : 'url(#nightG)';
  const winPane = (side: 0 | 1, d1: number, d2: number) => poly([box(d1, side, 0.38), box(d2, side, 0.38), box(d2, side, 0.86), box(d1, side, 0.86)]);
  const r = useMemo(() => rng(5), []);
  const lights = useMemo(() => Array.from({length: 22}, () => ({x: r() * 1920, y: 300 + r() * 380, s: 6 + r() * 14, c: r() > 0.5 ? '#ffd27a' : '#c8d4ff'})), [r]);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#262842" />
      {/* outside world visible through both window rows */}
      <rect x={-160} y={-90} width={2240} height={1260} fill={sky} opacity={0.0} />
      <polygon points={poly([box(1, 0, 0), box(1, 1, 0), box(1, 1, 1), box(1, 0, 1)])} fill="#3a3c58" />
      <polygon points={poly([box(0, 0, 1), box(0, 1, 1), box(1, 1, 1), box(1, 0, 1)])} fill="#d9dcef" />
      {Array.from({length: 6}, (_, i) => (
        <polygon key={i} points={poly([box(i / 6 + 0.02, 0.25, 1), box(i / 6 + 0.02, 0.75, 1), box(i / 6 + 0.1, 0.75, 1), box(i / 6 + 0.1, 0.25, 1)])} fill="#ffffff" />
      ))}
      <polygon points={poly([box(0, 0, 0), box(0, 1, 0), box(1, 1, 0), box(1, 0, 0)])} fill="#4a4a62" />
      <polygon points={poly([box(0, 0.4, 0), box(0, 0.6, 0), box(1, 0.6, 0), box(1, 0.4, 0)])} fill="#6a6a84" />
      {/* walls */}
      {[0, 1].map((s) => <polygon key={s} points={poly([box(0, s as 0 | 1, 0), box(1, s as 0 | 1, 0), box(1, s as 0 | 1, 1), box(0, s as 0 | 1, 1)])} fill="#a8abc4" />)}
      {[0, 1].map((s) => Array.from({length: 7}, (_, i) => {
        const d1 = i / 7 + 0.015, d2 = (i + 1) / 7 - 0.02;
        return (
          <g key={`${s}${i}`}>
            <polygon points={winPane(s as 0 | 1, d1, d2)} fill={sky} stroke="#d5d8ec" strokeWidth={6} />
            <polygon points={winPane(s as 0 | 1, d1, d1 + (d2 - d1) * 0.5)} fill="#fff" opacity={0.05} />
          </g>
        );
      }))}
      {lights.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.s} fill={l.c} opacity={0.14} />)}
      {/* seats */}
      {Array.from({length: 7}, (_, i) => {
        const d = i / 7;
        return [0, 1].map((s) => {
          const a = s ? 0.7 : 0.02, b = s ? 0.98 : 0.3;
          return (
            <g key={`${i}${s}`}>
              <polygon points={poly([box(d, a, 0.12), box(d, b, 0.12), box(d, b, 0.55), box(d, a, 0.55)])} fill="#3d6a52" stroke="#142a20" strokeWidth={4} />
              <polygon points={poly([box(d, a + 0.02, 0.4), box(d, b - 0.02, 0.4), box(d, b - 0.02, 0.5), box(d, a + 0.02, 0.5)])} fill="#4f8266" />
            </g>
          );
        });
      }).reverse()}
      <polygon points={poly([box(0, 0.32, 0.92), box(1, 0.32, 0.92), box(1, 0.32, 0.9), box(0, 0.32, 0.9)])} fill="#cfd2e6" stroke="#8a8da8" strokeWidth={4} />
      {/* foreground seat back for CUs */}
      <rect x={-160} y={900} width={2240} height={400} fill="#3d6a52" stroke="#142a20" strokeWidth={6} />
      <rect x={-160} y={920} width={2240} height={40} fill="#4f8266" />
    </EnvSvg>
  );
};

/* ==========================  EXTERIOR / BUS SIDE  ========================= */
const Clouds: React.FC<{c1: string; c2: string; y: number}> = ({c1, c2, y}) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <ellipse cx={100 + i * 380} cy={y + (i % 2) * 40} rx={260} ry={70} fill={c1} />
        <ellipse cx={170 + i * 380} cy={y + 26 + (i % 2) * 40} rx={230} ry={50} fill={c2} opacity={0.9} />
      </g>
    ))}
  </g>
);

export const BusSide: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={1500} height={420} rx={50} fill={C.busYellow} stroke={C.ink} strokeWidth={8} />
    <rect x={0} y={250} width={1500} height={26} fill="#1c1a30" />
    <rect x={0} y={330} width={1500} height={20} fill="#b88618" />
    {Array.from({length: 10}, (_, i) => (
      <g key={i}>
        <rect x={60 + i * 130} y={60} width={105} height={160} rx={8} fill="#aab6d8" stroke={C.ink} strokeWidth={6} />
        <rect x={72 + i * 130} y={70} width={80} height={46} fill="#d8e2f8" opacity={0.6} />
        <rect x={70 + i * 130} y={150} width={85} height={60} fill="#3d6a52" opacity={0.85} />
      </g>
    ))}
    <rect x={1390} y={60} width={90} height={190} rx={8} fill="#aab6d8" stroke={C.ink} strokeWidth={6} />
    {[330, 1150].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={420} r={78} fill="#1a1828" stroke={C.ink} strokeWidth={8} />
        <circle cx={cx} cy={420} r={34} fill="#8a8aa6" />
      </g>
    ))}
  </g>
);

export const BusExt: React.FC<{variant?: string}> = ({variant = 'stop'}) => {
  const r = useMemo(() => rng(17), []);
  const stars = useMemo(() => Array.from({length: 40}, () => ({x: r() * 1920, y: r() * 400, s: 1 + r() * 2})), [r]);
  if (variant === 'rain' || variant === 'final') {
    const fin = variant === 'final';
    return (
      <EnvSvg>
        <CommonDefs />
        <defs>
          <linearGradient id="stormG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c2848" /><stop offset="0.6" stopColor="#7a5a8a" /><stop offset="1" stopColor="#d89a8a" /></linearGradient>
          <linearGradient id="wetG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c4650" /><stop offset="1" stopColor="#233a46" /></linearGradient>
        </defs>
        <rect x={-160} y={-90} width={2240} height={1260} fill="url(#stormG)" />
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={fin ? 0.5 : 0.2} />)}
        <Clouds c1="#5a3f7a" c2="#e08a7a" y={110} />
        <rect x={-160} y={fin ? 330 : 430} width={2240} height={1000} fill="url(#wetG)" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <ellipse key={i} cx={100 + i * 240} cy={fin ? 335 : 435} rx={150} ry={40} fill="#1c2a3c" />)}
        {/* distant church + houses */}
        <polygon points="1500,380 1520,300 1540,380" fill="#18182c" /><rect x={1506} y={380} width={28} height={30} fill="#18182c" />
        {!fin && (
          <g transform="translate(960,560)">
            <rect x={-300} y={-300} width={600} height={430} rx={30} fill={C.busYellow} stroke={C.ink} strokeWidth={8} />
            {[-230, -80, 70].map((x) => <rect key={x} x={x} y={-250} width={140} height={150} fill="#b8c2e0" stroke={C.ink} strokeWidth={6} />)}
            <rect x={-300} y={-60} width={600} height={20} fill="#1c1a30" />
            <circle cx={-250} cy={-6} r={16} fill="#ff4a4a" /><circle cx={250} cy={-6} r={16} fill="#ff4a4a" />
            <circle cx={-250} cy={-6} r={50} fill="url(#orbGlow)" opacity={0.7} /><circle cx={250} cy={-6} r={50} fill="url(#orbGlow)" opacity={0.7} />
            <circle cx={-240} cy={-290} r={12} fill="#1a1828" /><circle cx={240} cy={-290} r={12} fill="#1a1828" />
          </g>
        )}
        {fin && (
          <g>
            <polygon points="-160,1170 2080,1170 1500,560 420,560" fill="#273a48" />
            <g transform="translate(560,320) scale(0.5)">
              <rect x={-300} y={-300} width={600} height={430} rx={30} fill={C.busYellow} stroke={C.ink} strokeWidth={8} />
              {[-230, -80, 70].map((x) => <rect key={x} x={x} y={-250} width={140} height={150} fill="#b8c2e0" stroke={C.ink} strokeWidth={6} />)}
              <circle cx={-250} cy={-6} r={16} fill="#ffd27a" /><circle cx={250} cy={-6} r={16} fill="#ffd27a" />
            </g>
            <rect x={-160} y={560} width={2240} height={620} fill="#2a4a3a" opacity={0.0} />
          </g>
        )}
      </EnvSvg>
    );
  }
  if (variant === 'street') {
    return (
      <EnvSvg>
        <CommonDefs />
        <rect x={-160} y={-90} width={2240} height={700} fill="url(#duskG)" />
        <rect x={-160} y={560} width={2240} height={700} fill="#5d9a58" />
        <polygon points="-160,1170 2080,1170 2080,820 -160,700" fill="#8a8aa8" />
        <polygon points="-160,700 2080,820 2080,860 -160,740" fill="#6a6a88" />
        <rect x={-160} y={620} width={2240} height={60} fill="#4a4a62" opacity={0.0} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${60 + i * 260},${360 + (i % 2) * 20})`}>
            <rect width={180} height={160} fill={['#8ab4a8', '#c9a0a8', '#a0b0d0', '#d8c0a0'][i]} stroke={C.ink} strokeWidth={5} />
            <polygon points="-16,0 90,-80 196,0" fill="#6a5a7a" stroke={C.ink} strokeWidth={5} />
            <rect x={30} y={60} width={40} height={50} fill="#ffe9b0" /><rect x={110} y={60} width={40} height={50} fill="#ffe9b0" />
          </g>
        ))}
        {[1400, 1700, 1860].map((x, i) => (
          <g key={x}><rect x={x - 10} y={380} width={20} height={200} fill="#4a3a3a" /><circle cx={x} cy={340} r={110 - i * 10} fill={['#4c8a52', '#5d9a58', '#3f7a48'][i]} stroke={C.ink} strokeWidth={5} /></g>
        ))}
        <g transform="translate(880,470) scale(0.35)"><BusSide x={0} y={0} s={1} /></g>
        <rect x={1180} y={200} width={14} height={400} fill="#3a2f3a" />
      </EnvSvg>
    );
  }
  if (variant === 'side') {
    return (
      <EnvSvg>
        <CommonDefs />
        <rect x={-160} y={-90} width={2240} height={1260} fill="#a9784a" />
        <g transform="translate(-300,60) scale(1.5)"><BusSide x={0} y={0} s={1} /></g>
      </EnvSvg>
    );
  }
  // 'stop' – the sunset bus stop (default)
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={760} fill="url(#duskG)" />
      <rect x={-160} y={620} width={2240} height={560} fill="#4c6a5e" />
      <rect x={-160} y={700} width={2240} height={480} fill="#8a8aa8" />
      <rect x={-160} y={700} width={2240} height={26} fill="#a9a9c6" />
      <rect x={-160} y={900} width={2240} height={280} fill="#4a4a62" />
      <g transform="translate(-260,290) scale(1.05)"><BusSide x={0} y={0} s={1} /></g>
      <rect x={1560} y={260} width={14} height={440} fill="#2f2a3a" />
      <rect x={1520} y={230} width={100} height={60} fill="#e8d86a" stroke={C.ink} strokeWidth={4} />
    </EnvSvg>
  );
};
