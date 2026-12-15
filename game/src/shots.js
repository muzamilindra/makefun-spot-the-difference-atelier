// Deterministic "staged frame" builders for the ?shot=... URL mode.
import { startLevel, finishLevel } from './state.js';

export const SHOT_NAMES = ['cover', 'level3', 'win', 'hint'];

export function isShotName(name) {
  return SHOT_NAMES.includes(name);
}

function markFound(game, count, now) {
  for (let i = 0; i < count && i < game.diffs.length; i += 1) {
    const d = game.diffs[i];
    game.found.add(d.id);
    game.foundAt.set(d.id, now - 6);
  }
}

/** Stage the named shot in a settled state (no running animation) at the given frozen clock. */
export function stageShot(game, name, now) {
  if (name === 'level3') {
    startLevel(game, 2);
    markFound(game, 4, now);
    game.timeLeft = 24;
    game.wrongClicks = 1;
    return;
  }
  if (name === 'hint') {
    startLevel(game, 0);
    markFound(game, 2, now);
    game.timeLeft = 23;
    game.hintsLeft = 2;
    game.hintsUsed = 1;
    const d = game.diffs[4];
    game.hint = { id: d.id, x: d.x, y: d.y, r: d.r, label: d.label, start: now - 0.35, until: now + 9999 };
    game.toast = { text: `Hint: look at ${d.label}  −4s`, kind: 'hint', start: now - 0.3, until: now + 9999 };
    return;
  }
  if (name === 'win') {
    startLevel(game, 0);
    markFound(game, game.diffs.length, now);
    game.timeLeft = 16;
    game.hintsLeft = 3;
    game.hintsUsed = 0;
    game.wrongClicks = 2;
    finishLevel(game);
    return;
  }
  // default: 'cover' — level 1 mid-play with 3 of 8 found and 0:27 left
  startLevel(game, 0);
  markFound(game, 3, now);
  game.timeLeft = 27;
}
