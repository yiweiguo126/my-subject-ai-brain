import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENE } from '../lib/timing';

// 8 段旁白 → 场景起点（帧）
const VO = [
  { file: 'vo_s0.wav', from: SCENE.coldOpen.start },
  { file: 'vo_s1.wav', from: SCENE.origin.start },
  { file: 'vo_s2.wav', from: SCENE.thesis.start },
  { file: 'vo_s3.wav', from: SCENE.threeLayers.start },
  { file: 'vo_s4.wav', from: SCENE.compile.start },
  { file: 'vo_s5.wav', from: SCENE.understanding.start },
  { file: 'vo_s6.wav', from: SCENE.growth.start },
  { file: 'vo_s7.wav', from: SCENE.finale.start },
];

export const AudioBed: React.FC<{ includeVoice?: boolean }> = ({ includeVoice = true }) => (
  <>
    {/* 配乐全程，音量压低 */}
    <Audio src={staticFile('audio/music.wav')} volume={0.22} />
    {/* ping 音效，对齐关键节点 */}
    <Audio src={staticFile('audio/pings.wav')} volume={0.5} />
    {/* 旁白：无旁白版关闭 */}
    {includeVoice &&
      VO.map((v) => (
        <Sequence key={v.file} from={v.from} premountFor={30}>
          <Audio src={staticFile(`audio/${v.file}`)} volume={0.95} />
        </Sequence>
      ))}
  </>
);
