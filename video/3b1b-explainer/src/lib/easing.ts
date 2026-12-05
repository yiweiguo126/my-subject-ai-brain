import { Easing } from 'remotion';

/** 统一的平滑缓动曲线，3B1B 式的平滑进出 */
export const smooth = Easing.bezier(0.65, 0, 0.35, 1);
export const smoothOut = Easing.bezier(0.22, 1, 0.36, 1);
export const smoothInOut = Easing.bezier(0.83, 0, 0.17, 1);
