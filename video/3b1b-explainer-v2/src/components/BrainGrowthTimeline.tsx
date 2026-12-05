import React from 'react';
import { useCurrentFrame } from 'remotion';
import { theme, NodeKind } from '../data/theme';
import demo from '../data/demo-graph.json';
import { Node } from './Node';
import { Edge } from './Edge';
import { MilestoneRow } from './MilestoneRow';

// 横向四层 x 坐标
const COL_X: Record<string, number> = {
  course: 200, source: 620, concept: 1040,
  preview: 1380, practice: 1380, exam: 1380,
};
const DERIVED = new Set(['preview', 'practice', 'exam']);
const groupOf = (t: string) => (DERIVED.has(t) ? 'derived' : t);

// 同层纵向展开的中心 y（整体上移，给字幕与里程碑留位）
const rowY = (idx: number, count: number): number => {
  if (count <= 1) return 400;
  const span = 340;
  const start = 400 - span / 2;
  return start + (idx / (count - 1)) * span;
};

export const BrainGrowthTimeline: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame(); // 包在 Sequence 内，从 0 起
  const { timeline, graph, milestones } = demo;
  const nodes = graph.nodes;
  const edges = graph.edges;

  // 8 个时间事件 → 帧号
  const eventFrames: Record<string, number> = {};
  timeline.forEach((e, i) => {
    eventFrames[e.date] = Math.round((i / timeline.length) * totalFrames * 0.82) + 12;
  });

  // 节点定位：衍生层归为一组统一计数
  const counters: Record<string, number> = {};
  const totals: Record<string, number> = {};
  nodes.forEach((n) => { const g = groupOf(n.type); totals[g] = (totals[g] || 0) + 1; });
  const pos = new Map<string, { x: number; y: number }>();
  nodes.forEach((n) => {
    const g = groupOf(n.type);
    const idx = counters[g] || 0;
    counters[g] = idx + 1;
    pos.set(n.id, { x: COL_X[n.type] ?? 1040, y: rowY(idx, totals[g] || 1) });
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      {/* 层名表头 */}
      {[
        { x: 200, label: '主干' }, { x: 620, label: '来源' },
        { x: 1040, label: '概念' }, { x: 1380, label: '衍生' },
      ].map((h) => (
        <div
          key={h.label}
          style={{
            position: 'absolute', left: h.x, top: 150,
            transform: 'translateX(-50%)',
            fontFamily: theme.fontFamily, fontSize: 30, fontWeight: 800,
            color: theme.muted, letterSpacing: 2,
          }}
        >
          {h.label}
        </div>
      ))}

      {/* 连线 */}
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        {edges.map((e, i) => {
          const a = pos.get(e.from);
          const b = pos.get(e.to);
          if (!a || !b) return null;
          return (
            <Edge
              key={i}
              x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              appearFrame={eventFrames[e.at] ?? 0}
              kind={e.kind as 'derived' | 'link'}
            />
          );
        })}
      </svg>

      {/* 节点 */}
      {nodes.map((n) => {
        const p = pos.get(n.id)!;
        return (
          <Node
            key={n.id}
            kind={n.type as NodeKind}
            label={n.label}
            x={p.x} y={p.y}
            appearFrame={eventFrames[n.at] ?? 0}
            labelSide={DERIVED.has(n.type) ? 'right' : 'bottom'}
            confidence={'confidence' in n ? (n as { confidence: string }).confidence : undefined}
          />
        );
      })}

      {/* 里程碑 */}
      <MilestoneRow milestones={milestones} eventFrames={eventFrames} />
    </div>
  );
};
