import React from 'react';
import { useCurrentFrame, interpolate, interpolateColors } from 'remotion';
import { captions } from '../lib/timing';
import { theme } from '../data/theme';

/**
 * 逐句字幕轨。当前句按字符逐个点亮，未念到的字为次要色。
 * 微信默认静音，字幕承担全部信息，故常驻显示当前完整句。
 */
export const CaptionTrack: React.FC = () => {
  const frame = useCurrentFrame();

  const active = captions.find((c) => frame >= c.start && frame <= c.end);
  if (!active) return null;

  const local = frame - active.start;
  const fade = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const chars = Array.from(active.text);
  const highlight = active.highlight;
  const highlightChars = highlight ? Array.from(highlight) : [];

  // 判断某个字符序列是否落在高亮词里，用一个滑动索引粗判
  const isHighlightSegment = (startIdx: number, len: number): boolean => {
    if (!highlight) return false;
    const seg = chars.slice(startIdx, startIdx + len).join('');
    return highlight.includes(seg) && seg.length > 0;
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: theme.safe.captionSide,
        right: theme.safe.captionSide,
        bottom: theme.safe.captionBottom,
        display: 'flex',
        justifyContent: 'center',
        opacity: fade,
      }}
    >
      <div
        style={{
          background: 'rgba(43,58,56,0.88)',
          borderRadius: 18,
          padding: '14px 38px',
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(0,0,0,0.18)',
        }}
      >
        {chars.map((ch, i) => {
          // 每个字比前一个晚 1.5 帧点亮，9 帧内完成整句扫过
          const t = interpolate(local, [i * 1.5, i * 1.5 + 9], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const color = isHighlightSegment(i, 1)
            ? interpolateColors(t, [0, 1], ['#F0D9B5', theme.accent])
            : interpolateColors(t, [0, 1], ['#B9C6C2', '#FFFFFF']);
          return (
            <span
              key={i}
              style={{
                fontFamily: theme.fontFamily,
                fontSize: theme.font.caption,
                fontWeight: highlightChars.length && isHighlightSegment(i, 1) ? 800 : 600,
                color,
                whiteSpace: 'pre',
                lineHeight: 1.3,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
    </div>
  );
};
