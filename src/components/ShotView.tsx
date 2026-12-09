import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from './Character';
import {Camera} from './Camera';
import {Beams, Bokeh, Dust, Finish, Orb, OrbDefs, Rain, Snow} from './FX';
import {OverlayLayer} from './Overlays';
import {C} from '../theme';
import {clamp} from '../lib/anim';
import type {Grade, Shot} from '../data/storyboard';
import {Cafeteria, Classroom, Hallway, Lecture, Library} from '../envs/school';
import {Auditorium, Bonfire, Booth} from '../envs/theatre';
import {Bus, BusExt} from '../envs/transit';
import {Cafe, Fg, Lab, Notebook, Phone, Portraits, Showcase, Strangers} from '../envs/props';

const ENV: Record<string, React.FC<{variant?: string}>> = {
  cafeteria: Cafeteria, hallway: Hallway, library: Library, lecture: Lecture, classroom: Classroom,
  auditorium: Auditorium, booth: Booth, bonfire: Bonfire, bus: Bus, busExt: BusExt,
  notebook: Notebook, phone: Phone, portraits: Portraits, strangers: Strangers, cafe: Cafe, lab: Lab, showcase: Showcase,
};

const GRADES: Record<Grade, {tint: string; vignette: number; warm: number}> = {
  cool: {tint: 'rgba(86,92,160,0.16)', vignette: 0.55, warm: 0},
  warm: {tint: 'rgba(255,196,140,0.10)', vignette: 0.5, warm: 0.1},
  dusk: {tint: 'rgba(140,80,150,0.14)', vignette: 0.5, warm: 0.12},
  night: {tint: 'rgba(14,14,64,0.34)', vignette: 0.78, warm: 0},
  gold: {tint: 'rgba(90,46,10,0.22)', vignette: 0.62, warm: 0.22},
};
const DEFAULT_GRADE: Record<string, Grade> = {auditorium: 'night', booth: 'night', bonfire: 'night', strangers: 'night', busExt: 'dusk', cafe: 'warm', library: 'warm', lab: 'warm'};

const GUITAR_CASE = (x: number, y: number, s: number, k: number) => (
  <g key={k} transform={`translate(${x},${y}) scale(${s}) rotate(-10)`}>
    <path d="M-60,-150 C-40,-190 40,-190 60,-150 L70,60 C80,120 40,160 0,160 C-40,160 -80,120 -70,60 Z" fill="#1d3a30" stroke={C.ink} strokeWidth={7} />
    <path d="M-34,-130 L-24,60 M34,-130 L24,60" stroke="#2f5a48" strokeWidth={6} fill="none" />
    <rect x={-22} y={-30} width={44} height={22} rx={6} fill="#c9a23a" stroke={C.ink} strokeWidth={4} />
  </g>
);

export const ShotView: React.FC<{shot: Shot; dur: number}> = ({shot, dur}) => {
  const f = useCurrentFrame();
  const Env = ENV[shot.env];
  const grade = GRADES[shot.grade ?? DEFAULT_GRADE[shot.env] ?? 'cool'];
  const fade = shot.cut ? 1 : clamp(f / 7);
  const fx = shot.fx ?? [];
  return (
    <AbsoluteFill style={{opacity: fade, background: '#0c0c1c', overflow: 'hidden'}}>
      <Camera cam={shot.cam ?? 'static'} dur={dur} shake={shot.env === 'notebook' || shot.env === 'phone' ? 1.5 : 3}>
        <Env variant={shot.v} />
        <svg width={2240} height={1260} viewBox="-160 -90 2240 1260" style={{position: 'absolute', left: -160, top: -90}}>
          <OrbDefs />
          <defs>
            <radialGradient id="spotG"><stop offset="0" stopColor="#fff" stopOpacity="0.97" /><stop offset="0.82" stopColor="#f0f3ff" stopOpacity="0.9" /><stop offset="1" stopColor="#cdd6ff" stopOpacity="0" /></radialGradient>
          </defs>
          {shot.spot && <circle cx={shot.spot[0]} cy={shot.spot[1]} r={shot.spot[2] * 1.12} fill="url(#spotG)" />}
          {(shot.cases ?? []).map((c, i) => GUITAR_CASE(c[0], c[1], c[2], i))}
          {(shot.cast ?? []).map((it, i) => (
            <g key={i}>
              <Character c={it.c} x={it.x} y={it.y} s={it.s} face={it.face} pose={it.pose} look={it.look} flip={it.flip} talk={it.talk} blur={it.blur} opacity={it.opacity} legs={it.legs ?? true} tilt={it.tilt} seed={i + 1 + Math.round(shot.t)} rim={it.rim || it.orb !== undefined ? '#ffd27a' : undefined} shadow={shot.env !== 'bus'} />
              {it.orb !== undefined && (
                <Orb x={it.x} y={it.y - 190 * it.s - 40} s={Math.min(1.5, 0.55 + 0.35 * it.s)} timer={it.orb === true ? null : it.orb} seed={i + 2} timerGap={80} />
              )}
            </g>
          ))}
          {(shot.orbs ?? []).map((o, i) => <Orb key={i} x={o[0]} y={o[1]} s={o[2]} timer={o[3]} seed={i + 9} />)}
        </svg>
        {shot.fg && <Fg variant={shot.fg} />}
      </Camera>
      {fx.includes('beam') && <Beams x={960} y={-40} angle={6} spread={20} />}
      {fx.includes('beamWarm') && <Beams x={300} y={-40} angle={-14} spread={22} color="#ffe2a0" opacity={0.2} />}
      {fx.includes('dust') && <Dust n={42} seed={shot.t + 1} />}
      {fx.includes('goldDust') && <Dust n={36} gold seed={shot.t + 2} size={3.4} />}
      {fx.includes('snow') && <Snow seed={shot.t + 3} />}
      {fx.includes('rain') && <Rain seed={shot.t + 4} />}
      {fx.includes('bokeh') && <Bokeh seed={shot.t + 5} />}
      {fx.includes('goldBokeh') && <Bokeh gold n={9} seed={shot.t + 6} opacity={0.3} />}
      <Finish tint={grade.tint} vignette={grade.vignette} warm={grade.warm} />
      <OverlayLayer items={shot.over} />
    </AbsoluteFill>
  );
};
