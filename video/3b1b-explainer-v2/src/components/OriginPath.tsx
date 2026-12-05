import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';

const STEPS = [
  { en: 'LLM Wiki', cn: 'Karpathy 的理念', note: '模型持续编译个人知识库', color: theme.primarySoft },
  { en: 'student-llm-wiki', cn: '开源实现', note: 'MIT 协议，把理念做成代码', color: theme.primary },
  { en: '我的学科AI大脑', cn: '本项目', note: '面向学习者的个人知识库', color: theme.accent },
];

export const OriginPath: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      <div
        style={{
          position: 'absolute', top: 150, left: 0, right: 0,
          textAlign: 'center', fontFamily: theme.fontFamily,
          fontSize: 52, fontWeight: 800, color: theme.ink,
        }}
      >
        这个项目从哪里来
      </div>

      <div
        style={{
          position: 'absolute', top: 380, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: 40,
        }}
      >
        {STEPS.map((s, i) => {
          const appear = spring({
            frame: frame - (40 + i * 110),
            fps: 30, config: { damping: 14 },
          });
          const opacity = interpolate(appear, [0, 1], [0, 1]);
          const ty = interpolate(appear, [0, 1], [50, 0]);
          return (
            <React.Fragment key={s.en}>
              <div
                style={{
                  width: 420, padding: '40px 36px',
                  background: theme.paper,
                  border: `3px solid ${s.color}`,
                  borderRadius: 24,
                  opacity, transform: `translateY(${ty}px)`,
                  boxShadow: '0 12px 30px rgba(43,58,56,0.08)',
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fontFamily, fontSize: 40, fontWeight: 800,
                    color: s.color, wordBreak: 'break-word',
                  }}
                >
                  {s.en}
                </div>
                <div
                  style={{
                    marginTop: 16, fontFamily: theme.fontFamily,
                    fontSize: 32, fontWeight: 700, color: theme.ink,
                  }}
                >
                  {s.cn}
                </div>
                <div
                  style={{
                    marginTop: 12, fontFamily: theme.fontFamily,
                    fontSize: 26, color: theme.muted, lineHeight: 1.5,
                  }}
                >
                  {s.note}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    fontSize: 56, color: theme.muted,
                    opacity: interpolate(frame, [120 + i * 110, 160 + i * 110], [0, 1], {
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
    </div>
  );
};
