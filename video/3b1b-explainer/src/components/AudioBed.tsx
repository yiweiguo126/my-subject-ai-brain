import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENE } from '../lib/timing';

/**
 * 音轨：6 段中文旁白按场景起点用 Sequence 延迟播放 + 程序化配乐 + ping 音效。
 * 每段旁白已按场景窗口精简，在窗口内自然结束。
 */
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

export const AudioBed: React.FC<{ includeVoice?: boolean }> = ({
  includeVoice = true,
}) => {
  return (
    <>
      {includeVoice &&
        VO.map((v) => (
          <Sequence key={v.file} from={v.from} premountFor={30}>
            <Audio src={staticFile(`audio/${v.file}`)} volume={0.95} />
          </Sequence>
        ))}
      <Audio src={staticFile('audio/music.wav')} volume={0.28} />
      <Audio src={staticFile('audio/pings.wav')} volume={0.45} />
    </>
  );
};
