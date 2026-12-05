export const theme = {
  // 品牌色：沿用 脑回路生长图.html 现有配色
  bg: '#F5F1E8', // 米色纸质底
  bgDeep: '#EDE6D6', // 稍深的米色，做分区
  primary: '#2F5D57', // 深绿主线
  primarySoft: '#5A8A82', // 浅一档的绿
  accent: '#C87941', // 橙点缀
  ink: '#2B3A38', // 正文
  muted: '#6E807C', // 次要文字
  paper: '#FFFDF8', // 卡片纸面
  demoBadge: '#8A6D3B', // 示意角标文字

  // 节点类型色
  node: {
    course: '#2F5D57',
    source: '#5A8A82',
    concept: '#C87941',
    preview: '#7A9B8E',
    practice: '#7A9B8E',
    exam: '#A9703C',
  },

  // 横屏安全区（1920×1080）
  safe: {
    left: 380,
    right: 380,
    captionBottom: 64,
    captionSide: 120,
  },

  // 字号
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
