import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';

/** 三道边界 chip，依次弹入。embed=true 用于三层镜末尾的小尺寸叠加。 */
export const Boundaries: React.FC<{ startFrame?: number; center?: boolean }> = ({
  startFrame = 0,
  center = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: center ? 470 : 720,
        display: 'flex',
        gap: 28,
        justifyContent: 'center',
      }}
    >
      {scriptData.boundaries.map((b, i) => {
        const s = spring({ frame: local - i * 12, fps, config: { damping: 200 } });
        const opacity = interpolate(s, [0, 1], [0, 1]);
        const scale = interpolate(s, [0, 1], [0.7, 1]);
        return (
          <div
            key={b}
            style={{
              opacity,
              transform: `scale(${scale})`,
              background: theme.primary,
              color: theme.paper,
              borderRadius: 999,
              padding: '20px 44px',
              fontFamily: theme.fontFamily,
              fontSize: theme.font.chip,
              fontWeight: 800,
              boxShadow: '0 8px 24px rgba(47,93,87,0.25)',
            }}
          >
            {b}
          </div>
        );
      })}
    </div>
  );
};
