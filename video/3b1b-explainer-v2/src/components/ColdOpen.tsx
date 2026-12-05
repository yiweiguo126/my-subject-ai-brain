import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';

// 左侧「连成网」的节点相对坐标（围绕中心）
const NET: { x: number; y: number }[] = [
  { x: 0, y: -150 },
  { x: -170, y: -40 },
  { x: 170, y: -40 },
  { x: -110, y: 130 },
  { x: 110, y: 130 },
  { x: 0, y: 0 },
];
const NET_EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 5], [2, 5], [3, 5], [4, 5], [1, 3], [2, 4],
];

// 右侧「只剩散点」的节点（互不相连）
const SCATTER: { x: number; y: number }[] = [
  { x: -150, y: -120 },
  { x: 130, y: -90 },
  { x: -90, y: 90 },
  { x: 120, y: 140 },
  { x: 10, y: -10 },
];

export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  // 主干节点淡入
  const seed = spring({ frame, fps: 30, config: { damping: 12 } });
  // 0~90 帧显示主干，之后让位给对比
  const seedOpacity = interpolate(frame, [80, 110], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const compareOpacity = interpolate(frame, [110, 150], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      {/* 主干节点 */}
      <div
        style={{
          position: 'absolute', left: 960, top: 470,
          transform: `translate(-50%, -50%) scale(${0.6 + seed * 0.4})`,
          opacity: seedOpacity,
        }}
      >
        <div
          style={{
            width: 120, height: 120, borderRadius: '50%',
            background: theme.primary,
            boxShadow: `0 0 ${40 + seed * 30}px rgba(47,93,87,0.45)`,
          }}
        />
        <div
          style={{
            position: 'absolute', top: 140, left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: theme.fontFamily, fontSize: 36, fontWeight: 700,
            color: theme.ink, whiteSpace: 'nowrap',
          }}
        >
          同一份课件
        </div>
      </div>

      {/* 对比：左网右散点 */}
      <div style={{ opacity: compareOpacity }}>
        {/* 左侧 连成网 */}
        <div style={{ position: 'absolute', left: 286, top: 330 }}>
          <svg width={440} height={440} style={{ overflow: 'visible' }}>
            <g transform="translate(220,220)">
              {NET_EDGES.map(([a, b], i) => (
                <line
                  key={i}
                  x1={NET[a].x} y1={NET[a].y} x2={NET[b].x} y2={NET[b].y}
                  stroke={theme.primarySoft} strokeWidth={4}
                  strokeDasharray={300}
                  strokeDashoffset={interpolate(frame, [130 + i * 3, 170 + i * 3], [300, 0], {
                    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                  })}
                />
              ))}
              {NET.map((n, i) => (
                <circle key={i} cx={n.x} cy={n.y} r={22} fill={theme.primary} />
              ))}
            </g>
          </svg>
          <div
            style={{
              textAlign: 'center', marginTop: 10,
              fontFamily: theme.fontFamily, fontSize: 44, fontWeight: 800,
              color: theme.primary,
            }}
          >
            知识连成网
          </div>
        </div>

        {/* 右侧 只剩散点 */}
        <div style={{ position: 'absolute', left: 1189, top: 330 }}>
          <svg width={440} height={440} style={{ overflow: 'visible' }}>
            <g transform="translate(220,220)">
              {SCATTER.map((n, i) => (
                <circle
                  key={i} cx={n.x} cy={n.y} r={22}
                  fill={theme.muted} opacity={0.7}
                />
              ))}
            </g>
          </svg>
          <div
            style={{
              textAlign: 'center', marginTop: 10,
              transform: 'translateX(-10px)',
              fontFamily: theme.fontFamily, fontSize: 44, fontWeight: 800,
              color: theme.muted,
            }}
          >
            只剩一堆散点
          </div>
        </div>
      </div>
    </div>
  );
};
