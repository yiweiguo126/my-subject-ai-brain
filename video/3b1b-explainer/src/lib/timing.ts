import scriptData from '../data/script.json';

export const FPS = scriptData.meta.fps;
export const DURATION = scriptData.meta.durationInFrames;

export const scenes = scriptData.scenes;
export const captions = scriptData.captions;

export const SCENE = {
  coldOpen: scenes[0],
  origin: scenes[1],
  thesis: scenes[2],
  threeLayers: scenes[3],
  compile: scenes[4],
  understanding: scenes[5],
  growth: scenes[6],
  finale: scenes[7],
} as const;

/** 帧转秒，便于调试 */
export const toSec = (frame: number) => (frame / FPS).toFixed(2);
