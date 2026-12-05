import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';

const COLOR: Record<string, string> = {
  muted: theme.muted,
  primary: theme.primary,
  accent: theme.accent,
};

export const LayerStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { layers, boundaries } = scriptData;

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      <div
        style={{
          position: 'absolute', top: 130, left: 0, right: 0,
          textAlign: 'center', fontFamily: theme.fontFamily,
          fontSize: 52, fontWeight: 800, color: theme.ink,
        }}
      >
        学生拿到的是一个文件夹
      </div>

      {/* 三列卡片 */}
      <div
        style={{
          position: 'absolute', top: 320, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', alignItems: 'stretch',
          gap: 30,
        }}
      >
        {layers.map((l, i) => {
          const c = COLOR[l.color] ?? theme.primary;
          const appear = spring({ frame: frame - (30 + i * 90), fps: 30, config: { damping: 14 } });
          return (
            <React.Fragment key={l.tag}>
              <div
                style={{
                  width: 400, padding: '36px 32px',
                  background: theme.paper, borderTop: `6px solid ${c}`,
                  borderRadius: 20, opacity: appear,
                  transform: `translateY(${interpolate(appear, [0, 1], [40, 0])}px)`,
                  boxShadow: '0 12px 30px rgba(43,58,56,0.08)',
                }}
              >
                <div style={{ fontFamily: theme.fontFamily, fontSize: 24, fontWeight: 700, color: theme.muted, letterSpacing: 1 }}>
                  {l.tag}
                </div>
                <div style={{ marginTop: 18, fontFamily: theme.fontFamily, fontSize: 46, fontWeight: 900, color: c }}>
                  {l.title}
                </div>
                <div style={{ marginTop: 16, fontFamily: theme.fontFamily, fontSize: 28, color: theme.ink, lineHeight: 1.5 }}>
                  {l.desc}
                </div>
              </div>
              {i < layers.length - 1 && (
                <div
                  style={{
                    alignSelf: 'center', fontSize: 48, color: theme.muted,
                    opacity: interpolate(frame, [90 + i * 90, 130 + i * 90], [0, 1], {
                      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                    }),
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 三道边界 chip */}
      <div
        style={{
          position: 'absolute', top: 690, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 36,
        }}
      >
        {boundaries.map((b, i) => {
          const appear = spring({ frame: frame - (300 + i * 30), fps: 30, config: { damping: 12 } });
          return (
            <div
              key={b}
              style={{
                fontFamily: theme.fontFamily, fontSize: 38, fontWeight: 800,
                color: theme.primary, background: theme.bgDeep,
                border: `2px solid ${theme.primarySoft}`,
                padding: '16px 40px', borderRadius: 999,
                opacity: appear, transform: `scale(${0.8 + appear * 0.2})`,
              }}
            >
              {b}
            </div>
          );
        })}
      </div>
    </div>
  );
};
