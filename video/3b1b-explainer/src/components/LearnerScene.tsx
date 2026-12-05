import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';

/** 自主主体：数字「一学期」放大，三条边界复用小 chip。 */
export const LearnerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame;

  const head = spring({ frame: local - 3, fps, config: { damping: 200 } });
  const numPop = spring({ frame: local - 30, fps, config: { damping: 14, mass: 0.7 } });
  const numScale = interpolate(numPop, [0, 1], [0.6, 1]);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: interpolate(head, [0, 1], [0, 1]),
          fontFamily: theme.fontFamily,
          fontSize: 52,
          fontWeight: 700,
          color: theme.ink,
        }}
      >
        材料自己选
      </div>
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 0,
          right: 0,
          textAlign: 'center',
          transform: `scale(${numScale})`,
          fontFamily: theme.fontFamily,
          fontSize: 120,
          fontWeight: 900,
          color: theme.primary,
        }}
      >
        知识自己长
      </div>
      <div
        style={{
          position: 'absolute',
          top: 490,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: interpolate(local, [50, 70], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          fontFamily: theme.fontFamily,
          fontSize: 46,
          fontWeight: 700,
          color: theme.accent,
        }}
      >
        学到的都是你的
      </div>

      <div
        style={{
          position: 'absolute',
          top: 640,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: interpolate(local, [90, 115], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          fontFamily: theme.fontFamily,
          fontSize: 34,
          fontWeight: 600,
          color: theme.muted,
        }}
      >
        笔记留在本机 · 不收交 · 不比较 · 掌握度由学生作答后更新
      </div>
    </div>
  );
};
