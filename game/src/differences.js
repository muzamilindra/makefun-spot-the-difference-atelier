// Difference lists per level, in scene space (590x500): each entry names the region a click
// must land in, the kind of change, and the draw-over patch applied to the right panel.

export const DIFFS_BY_LEVEL = [
  // Level 1 — Study Desk at Dusk (8)
  [
    { id: 'mug', kind: 'colour', x: 302, y: 378, r: 38, label: 'the mug', patch: { mugColor: '#3f7fd0' } },
    { id: 'lamp', kind: 'light', x: 208, y: 190, r: 48, label: 'the desk lamp', patch: { lampOn: false } },
    { id: 'book', kind: 'missing', x: 405, y: 342, r: 38, label: 'the book stack', patch: { missingBook: true } },
    { id: 'flower', kind: 'extra', x: 526, y: 238, r: 28, label: 'the potted plant', patch: { flower: true } },
    { id: 'clock', kind: 'shift', x: 266, y: 96, r: 36, label: 'the wall clock', patch: { clockMin: 45 } },
    { id: 'ruler', kind: 'missing', x: 37, y: 262, r: 32, label: 'the pencil cup', patch: { ruler: false } },
    { id: 'moon', kind: 'missing', x: 452, y: 88, r: 30, label: 'the window sky', patch: { moon: false } },
    { id: 'boat', kind: 'flip', x: 108, y: 92, r: 36, label: 'the picture frame', patch: { boatFlip: true } },
  ],
  // Level 2 — Night Market Stall (9)
  [
    { id: 'lantern', kind: 'colour', x: 300, y: 152, r: 32, label: 'a hanging lantern', patch: { lanternColor: '#2fb8c6' } },
    { id: 'signStar', kind: 'missing', x: 447, y: 143, r: 24, label: 'the stall sign', patch: { signStar: false } },
    { id: 'stripe', kind: 'pattern', x: 287, y: 86, r: 34, label: 'the awning stripes', patch: { stripeTeal: true } },
    { id: 'tag', kind: 'text', x: 390, y: 216, r: 24, label: 'the price tag', patch: { tagText: '8' } },
    { id: 'skewer', kind: 'extra', x: 48, y: 222, r: 28, label: 'the skewer rack', patch: { extraSkewer: true } },
    { id: 'steam', kind: 'missing', x: 152, y: 264, r: 42, label: 'the bamboo steamers', patch: { noSteam: true } },
    { id: 'kettle', kind: 'size', x: 302, y: 356, r: 46, label: 'the kettle', patch: { kettleBig: true } },
    { id: 'bottle', kind: 'missing', x: 470, y: 344, r: 26, label: 'the bottles', patch: { bottleMissing: true } },
    { id: 'catTail', kind: 'flip', x: 520, y: 396, r: 42, label: 'the cat on the crate', patch: { catTailLeft: true } },
  ],
  // Level 3 — Greenhouse Shelf (10)
  [
    { id: 'cactusFlower', kind: 'missing', x: 72, y: 207, r: 26, label: 'the cactus', patch: { cactusFlower: false } },
    { id: 'potColor', kind: 'colour', x: 164, y: 268, r: 30, label: 'the fern pot', patch: { potColor: '#3f8f8a' } },
    { id: 'butterfly', kind: 'missing', x: 322, y: 92, r: 30, label: 'the butterfly', patch: { butterfly: false } },
    { id: 'paneCrack', kind: 'extra', x: 436, y: 64, r: 34, label: 'the top window pane', patch: { paneCrack: true } },
    { id: 'hanging', kind: 'flip', x: 476, y: 170, r: 50, label: 'the hanging pot vine', patch: { hangingRight: true } },
    { id: 'thermo', kind: 'shift', x: 557, y: 200, r: 28, label: 'the thermometer', patch: { thermoHigh: false } },
    { id: 'label', kind: 'missing', x: 312, y: 272, r: 24, label: 'the plant label', patch: { labelTag: false } },
    { id: 'can', kind: 'size', x: 116, y: 372, r: 46, label: 'the watering can', patch: { canBig: true } },
    { id: 'packet', kind: 'colour', x: 232, y: 370, r: 28, label: 'the seed packets', patch: { packetColor: '#7f4bb3' } },
    { id: 'trowel', kind: 'missing', x: 420, y: 386, r: 28, label: 'the trowel', patch: { trowel: false } },
  ],
  // Level 4 — Lighthouse Interior (12)
  [
    { id: 'beam', kind: 'flip', x: 96, y: 158, r: 34, label: 'the light beam', patch: { beamDown: true } },
    { id: 'seagull', kind: 'missing', x: 154, y: 110, r: 26, label: 'the seagull at the window', patch: { seagull: false } },
    { id: 'moon', kind: 'shape', x: 94, y: 88, r: 26, label: 'the moon', patch: { crescent: true } },
    { id: 'hat', kind: 'missing', x: 272, y: 114, r: 28, label: 'the coat hook', patch: { hat: false } },
    { id: 'bottleColor', kind: 'colour', x: 384, y: 106, r: 26, label: 'the shelf bottles', patch: { bottleColor: '#d9a43c' } },
    { id: 'bottleMissing', kind: 'missing', x: 482, y: 102, r: 26, label: 'the shelf bottles', patch: { bottleMissing: true } },
    { id: 'barometer', kind: 'shift', x: 480, y: 232, r: 34, label: 'the barometer', patch: { needleDeg: 112 } },
    { id: 'knob', kind: 'missing', x: 388, y: 352, r: 28, label: 'the brass knob', patch: { knob: false } },
    { id: 'telescope', kind: 'flip', x: 238, y: 340, r: 38, label: 'the telescope', patch: { scopeRight: true } },
    { id: 'stairLantern', kind: 'colour', x: 560, y: 336, r: 28, label: 'the storm lantern', patch: { lanternColor: '#5bc8ff' } },
    { id: 'rope', kind: 'size', x: 425, y: 468, r: 38, label: 'the rope coil', patch: { ropeBig: true } },
    { id: 'mug', kind: 'colour', x: 46, y: 464, r: 28, label: 'the stoneware mug', patch: { mugColor: '#d2683f' } },
  ],
];

export const TOTAL_DIFFS = DIFFS_BY_LEVEL.reduce((sum, list) => sum + list.length, 0);

/** Merge the patch objects of a level's difference list into one mutation map for the right panel. */
export function mergePatches(diffs) {
  const out = {};
  diffs.forEach((d) => Object.assign(out, d.patch));
  return out;
}
