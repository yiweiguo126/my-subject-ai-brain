import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import demoData from '../data/demo-graph.json';
import { theme, NodeKind } from '../data/theme';
import { Node } from './Node';
import { Edge } from './Edge';
import { MilestoneRow } from './MilestoneRow';
import { smooth } from '../lib/easing';

/**
 * 脑回路生长：横向四层（主干→来源→概念→衍生），按 timeline 日期逐节点点亮。
 * 坐标参考原 HTML 的横向分层思路，只复用数据字段不复制渲染代码。
 */
const COL_X: Record<string, number> = {
  course: 220,
  source: 620,
  concept: 1020,
  preview: 1380,
  practice: 1380,
  exam: 1380,
};

// 同层节点纵向展开的中心 y（整体上移，给字幕和里程碑留出空间）
// 概念/衍生层节点多，span 需足够大以免标签重叠
const rowY = (indexInLayer: number, layerCount: number): number => {
  if (layerCount <= 1) return 400;
  const span = 340;
  const start = 400 - span / 2;
  return start + (indexInLayer / (layerCount - 1)) * span;
};

export const BrainGrowthTimeline: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame(); // 包在 Sequence 内，从 0 起
  const total = totalFrames; // 生长镜时长，由场景配置传入

  const timeline = demoData.timeline;
  const nodes = demoData.graph.nodes;
  const edges = demoData.graph.edges;

  const dates = timeline.map((t) => t.date);
  const eventFrames = dates.map((_, i) => Math.round((i / dates.length) * total * 0.82) + 12);

  // 每个节点按它的 at 日期对应的事件帧出现
  const nodeAppear = (at: string): number => {
    const idx = dates.indexOf(at);
    return idx === -1 ? 12 : eventFrames[idx];
  };

  // 分组：衍生层的三种节点（预习/实践/练习题）算作同一组，统一纵向排布
  const groupOf = (type: string): string =>
    type === 'preview' || type === 'practice' || type === 'exam' ? 'derived' : type;
  const layerCounters: Record<string, number> = {};
  const layerTotals: Record<string, number> = {};
  nodes.forEach((n) => {
    const g = groupOf(n.type);
    layerTotals[g] = (layerTotals[g] || 0) + 1;
  });
  const nodePos = new Map<string, { x: number; y: number }>();
  nodes.forEach((n) => {
    const g = groupOf(n.type);
    const idx = layerCounters[g] || 0;
    layerCounters[g] = idx + 1;
    nodePos.set(n.id, {
      x: COL_X[n.type] ?? 1020,
      y: rowY(idx, layerTotals[g] || 1),
    });
  });

  // 时间刻度线（顶部）
  const axisP = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smooth,
  });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* 四层层名表头 */}
      {[
        { x: 220, label: '主干' },
        { x: 620, label: '来源' },
        { x: 1020, label: '概念' },
        { x: 1380, label: '衍生' },
      ].map((h) => (
        <div
          key={h.label}
          style={{
            position: 'absolute',
            left: h.x - 80,
            top: 150,
            width: 160,
            textAlign: 'center',
            fontFamily: theme.fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: theme.primary,
            opacity: axisP,
          }}
        >
          {h.label}
        </div>
      ))}

      {/* 顶部时间刻度 */}
      <div
        style={{
          position: 'absolute',
          left: 400,
          top: 208,
          width: 1120,
          height: 3,
          background: theme.muted,
          opacity: axisP * 0.4,
        }}
      />

      {/* 连线（先画，节点覆盖其上） */}
      {edges.map((e, i) => {
        const a = nodePos.get(e.from);
        const b = nodePos.get(e.to);
        if (!a || !b) return null;
        return (
          <Edge
            key={`${e.from}-${e.to}-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            appearFrame={nodeAppear(e.at) + 6}
            kind={e.kind as 'derived' | 'link'}
          />
        );
      })}

      {/* 节点 */}
      {nodes.map((n) => {
        const pos = nodePos.get(n.id)!;
        return (
          <Node
            key={n.id}
            kind={n.type as NodeKind}
            label={n.label}
            x={pos.x}
            y={pos.y}
            appearFrame={nodeAppear(n.at)}
            confidence={'confidence' in n ? (n as { confidence: string }).confidence : undefined}
            labelSide={
              n.type === 'preview' || n.type === 'practice' || n.type === 'exam'
                ? 'right'
                : 'bottom'
            }
          />
        );
      })}

      <MilestoneRow startFrame={0} totalFrames={total} />
    </div>
  );
};
