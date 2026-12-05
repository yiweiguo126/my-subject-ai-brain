import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';
import { smoothOut } from '../lib/easing';

const LAYER_COLOR = {
  muted: theme.muted,
  primary: theme.primary,
  accent: theme.accent,
} as const;

/**
 * 三层架构：横向三列 raw → wiki → skills，自左向右依次落位。
 * 层间箭头用进度驱动的流动光点。
 */
export const LayerStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame; // 本组件被包在 Sequence 内，frame 从 0 开始

  const titleAppear = spring({ frame: local - 2, fps, config: { damping: 200 } });
  const titleOpacity = interpolate(titleAppear, [0, 1], [0, 1]);

  const cardX = [400, 820, 1240];
  const cardWidth = 400;
  const cardY = 300;

  const colorFor = (c: keyof typeof LAYER_COLOR) => LAYER_COLOR[c];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          fontFamily: theme.fontFamily,
          fontSize: theme.font.sceneTitle,
          fontWeight: 800,
          color: theme.primary,
        }}
      >
        三层结构
      </div>

      {scriptData.layers.map((layer, i) => {
        // 每层错峰 0.5 秒（15 帧）落位
        const s = spring({ frame: local - 20 - i * 15, fps, config: { damping: 200 } });
        const opacity = interpolate(s, [0, 1], [0, 1]);
        const translateY = interpolate(s, [0, 1], [60, 0]);
        const scale = interpolate(s, [0, 1], [0.92, 1]);
        const color = colorFor(layer.color as keyof typeof LAYER_COLOR);

        return (
          <div
            key={layer.tag}
            style={{
              position: 'absolute',
              left: cardX[i],
              top: cardY,
              width: cardWidth,
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
              background: theme.paper,
              border: `4px solid ${color}`,
              borderRadius: 26,
              padding: '36px 30px',
              minHeight: 360,
              boxShadow: '0 14px 40px rgba(47,93,87,0.12)',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                fontFamily: theme.fontFamily,
                fontSize: theme.font.small,
                fontWeight: 800,
                letterSpacing: 2,
                color,
                opacity: 0.85,
              }}
            >
              {layer.tag}
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: theme.fontFamily,
                fontSize: 56,
                fontWeight: 800,
                color: theme.ink,
              }}
            >
              {layer.title}
            </div>
            <div
              style={{
                marginTop: 24,
                fontFamily: theme.fontFamily,
                fontSize: theme.font.body,
                lineHeight: 1.5,
                color: theme.muted,
              }}
            >
              {layer.desc}
            </div>
          </div>
        );
      })}

      {/* 层间流动箭头 */}
      {[0, 1].map((gap) => {
        const startF = 70 + gap * 18;
        const p = interpolate(local, [startF, startF + 40], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: smoothOut,
        });
        const arrowX = cardX[gap] + cardWidth + 6 + p * 14;
        return (
          <div
            key={gap}
            style={{
              position: 'absolute',
              left: arrowX,
              top: cardY + 170,
              fontFamily: theme.fontFamily,
              fontSize: 52,
              fontWeight: 800,
              color: theme.accent,
              opacity: interpolate(p, [0, 0.2, 1], [0, 1, 0.5]),
            }}
          >
            →
          </div>
        );
      })}
    </div>
  );
};
