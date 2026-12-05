import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { theme } from '../data/theme';

/** 封面 Still：横屏(1920×1080)与方图(1080×1080)共用，按实际尺寸自适应。 */
export const Cover: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isSquare = width === height;
  const titleSize = isSquare ? 62 : 96;

  // 抽象节点坐标按画布比例
  const cx = width / 2;
  const nodes = [
    { x: width * 0.12, y: height * 0.22, r: 22, c: theme.primary },
    { x: width * 0.88, y: height * 0.2, r: 28, c: theme.accent },
    { x: width * 0.15, y: height * 0.82, r: 18, c: theme.primarySoft },
    { x: width * 0.85, y: height * 0.84, r: 24, c: theme.primary },
  ];

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.fontFamily }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4 }}>
        <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[1].x} y2={nodes[1].y} stroke={theme.primarySoft} strokeWidth={2} />
        <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[2].x} y2={nodes[2].y} stroke={theme.primarySoft} strokeWidth={2} />
        <line x1={nodes[1].x} y1={nodes[1].y} x2={nodes[3].x} y2={nodes[3].y} stroke={theme.primarySoft} strokeWidth={2} />
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity={0.5} />
        ))}
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: isSquare ? 300 : 340,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: titleSize,
          fontWeight: 900,
          color: theme.primary,
          padding: '0 140px',
          lineHeight: 1.32,
        }}
      >
        跟着课程长大的
        <br />
        个人知识库
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: isSquare ? 180 : 150,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: isSquare ? 28 : 32,
          fontWeight: 700,
          color: theme.muted,
        }}
      >
        学科AI大脑 · 科普短视频
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: isSquare ? 120 : 96,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: 22,
          color: theme.muted,
        }}
      >
        预习 · 实践技能：易卫国（原创） ｜ 基于 student-llm-wiki（MIT）
      </div>
    </AbsoluteFill>
  );
};
