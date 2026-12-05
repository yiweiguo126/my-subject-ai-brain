import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';

export const CompileFlow: React.FC = () => {
  const frame = useCurrentFrame();

  const docIn = spring({ frame: frame - 20, fps: 30, config: { damping: 14 } });
  const compileIn = interpolate(frame, [90, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const splitIn = spring({ frame: frame - 170, fps: 30, config: { damping: 14 } });
  const traceIn = interpolate(frame, [260, 320], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      <div
        style={{
          position: 'absolute', top: 130, left: 0, right: 0,
          textAlign: 'center', fontFamily: theme.fontFamily,
          fontSize: 52, fontWeight: 800, color: theme.ink,
        }}
      >
        AI 编译：从课件到个人知识
      </div>

      <div style={{ position: 'absolute', top: 360, left: 0, right: 0, height: 360 }}>
        {/* 左：课件文档 */}
        <div
          style={{
            position: 'absolute', left: 250, top: 40,
            width: 240, padding: '28px 24px',
            background: theme.paper, border: `3px solid ${theme.muted}`,
            borderRadius: 16, opacity: docIn,
            transform: `translateY(${interpolate(docIn, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: theme.fontFamily, fontSize: 34, fontWeight: 800, color: theme.ink }}>课件.md</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ marginTop: 16, height: 10, borderRadius: 5, background: theme.bgDeep, width: i === 3 ? '60%' : '100%' }} />
          ))}
          <div style={{ marginTop: 16, fontFamily: theme.fontFamily, fontSize: 22, color: theme.muted }}>raw/ 只读</div>
        </div>

        {/* 中：AI 编译器 */}
        <div
          style={{
            position: 'absolute', left: 800, top: 70,
            width: 320, padding: '40px 0', textAlign: 'center',
            background: theme.primary, borderRadius: 24,
            opacity: compileIn,
            boxShadow: '0 14px 40px rgba(47,93,87,0.3)',
          }}
        >
          <div style={{ fontFamily: theme.fontFamily, fontSize: 48, fontWeight: 900, color: '#FFFDF8' }}>AI 编译</div>
          <div style={{ marginTop: 14, fontFamily: theme.fontFamily, fontSize: 26, color: '#EDE6D6' }}>提炼要点 → 学生确认</div>
        </div>

        {/* 右：来源页 + 概念页 */}
        <div style={{ position: 'absolute', left: 1330, top: 0, opacity: splitIn }}>
          {['来源页', '概念页'].map((t, i) => (
            <div
              key={t}
              style={{
                width: 300, padding: '24px 28px', marginBottom: 30,
                background: theme.paper, border: `3px solid ${theme.accent}`,
                borderRadius: 16,
              }}
            >
              <div style={{ fontFamily: theme.fontFamily, fontSize: 36, fontWeight: 800, color: theme.accent }}>{t}</div>
              <div style={{ marginTop: 10, fontFamily: theme.fontFamily, fontSize: 24, color: theme.muted }}>wiki/ 个人知识</div>
            </div>
          ))}
        </div>

        {/* 回溯虚线：概念页/来源页 → 原始课件 */}
        <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width={1920} height={360}>
          <path
            d="M 1330 200 C 1000 330 600 330 380 180"
            fill="none" stroke={theme.accent} strokeWidth={5}
            strokeDasharray="14 12"
            opacity={traceIn}
            strokeDashoffset={interpolate(traceIn, [0, 1], [600, 0])}
          />
        </svg>
        <div
          style={{
            position: 'absolute', left: 760, top: 300,
            fontFamily: theme.fontFamily, fontSize: 28, fontWeight: 700,
            color: theme.accent, opacity: traceIn,
          }}
        >
          每条结论可追回原文
        </div>
      </div>
    </div>
  );
};
