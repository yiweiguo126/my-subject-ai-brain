import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import { smooth } from '../lib/easing';

/**
 * 来源脉络：三节点横向演进
 * Karpathy 的 LLM Wiki → student-llm-wiki 开源实现 → 我的学科AI大脑个人知识库
 */
const STEPS = [
  {
    no: '01 · 理念',
    name: 'LLM Wiki',
    desc: 'Karpathy 提出',
    note: '模型持续编译\n个人知识库',
    color: theme.muted,
  },
  {
    no: '02 · 实现',
    name: 'student-llm-wiki',
    desc: '开源项目',
    note: '做成学生可用的\n三层结构',
    color: theme.primarySoft,
  },
  {
    no: '03 · 本项目',
    name: '我的学科AI大脑',
    desc: '图书馆改造',
    note: '去学科硬编码\n发一次用一学期',
    color: theme.primary,
  },
];

export const OriginPath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const title = spring({ frame: frame - 2, fps, config: { damping: 200 } });
  const headOpacity = interpolate(title, [0, 1], [0, 1]);

  const xs = [520, 960, 1400];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: theme.fontFamily,
          fontSize: theme.font.sceneTitle,
          fontWeight: 800,
          color: theme.primary,
          opacity: headOpacity,
        }}
      >
        项目从哪里来
      </div>

      {/* 连接线 */}
      {[0, 1].map((i) => {
        const p = interpolate(frame, [70 + i * 55, 110 + i * 55], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: smooth,
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: xs[i] + 210,
              top: 470,
              width: 230,
              height: 4,
              background: theme.primarySoft,
              transform: `scaleX(${p})`,
              transformOrigin: 'left center',
              opacity: 0.7,
            }}
          />
        );
      })}

      {STEPS.map((s, i) => {
        const appear = spring({ frame: frame - (20 + i * 55), fps, config: { damping: 200 } });
        const opacity = interpolate(appear, [0, 1], [0, 1]);
        const lift = interpolate(appear, [0, 1], [34, 0]);
        return (
          <div
            key={s.name}
            style={{
              position: 'absolute',
              left: xs[i] - 190,
              top: 300 + lift,
              width: 380,
              minHeight: 300,
              background: theme.paper,
              border: `5px solid ${s.color}`,
              borderRadius: 24,
              padding: '28px 30px',
              boxSizing: 'border-box',
              opacity,
              boxShadow: '0 14px 34px -18px rgba(47,93,87,0.35)',
            }}
          >
            <div style={{ fontFamily: theme.fontFamily, fontSize: 24, fontWeight: 700, color: theme.muted, letterSpacing: 1 }}>
              {s.no}
            </div>
            <div style={{ marginTop: 12, fontFamily: theme.fontFamily, fontSize: 38, fontWeight: 900, color: s.color, lineHeight: 1.25 }}>
              {s.name}
            </div>
            <div style={{ marginTop: 8, fontFamily: theme.fontFamily, fontSize: 26, fontWeight: 600, color: theme.ink }}>
              {s.desc}
            </div>
            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: `2px dashed ${theme.bgDeep}`,
                fontFamily: theme.fontFamily,
                fontSize: 26,
                lineHeight: 1.55,
                color: theme.muted,
                whiteSpace: 'pre-line',
              }}
            >
              {s.note}
            </div>
          </div>
        );
      })}
    </div>
  );
};
