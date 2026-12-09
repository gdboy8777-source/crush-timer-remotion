import React from 'react';
import {Composition, Still} from 'remotion';
import {CrushTimer} from './CrushTimer';
import {END_SEC} from './data/storyboard';
import {FPS, H, W} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition
      id="CrushTimer"
      component={CrushTimer}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={END_SEC * FPS}
      defaultProps={{audio: false, captions: true}}
    />
    <Still id="Poster" component={CrushTimer} width={W} height={H} defaultProps={{audio: false, captions: false}} />
  </>
);
