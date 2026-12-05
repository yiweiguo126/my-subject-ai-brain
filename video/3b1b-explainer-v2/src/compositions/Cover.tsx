import React from 'react';
import { useVideoConfig } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';

// 抽象节点连线背景装饰（静态封面用）
const bgNodes = [
  { x: 0.12, y: 0.22, r: 14 },
  { x: 0.24, y: 0.62, r: 10 },
  { x: 0.38, y: 0.16, r: 8 },
  { x: 0.62, y: 0.80, r: 12 },
  { x: 0.78, y: 0.28, r: 10 },
  { x: 0.90, y: 0.66, r: 14 },
];
const bgEdges: [number, number][] = [
  [0, 1], [1, 2], [2, 4], [4, 5], [3, 5], [1, 3],
];

export const Cover: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isSquare = width === height;
  const titleSize = isSquare ? 58 : 96;
  const subSize = isSquare ? 26 : 40;
  const sigSize = isSquare ? 18 : 26;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: theme.bg,
        fontFamily: theme.fontFamily,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* 抽象背景 */}
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {bgEdges.map(([a, b], i) => (
          <line
            key={i}
            x1={bgNodes[a].x * width}
            y1={bgNodes[a].y * height}
            x2={bgNodes[b].x * width}
            y2={bgNodes[b].y * height}
            stroke={theme.primarySoft}
            strokeWidth={2}
            opacity={0.25}
          />
        ))}
        {bgNodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x * width}
            cy={n.y * height}
            r={n.r}
            fill={theme.paper}
            stroke={theme.primary}
            strokeWidth={3}
            opacity={0.6}
          />
        ))}
      </svg>

      <div style={{ textAlign: 'center', position: 'relative', padding: '0 60px' }}>
        <div
          style={{
            fontSize: subSize,
            color: theme.muted,
            fontWeight: 600,
            letterSpacing: isSquare ? 2 : 6,
            marginBottom: isSquare ? 20 : 40,
          }}
        >
          我的学科AI大脑
        </div>
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 900,
            color: theme.primary,
            lineHeight: 1.35,
          }}
        >
          跟着课程长大的
          <br />
          个人知识库
        </div>
        <div
          style={{
            marginTop: isSquare ? 30 : 56,
            fontSize: sigSize,
            color: theme.muted,
            lineHeight: 1.9,
          }}
        >
          {scriptData.signature.map((s) => (
            <div key={s}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
