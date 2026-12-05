import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme, NodeKind } from '../data/theme';

export const Node: React.FC<{
  kind: NodeKind;
  label: string;
  x: number;
  y: number;
  appearFrame: number;
  labelSide?: 'bottom' | 'right';
  confidence?: string;
}> = ({ kind, label, x, y, appearFrame, labelSide = 'bottom', confidence }) => {
  const frame = useCurrentFrame();
  const appear = spring({ frame: frame - appearFrame, fps: 30, config: { damping: 12 } });
  if (frame < appearFrame) return null;

  const r = kind === 'course' ? 34 : kind === 'concept' ? 26 : 24;
  const color = theme.node[kind];

  return (
    <div
      style={{
        position: 'absolute', left: x, top: y,
        transform: `translate(-50%, -50%) scale(${0.5 + appear * 0.5})`,
        opacity: appear,
      }}
    >
      <div
        style={{
          width: r * 2, height: r * 2, borderRadius: '50%',
          background: color,
          border: confidence === 'low' ? `3px dashed ${theme.paper}` : 'none',
          boxShadow: `0 0 ${18 + appear * 12}px ${color}55`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          fontFamily: theme.fontFamily, fontSize: 24, fontWeight: 700,
          color: theme.ink, whiteSpace: 'nowrap',
          ...(labelSide === 'right'
            ? { left: r * 2 + 14, top: r - 14 }
            : { top: r * 2 + 10, left: '50%', transform: 'translateX(-50%)' }),
        }}
      >
        {label}
      </div>
    </div>
  );
};
