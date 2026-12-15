// Scene registry: maps a level's scene key to its procedural painter.
import { drawDesk } from './art/desk.js';
import { drawMarket } from './art/market.js';
import { drawGreenhouse } from './art/greenhouse.js';
import { drawLighthouse } from './art/lighthouse.js';
import { createRandom, hashSeed } from './random.js';

export const SCENES = {
  desk: drawDesk,
  market: drawMarket,
  greenhouse: drawGreenhouse,
  lighthouse: drawLighthouse,
};

// Both panels get the same seed per level so the decorative noise matches exactly;
// only the difference `patch` separates the right panel from the left.
export function drawScene(ctx, sceneKey, w, h, patch, seed, levelIndex) {
  const painter = SCENES[sceneKey];
  if (!painter) return;
  const rng = createRandom((hashSeed(sceneKey) ^ Math.imul(seed + 1, 2654435761) ^ Math.imul(levelIndex + 1, 97)) >>> 0);
  painter(ctx, w, h, patch, rng);
}
