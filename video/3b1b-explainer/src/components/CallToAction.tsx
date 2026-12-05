import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';

/** 结尾口号 + 署名。纯米底 + 抽象节点连线，保证文字清爽可读。 */
export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame;

  const titlePop = spring({ frame: local - 4, fps, config: { damping: 200 } });
  const titleScale = interpolate(titlePop, [0, 1], [0.86, 1]);
  const titleOpacity = interpolate(titlePop, [0, 1], [0, 1]);

  const sigOpacity = interpolate(local, [40, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 背景装饰节点，淡入
  const decoOpacity = interpolate(local, [0, 30], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const decoNodes = [
    { x: 240, y: 260, r: 20 },
    { x: 1660, y: 300, r: 26 },
    { x: 300, y: 880, r: 16 },
    { x: 1580, y: 900, r: 22 },
    { x: 960, y: 200, r: 14 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg, fontFamily: theme.fontFamily }}>
      {/* 抽象连线背景 */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: decoOpacity }}
      >
        <line x1={240} y1={260} x2={960} y2={200} stroke={theme.primarySoft} strokeWidth={2} />
        <line x1={960} y1={200} x2={1660} y2={300} stroke={theme.primarySoft} strokeWidth={2} />
        <line x1={240} y1={260} x2={300} y2={880} stroke={theme.primarySoft} strokeWidth={2} />
        <line x1={1660} y1={300} x2={1580} y2={900} stroke={theme.primarySoft} strokeWidth={2} />
        {decoNodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={i % 2 === 0 ? theme.primary : theme.accent} opacity={0.5} />
        ))}
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 380,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          fontFamily: theme.fontFamily,
          fontSize: theme.font.title,
          fontWeight: 900,
          color: theme.primary,
          padding: '0 160px',
          lineHeight: 1.35,
        }}
      >
        同一间教室
        <br />
        长出不一样的学科AI大脑
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 300,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: sigOpacity,
        }}
      >
        {scriptData.signature.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: theme.fontFamily,
              fontSize: i === 0 ? 34 : 26,
              fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? theme.ink : theme.muted,
              lineHeight: 1.7,
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
