import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';
import { smooth, smoothOut } from '../lib/easing';

/**
 * AI 编译管线：课件 md 方块自左向右进入编译器，分裂为来源页 + 概念页，
 * 再从概念页回溯一条虚线连回来源页。
 */
export const CompileFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame; // 包在 Sequence 内

  const title = spring({ frame: local - 2, fps, config: { damping: 200 } });

  // 文档块移动：0-90 帧从左侧走到编译器
  const travel = interpolate(local, [10, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smooth,
  });
  const docX = interpolate(travel, [0, 1], [360, 880]);
  const docOpacity = interpolate(local, [10, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 编译器脉冲：文档到达时（100 帧附近）
  const pulse = spring({ frame: local - 100, fps, config: { damping: 12, mass: 0.6 } });
  const compilerScale = interpolate(pulse, [0, 1], [1, 1.18]);

  // 分裂出的两个产物：110 帧后出现
  const split = spring({ frame: local - 112, fps, config: { damping: 200 } });
  const splitOpacity = interpolate(split, [0, 1], [0, 1]);
  const splitLift = interpolate(split, [0, 1], [30, 0]);

  // 回溯虚线：150 帧后绘出
  const dashP = interpolate(local, [150, 210], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });
  const dashLen = 240;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: 110,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: interpolate(title, [0, 1], [0, 1]),
          fontFamily: theme.fontFamily,
          fontSize: theme.font.sceneTitle,
          fontWeight: 800,
          color: theme.primary,
        }}
      >
        AI 负责编译
      </div>

      {/* 输入：课件 md 文档块 */}
      {local < 112 && (
        <div
          style={{
            position: 'absolute',
            left: docX,
            top: 400,
            opacity: docOpacity,
            width: 200,
            height: 150,
            background: theme.paper,
            border: `4px solid ${theme.muted}`,
            borderRadius: 16,
            padding: 24,
            boxSizing: 'border-box',
            boxShadow: '0 10px 28px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ fontFamily: theme.fontFamily, fontSize: 26, fontWeight: 800, color: theme.muted }}>
            课件.md
          </div>
          <div style={{ marginTop: 16, fontFamily: theme.fontFamily, fontSize: 20, color: theme.muted, lineHeight: 1.6 }}>
            原始材料
            <br />
            只进不改
          </div>
        </div>
      )}

      {/* 编译器节点 */}
      <div
        style={{
          position: 'absolute',
          left: 1080,
          top: 390,
          transform: `scale(${compilerScale})`,
          width: 200,
          height: 170,
          background: theme.primary,
          borderRadius: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          boxShadow: '0 14px 40px rgba(47,93,87,0.35)',
        }}
      >
        <div style={{ fontFamily: theme.fontFamily, fontSize: 60 }}>⚙</div>
        <div style={{ fontFamily: theme.fontFamily, fontSize: 28, fontWeight: 800, color: theme.paper, marginTop: 6 }}>
          AI 编译
        </div>
      </div>

      {/* 产物：来源页 / 概念页 */}
      {local >= 112 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 1400,
              top: 330,
              opacity: splitOpacity,
              transform: `translateY(${splitLift}px)`,
              width: 260,
              height: 110,
              background: theme.paper,
              border: `4px solid ${theme.primarySoft}`,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: theme.fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: theme.primary,
            }}
          >
            来源页
          </div>
          <div
            style={{
              position: 'absolute',
              left: 1400,
              top: 500,
              opacity: splitOpacity,
              transform: `translateY(${splitLift}px)`,
              width: 260,
              height: 110,
              background: theme.paper,
              border: `4px solid ${theme.accent}`,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: theme.fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: theme.accent,
            }}
          >
            概念页
          </div>

          {/* 回溯虚线：概念页 → 来源页（可回溯到原始课件） */}
          <svg
            style={{
              position: 'absolute',
              left: 1668,
              top: 330,
              width: 60,
              height: 280,
              overflow: 'visible',
            }}
          >
            <path
              d="M 0 220 C 50 220, 50 110, 0 110"
              fill="none"
              stroke={theme.accent}
              strokeWidth={4}
              strokeDasharray="8 8"
              style={{
                strokeDashoffset: dashLen * (1 - dashP),
                opacity: dashP,
              }}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              left: 1740,
              top: 400,
              opacity: dashP,
              fontFamily: theme.fontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: theme.accent,
              lineHeight: 1.5,
            }}
          >
            结论可
            <br />
            回溯
          </div>
        </>
      )}
    </div>
  );
};
