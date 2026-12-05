// 品牌视觉常量：沿用 脑回路生长图.html 的米色纸质底 + 深绿主线 + 橙点缀
export const theme = {
  bg: '#F5F1E8',
  bgDeep: '#EDE6D6',
  primary: '#2F5D57',
  primarySoft: '#5A8A82',
  accent: '#C87941',
  ink: '#2B3A38',
  muted: '#6E807C',
  paper: '#FFFDF8',
  demoBadge: '#8A6D3B',

  node: {
    course: '#2F5D57',
    source: '#5A8A82',
    concept: '#C87941',
    preview: '#7A9B8E',
    practice: '#7A9B8E',
    exam: '#A9703C',
  },

  safe: {
    left: 380,
    right: 380,
    captionBottom: 64,
    captionSide: 120,
  },

  font: {
    title: 92,
    sceneTitle: 68,
    body: 40,
    caption: 62,
    chip: 36,
    small: 30,
  },

  fontFamily: '"PingFang SC", "Heiti SC", "Songti SC", sans-serif',
} as const;

export type NodeKind = keyof typeof theme.node;
