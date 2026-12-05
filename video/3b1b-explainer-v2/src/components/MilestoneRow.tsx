import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { theme } from '../data/theme';

export const MilestoneRow: React.FC<{
  milestones: { key: string; label: string; at: string }[];
  eventFrames: Record<string, number>;
}> = ({ milestones, eventFrames }) => {
  const frame = useCurrentFrame();
  const xStart = 400;
  const xEnd = 1520;
  const y = 720; // 避开底部字幕（字幕框顶部约 850）
  const gap = (xEnd - xStart) / (milestones.length - 1);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', left: xStart, top: y - 56,
          fontFamily: theme.fontFamily, fontSize: 26, fontWeight: 700,
          color: theme.muted,
        }}
      >
        八个第一次
      </div>
      {milestones.map((m, i) => {
        const at = eventFrames[m.at] ?? 0;
        const lit = frame >= at;
        const t = interpolate(frame, [at, at + 20], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        return (
          <div
            key={m.key}
            style={{
              position: 'absolute', left: xStart + i * gap, top: y,
              transform: 'translateX(-50%)', textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 34, height: 34, borderRadius: '50%',
                margin: '0 auto',
                background: lit ? theme.primary : theme.bgDeep,
                border: `2px solid ${lit ? theme.primary : theme.muted}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#FFFDF8', fontSize: 20, fontWeight: 900,
                transform: `scale(${lit ? 0.8 + t * 0.2 : 0.8})`,
              }}
            >
              {lit ? '✓' : ''}
            </div>
            <div
              style={{
                marginTop: 10, fontFamily: theme.fontFamily, fontSize: 20,
                fontWeight: 600, color: lit ? theme.ink : theme.muted,
                whiteSpace: 'nowrap',
              }}
            >
              {m.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
