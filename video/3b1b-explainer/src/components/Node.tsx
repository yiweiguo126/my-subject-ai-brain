import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme, NodeKind } from '../data/theme';

/** 生长图节点：spring 弹出，标签在节点下方。 */
export const Node: React.FC<{
  kind: NodeKind;
  label: string;
  x: number;
  y: number;
  appearFrame: number;
  confidence?: string;
  labelSide?: 'bottom' | 'right';
}> = ({ kind, label, x, y, appearFrame, confidence, labelSide = 'bottom' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - appearFrame;
  if (local < 0) return null;

  const s = spring({ frame: local, fps, config: { damping: 200 } });
  const scale = interpolate(s, [0, 1], [0.4, 1]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const color = theme.node[kind];
  const r = kind === 'course' ? 46 : 34;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        opacity,
        transform: `scale(${scale})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: r * 2,
          height: r * 2,
          borderRadius: '50%',
          background: color,
          border: `5px solid ${theme.paper}`,
          boxShadow: `0 6px 18px ${color}55`,
          position: 'relative',
        }}
      >
        {confidence && (
          <div
            style={{
              position: 'absolute',
              top: -14,
              right: -18,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background:
                confidence === 'high'
                  ? theme.primary
                  : confidence === 'medium'
                    ? theme.accent
                    : theme.muted,
              border: `3px solid ${theme.paper}`,
            }}
          />
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          ...(labelSide === 'right'
            ? { left: r * 2 + 14, top: '50%', transform: 'translateY(-50%)' }
            : { top: r * 2 + 10, left: '50%', transform: 'translateX(-50%)' }),
          fontFamily: theme.fontFamily,
          fontSize: 24,
          fontWeight: 700,
          color: theme.ink,
          whiteSpace: 'nowrap',
          textAlign: labelSide === 'right' ? 'left' : 'center',
        }}
      >
        {label}
      </div>
    </div>
  );
};
