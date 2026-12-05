import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import { smoothOut } from '../lib/easing';

/** 冷开场：空场中一根主干节点亮起，周围灰暗节点若隐若现。 */
export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const main = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  const mainScale = interpolate(main, [0, 1], [0.3, 1]);
  const mainOpacity = interpolate(main, [0, 1], [0, 1]);
  const ripple = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });

  const ghosts = [
    { x: 700, y: 380 },
    { x: 1240, y: 360 },
    { x: 1520, y: 620 },
    { x: 880, y: 700 },
    { x: 1320, y: 720 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {ghosts.map((g, i) => {
        const o = interpolate(frame, [30 + i * 6, 60 + i * 6], [0, 0.18], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: g.x,
              top: g.y,
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: theme.muted,
              opacity: o,
            }}
          />
        );
      })}

      {/* 扩散圈 */}
      <div
        style={{
          position: 'absolute',
          left: 910 - ripple * 90,
          top: 430 - ripple * 90,
          width: 180 + ripple * 180,
          height: 180 + ripple * 180,
          borderRadius: '50%',
          border: `3px solid ${theme.primary}`,
          opacity: (1 - ripple) * 0.4,
        }}
      />

      {/* 主干节点 */}
      <div
        style={{
          position: 'absolute',
          left: 910,
          top: 430,
          width: 110,
          height: 110,
          marginLeft: -55,
          marginTop: -55,
          transform: `scale(${mainScale})`,
          opacity: mainOpacity,
          borderRadius: '50%',
          background: theme.primary,
          border: `6px solid ${theme.paper}`,
          boxShadow: `0 10px 32px ${theme.primary}66`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme.fontFamily,
          fontSize: 30,
          fontWeight: 800,
          color: theme.paper,
        }}
      >
        主干
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 620,
          textAlign: 'center',
          opacity: interpolate(frame, [60, 90], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          fontFamily: theme.fontFamily,
          fontSize: 34,
          fontWeight: 600,
          color: theme.muted,
        }}
      >
        一棵主干，能长出什么？
      </div>
    </div>
  );
};
