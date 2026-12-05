import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';
import { SCENE, FPS } from '../lib/timing';

/** 示意角标：从脑回路生长镜起常驻右上角，低对比度但可读。 */
export const DemoBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = spring({
    frame: frame - SCENE.growth.start,
    fps: FPS,
    config: { damping: 200 },
  });
  const opacity = interpolate(appear, [0, 1], [0, 1]);
  const translateY = interpolate(appear, [0, 1], [-16, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 56,
        right: 120,
        opacity,
        transform: `translateY(${translateY}px)`,
        background: 'rgba(245,241,232,0.9)',
        border: `2px solid ${theme.demoBadge}`,
        color: theme.demoBadge,
        borderRadius: 999,
        padding: '12px 28px',
        fontFamily: theme.fontFamily,
        fontSize: 30,
        fontWeight: 700,
        letterSpacing: 1,
      }}
    >
      结构示意 · 演示数据
    </div>
  );
};
