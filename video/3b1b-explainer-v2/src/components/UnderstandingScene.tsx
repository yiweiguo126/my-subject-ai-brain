import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';

const FILLS = ['我的理解：一句话', '我的理解：举个例子', '我的疑问：待核实'];

export const UnderstandingScene: React.FC = () => {
  const frame = useCurrentFrame();

  const leftIn = spring({ frame: frame - 20, fps: 30, config: { damping: 14 } });
  const rightIn = interpolate(frame, [60, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const strike = interpolate(frame, [200, 250], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ruleIn = interpolate(frame, [300, 350], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      <div
        style={{
          position: 'absolute', top: 110, left: 0, right: 0,
          textAlign: 'center', fontFamily: theme.fontFamily,
          fontSize: 50, fontWeight: 800, color: theme.ink,
        }}
      >
        AI 编译的是骨架，理解由学生自己写
      </div>

      {/* 左：概念页骨架 + 学生填空 */}
      <div
        style={{
          position: 'absolute', left: 250, top: 240,
          width: 560, padding: '32px 36px',
          background: theme.paper, border: `3px solid ${theme.primary}`,
          borderRadius: 20, opacity: leftIn,
          boxShadow: '0 12px 30px rgba(43,58,56,0.08)',
        }}
      >
        <div style={{ fontFamily: theme.fontFamily, fontSize: 36, fontWeight: 900, color: theme.primary }}>
          概念页 · 骨架
        </div>
        <div style={{ marginTop: 14, fontFamily: theme.fontFamily, fontSize: 24, color: theme.muted }}>
          直觉 / 详解 / 来源 —— AI 已编译
        </div>
        {FILLS.map((t, i) => {
          const a = spring({ frame: frame - (120 + i * 45), fps: 30, config: { damping: 14 } });
          return (
            <div
              key={t}
              style={{
                marginTop: 22, padding: '18px 22px',
                border: `2px dashed ${theme.primarySoft}`, borderRadius: 12,
                fontFamily: theme.fontFamily, fontSize: 30, fontWeight: 700,
                color: theme.ink, background: 'rgba(90,138,130,0.08)',
                opacity: a, transform: `translateX(${interpolate(a, [0, 1], [-20, 0])}px)`,
              }}
            >
              {t}
              <span style={{ color: theme.accent }}> · 学生写</span>
            </div>
          );
        })}
      </div>

      {/* 右：AI 代写答案（被划掉） */}
      <div
        style={{
          position: 'absolute', left: 1080, top: 240,
          width: 520, padding: '32px 36px',
          background: theme.bgDeep, border: `3px solid ${theme.muted}`,
          borderRadius: 20, opacity: rightIn,
        }}
      >
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: theme.fontFamily, fontSize: 36, fontWeight: 900, color: theme.muted }}>
            AI 代写答案
          </div>
          {/* 划线 */}
          <div
            style={{
              position: 'absolute', left: -6, top: 28, height: 6,
              width: `${strike}%`, background: theme.accent, borderRadius: 3,
              transform: 'rotate(-4deg)',
            }}
          />
        </div>
        <div style={{ marginTop: 20, fontFamily: theme.fontFamily, fontSize: 28, color: theme.muted, lineHeight: 1.6 }}>
          直接给出结论
          <br />
          替学生完成理解
        </div>
        <div
          style={{
            marginTop: 24, fontFamily: theme.fontFamily, fontSize: 30,
            fontWeight: 800, color: theme.accent,
          }}
        >
          不交给 AI 出解答
        </div>
      </div>

      {/* 底部规则条 */}
      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: 720,
          display: 'flex', justifyContent: 'center', gap: 30, opacity: ruleIn,
        }}
      >
        {['不补 · 不猜 · 不联网', '掌握度只在作答后更新'].map((t) => (
          <div
            key={t}
            style={{
              fontFamily: theme.fontFamily, fontSize: 30, fontWeight: 700,
              color: theme.primary, background: theme.paper,
              border: `2px solid ${theme.primarySoft}`,
              padding: '14px 34px', borderRadius: 999,
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
};
