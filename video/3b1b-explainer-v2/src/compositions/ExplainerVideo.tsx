import React from 'react';
import { Sequence } from 'remotion';
import { SCENE } from '../lib/timing';
import { ColdOpen } from '../components/ColdOpen';
import { OriginPath } from '../components/OriginPath';
import { ThesisStatement } from '../components/ThesisStatement';
import { LayerStack } from '../components/LayerStack';
import { CompileFlow } from '../components/CompileFlow';
import { UnderstandingScene } from '../components/UnderstandingScene';
import { BrainGrowthTimeline } from '../components/BrainGrowthTimeline';
import { FinaleScene } from '../components/FinaleScene';
import { CaptionTrack } from '../components/CaptionTrack';
import { DemoBadge } from '../components/DemoBadge';
import { AudioBed } from '../components/AudioBed';

const dur = (s: { start: number; end: number }) => s.end - s.start;

export const ExplainerVideo: React.FC<{ includeVoice?: boolean }> = ({
  includeVoice = true,
}) => {
  return (
    <>
      <Sequence from={SCENE.coldOpen.start} durationInFrames={dur(SCENE.coldOpen)}>
        <ColdOpen />
      </Sequence>
      <Sequence from={SCENE.origin.start} durationInFrames={dur(SCENE.origin)}>
        <OriginPath />
      </Sequence>
      <Sequence from={SCENE.thesis.start} durationInFrames={dur(SCENE.thesis)}>
        <ThesisStatement />
      </Sequence>
      <Sequence from={SCENE.threeLayers.start} durationInFrames={dur(SCENE.threeLayers)}>
        <LayerStack />
      </Sequence>
      <Sequence from={SCENE.compile.start} durationInFrames={dur(SCENE.compile)}>
        <CompileFlow />
      </Sequence>
      <Sequence from={SCENE.understanding.start} durationInFrames={dur(SCENE.understanding)}>
        <UnderstandingScene />
      </Sequence>
      <Sequence from={SCENE.growth.start} durationInFrames={dur(SCENE.growth)}>
        <BrainGrowthTimeline totalFrames={dur(SCENE.growth)} />
      </Sequence>
      <Sequence from={SCENE.finale.start} durationInFrames={dur(SCENE.finale)}>
        <FinaleScene />
      </Sequence>

      {/* 示意角标：仅生长镜常驻 */}
      <Sequence from={SCENE.growth.start} durationInFrames={dur(SCENE.growth)}>
        <DemoBadge />
      </Sequence>

      {/* 字幕轨贯穿全片 */}
      <CaptionTrack />

      {/* 音轨 */}
      <AudioBed includeVoice={includeVoice} />
    </>
  );
};
