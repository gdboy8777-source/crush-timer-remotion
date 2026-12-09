import React, {useMemo} from 'react';
import {C} from '../theme';
import {lerp, rng} from '../lib/anim';
import {Beams} from '../components/FX';
import {CommonDefs, Crowd, EnvSvg, Lamp, makeBox, HALL, poly, Pt, Audience} from './common';

/* =============================  CAFETERIA  ============================= */
export const Cafeteria: React.FC<{variant?: string}> = ({variant}) => {
  const high = variant === 'high';
  const vp: Pt = [960, high ? 330 : 560];
  const tables = useMemo(() => {
    const out: {tl: Pt; tr: Pt; fr: Pt; fl: Pt; i: number}[] = [];
    const lanes = high ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
    lanes.forEach((k, i) => {
      const cx = 960 + k * (high ? 430 : 780);
      const nearY = high ? 1010 : 1040;
      const farY = high ? 420 : 650;
      const fcx = vp[0] + (cx - vp[0]) * 0.2;
      const nw = high ? 250 : 520, fw = high ? 40 : 100;
      out.push({tl: [cx - nw / 2, nearY], tr: [cx + nw / 2, nearY], fr: [fcx + fw / 2, farY], fl: [fcx - fw / 2, farY], i});
    });
    return out;
  }, [high]);
  const crowd = useMemo(() => {
    const r = rng(7);
    const pts: {x: number; y: number; s: number}[] = [];
    const n = high ? 46 : 16;
    for (let i = 0; i < n; i++) {
      const t = r();
      const tb = tables[Math.floor(r() * tables.length)];
      const side = r() > 0.5 ? 1 : -1;
      const x = lerp(tb.tl[0], tb.fl[0], t) + side * lerp(300, 70, t) * (high ? 0.5 : 0.5);
      const y = lerp(tb.tl[1], tb.fl[1], t) - lerp(high ? 200 : 360, high ? 40 : 80, t);
      pts.push({x, y, s: lerp(high ? 0.62 : 0.8, high ? 0.12 : 0.18, t)});
    }
    return pts.sort((a, b) => a.y - b.y);
  }, [tables, high]);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="url(#wallG)" />
      {/* back wall panelling */}
      <rect x={-160} y={high ? 160 : 530} width={2240} height={high ? 160 : 140} fill="#2b3150" />
      <rect x={-160} y={high ? 156 : 526} width={2240} height={8} fill="#6a6f92" />
      {/* windows with sky + mullions */}
      {Array.from({length: 7}, (_, i) => {
        const x = 40 + i * 270;
        const y0 = high ? -20 : 120, h = high ? 170 : 340;
        return (
          <g key={i}>
            <rect x={x} y={y0} width={200} height={h} fill="url(#winG)" stroke="#e6e9fa" strokeWidth={8} />
            <line x1={x + 100} y1={y0} x2={x + 100} y2={y0 + h} stroke="#e6e9fa" strokeWidth={7} />
            <line x1={x} y1={y0 + h * 0.5} x2={x + 200} y2={y0 + h * 0.5} stroke="#e6e9fa" strokeWidth={6} />
            <polygon points={poly([[x, y0 + h], [x + 200, y0 + h], [x + 420, 1100], [x + 160, 1100]])} fill="#ffffff" opacity={0.07} />
          </g>
        );
      })}
      {/* menu boards + doors */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={1180 + i * 150} y={high ? 40 : 150} width={130} height={70} fill="#1e2036" stroke="#0f1020" strokeWidth={4} />
          <rect x={1192 + i * 150} y={(high ? 40 : 150) + 14} width={80} height={8} fill={['#e0b84a', '#d9889a', '#7fb4d8', '#a0d09a'][i]} />
          <rect x={1192 + i * 150} y={(high ? 40 : 150) + 34} width={100} height={7} fill="#7a7da0" />
        </g>
      ))}
      {!high && (
        <g>
          <rect x={1560} y={360} width={200} height={300} fill="#4a3a3e" stroke={C.ink} strokeWidth={6} />
          <rect x={1580} y={390} width={70} height={200} fill="#9aa4cf" opacity={0.5} />
          <rect x={1670} y={390} width={70} height={200} fill="#9aa4cf" opacity={0.5} />
        </g>
      )}
      {/* floor */}
      <rect x={-160} y={vp[1] + (high ? 0 : 90)} width={2240} height={1200} fill="url(#floorG)" />
      <polygon points={poly([[200, vp[1] + 90], [900, vp[1] + 90], [900, 1200], [-160, 1200]])} fill="#fff" opacity={0.05} />
      {/* tables */}
      {tables.map((t) => (
        <g key={t.i}>
          <polygon points={poly([t.tl, t.tr, [t.tr[0], t.tr[1] + 38], [t.tl[0], t.tl[1] + 38]])} fill="#8b8fae" stroke={C.ink} strokeWidth={4} />
          <polygon points={poly([t.tl, t.tr, t.fr, t.fl])} fill="#d9dbef" stroke={C.ink} strokeWidth={5} />
          <polygon points={poly([t.tl, t.tr, t.fr, t.fl])} fill="#ffffff" opacity={0.18} />
          {[0.16, 0.38, 0.58, 0.76].flatMap((p) => [-1, 1].map((sd) => {
            const x = lerp(t.tl[0], t.fl[0], p) + sd * lerp(340, 90, p) * (high ? 0.5 : 1);
            const y = lerp(t.tl[1], t.fl[1], p) + lerp(80, 14, p);
            const sc = lerp(1, 0.22, p);
            return (
              <g key={`${p}${sd}`} transform={`translate(${x},${y}) scale(${sc})`}>
                <ellipse cx={0} cy={36} rx={64} ry={20} fill="rgba(0,0,0,.3)" />
                <rect x={-7} y={10} width={14} height={30} fill="#2a2640" />
                <ellipse cx={0} cy={6} rx={60} ry={18} fill="#6c4c92" stroke={C.ink} strokeWidth={5} />
                <ellipse cx={-8} cy={2} rx={30} ry={6} fill="#9477be" opacity={0.7} />
              </g>
            );
          }))}
        </g>
      ))}
      <Crowd pts={crowd} seed={4} blur={high ? 0 : 1.5} />
      {[220, 700, 1250, 1750].map((x, i) => (
        <Lamp key={i} x={x} y={high ? 250 : 120 + (i % 2) * 40} s={high ? 0.45 : 0.9 - (i % 2) * 0.15} />
      ))}
      <Beams x={500} y={140} angle={-18} spread={26} color="#cdd9ff" opacity={0.12} />
    </EnvSvg>
  );
};

/* ==============================  HALLWAY  ============================== */
export const Hallway: React.FC<{variant?: string}> = ({variant}) => {
  const pt = useMemo(() => makeBox(HALL), []);
  const glass = variant === 'glass';
  const dark = variant === 'dark' || variant === 'stairs';
  const N = 12;
  const quads = useMemo(() => {
    const q: {k: string; pts: Pt[]; f: string}[] = [];
    for (let i = 0; i < N; i++) {
      const d1 = i / N, d2 = (i + 1) / N;
      for (let c = 0; c < 8; c++) {
        q.push({k: `f${i}-${c}`, pts: [pt(d1, c / 8, 0), pt(d1, (c + 1) / 8, 0), pt(d2, (c + 1) / 8, 0), pt(d2, c / 8, 0)], f: (i + c) % 2 ? '#686a88' : '#51536f'});
      }
    }
    return q;
  }, [pt]);
  const wallL = (d1: number, d2: number, v0: number, v1: number) => poly([pt(d1, 0, v0), pt(d2, 0, v0), pt(d2, 0, v1), pt(d1, 0, v1)]);
  const wallR = (d1: number, d2: number, v0: number, v1: number) => poly([pt(d1, 1, v0), pt(d2, 1, v0), pt(d2, 1, v1), pt(d1, 1, v1)]);
  const ceil = (d1: number, d2: number, u0: number, u1: number) => poly([pt(d1, u0, 1), pt(d1, u1, 1), pt(d2, u1, 1), pt(d2, u0, 1)]);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#2a2c44" />
      {/* end of corridor */}
      <polygon points={poly([pt(1, 0, 0), pt(1, 1, 0), pt(1, 1, 1), pt(1, 0, 1)])} fill={dark ? '#14152a' : '#e9eefc'} />
      {!dark && <ellipse cx={960} cy={470} rx={260} ry={190} fill="url(#lampGlow)" opacity={0.9} />}
      {!dark && (
        <g stroke="#7d86ae" strokeWidth={4}>
          <line x1={900} y1={400} x2={900} y2={540} /><line x1={960} y1={400} x2={960} y2={540} /><line x1={1020} y1={400} x2={1020} y2={540} />
        </g>
      )}
      {/* ceiling */}
      <polygon points={poly([pt(0, 0, 1), pt(0, 1, 1), pt(1, 1, 1), pt(1, 0, 1)])} fill="#43456a" />
      {Array.from({length: 6}, (_, i) => (
        <polygon key={i} points={ceil(i / 6 + 0.02, i / 6 + 0.1, 0.32, 0.68)} fill={dark ? '#6b7090' : '#f1f5ff'} />
      ))}
      {/* floor */}
      {quads.map((q) => <polygon key={q.k} points={poly(q.pts)} fill={q.f} />)}
      <polygon points={poly([pt(0, 0.35, 0), pt(0, 0.65, 0), pt(1, 0.65, 0), pt(1, 0.35, 0)])} fill="#fff" opacity={0.12} />
      {/* left wall: lockers */}
      <polygon points={wallL(0, 1, 0, 1)} fill="#3c4468" />
      {Array.from({length: N}, (_, i) => {
        const d1 = i / N, d2 = (i + 1) / N;
        return (
          <g key={i}>
            <polygon points={wallL(d1, d2, 0.02, 0.58)} fill={i % 2 ? '#3a4c72' : '#324468'} stroke="#1c2540" strokeWidth={4} />
            <polygon points={wallL(d1 + (d2 - d1) * 0.2, d1 + (d2 - d1) * 0.8, 0.46, 0.5)} fill="#1c2540" />
            <polygon points={wallL(d1 + (d2 - d1) * 0.3, d1 + (d2 - d1) * 0.7, 0.3, 0.36)} fill="#7f8fb8" opacity={0.7} />
          </g>
        );
      })}
      <polygon points={wallL(0, 1, 0.58, 0.62)} fill="#222c4c" />
      {/* right wall: doors, board, poster */}
      <polygon points={wallR(0, 1, 0, 1)} fill="#4f5273" />
      <polygon points={wallR(0, 1, 0, 0.12)} fill="#33365a" />
      {[[0.1, 0.2], [0.5, 0.58]].map(([a, b], i) => (
        <g key={i}>
          <polygon points={wallR(a, b, 0, 0.74)} fill="#6a463e" stroke={C.ink} strokeWidth={6} />
          <polygon points={wallR(a + (b - a) * 0.3, a + (b - a) * 0.7, 0.4, 0.62)} fill="#b8c4e8" opacity={0.75} />
        </g>
      ))}
      <polygon points={wallR(0.26, 0.42, 0.34, 0.66)} fill="#7e4f48" stroke="#3a2420" strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={wallR(0.28 + i * 0.04, 0.3 + i * 0.04, 0.42 + (i % 2) * 0.08, 0.58 + (i % 2) * 0.04)} fill="#d8cdb8" opacity={0.8} />
      ))}
      <polygon points={wallR(0.7, 0.78, 0.3, 0.7)} fill="#3a2a66" stroke={C.ink} strokeWidth={4} />
      <polygon points={wallR(0.72, 0.76, 0.5, 0.62)} fill="#b9a8ff" opacity={0.8} />
      {/* depth fog + vignette-ish light fall-off */}
      <polygon points={poly([pt(0.55, 0, 0), pt(1, 0, 0), pt(1, 1, 1), pt(0.55, 1, 1)])} fill="#ccd4ff" opacity={0.05} />
      {variant === 'stairs' && <polygon points="760,-90 1160,-90 1240,1200 600,1200" fill="#fff" opacity={0.14} />}
      <Beams x={960} y={420} angle={0} spread={40} len={900} color="#e8eeff" opacity={0.1} />
    </EnvSvg>
  );
};

/* ==============================  LIBRARY  ============================== */
const BOOKS = ['#7a3b3b', '#3b5a7a', '#6a7a3b', '#8a6a3b', '#4a3b7a', '#a05a4a', '#3b7a6a', '#7a6a8a'];
export const Library: React.FC<{variant?: string}> = ({variant}) => {
  const aisle = variant === 'stacks';
  const box = useMemo(() => makeBox(aisle ? {...HALL, fl: 840, fr: 1080, ft: 400, fb: 560} : {nl: -140, nr: 2060, nt: -140, nb: 1220, fl: 560, fr: 1360, ft: 220, fb: 760}), [aisle]);
  const shelf = (side: 0 | 1, d1: number, d2: number) => {
    const pts = [box(d1, side, 0), box(d2, side, 0), box(d2, side, 0.92), box(d1, side, 0.92)];
    return poly(pts);
  };
  const r = useMemo(() => rng(21), []);
  const books = useMemo(() => {
    const out: {side: 0 | 1; d1: number; d2: number; v1: number; v2: number; c: string}[] = [];
    [0, 1].forEach((side) => {
      for (let sh = 0; sh < 5; sh++) {
        for (let b = 0; b < 40; b++) {
          const d1 = b / 40 * (aisle ? 1 : 0.7), d2 = d1 + 0.02;
          out.push({side: side as 0 | 1, d1, d2, v1: 0.06 + sh * 0.17, v2: 0.06 + sh * 0.17 + 0.1 + r() * 0.04, c: BOOKS[Math.floor(r() * BOOKS.length)]});
        }
      }
    });
    return out;
  }, [aisle, r]);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#35364f" />
      <polygon points={poly([box(1, 0, 0), box(1, 1, 0), box(1, 1, 1), box(1, 0, 1)])} fill="#4a4a62" />
      {/* tall window at far end */}
      <rect x={880} y={aisle ? 380 : 280} width={160} height={aisle ? 170 : 380} fill="#fff7e0" opacity={0.95} />
      <ellipse cx={960} cy={aisle ? 470 : 470} rx={260} ry={260} fill="url(#lampGlow)" />
      <polygon points={poly([box(0, 0, 1), box(0, 1, 1), box(1, 1, 1), box(1, 0, 1)])} fill="#3d3f5c" />
      <polygon points={poly([box(0, 0, 0), box(0, 1, 0), box(1, 1, 0), box(1, 0, 0)])} fill="#4b3a3a" />
      <polygon points={poly([box(0, 0.3, 0), box(0, 0.7, 0), box(1, 0.7, 0), box(1, 0.3, 0)])} fill="#8a7a7a" opacity={0.25} />
      {[0, 1].map((s) => <polygon key={s} points={shelf(s as 0 | 1, 0, 1)} fill="#2a2030" stroke={C.ink} strokeWidth={5} />)}
      {books.map((b, i) => (
        <polygon key={i} points={poly([box(b.d1, b.side, b.v1), box(b.d2, b.side, b.v1), box(b.d2, b.side, b.v2), box(b.d1, b.side, b.v2)])} fill={b.c} opacity={0.9} />
      ))}
      {[0, 1].map((s) => [0.05, 0.22, 0.39, 0.56, 0.73, 0.9].map((v) => (
        <polygon key={`${s}${v}`} points={poly([box(0, s, v), box(1, s, v), box(1, s, v + 0.015), box(0, s, v + 0.015)])} fill="#150f1c" />
      )))}
      {/* reading table (non-aisle) */}
      {!aisle && (
        <g>
          <polygon points="360,860 1560,860 1380,720 540,720" fill="#7a5640" stroke={C.ink} strokeWidth={6} />
          <polygon points="360,860 1560,860 1560,900 360,900" fill="#4a3226" stroke={C.ink} strokeWidth={5} />
          <rect x={1080} y={760} width={120} height={22} fill="#eadfc2" stroke={C.ink} strokeWidth={3} transform="rotate(-6 1080 760)" />
          <rect x={520} y={770} width={90} height={16} fill="#6f8ad0" stroke={C.ink} strokeWidth={3} />
        </g>
      )}
      <Lamp x={960} y={100} s={0.8} />
      <Beams x={960} y={420} angle={0} spread={28} len={800} color="#fff3d0" opacity={0.12} />
    </EnvSvg>
  );
};

/* ============================  LECTURE HALL  ============================ */
export const Lecture: React.FC = () => {
  const rows = [0, 1, 2, 3, 4];
  const crowd = useMemo(() => {
    const out: {x: number; y: number; s: number}[] = [];
    rows.forEach((row) => {
      const y = 540 + row * 120;
      const sc = 0.36 + row * 0.07;
      for (let c = 0; c < 7 + row; c++) out.push({x: 140 + (c / (6 + row)) * 1640, y: y - 40, s: sc});
    });
    return out;
  }, []);
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#3d4060" />
      <polygon points="-160,-90 2080,-90 2080,300 -160,300" fill="#4c4f72" />
      <rect x={560} y={80} width={800} height={190} fill="#1f3a30" stroke="#6a5a4a" strokeWidth={10} />
      <circle cx={1500} cy={120} r={44} fill="#e8e6f2" stroke={C.ink} strokeWidth={6} />
      <line x1={1500} y1={120} x2={1500} y2={92} stroke={C.ink} strokeWidth={4} /><line x1={1500} y1={120} x2={1520} y2={128} stroke={C.ink} strokeWidth={4} />
      {[300, 700, 1200, 1600].map((x) => <rect key={x} x={x} y={-60} width={200} height={26} fill="#f1f5ff" opacity={0.95} />)}
      <polygon points="-160,300 2080,300 2080,1170 -160,1170" fill="#4e4f70" />
      {rows.map((row) => {
        const y = 540 + row * 120;
        return (
          <g key={row}>
            <polygon points={poly([[-160, y], [2080, y], [2080, y + 40 + row * 6], [-160, y + 40 + row * 6]])} fill="#7a5640" stroke={C.ink} strokeWidth={5} />
            <polygon points={poly([[-160, y + 40 + row * 6], [2080, y + 40 + row * 6], [2080, y + 120], [-160, y + 120]])} fill="#563a2c" />
          </g>
        );
      })}
      <Crowd pts={crowd} seed={9} />
      {rows.map((row) => {
        const y = 540 + row * 120;
        return <rect key={row} x={-160} y={y - 4} width={2240} height={16 + row * 2} fill="#7a5640" stroke={C.ink} strokeWidth={5} opacity={row < 4 ? 1 : 1} />;
      })}
    </EnvSvg>
  );
};

/* ===========================  EMPTY CLASSROOM  ========================== */
export const Classroom: React.FC = () => (
  <EnvSvg>
    <CommonDefs />
    <rect x={-160} y={-90} width={2240} height={1260} fill="#4b4c68" />
    <rect x={-160} y={760} width={2240} height={500} fill="#3a3b55" />
    <polygon points="-160,760 2080,760 2080,780 -160,780" fill="#2a2b40" />
    <rect x={820} y={120} width={240} height={520} fill="#dfe8c8" stroke="#eee" strokeWidth={10} />
    <circle cx={900} cy={260} r={110} fill="#4c7a48" opacity={0.9} /><circle cx={1000} cy={330} r={120} fill="#5d8f58" opacity={0.9} />
    <line x1={940} y1={120} x2={940} y2={640} stroke="#eee" strokeWidth={8} />
    <polygon points="760,640 1120,640 1380,1170 500,1170" fill="#fff" opacity={0.12} />
    {[0, 1].map((side) => (
      <g key={side} transform={`translate(${side ? 1180 : 300},0)`}>
        <polygon points="0,700 440,700 520,780 -60,780" fill="#7a5640" stroke={C.ink} strokeWidth={5} />
        <rect x={20} y={780} width={14} height={150} fill="#2a2030" /><rect x={440} y={780} width={14} height={150} fill="#2a2030" />
        {[60, 200, 340].map((x) => (
          <g key={x}>
            <rect x={x} y={640} width={90} height={60} fill="#5a3f30" stroke={C.ink} strokeWidth={4} />
            <line x1={x + 10} y1={700} x2={x + 10} y2={760} stroke={C.ink} strokeWidth={4} /><line x1={x + 80} y1={700} x2={x + 80} y2={760} stroke={C.ink} strokeWidth={4} />
          </g>
        ))}
      </g>
    ))}
    <rect x={900} y={640} width={110} height={180} fill="#3a2a30" stroke={C.ink} strokeWidth={6} />
  </EnvSvg>
);

export const AudienceBack = Audience;
