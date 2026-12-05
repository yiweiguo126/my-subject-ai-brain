import React from 'react';
import { Composition, Still } from 'remotion';
import { ExplainerVideo } from './compositions/ExplainerVideo';
import { Cover } from './compositions/Cover';
import { DURATION, FPS } from './lib/timing';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ExplainerVideo"
        component={ExplainerVideo}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="ExplainerVideoNoVoice"
        component={ExplainerVideo}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ includeVoice: false }}
      />
      <Still id="Cover" component={Cover} width={1920} height={1080} />
      <Still id="CoverSquare" component={Cover} width={1080} height={1080} />
    </>
  );
};
