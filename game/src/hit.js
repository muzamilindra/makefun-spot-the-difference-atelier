// Hit-testing: map a canvas click to a panel + scene point, then test unresolved regions.
import { STAGE } from './config.js';

/** Forgiveness radius (px in scene space) for a click; shrinks on later levels. */
export function toleranceForLevel(levelIndex) {
  return Math.max(4, 16 - levelIndex * 3);
}

/** Convert a canvas-space point into a panel ('left' | 'right') and scene coordinates, or null. */
export function locatePanel(canvasX, canvasY) {
  const { panelW, panelH, panelY, leftX, rightX } = STAGE;
  const inY = canvasY >= panelY && canvasY <= panelY + panelH;
  if (!inY) return null;
  const panels = [['left', leftX], ['right', rightX]];
  for (const [panel, px] of panels) {
    if (canvasX >= px && canvasX <= px + panelW) {
      return { panel, x: canvasX - px, y: canvasY - panelY };
    }
  }
  return null;
}

/** Find the nearest unresolved difference whose region (plus tolerance) contains the point. */
export function findHit(diffs, found, x, y, tolerance) {
  let best = null;
  let bestDist = Infinity;
  for (const d of diffs) {
    if (found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + tolerance && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

/** Whether a canvas-space point lies inside a rectangle {x,y,w,h}. */
export function inRect(px, py, rect) {
  return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
}
