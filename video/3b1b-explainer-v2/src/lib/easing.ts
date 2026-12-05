import { interpolate, spring } from 'remotion';

/** 钳位插值：超出输入范围时取端点 */
export const clampInterp = (
  value: number,
  input: number[],
  output: number[],
) =>
  interpolate(value, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** 回弹进入：元素从下方升起并淡入 */
export const riseIn = (
  frame: number,
  start: number,
  fps: number,
  distance = 40,
) => {
  const s = spring({
    frame: frame - start,
    fps,
    config: { damping: 14, mass: 0.6 },
  });
  return { opacity: s, translateY: (1 - s) * distance };
};

/** 进度条的填充比例 */
export const progress = (frame: number, start: number, duration: number) =>
  clampInterp(frame, [start, start + duration], [0, 1]);
