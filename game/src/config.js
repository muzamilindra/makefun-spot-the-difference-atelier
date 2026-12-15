// Shared constants: canvas geometry, level definitions and timing rules.
export const CANVAS = { width: 1280, height: 720 };

export const STAGE = {
  headerH: 84,
  panelW: 590,
  panelH: 500,
  panelY: 92,
  leftX: 35,
  rightX: 655,
  timerBar: { x: 35, y: 606, w: 1210, h: 16 },
  buttonY: 640,
  buttonH: 50,
};

export const BUTTONS = {
  hint: { x: 35, y: 640, w: 184, h: 50 },
  restart: { x: 231, y: 640, w: 158, h: 50 },
  prev: { x: 1008, y: 640, w: 48, h: 50 },
  nextLevel: { x: 1186, y: 640, w: 48, h: 50 },
  winNext: { x: 470, y: 486, w: 340, h: 58 },
};

export const TIMING = {
  wrongPenalty: 3,
  hintPenalty: 4,
  hintSeconds: 2.4,
  hintLimit: 3,
  foundAnim: 0.55,
  toastSeconds: 1.7,
  shakeSeconds: 0.4,
  timeWarn: 10,
  maxFrame: 0.25,
};

// Each level: id, human title, scene art key and the seconds on the clock.
// Tolerance is computed from the level index (see hit.js) and shrinks later on.
export const LEVELS = [
  { id: 'desk', title: 'Study Desk at Dusk', scene: 'desk', time: 45 },
  { id: 'market', title: 'Night Market Stall', scene: 'market', time: 50 },
  { id: 'greenhouse', title: 'Greenhouse Shelf', scene: 'greenhouse', time: 55 },
  { id: 'lighthouse', title: 'Lighthouse Interior', scene: 'lighthouse', time: 60 },
];

export const DEFAULT_SEED = 7;
export const SHOT_FROZEN_TIME = 12;

export const fmtTime = (seconds) => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
