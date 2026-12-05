import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { theme } from '../data/theme';
import { SCENE, DURATION } from '../lib/timing';
import { LayerStack } from '../components/LayerStack';
import { Boundaries } from '../components/Boundaries';
import { CompileFlow } from '../components/CompileFlow';
import { BrainGrowthTimeline } from '../components/BrainGrowthTimeline';
import { CallToAction } from '../components/CallToAction';
import { CaptionTrack } from '../components/CaptionTrack';
import { DemoBadge } from '../components/DemoBadge';
import { AudioBed } from '../components/AudioBed';
import { ColdOpen } from '../components/ColdOpen';
import { LearnerScene } from '../components/LearnerScene';
import { OriginPath } from '../components/OriginPath';
import { ThesisStatement } from '../components/ThesisStatement';
import { UnderstandingScene } from '../components/UnderstandingScene';

export const ExplainerVideo: React.FC<{ includeVoice?: boolean }> = ({
  includeVoice = true,
}) => {
  const frame = useCurrentFrame();
  const finaleLen = SCENE.finale.end - SCENE.finale.start;

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.fontFamily }}>
      {/* 全局纸张纹理：极淡的网格线，呼应米色纸质底 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${theme.bgDeep} 1px, transparent 1px), linear-gradient(90deg, ${theme.bgDeep} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          opacity: 0.25,
        }}
      />

      {/* 镜 0 痛点开场 */}
      <Sequence from={SCENE.coldOpen.start} durationInFrames={SCENE.coldOpen.end - SCENE.coldOpen.start}>
        <ColdOpen />
      </Sequence>

      {/* 镜 1 来源脉络 */}
      <Sequence from={SCENE.origin.start} durationInFrames={SCENE.origin.end - SCENE.origin.start}>
        <OriginPath />
      </Sequence>

      {/* 镜 2 核心主张 */}
      <Sequence from={SCENE.thesis.start} durationInFrames={SCENE.thesis.end - SCENE.thesis.start}>
        <ThesisStatement />
      </Sequence>

      {/* 镜 3 三层架构 + 三道边界 */}
      <Sequence from={SCENE.threeLayers.start} durationInFrames={SCENE.threeLayers.end - SCENE.threeLayers.start}>
        <LayerStack />
        <Boundaries startFrame={300} />
      </Sequence>

      {/* 镜 4 AI 编译 */}
      <Sequence from={SCENE.compile.start} durationInFrames={SCENE.compile.end - SCENE.compile.start}>
        <CompileFlow />
      </Sequence>

      {/* 镜 5 学生自主理解（重点机制） */}
      <Sequence from={SCENE.understanding.start} durationInFrames={SCENE.understanding.end - SCENE.understanding.start}>
        <UnderstandingScene />
      </Sequence>

      {/* 镜 6 脑回路生长 */}
      <Sequence from={SCENE.growth.start} durationInFrames={SCENE.growth.end - SCENE.growth.start}>
        <BrainGrowthTimeline totalFrames={SCENE.growth.end - SCENE.growth.start} />
      </Sequence>

      {/* 镜 7 自主主体 + 口号署名 */}
      <Sequence from={SCENE.finale.start} durationInFrames={finaleLen}>
        <Sequence from={0} durationInFrames={150}>
          <LearnerScene />
        </Sequence>
        <Sequence from={150} durationInFrames={finaleLen - 150}>
          <CallToAction />
        </Sequence>
      </Sequence>

      {/* 示意角标：仅在脑回路生长镜内显示（该镜用演示数据） */}
      {frame >= SCENE.growth.start && frame < SCENE.growth.end && <DemoBadge />}

      {/* 字幕轨：全局字幕时间轴 */}
      <CaptionTrack />

      {/* 音轨：无旁白版仅保留配乐与音效 */}
      <AudioBed includeVoice={includeVoice} />
    </AbsoluteFill>
  );
};

export const COMPOSITION_DURATION = DURATION;
