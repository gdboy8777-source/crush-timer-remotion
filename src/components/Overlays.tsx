import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {W, H, C} from '../theme';
import {easeOutBack, easeOut, clamp, fmtClock, parseClock} from '../lib/anim';
import {montserrat, bengali} from '../fonts';
import subs from '../data/subtitles.json';

export type Overlay =
  | {k: 'age'; y: number; m: number; d: number; clock: string; x?: number; yy?: number; s?: number}
  | {k: 'cite'; text: string}
  | {k: 'title'; lines: string[]; hl?: string; x?: number; yy?: number; align?: 'center' | 'left'}
  | {k: 'big'; lines: string[]}
  | {k: 'dots'; n: number; of: number}
  | {k: 'ask'; lines: string[]}
  | {k: 'letterbox'};

const stroke = {paintOrder: 'stroke' as const, stroke: '#12102a', strokeWidth: 10, strokeLinejoin: 'round' as const};

const AgeStamp: React.FC<Extract<Overlay, {k: 'age'}>> = ({y, m, d, clock, x = W / 2, yy = 300, s = 1}) => {
  const f = useCurrentFrame();
  const t = easeOut(clamp(f / 14));
  const base = parseClock(clock);
  const num = {fontWeight: 900, fontSize: 54};
  const unit = {fontWeight: 700, fontSize: 36, letterSpacing: 3};
  return (
    <div style={{position: 'absolute', left: x, top: yy, transform: `translate(-50%,0) scale(${s * (0.9 + 0.1 * t)})`, opacity: t, fontFamily: montserrat, color: '#fff', textAlign: 'center', textShadow: '0 4px 18px rgba(0,0,0,.7)'}}>
      <div style={{whiteSpace: 'nowrap'}}>
        <span style={num}>{y}</span> <span style={unit}>YEARS</span> <span style={{...unit, color: C.gold}}>·</span> <span style={num}>{m}</span> <span style={unit}>MONTHS</span> <span style={{...unit, color: C.gold}}>·</span> <span style={num}>{d}</span> <span style={unit}>DAYS</span>
      </div>
      <div style={{fontWeight: 700, fontSize: 28, letterSpacing: 4, opacity: 0.85, marginTop: 4}}>{fmtClock(base + f / 30)}</div>
    </div>
  );
};

const Title: React.FC<Extract<Overlay, {k: 'title'}>> = ({lines, hl, x = W / 2, yy = 420, align = 'center'}) => {
  const f = useCurrentFrame();
  let wi = 0;
  return (
    <div style={{position: 'absolute', left: x, top: yy, transform: 'translate(-50%,0)', textAlign: align, fontFamily: montserrat, fontWeight: 800, fontSize: 52, letterSpacing: 2, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,.8)'}}>
      {lines.map((ln, i) => (
        <div key={i} style={{whiteSpace: 'nowrap', lineHeight: 1.25}}>
          {ln.split(' ').map((w, j) => {
            const idx = wi++;
            const t = easeOutBack(clamp((f - idx * 3) / 12));
            const isHl = hl && w.replace(/[^A-Z]/gi, '').toUpperCase() === hl.toUpperCase();
            return (
              <span key={j} style={{display: 'inline-block', marginRight: 14, opacity: clamp((f - idx * 3) / 8), transform: `translateY(${(1 - t) * 24}px) scale(${0.8 + 0.2 * t})`, color: isHl ? C.gold : '#fff'}}>
                {w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Big: React.FC<Extract<Overlay, {k: 'big'}>> = ({lines}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'center', paddingLeft: 180, fontFamily: montserrat}}>
      {lines.map((l, i) => {
        const t = easeOutBack(clamp((f - i * 10) / 14));
        return (
          <div key={i} style={{fontWeight: 900, fontSize: 150, letterSpacing: 6, color: 'rgba(235,240,255,.92)', WebkitTextStroke: '8px #2a2c5a', paintOrder: 'stroke fill', opacity: clamp((f - i * 10) / 8), transform: `translateY(${(1 - t) * 40}px)`}}>
            {l}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Dots: React.FC<Extract<Overlay, {k: 'dots'}>> = ({n, of}) => {
  const f = useCurrentFrame();
  const filled = Math.min(of, n + Math.floor(f / 40));
  return (
    <div style={{position: 'absolute', bottom: 110, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12}}>
      {Array.from({length: of}, (_, i) => (
        <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: i < filled ? '#f6f1d8' : 'rgba(255,255,255,.18)', boxShadow: i < filled ? '0 0 10px rgba(255,240,200,.8)' : 'none'}} />
      ))}
    </div>
  );
};

const Ask: React.FC<Extract<Overlay, {k: 'ask'}>> = ({lines}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 80, top: 56, fontFamily: montserrat, fontWeight: 800, fontSize: 50, lineHeight: 1.18, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,.8)'}}>
      {lines.map((l, i) => (
        <div key={i} style={{opacity: clamp((f - i * 14) / 10), transform: `translateX(${(1 - clamp((f - i * 14) / 14)) * -30}px)`}}>{l}</div>
      ))}
    </div>
  );
};

export const OverlayLayer: React.FC<{items?: Overlay[]}> = ({items = []}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {items.map((o, i) => {
      switch (o.k) {
        case 'age': return <AgeStamp key={i} {...o} />;
        case 'title': return <Title key={i} {...o} />;
        case 'big': return <Big key={i} {...o} />;
        case 'dots': return <Dots key={i} {...o} />;
        case 'ask': return <Ask key={i} {...o} />;
        case 'cite': return (
          <div key={i} style={{position: 'absolute', left: 36, bottom: 30, fontFamily: montserrat, fontWeight: 600, fontSize: 19, color: 'rgba(255,255,255,.62)', letterSpacing: 1}}>{o.text}</div>
        );
        default: return null;
      }
    })}
  </AbsoluteFill>
);

/** Burned-in Bengali captions built from the supplied SRT (rolling two-line style) */
type Cue = {start: number; end: number; text: string; speaker: boolean};
export const Captions: React.FC<{t: number}> = ({t}) => {
  const active = (subs as Cue[]).filter((c) => t >= c.start && t < c.end).slice(-2);
  if (!active.length) return null;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46, pointerEvents: 'none'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        {active.map((c, i) => {
          const a = clamp((t - c.start) / 0.2) * clamp((c.end - t) / 0.2 + 0.5);
          return (
            <div key={c.start + c.text} style={{fontFamily: bengali, fontWeight: 700, fontSize: 50, lineHeight: 1.25, color: '#fff', background: 'rgba(8,8,22,.62)', padding: '2px 26px 6px', borderRadius: 12, opacity: a, textShadow: '0 2px 6px rgba(0,0,0,.9)', whiteSpace: 'nowrap'}}>
              {c.speaker && <span style={{color: C.gold}}>» </span>}
              {c.text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
