import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { theme } from '../data/theme';
import scriptData from '../data/script.json';

export const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame(); // 0~450

  // 前段：自主主体
  const learnerOpacity = interpolate(frame, [110, 150], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const learnerIn = spring({ frame, fps: 30, config: { damping: 14 } });

  // 后段：口号 + 署名
  const sloganIn = interpolate(frame, [150, 190], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const sigIn = interpolate(frame, [230, 280], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: theme.bg }}>
      {/* 抽象装饰：淡淡的节点连线 */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.12 }} width={1920} height={1080}>
        {[
          [200, 200, 500, 400], [500, 400, 300, 700], [1500, 250, 1200, 500],
          [1200, 500, 1600, 750], [700, 150, 900, 300],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={theme.primary} strokeWidth={3} />
        ))}
        {[[200, 200], [500, 400], [300, 700], [1500, 250], [1200, 500], [1600, 750], [700, 150], [900, 300]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={14} fill={theme.primary} />
        ))}
      </svg>

      {/* 前段：自主主体 */}
      <div
        style={{
          position: 'absolute', inset: 0, opacity: learnerOpacity,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: theme.fontFamily, fontSize: 88, fontWeight: 900,
            color: theme.primary, textAlign: 'center', lineHeight: 1.4,
            transform: `translateY(${interpolate(learnerIn, [0, 1], [30, 0])}px)`,
          }}
        >
          材料自己选，知识自己长
        </div>
        <div
          style={{
            marginTop: 40, fontFamily: theme.fontFamily, fontSize: 44,
            fontWeight: 700, color: theme.ink,
          }}
        >
          学到的都是你的
        </div>
      </div>

      {/* 后段：口号 + 署名 */}
      <div
        style={{
          position: 'absolute', inset: 0, opacity: sloganIn,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: theme.fontFamily, fontSize: 80, fontWeight: 900,
            color: theme.primary, textAlign: 'center', lineHeight: 1.5,
          }}
        >
          同一间教室
          <br />
          长出不一样的学科AI大脑
        </div>
        <div
          style={{
            marginTop: 70, textAlign: 'center', opacity: sigIn,
            fontFamily: theme.fontFamily, fontSize: 26, color: theme.muted, lineHeight: 1.8,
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
