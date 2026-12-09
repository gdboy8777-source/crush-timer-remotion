import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../theme';
import {hand, montserrat} from '../fonts';
import {CommonDefs, EnvSvg} from './common';
import {Character} from '../components/Character';

const INK = '#27348a';

/* ============================  NOTEBOOK (top-down)  ============================ */
const Mitt: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => {
  const f = useCurrentFrame();
  const wob = Math.sin(f / 5) * 5;
  return (
    <g transform={`translate(${x + wob},${y}) rotate(${rot})`}>
      <path d="M200,420 L0,160" stroke={C.ink} strokeWidth={96} strokeLinecap="round" />
      <path d="M200,420 L0,160" stroke="#e3a21a" strokeWidth={80} strokeLinecap="round" />
      <ellipse cx={-6} cy={150} rx={70} ry={60} fill={C.skin} stroke={C.ink} strokeWidth={9} />
      <rect x={-130} y={90} width={300} height={22} rx={11} fill="#3858d8" stroke={C.ink} strokeWidth={5} transform="rotate(-50 0 100)" />
    </g>
  );
};

export const Notebook: React.FC<{variant?: string}> = ({variant = 'list'}) => {
  const f = useCurrentFrame();
  if (variant === 'cue') return <CueSheet />;
  const rows = [['Maya', '4s'], ['Jon', '9s'], ['R.', '11s'], ['Sam', '31s'], ['Lea', '2 mo'], ['Cam', '11s'], ['Eli', '4s'], ['Noa', '9s'], ['Pia', '3s'], ['Dev', '41s']];
  const lines = Array.from({length: 17}, (_, i) => 150 + i * 46);
  const crossed = variant === 'crossed';
  const blurry = variant === 'blur';
  return (
    <EnvSvg blur={blurry ? 5 : 0}>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#2b2c44" />
      <rect x={-160} y={-90} width={2240} height={1260} fill="url(#lampGlow)" opacity={0.0} />
      <g transform="rotate(-5 960 540) translate(0,10)">
        <rect x={80} y={70} width={1790} height={980} rx={26} fill="#2f5648" stroke={C.ink} strokeWidth={8} />
        <rect x={110} y={96} width={820} height={930} fill={C.paper} stroke="#b9a878" strokeWidth={4} />
        <rect x={950} y={96} width={890} height={930} fill="#f3e8c4" stroke="#b9a878" strokeWidth={4} />
        <rect x={930} y={96} width={22} height={930} fill="#cdbb88" />
        {lines.map((y) => <line key={y} x1={130} y1={y} x2={915} y2={y} stroke="#8ea0cf" strokeWidth={2} opacity={0.7} />)}
        {lines.map((y) => <line key={y} x1={970} y1={y} x2={1830} y2={y} stroke="#8ea0cf" strokeWidth={2} opacity={0.7} />)}
        <line x1={640} y1={96} x2={640} y2={1026} stroke="#d07a7a" strokeWidth={3} opacity={0.6} />
        {(variant === 'list' || variant === 'cols' || crossed || blurry) && (
          <g fontFamily={hand} fontWeight={700} fill={INK} fontSize={38}>
            {(variant === 'cols' || variant === 'list') && <text x={150} y={142} fontSize={34} letterSpacing={2}>WHAT WE CHANGED</text>}
            {(variant === 'cols' || variant === 'list') && <text x={680} y={142} fontSize={34} letterSpacing={2}>SECONDS</text>}
            {rows.map((r, i) => (
              <g key={i}>
                <text x={150} y={196 + i * 46}>{r[0]}</text>
                <text x={690} y={196 + i * 46}>{r[1]}</text>
                {crossed && i % 3 === 1 && <line x1={140} y1={186 + i * 46} x2={830} y2={190 + i * 46} stroke={INK} strokeWidth={5} />}
              </g>
            ))}
            {rows.map((r, i) => <text key={`b${i}`} x={990} y={196 + i * 46} opacity={0.8}>{r[0].toLowerCase()} · {r[1]}</text>)}
          </g>
        )}
        {variant === 'cols' && (
          <g fontFamily={hand} fontWeight={700} fill={INK} fontSize={40}>
            <text x={990} y={142} fontSize={34}>C. at m.</text>
            {['4 s', '9 s', '31 s'].map((t, i) => <g key={t}><text x={1020} y={230 + i * 60}>{t}</text><rect x={1230} y={198 + i * 60} width={60} height={40} fill="none" stroke={INK} strokeWidth={3} /></g>)}
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1450 - i * 40},620 A${100 + i * 40},${100 + i * 40} 0 0 1 ${1450 + i * 40},620`} fill="none" stroke={INK} strokeWidth={4} opacity={0.9} />)}
          </g>
        )}
        {variant === 'tess' && (
          <g fontFamily={hand} fontWeight={700} fill={INK}>
            <text x={1150} y={330} fontSize={74}>TESS</text><text x={1330} y={300} fontSize={60}>?</text>
            <text x={1030} y={450} fontSize={50}>DAY 10 ← 2</text>
            <text x={1030} y={520} fontSize={40} opacity={0.8}>two lights. why?</text>
          </g>
        )}
        {variant === 'eye' && (
          <g fill="none" stroke={INK} strokeWidth={5}>
            <path d="M1060,520 Q1160,430 1260,520 Q1160,610 1060,520Z" /><circle cx={1160} cy={520} r={22} />
            <circle cx={1450} cy={520} r={52} /><line x1={1450} y1={520} x2={1450} y2={486} /><line x1={1450} y1={520} x2={1474} y2={530} />
            <line x1={1020} y1={300} x2={1700} y2={304} /><line x1={1020} y1={344} x2={1600} y2={346} /><line x1={1020} y1={388} x2={1680} y2={390} />
          </g>
        )}
        {variant === 'fan' && (
          <g fill="none" stroke={INK} strokeWidth={5}>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1100 - i * 36},640 A${60 + i * 50},${60 + i * 50} 0 0 1 ${1100 + i * 36 + 330},640`} />)}
            <rect x={1040} y={600} width={160} height={36} />
          </g>
        )}
        {variant === 'prom' && (
          <g fontFamily={hand} fontWeight={700} fill={INK} fontSize={40}>
            {rows.map((r, i) => <text key={i} x={150} y={196 + i * 46}>{r[0]}</text>)}
          </g>
        )}
      </g>
      {(variant === 'tess' || variant === 'eye' || variant === 'fan' || variant === 'blur') && <Mitt x={1500 + Math.sin(f / 30) * 6} y={720} rot={-6} />}
    </EnvSvg>
  );
};

/* ==================================  PHONE  ================================== */
export const Phone: React.FC = () => (
  <EnvSvg>
    <CommonDefs />
    <defs><linearGradient id="deskG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c98a58" /><stop offset="1" stopColor="#8a5a3c" /></linearGradient></defs>
    <rect x={-160} y={-90} width={2240} height={1260} fill="url(#deskG)" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={-160} y1={i * 110 - 60} x2={2080} y2={i * 110 - 40} stroke="#6a432c" strokeWidth={3} opacity={0.4} />)}
    <polygon points="30,-60 330,-100 420,330 120,380" fill="#4a7a62" stroke={C.ink} strokeWidth={6} />
    <g transform="rotate(-8 960 540)">
      <rect x={640} y={0} width={560} height={1100} rx={80} fill="#15131f" stroke="#050510" strokeWidth={8} />
      <rect x={662} y={26} width={516} height={1050} rx={62} fill="#f7f7fb" />
      <rect x={830} y={40} width={180} height={34} rx={17} fill="#15131f" />
      <rect x={700} y={130} width={440} height={280} rx={26} fill="#3a3a4a" />
      <ellipse cx={920} cy={270} rx={150} ry={50} fill="#14231f" stroke="#000" strokeWidth={6} transform="rotate(-20 920 270)" />
      <text x={920} y={500} textAnchor="middle" fontFamily={montserrat} fontWeight={900} fontSize={54} fill="#1a1a2a">TWICE AS MANY</text>
      {[560, 610, 650, 690, 730, 770, 810].map((y, i) => <rect key={y} x={706} y={y + 30} width={i % 3 === 2 ? 260 : 428} height={14} rx={7} fill="#9a9ab0" />)}
    </g>
    {[0, 1].map((s) => (
      <g key={s} transform={`translate(${s ? 1380 : 440},980)`}>
        <rect x={-70} y={40} width={150} height={260} rx={50} fill="#e3a21a" stroke={C.ink} strokeWidth={8} transform={`rotate(${s ? 20 : -20})`} />
        <ellipse cx={0} cy={0} rx={74} ry={64} fill={C.skin} stroke={C.ink} strokeWidth={9} />
      </g>
    ))}
  </EnvSvg>
);

/* ===============================  PORTRAIT SLIDES  ============================== */
const Portrait: React.FC<{x: number; hair: string; label?: string; w?: number}> = ({x, hair, w = 190}) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-w / 2} y={-w / 2 - 20} width={w} height={w + 40} fill="#4a5a82" stroke="#2a3552" strokeWidth={8} />
    <rect x={-w / 2 + 12} y={-w / 2 - 8} width={w - 24} height={w + 16} fill="#f0e6e0" />
    <circle cy={6} r={w * 0.28} fill="#fbeee6" stroke={C.ink} strokeWidth={5} />
    <path d={`M${-w * 0.3},-4 C${-w * 0.3},${-w * 0.42} ${w * 0.3},${-w * 0.42} ${w * 0.3},-4 C${w * 0.15},${-w * 0.2} ${-w * 0.15},${-w * 0.2} ${-w * 0.3},-4Z`} fill={hair} stroke={C.ink} strokeWidth={4} />
    <circle cx={-w * 0.1} cy={8} r={4} fill={C.ink} /><circle cx={w * 0.1} cy={8} r={4} fill={C.ink} />
    <path d={`M${-w * 0.08},${w * 0.12} Q0,${w * 0.18} ${w * 0.08},${w * 0.12}`} stroke={C.ink} strokeWidth={3} fill="none" />
    <path d={`M${-w * 0.45},${w * 0.7} C${-w * 0.4},${w * 0.4} ${w * 0.4},${w * 0.4} ${w * 0.45},${w * 0.7}Z`} fill="#8a7ab0" />
  </g>
);

export const Portraits: React.FC<{variant?: string}> = ({variant = 'ladder'}) => {
  const three = variant === 'three';
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill={three ? '#171a34' : '#1d3b32'} />
      {!three && <rect x={-160} y={560} width={2240} height={30} fill="#7a5a44" />}
      <rect x={three ? 560 : 330} y={three ? 90 : 160} width={three ? 800 : 1260} height={three ? 330 : 420} fill="#f2efe8" stroke="#2a2b3c" strokeWidth={10} opacity={three ? 0.96 : 1} />
      {three ? (
        <g transform="translate(960,260)">
          {['#6a4630', '#3a2a26', '#8c3d26'].map((h, i) => <Portrait key={i} x={(i - 1) * 250} hair={h} w={170} />)}
        </g>
      ) : (
        <g>
          <g transform="translate(960,360)">
            {['#2a2230', '#e5c46a', '#6a4630', '#e0672a'].map((h, i) => <Portrait key={i} x={(i - 1.5) * 280} hair={h} />)}
          </g>
          {[0, 5, 10, 15].map((n, i) => (
            <text key={n} x={960 + (i - 1.5) * 280 - (i === 0 ? 150 : i === 3 ? -130 : 0) + (i === 0 ? 0 : 0)} y={650} textAnchor="middle" fontFamily={montserrat} fontWeight={800} fontSize={44} fill="#222" opacity={0.0}>{n}</text>
          ))}
          <g fontFamily={montserrat} fontWeight={800} fontSize={44} fill="#1c1c2c" textAnchor="middle">
            {[0, 5, 10, 15].map((n, i) => <text key={n} x={960 + (i - 1.5) * 280} y={640}>{n}</text>)}
          </g>
        </g>
      )}
    </EnvSvg>
  );
};

/* =============================  STRANGERS BOOKSHELF  ============================ */
export const Strangers: React.FC = () => {
  const f = useCurrentFrame();
  const cols = ['#2f3a6a', '#2f6a5a', '#4a3a7a', '#5a4a8a', '#2a5a7a', '#3a7a5a'];
  const N = 15;
  return (
    <EnvSvg>
      <CommonDefs />
      <rect x={-160} y={-90} width={2240} height={1260} fill="#201a30" />
      <rect x={-160} y={900} width={2240} height={300} fill="#150f20" />
      {Array.from({length: N}, (_, i) => {
        const fr = i === 7;
        const h = 760 + ((i * 37) % 80);
        const x = -80 + i * 150;
        return (
          <g key={i}>
            <rect x={x} y={900 - h} width={fr ? 44 : 130} height={h} fill={fr ? '#fff7d8' : cols[i % cols.length]} stroke={C.ink} strokeWidth={4} opacity={fr ? 1 : 0.95} />
            <text transform={`translate(${x + (fr ? 32 : 78)},${900 - h + 40}) rotate(90)`} fontFamily={montserrat} fontWeight={800} fontSize={fr ? 26 : 60} fill={fr ? '#665a30' : '#f1f1ff'} letterSpacing={6}>{fr ? 'FRIENDS' : 'STRANGERS'}</text>
          </g>
        );
      })}
      <ellipse cx={1050} cy={500} rx={260 + Math.sin(f / 10) * 8} ry={520} fill="#fff1b0" opacity={0.18} />
    </EnvSvg>
  );
};

/* ===============================  CAFE / LAB / MOON  =============================== */
export const Cafe: React.FC = () => (
  <EnvSvg>
    <CommonDefs />
    <rect x={-160} y={-90} width={2240} height={1260} fill="#c9826a" />
    <rect x={-160} y={560} width={2240} height={620} fill="#e8c4a0" />
    <rect x={-160} y={540} width={2240} height={30} fill="#f0dcc0" />
    <rect x={1320} y={120} width={440} height={400} fill="#cfd8f0" stroke="#fff" strokeWidth={10} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={1350 + i * 100} y={300 - (i % 2) * 60} width={70} height={220 + (i % 2) * 60} fill="#8f9cc8" />)}
    <circle cx={1750} cy={180} r={26} fill="#f7e6a0" opacity={0.0} />
    <rect x={280} y={160} width={140} height={160} fill="#f4dccc" stroke="#7a3a3a" strokeWidth={8} /><path d="M310,280 C340,200 380,220 390,270Z" fill="#d86a6a" />
    <rect x={130} y={150} width={70} height={90} fill="#fff0e0" stroke="#7a3a3a" strokeWidth={6} />
    <g transform="translate(120,520)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 6},330 C${i * 40 - 40},${100 - i * 30} ${i * 50 + 20},${40 - i * 20} ${120 + i * 28},${-60 + i * 20}`} stroke="#2e5a46" strokeWidth={30} fill="none" strokeLinecap="round" />)}<rect x={20} y={310} width={130} height={110} rx={14} fill="#c46a8a" stroke={C.ink} strokeWidth={5} /></g>
    <g transform="translate(980,0)"><line x1={0} y1={-90} x2={0} y2={90} stroke={C.ink} strokeWidth={4} /><path d="M-90,160 Q-80,80 0,70 Q80,80 90,160Z" fill="#b84a6a" stroke={C.ink} strokeWidth={5} /><ellipse cx={0} cy={200} rx={160} ry={80} fill="#ffd28a" opacity={0.2} /></g>
  </EnvSvg>
);

export const Lab: React.FC = () => (
  <EnvSvg>
    <CommonDefs />
    <rect x={-160} y={-90} width={2240} height={1260} fill="#7c7e9e" />
    <polygon points="1100,-90 1700,-90 1700,500 1100,520" fill="#9a9cba" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={1120} y={-70 + i * 40} width={560} height={18} fill="#d8daee" opacity={0.7} />)}
    <circle cx={720} cy={160} r={50} fill="#eee" stroke={C.ink} strokeWidth={6} /><line x1={720} y1={160} x2={720} y2={126} stroke={C.ink} strokeWidth={4} /><line x1={720} y1={160} x2={744} y2={170} stroke={C.ink} strokeWidth={4} />
    <rect x={-160} y={640} width={2240} height={540} fill="#4e4f6c" />
    <polygon points="280,620 820,620 900,700 200,700" fill="#a0a4c2" stroke={C.ink} strokeWidth={5} />
    <rect x={430} y={420} width={260} height={200} fill="#c8c6d4" stroke={C.ink} strokeWidth={6} /><rect x={450} y={440} width={220} height={150} fill="#2a2b3c" />
    <circle cx={560} cy={510} r={36} fill="#d8c6c0" /><circle cx={560} cy={520} r={10} fill={C.ink} />
  </EnvSvg>
);

export const Showcase: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <EnvSvg>
      <CommonDefs />
      <defs><radialGradient id="moonG"><stop offset="0" stopColor="#f6f7ff" /><stop offset="0.75" stopColor="#dce4ff" /><stop offset="1" stopColor="#a8b8ff" stopOpacity="0" /></radialGradient></defs>
      <rect x={-160} y={-90} width={2240} height={1260} fill="url(#nightG)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-160} y={i * 100 - 20} width={2240} height={100} fill={i % 2 ? '#3a5aa8' : '#2a468f'} opacity={0.25} />)}
      <path d="M-160,760 C300,640 700,780 1100,700 C1500,630 1800,740 2080,700 L2080,1170 L-160,1170Z" fill="#7690d8" />
      <path d="M-160,860 C300,780 800,900 1200,820 C1600,760 1900,860 2080,830 L2080,1170 L-160,1170Z" fill="#a4b8f0" />
      <circle cx={960} cy={560} r={330} fill="url(#moonG)" />
      <circle cx={960} cy={560} r={290} fill="#f2f4ff" />
      {[[240, 160], [1700, 120], [1500, 300], [380, 420]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${f * 0.2 + i * 20})`} stroke="#fff" strokeWidth={4} opacity={0.8}>
          {[0, 60, 120].map((a) => <line key={a} x1={-40} y1={0} x2={40} y2={0} transform={`rotate(${a})`} />)}
        </g>
      ))}
    </EnvSvg>
  );
};

/** foreground table surfaces (drawn after the cast) */
export const Fg: React.FC<{variant: string}> = ({variant}) => {
  if (variant === 'cTable') {
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <polygon points="-200,1000 2120,1000 2120,1200 -200,1200" fill="#8b8fae" stroke={C.ink} strokeWidth={5} />
        <polygon points="-200,860 2120,860 2200,1000 -280,1000" fill="#dcdff3" stroke={C.ink} strokeWidth={6} />
        <polygon points="-200,860 2120,860 2200,1000 -280,1000" fill="#fff" opacity={0.2} />
        <g transform="translate(960,930)">
          <polygon points="-220,0 220,0 190,50 -190,50" fill="#c8cadd" stroke={C.ink} strokeWidth={5} />
          <rect x={-140} y={-24} width={90} height={26} rx={8} fill="#d86a5a" stroke={C.ink} strokeWidth={4} />
          <rect x={-30} y={-24} width={80} height={26} rx={8} fill="#e8c14a" stroke={C.ink} strokeWidth={4} />
          <rect x={80} y={-34} width={36} height={40} rx={6} fill="#cfe4f4" stroke={C.ink} strokeWidth={4} />
        </g>
      </svg>
    );
  }
  if (variant === 'cafeTable') {
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <ellipse cx={960} cy={960} rx={820} ry={130} fill="#f0d8b4" stroke={C.ink} strokeWidth={7} />
        <rect x={900} y={960} width={120} height={200} fill="#c8a47a" />
        <g transform="translate(700,880)"><rect x={-44} y={-60} width={88} height={78} rx={14} fill="#fff" stroke={C.ink} strokeWidth={6} /><ellipse cx={0} cy={-60} rx={44} ry={12} fill="#7a4a30" /></g>
        <g transform="translate(1220,880)"><rect x={-44} y={-60} width={88} height={78} rx={14} fill="#fff" stroke={C.ink} strokeWidth={6} /><ellipse cx={0} cy={-60} rx={44} ry={12} fill="#7a4a30" /></g>
        <rect x={956} y={830} width={8} height={90} fill="#3a7a5a" /><circle cx={960} cy={822} r={18} fill="#f06a8a" stroke={C.ink} strokeWidth={4} />
      </svg>
    );
  }
  if (variant === 'wood') {
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <polygon points="-200,880 2120,880 2120,1200 -200,1200" fill="#6a4a3c" stroke={C.ink} strokeWidth={6} />
        <polygon points="-200,880 2120,880 2140,910 -220,910" fill="#8a6650" />
      </svg>
    );
  }
  return null;
};

const CueSheet: React.FC = () => (
  <EnvSvg>
    <CommonDefs />
    <rect x={-160} y={-90} width={2240} height={1260} fill="#7a5a44" />
    <g transform="rotate(-2 960 540)">
      <rect x={300} y={60} width={1320} height={940} fill="#efe3bd" stroke="#b9a878" strokeWidth={5} />
      <circle cx={960} cy={60} r={14} fill="#b02a2a" stroke={C.ink} strokeWidth={4} />
      <text x={960} y={170} textAnchor="middle" fontFamily={montserrat} fontWeight={700} fontSize={54} fill="#2a2a46" letterSpacing={3}>WINTER SHOWCASE · ACT 9 · TESS</text>
      <rect x={380} y={220} width={1160} height={640} fill="none" stroke="#2a2a46" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={380} y1={300 + i * 110} x2={1540} y2={300 + i * 110} stroke="#2a2a46" strokeWidth={3} />)}
      <line x1={620} y1={220} x2={620} y2={860} stroke="#2a2a46" strokeWidth={3} /><line x1={1180} y1={220} x2={1180} y2={860} stroke="#2a2a46" strokeWidth={3} />
      <g fontFamily={hand} fontWeight={700} fontSize={40} fill={INK}>
        {['CUE', '17', '18', '19', '20'].map((t, i) => <text key={i} x={400} y={270 + i * 110}>{t}</text>)}
        {['LINE', 'house to half', 'warm wash', 'one line…', 'spot only'].map((t, i) => <text key={i} x={640} y={270 + i * 110}>{t}</text>)}
        {['ACTION', 'fade 3s', 'snow loop', 'WAIT', 'blackout'].map((t, i) => <text key={i} x={1200} y={270 + i * 110}>{t}</text>)}
      </g>
    </g>
  </EnvSvg>
);
