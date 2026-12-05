import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import { smoothOut } from '../lib/easing';

/**
 * 核心主张：左侧零散问答碎片 → 右侧一棵知识树，
 * 随后浮出主张大字（骨架由 AI，生长由学生）。
 */
const FRAGMENTS = [
  { x: 250, y: 300, t: '问一道题', r: -8 },
  { x: 420, y: 420, t: '要段总结', r: 6 },
  { x: 300, y: 560, t: '答案看完就丢', r: -4 },
  { x: 520, y: 260, t: '下次重新问', r: 9 },
];

export const ThesisStatement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 阶段一：碎片淡入后抽离
  const fragIn = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  const fragOut = interpolate(frame, [110, 170], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });

  // 阶段二：知识树生长
  const tree = spring({ frame: frame - 100, fps, config: { damping: 200 } });
  const treeOpacity = interpolate(tree, [0, 1], [0, 1]);
  const ring = interpolate(frame, [120, 200], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothOut,
  });

  // 阶段三：主张大字
  const claim = spring({ frame: frame - 165, fps, config: { damping: 200 } });
  const claimOpacity = interpolate(claim, [0, 1], [0, 1]);
  const claimLift = interpolate(claim, [0, 1], [26, 0]);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* 零散问答碎片 */}
      {FRAGMENTS.map((f, i) => (
        <div
          key={f.t}
          style={{
            position: 'absolute',
            left: f.x,
            top: f.y,
            opacity: fragIn * fragOut,
            transform: `rotate(${f.r}deg)`,
            padding: '14px 22px',
            background: theme.paper,
            border: `3px solid ${theme.muted}`,
            borderRadius: 14,
            fontFamily: theme.fontFamily,
            fontSize: 28,
            fontWeight: 600,
            color: theme.muted,
          }}
        >
          {f.t}
        </div>
      ))}

      {/* 知识树：主干 + 分支节点 */}
      <svg
        style={{
          position: 'absolute',
          left: 950,
          top: 185,
          width: 620,
          height: 380,
          opacity: treeOpacity,
          overflow: 'visible',
        }}
      >
        <path
          d="M 120 340 L 120 190 M 120 270 L 40 190 M 120 240 L 210 160 M 120 320 L 320 250 M 120 200 L 300 110"
          fill="none"
          stroke={theme.primarySoft}
          strokeWidth={6}
          strokeLinecap="round"
          style={{ opacity: ring }}
        />
        {[
          { cx: 120, cy: 340, r: 34, c: theme.primary },
          { cx: 40, cy: 190, r: 20, c: theme.accent },
          { cx: 210, cy: 160, r: 22, c: theme.primarySoft },
          { cx: 320, cy: 250, r: 24, c: theme.accent },
          { cx: 300, cy: 110, r: 18, c: theme.primarySoft },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill={n.c} opacity={treeOpacity} />
        ))}
      </svg>

      {/* 主张大字 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 580 + claimLift,
          textAlign: 'center',
          opacity: claimOpacity,
          fontFamily: theme.fontFamily,
          fontSize: 56,
          fontWeight: 900,
          color: theme.primary,
          lineHeight: 1.4,
          padding: '0 220px',
        }}
      >
        给学生一个跟着课程长大的个人知识库
        <br />
        <span style={{ color: theme.accent }}>让 AI 从零散问答，变成构建知识体系的助手</span>
      </div>
    </div>
  );
};
