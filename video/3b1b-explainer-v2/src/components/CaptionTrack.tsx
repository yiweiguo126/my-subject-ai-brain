import React from 'react';
import { useCurrentFrame } from 'remotion';
import { captions } from '../lib/timing';
import { theme } from '../data/theme';

/** 把一句字幕按高亮词切成几段，逐段上色 */
const renderHighlighted = (text: string, highlight?: string) => {
  if (!highlight || !text.includes(highlight)) {
    return <span>{text}</span>;
  }
  const idx = text.indexOf(highlight);
  const before = text.slice(0, idx);
  const after = text.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span style={{ color: theme.accent, fontWeight: 900 }}>{highlight}</span>
      {after}
    </>
  );
};

export const CaptionTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const active = captions.find((c) => frame >= c.start && frame <= c.end);
  if (!active) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: theme.safe.captionBottom,
        display: 'flex',
        justifyContent: 'center',
        padding: `0 ${theme.safe.captionSide}px`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: theme.fontFamily,
          fontSize: theme.font.caption,
          fontWeight: 700,
          color: theme.ink,
          lineHeight: 1.4,
          textAlign: 'center',
          background: 'rgba(255,253,248,0.92)',
          padding: '14px 36px',
          borderRadius: 18,
          maxWidth: 1560,
        }}
      >
        {renderHighlighted(active.text, active.highlight)}
      </div>
    </div>
  );
};
