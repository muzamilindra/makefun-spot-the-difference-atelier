// Headless self-test (?selftest=1): exercise the rules for a few frames and report counters.
import { LEVELS } from './config.js';
import { DIFFS_BY_LEVEL, TOTAL_DIFFS } from './differences.js';
import { findHit } from './hit.js';
import { startLevel, clickScene, useHint, tick, remaining } from './state.js';

export function runSelftest(game, moduleCount) {
  const problems = [];
  const counts = DIFFS_BY_LEVEL.map((list) => list.length);

  // a few headless timer frames
  startLevel(game, 0);
  const before = game.timeLeft;
  for (let i = 0; i < 6; i += 1) tick(game, 1 / 60);
  if (!(game.timeLeft < before)) problems.push('timer did not advance');

  // every difference is reachable by hit-testing at its region centre and completes its level
  DIFFS_BY_LEVEL.forEach((diffs, li) => {
    startLevel(game, li);
    diffs.forEach((d, i) => {
      const hit = findHit(game.diffs, game.found, d.x, d.y, 0);
      if (!hit || hit.id !== d.id) problems.push(`unhittable ${li}:${d.id}`);
      clickScene(game, i % 2 === 0 ? 'left' : 'right', d.x, d.y, 100 + i);
    });
    if (game.status !== 'win' || remaining(game) !== 0) problems.push(`level ${li} not completed`);
  });

  // a wrong click costs time; a hint marks a region and costs time
  startLevel(game, 0);
  const t0 = game.timeLeft;
  clickScene(game, 'left', 4, 4, 200);
  if (!(game.timeLeft < t0)) problems.push('wrong click free');
  const t1 = game.timeLeft;
  useHint(game, 201);
  if (!game.hint || !(game.timeLeft < t1)) problems.push('hint failed');

  // every level has its expected shape and unique ids
  DIFFS_BY_LEVEL.forEach((diffs, li) => {
    if (diffs.length !== counts[li]) problems.push(`count ${li}`);
    const ids = new Set(diffs.map((d) => d.id));
    if (ids.size !== diffs.length) problems.push(`duplicate id on level ${li}`);
  });

  startLevel(game, 0);
  if (problems.length > 0) {
    return `ERROR: selftest failed: ${problems.join('; ')}`;
  }
  return [
    `SELFTEST OK`,
    `levels=${LEVELS.length}`,
    `diffCounts=${counts.join(',')}`,
    `totalDiffs=${TOTAL_DIFFS}`,
    `modules=${moduleCount}`,
    `checks=hit,complete,wrong,hint,timer`,
  ].join(' | ');
}
