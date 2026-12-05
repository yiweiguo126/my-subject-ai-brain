import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';

// 零散问答碎片（小方块，起始散落在四周）
const FRAGMENTS = [
  { x: -420, y: -180 }, { x: -360, y: 120 }, { x: 420, y: -160 },
  { x: 380, y: 140 }, { x: -200, y: -240 }, { x: 220, y: -230 },
  { x: -160, y: 200 }, { x: 200, y: 210 },
];

// 知识树：主干 + 三条分支 + 叶节点
const TREE_NODES = [
  { x: 0, y: 120, r: 26 },   // 根
  { x: 0, y: 0, r: 24 },     // 主干中
  { x: 0, y: -110, r: 22 },  // 主干顶
  { x: -150, y: -40, r: 20 },
  { x: 150, y: -40, r: 20 },
  { x: -150, y: -170, r: 18 },
  { x: 150, y: -170, r: 18 },
];
const TREE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [1, 4], [3, 5], [4, 6],
];

export const ThesisStatement: React.FC = () => {
  const frame = useCurrentFrame();

  // 碎片先散落，0~120 帧汇聚到中心后淡出
  const gather = interpolate(frame, [30, 150], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const fragOpacity = interpolate(frame, [140, 190], [0.9, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const treeGrow = spring({ frame: frame - 150, fps: 30, config: { damping: 16 } });
  const claimOpacity = interpolate(frame, [200, 240], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      {/* 中央：碎片汇聚成知识树（svg 宽 900，left 510 使中心对齐 960） */}
      <div style={{ position: 'absolute', left: 510, top: 140 }}>
        <svg width={900} height={560} style={{ overflow: 'visible' }}>
          <g transform="translate(450,280)">
            {/* 碎片 */}
            {FRAGMENTS.map((f, i) => (
              <rect
                key={i}
                x={f.x * (1 - gather) - 12}
                y={f.y * (1 - gather) - 12}
                width={24} height={24} rx={5}
                fill={theme.muted} opacity={fragOpacity}
              />
            ))}
            {/* 知识树连线 */}
            {TREE_EDGES.map(([a, b], i) => (
              <line
                key={i}
                x1={TREE_NODES[a].x} y1={TREE_NODES[a].y}
                x2={TREE_NODES[b].x} y2={TREE_NODES[b].y}
                stroke={theme.primary} strokeWidth={6}
                strokeDasharray={260}
                strokeDashoffset={interpolate(frame, [160 + i * 5, 210 + i * 5], [260, 0], {
                  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                })}
              />
            ))}
            {/* 知识树节点 */}
            {TREE_NODES.map((n, i) => (
              <circle
                key={i} cx={n.x} cy={n.y} r={n.r}
                fill={i < 3 ? theme.primary : theme.accent}
                opacity={treeGrow}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* 主张大字（两行，居中，避开底部字幕） */}
      <div
        style={{
          position: 'absolute', top: 600, left: 0, right: 0,
          textAlign: 'center', opacity: claimOpacity,
          fontFamily: theme.fontFamily, fontWeight: 900,
          color: theme.primary, lineHeight: 1.5, padding: '0 200px',
        }}
      >
        <div style={{ fontSize: 56 }}>给学生一个跟着课程长大的个人知识库</div>
        <div style={{ fontSize: 48, color: theme.ink, marginTop: 18 }}>
          让 AI 从零散问答工具，变成构建知识体系的助手
        </div>
      </div>
    </div>
  );
};
