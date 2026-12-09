import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {lerp, noise, rng} from '../lib/anim';
import {Beams} from '../components/FX';
import {CommonDefs, Crowd, EnvSvg, makeBox, poly, Pt, Audience} from './common';

/* ============================  AUDITORIUM  ============================ */
const Curtain: React.FC<{side: 1 | -1; w?: number}> = ({side, w = 360}) => {
  const x0 = side < 0 ? -160 : 2080;
  const folds = 9;
  return (
    <g>
      <polygon points={poly([[x0, -90], [x0 - side * -w, -90], [x0 - side * -w * 0.7, 900], [x0, 1170]])} fill={C.curtain} stroke="#2a0c18" strokeWidth={5} />
      {Array.from({length: folds}, (_, i) => {
        const t = (i + 1) / (folds + 1);
        const xa = x0 + (side < 0 ? 1 : -1) * w * t;
        return <line key={i} x1={xa} y1={-90} x2={xa - (side < 0 ? 1 : -1) * 0 + (side < 0 ? -20 : 20) * 0} y2={900 + 120 * (1 - t)} stroke="#2a0c18" strokeWidth={5} opacity={0.6} />;
      })}
    </g>
  );
};

export const Auditorium: React.FC<{variant?: string}> = ({variant = 'house'}) => {
  const f = useCurrentFrame();
  const gold = variant === 'gold';
  const box = useMemo(() => makeBox({nl: -200, nr: 2120, nt: -200, nb: 1300, fl: 600, fr: 1320, ft: 260, fb: 640}), []);
  if (variant === 'house' || variant === 'gold') {
    return (
      <EnvSvg>
        <CommonDefs />
        <rect x={-160} y={-90} width={2240} height={1260} fill="#1b1830" />
        <rect x={-160} y={-90} width={2240} height={420} fill="#28233e" />
        {/* booth window at the back wall */}
        <rect x={760} y={150} width={400} height={96} fill="#0f1022" stroke="#4a4a6a" strokeWidth={6} />
        <rect x={776} y={162} width={110} height={68} fill="#2b3150" /><rect x={900} y={162} width={110} height={68} fill="#2b3150" />
        <circle cx={1100} cy={198} r={14} fill="#fff" opacity={0.9} />
        {[420, 1500].map((x) => <rect key={x} x={x} y={188} width={30} height={14} fill="#2eb36a" opacity={0.7} />)}
        <Audience rows={11} cols={22} gold={gold} seed={5} base={[960, 1120]} near={0.9} far={0.14} orbs={gold} />
        {gold && <ellipse cx={960} cy={520} rx={900} ry={240} fill="#ffb02e" opacity={0.1 + 0.03 * Math.sin(f / 12)} />}
      </EnvSvg>
    );
  }
  if (variant === 'empty') {
    const rows = 14;
    return (
      <EnvSvg>
        <CommonDefs />
        <rect x={-160} y={-90} width={2240} height={1260} fill="#1e1c34" />
        <polygon points={poly([box(1, 0, 0), box(1, 1, 0), box(1, 1, 1), box(1, 0, 1)])} fill="#2a2742" />
        <rect x={800} y={300} width={320} height={64} fill="#0f1022" stroke="#4a4a6a" strokeWidth={5} />
        <circle cx={1040} cy={332} r={10} fill="#fff" opacity={0.85} />
        <polygon points={poly([box(0, 0, 0), box(0, 1, 0), box(1, 1, 0), box(1, 0, 0)])} fill="#2a2440" />
        {Array.from({length: rows}, (_, i) => {
          const d1 = i / rows + 0.01, d2 = (i + 0.7) / rows;
          return [[0.02, 0.42], [0.58, 0.98]].map(([a, b], k) => (
            <g key={`${i}-${k}`}>
              <polygon points={poly([box(d1, a, 0.0), box(d1, b, 0.0), box(d1, b, 0.12), box(d1, a, 0.12)])} fill="#4e2e66" stroke="#1a1030" strokeWidth={3} />
              <polygon points={poly([box(d1, a, 0.12), box(d1, b, 0.12), box(d2, b, 0.1), box(d2, a, 0.1)])} fill="#8250a8" opacity={0.85} />
              <polygon points={poly([box(d1, a, 0.0), box(d1, b, 0.0), box(d2, b, 0.0), box(d2, a, 0.0)])} fill="#24143a" />
            </g>
          ));
        })}
        {Array.from({length: 10}, (_, i) => <circle key={i} cx={box(i / 10, 0.5, 0)[0] + (i % 2 ? 40 : -40) * (1 - i / 10)} cy={box(i / 10, 0.5, 0)[1]} r={4 * (1 - i / 12)} fill="#ffd77a" opacity={0.7} />)}
        <Beams x={960} y={300} angle={0} spread={30} len={800} opacity={0.08} />
      </EnvSvg>
    );
  }
  // stage seen from the seats
  const spot = variant === 'spot';
  const screen = variant === 'screen';
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill={screen ? '#14122a' : '#18162a'} />
      <rect x={-160} y={-90} width={2240} height={90} fill="#2a0c18" />
      {screen ? (
        <g>
          <rect x={430} y={60} width={1060} height={560} fill="url(#nightG)" stroke="#0d0c1c" strokeWidth={10} />
          <path d="M430,430 C700,350 900,470 1100,400 C1250,350 1400,420 1490,390 L1490,620 L430,620 Z" fill="#5a6fb0" />
          <path d="M430,500 C650,450 900,540 1150,490 C1300,460 1400,520 1490,500 L1490,620 L430,620 Z" fill="#7d90cf" />
        </g>
      ) : (
        <rect x={430} y={100} width={1060} height={520} fill="#12101f" />
      )}
      <Curtain side={-1} w={420} />
      <Curtain side={1} w={420} />
      <rect x={-160} y={-90} width={2240} height={150} fill="#3d1220" opacity={0.0} />
      {/* proscenium valance */}
      <path d="M-160,-90 L2080,-90 L2080,70 L1540,70 L1500,40 L420,40 L380,70 L-160,70 Z" fill="#4a1426" stroke="#240a14" strokeWidth={6} />
      {/* stage floor */}
      <polygon points="-160,640 2080,640 2300,1170 -380,1170" fill="#3b2b36" />
      <polygon points="-160,640 2080,640 2080,660 -160,660" fill="#241a22" />
      {Array.from({length: 16}, (_, i) => <line key={i} x1={960 + (i - 7.5) * 80} y1={640} x2={960 + (i - 7.5) * 240} y2={1170} stroke="#2a1d27" strokeWidth={3} />)}
      {Array.from({length: 24}, (_, i) => <rect key={i} x={240 + i * 62} y={700 + (i % 3) * 8} width={20} height={10} fill="#ffe9b0" opacity={0.35} />)}
      {spot && (
        <g>
          <polygon points="860,-90 1060,-90 1260,860 660,860" fill="#fff" opacity={0.1} />
          <ellipse cx={960} cy={860} rx={300} ry={64} fill="#fff" opacity={0.45} />
        </g>
      )}
      {!screen && <Audience rows={3} cols={14} seed={3} base={[960, 1260]} near={1.5} far={1.0} />}
      <rect x={-160} y={-90} width={2240} height={1260} fill="#05040f" opacity={spot ? 0.45 : 0.25} />
    </EnvSvg>
  );
};

/* ===============================  BOOTH  =============================== */
export const Booth: React.FC<{variant?: string}> = ({variant}) => {
  const f = useCurrentFrame();
  const r = useMemo(() => rng(31), []);
  const lights = useMemo(() => Array.from({length: 54}, (_, i) => ({x: i % 18, y: Math.floor(i / 18), on: r() > 0.4, ph: r() * 6})), [r]);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#1f2038" />
      <polygon points="-160,-90 2080,-90 2080,150 -160,150" fill="#171830" />
      {/* big observation window */}
      <rect x={20} y={170} width={1880} height={480} fill="#0e0e20" stroke="#0b0b18" strokeWidth={22} />
      <g opacity={0.95}>
        <rect x={20} y={170} width={1880} height={480} fill="#1a1630" />
        <rect x={20} y={170} width={1880} height={90} fill="#3d1220" />
        <rect x={700} y={260} width={520} height={190} fill="#120f22" />
        <polygon points="680,260 700,260 700,450 600,450" fill={C.curtain} /><polygon points="1240,260 1220,260 1220,450 1320,450" fill={C.curtain} />
        <polygon points="20,450 1900,450 1900,650 20,650" fill="#2b2038" />
        {Array.from({length: 36}, (_, i) => <rect key={i} x={60 + i * 50} y={470 + (i % 4) * 12} width={14} height={8} fill="#ffe9b0" opacity={0.4} />)}
        <Audience rows={5} cols={22} seed={8} base={[960, 700]} near={0.5} far={0.25} />
        {variant === 'beam' && <polygon points="1100,260 1300,260 1040,700 640,700" fill="#fff" opacity={0.12} />}
      </g>
      <line x1={640} y1={170} x2={640} y2={650} stroke="#0b0b18" strokeWidth={14} /><line x1={1280} y1={170} x2={1280} y2={650} stroke="#0b0b18" strokeWidth={14} />
      <polygon points="20,170 1900,170 1700,300 220,300" fill="#fff" opacity={0.03} />
      {/* console desk */}
      <polygon points="-160,780 2080,780 2080,1170 -160,1170" fill="#2a2a46" stroke="#0f0f1e" strokeWidth={6} />
      <polygon points="-160,780 2080,780 2080,830 -160,830" fill="#3a3a5c" />
      {lights.map((l, i) => (
        <rect key={i} x={60 + l.x * 100} y={850 + l.y * 70} width={56} height={26} rx={4} fill={l.on ? '#f4e6bd' : '#3a3a58'} opacity={l.on ? 0.55 + 0.35 * Math.abs(Math.sin(f / 20 + l.ph)) : 1} stroke="#0f0f1e" strokeWidth={3} />
      ))}
      {/* cork board + cue sheets */}
      <rect x={1560} y={190} width={260} height={220} fill="#8a6a44" stroke="#3a2a1c" strokeWidth={8} opacity={0.0} />
      <circle cx={170} cy={760} r={34} fill="#2d3050" stroke="#0b0b18" strokeWidth={5} />
      <rect x={1600} y={720} width={200} height={70} fill="#e8e0c4" stroke={C.ink} strokeWidth={4} transform="rotate(-4 1600 720)" />
    </EnvSvg>
  );
};

/* ===============================  BONFIRE  ============================== */
export const Bonfire: React.FC = () => {
  const f = useCurrentFrame();
  const crowd = useMemo(() => [200, 460, 700, 900, 1160, 1400, 1640].map((x, i) => ({x, y: 520 + (i % 2) * 40, s: 0.46})), []);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#2a2347" />
      <circle cx={1500} cy={100} r={50} fill="#e8e0ff" opacity={0.7} />
      <path d="M-160,420 C200,300 500,420 900,340 C1300,260 1700,380 2080,320 L2080,1170 L-160,1170Z" fill="#3b2f5a" />
      <path d="M-160,560 C300,470 700,580 1100,500 C1500,430 1800,540 2080,500 L2080,1170 L-160,1170Z" fill="#33284f" />
      {[100, 330, 1700, 1900, 1520].map((x, i) => (
        <g key={x} transform={`translate(${x},${380 + (i % 2) * 40})`}>
          <rect x={-8} y={0} width={16} height={180} fill="#1b1530" />
          <polygon points="-70,40 0,-140 70,40" fill="#241c3e" /><polygon points="-56,-30 0,-190 56,-30" fill="#2a2148" />
        </g>
      ))}
      <rect x={-160} y={650} width={2240} height={520} fill="#463a5a" />
      <Crowd pts={crowd} seed={14} blur={1} />
      {/* log */}
      <rect x={420} y={820} width={1080} height={70} rx={34} fill="#6a4a3a" stroke={C.ink} strokeWidth={7} />
      <ellipse cx={1500} cy={855} rx={20} ry={34} fill="#8a6a50" stroke={C.ink} strokeWidth={6} />
      {/* fire */}
      <g transform="translate(960,1040)">
        <ellipse cx={0} cy={0} rx={420} ry={160} fill="#ff9d1c" opacity={0.2} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-70 + i * 40},0 C${-90 + i * 40 + noise(f / 5 + i) * 22},-120 ${-30 + i * 40},-140 ${-20 + i * 40 + noise(f / 4 + i, 2) * 14},${-210 - i * 10} C${20 + i * 40},-130 ${50 + i * 40},-80 ${-10 + i * 40},0Z`} fill={['#ff6a1c', '#ff9d1c', '#ffc83a', '#fff0a0'][i]} opacity={0.85} />
        ))}
      </g>
    </EnvSvg>
  );
};

export type _P = Pt;
export const _unused = lerp;
