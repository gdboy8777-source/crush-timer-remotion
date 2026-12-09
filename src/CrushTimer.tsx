import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SHOTS, END_SEC} from './data/storyboard';
import {ShotView} from './components/ShotView';
import {Captions} from './components/Overlays';

export type CrushProps = {
  audio: boolean; // true -> plays public/audio/narration.ogg (your own narration track)
  captions: boolean; // burn the Bengali SRT captions in
};

export const CrushTimer: React.FC<CrushProps> = ({audio, captions}) => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const timeline = useMemo(
    () => [...SHOTS].sort((a, b) => a.t - b.t).map((s, i, arr) => {
      const from = Math.round(s.t * fps);
      const end = Math.round((arr[i + 1]?.t ?? END_SEC) * fps);
      return {shot: s, from, dur: end - from, i};
    }),
    [fps],
  );
  // only mount the shots that can be visible (keeps long renders light)
  const visible = timeline.filter((t) => frame >= t.from - 1 && frame < t.from + t.dur + 8);
  return (
    <AbsoluteFill style={{background: '#0c0c1c'}}>
      {audio && <Audio src={staticFile('audio/narration.ogg')} />}
      {visible.map((t) => (
        <Sequence key={t.i} from={t.from} durationInFrames={t.dur + 8} name={`${t.shot.env}@${t.shot.t}s`}>
          <ShotView shot={t.shot} dur={t.dur} />
        </Sequence>
      ))}
      {captions && <Captions t={frame / fps} />}
    </AbsoluteFill>
  );
};
