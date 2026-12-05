import React from 'react';
import { theme } from '../data/theme';

/** 生长镜常驻的示意角标：声明这是演示数据，不是真实学生记录 */
export const DemoBadge: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 36,
      right: 60,
      fontFamily: theme.fontFamily,
      fontSize: theme.font.small,
      fontWeight: 600,
      color: theme.demoBadge,
      border: `2px solid ${theme.demoBadge}`,
      borderRadius: 999,
      padding: '8px 22px',
      background: 'rgba(255,253,248,0.85)',
      letterSpacing: 1,
    }}
  >
    结构示意 · 演示数据
  </div>
);
