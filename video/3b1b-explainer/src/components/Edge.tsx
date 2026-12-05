import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { theme } from '../data/theme';
import { smoothOut } from '../lib/easing';

/** 连线：用 strokeDashoffset 做绘线动画。kind=link 为橙虚线（概念间连接）。 */
export const Edge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  appearFrame: number;
  kind: 'derived' | 'link';
}> = ({ x1, y1, x2, y2, appearFrame, kind }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [appearFrame, appearFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });
  if (p <= 0) return null;

  const len = Math.hypot(x2 - x1, y2 - y1);
  const color = kind === 'link' ? theme.accent : theme.primarySoft;

  return (
    <svg
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        pointerEvents: 'none',
      }}
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={kind === 'link' ? 5 : 3}
        strokeDasharray={kind === 'link' ? '10 8' : undefined}
        style={{
          strokeDashoffset: kind === 'link' ? undefined : len * (1 - p),
          opacity: kind === 'link' ? p : 1,
        }}
      />
    </svg>
  );
};
