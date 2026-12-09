import React from 'react';
import {useCurrentFrame} from 'remotion';
import {W, H} from '../theme';
import {easeInOut, lerp, noise} from '../lib/anim';

export type Cam = 'static' | 'push' | 'pull' | 'panL' | 'panR' | 'tiltUp' | 'tiltDown' | 'drift' | 'pushFast';

/** virtual 3D-ish camera: dolly, pan, tilt + subtle handheld shake */
export const Camera: React.FC<{cam: Cam; dur: number; children: React.ReactNode; origin?: [number, number]; shake?: number}> = ({cam, dur, children, origin = [W / 2, H / 2], shake = 3}) => {
  const f = useCurrentFrame();
  const t = easeInOut(Math.min(1, f / Math.max(1, dur)));
  let s = 1.06, tx = 0, ty = 0, rot = 0;
  switch (cam) {
    case 'push': s = lerp(1.04, 1.2, t); break;
    case 'pushFast': s = lerp(1.0, 1.45, t); break;
    case 'pull': s = lerp(1.26, 1.06, t); break;
    case 'panL': s = 1.16; tx = lerp(70, -70, t); break;
    case 'panR': s = 1.16; tx = lerp(-70, 70, t); break;
    case 'tiltUp': s = 1.16; ty = lerp(50, -50, t); break;
    case 'tiltDown': s = 1.16; ty = lerp(-50, 50, t); break;
    case 'drift': s = lerp(1.08, 1.16, t); tx = lerp(-30, 30, t); ty = lerp(14, -14, t); rot = lerp(-0.4, 0.4, t); break;
    default: s = 1.06;
  }
  tx += noise(f / 28, 1) * shake;
  ty += noise(f / 31, 2) * shake;
  rot += noise(f / 40, 3) * 0.12;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${origin[0]}px ${origin[1]}px`, transform: `translate(${tx}px,${ty}px) scale(${s}) rotate(${rot}deg)`}}>
      {children}
    </div>
  );
};
