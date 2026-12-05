import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import { smoothOut } from '../lib/easing';

/**
 * 学生自主理解：AI 编译出的是概念页骨架，真正的内容由学生自己写。
 * 视觉：左侧骨架卡片（要点+空槽）→ 学生填写 → 卡片被学生理解填满；
 * 右侧对照一块「AI 代写答案」被划掉，明确不是交给 AI 出解答。
 */
const BULLETS = ['要点 1 · 来自课件', '要点 2 · 来自课件', '要点 3 · 来自课件'];

export const UnderstandingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const title = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  const bone = spring({ frame: frame - 30, fps, config: { damping: 200 } });

  // 学生填写的空槽逐个点亮
  const slots = [0, 1, 2].map((i) =>
    interpolate(frame, [150 + i * 45, 190 + i * 45], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: smoothOut,
    })
  );

  // AI 代写答案被划掉
  const strikeP = interpolate(frame, [250, 320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });
  const wrongOpacity = interpolate(frame, [250, 300], [1, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: theme.font.sceneTitle,
          fontWeight: 800,
          color: theme.primary,
          opacity: interpolate(title, [0, 1], [0, 1]),
        }}
      >
        AI 编译骨架，理解由你完成
      </div>

      {/* 左：概念页骨架 */}
      <div
        style={{
          position: 'absolute',
          left: 560,
          top: 250,
          width: 700,
          opacity: interpolate(bone, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(bone, [0, 1], [30, 0])}px)`,
          background: theme.paper,
          border: `6px solid ${theme.accent}`,
          borderRadius: 26,
          padding: '30px 34px',
          boxSizing: 'border-box',
          boxShadow: '0 16px 40px -18px rgba(200,121,65,0.4)',
        }}
      >
        <div style={{ fontFamily: theme.fontFamily, fontSize: 34, fontWeight: 900, color: theme.accent }}>
          概念页
        </div>
        <div style={{ marginTop: 6, fontFamily: theme.fontFamily, fontSize: 22, color: theme.muted }}>
          AI 编译出的骨架
        </div>

        <div style={{ marginTop: 22 }}>
          {BULLETS.map((b, i) => (
            <div key={b} style={{ marginBottom: 14 }}>
              <div style={{ fontFamily: theme.fontFamily, fontSize: 27, color: theme.ink }}>{b}</div>
              <div
                style={{
                  marginTop: 8,
                  padding: '12px 18px',
                  minHeight: 52,
                  borderRadius: 12,
                  border: `3px dashed ${theme.primarySoft}`,
                  background:
                    slots[i] > 0
                      ? `rgba(90,138,130,${0.1 + slots[i] * 0.22})`
                      : 'transparent',
                  fontFamily: theme.fontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: theme.primary,
                  opacity: 0.25 + slots[i] * 0.75,
                }}
              >
                {slots[i] > 0.5 ? `我的理解 ${i + 1} · 自己写的` : '我的理解（留白）'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 右：AI 代写答案，被划掉 */}
      <div
        style={{
          position: 'absolute',
          left: 1370,
          top: 300,
          width: 300,
          opacity: wrongOpacity,
        }}
      >
        <div
          style={{
            position: 'relative',
            padding: '22px 26px',
            background: theme.bgDeep,
            border: `4px solid ${theme.muted}`,
            borderRadius: 18,
            fontFamily: theme.fontFamily,
            fontSize: 30,
            fontWeight: 700,
            color: theme.muted,
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          AI 代写答案
          <div
            style={{
              position: 'absolute',
              left: 10,
              right: 10,
              top: '50%',
              height: 6,
              background: theme.accent,
              transform: `scaleX(${strikeP})`,
              transformOrigin: 'left center',
              borderRadius: 999,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 18,
            textAlign: 'center',
            fontFamily: theme.fontFamily,
            fontSize: 27,
            fontWeight: 800,
            color: theme.accent,
            opacity: strikeP,
          }}
        >
          不交给 AI 出解答
        </div>
      </div>

      {/* 底部规则条：材料没写的不补不猜不联网 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 720,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: 30,
          fontWeight: 700,
          color: theme.muted,
          opacity: interpolate(frame, [340, 380], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        材料没写的不补、不猜、不联网 · 掌握度只在学生作答后更新
      </div>
    </div>
  );
};
