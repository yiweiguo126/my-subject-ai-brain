import React from 'react';
import { useCurrentFrame, spring, interpolate } from 'remotion';
import demoData from '../data/demo-graph.json';
import { theme } from '../data/theme';
import { smoothOut } from '../lib/easing';

/** 八个「第一次」里程碑，按各自日期在生长轴上逐个点亮。 */
export const MilestoneRow: React.FC<{ startFrame: number; totalFrames: number }> = ({
  startFrame,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const milestones = demoData.milestones;

  const xStart = 380;
  const xEnd = 1540;
  const y = 720;
  const gap = (xEnd - xStart) / (milestones.length - 1);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          left: xStart - 40,
          top: y - 56,
          fontFamily: theme.fontFamily,
          fontSize: 26,
          fontWeight: 700,
          color: theme.muted,
        }}
      >
        八个「第一次」
      </div>
      {milestones.map((m, i) => {
        // 8 个里程碑在生长镜内均匀分布点亮
        const threshold = Math.round((i / milestones.length) * totalFrames * 0.9) + 20;
        const p = interpolate(local, [threshold, threshold + 16], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: smoothOut,
        });
        if (p <= 0) return null;
        const x = xStart + gap * i;
        return (
          <div
            key={m.key}
            style={{
              position: 'absolute',
              left: x - gap / 2,
              top: y,
              width: gap,
              textAlign: 'center',
              opacity: p,
            }}
          >
            <div
              style={{
                margin: '0 auto',
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: theme.primary,
                color: theme.paper,
                fontFamily: theme.fontFamily,
                fontSize: 20,
                lineHeight: '30px',
                fontWeight: 800,
              }}
            >
              ✓
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: theme.fontFamily,
                fontSize: 19,
                fontWeight: 700,
                color: theme.ink,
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
