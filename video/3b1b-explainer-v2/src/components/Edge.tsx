import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { theme } from '../data/theme';

export const Edge: React.FC<{
  x1: number; y1: number; x2: number; y2: number;
  appearFrame: number;
  kind: 'derived' | 'link';
}> = ({ x1, y1, x2, y2, appearFrame, kind }) => {
  const frame = useCurrentFrame();
  if (frame < appearFrame) return null;
  const t = interpolate(frame, [appearFrame, appearFrame + 30], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const color = kind === 'link' ? theme.accent : theme.primarySoft;
  const len = Math.hypot(x2 - x1, y2 - y1);

  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={color}
      strokeWidth={kind === 'link' ? 5 : 4}
      strokeDasharray={kind === 'link' ? '12 10' : `${len}`}
      strokeDashoffset={kind === 'link' ? 0 : (1 - t) * len}
      opacity={t}
    />
  );
};
