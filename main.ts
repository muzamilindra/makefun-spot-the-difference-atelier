// Hand-in script (Node 22, standard library only): copies game/ and screenshots/ into the
// output directory and writes dossier.json with the vendored make.fun dossier builder.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Empty a directory entry by entry; the directory itself is kept (it may be a mount point). */
function clearDirectoryContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

mkdirSync(out, { recursive: true });

const gameOut = join(out, 'game');
const shotsOut = join(out, 'screenshots');
for (const dir of [gameOut, shotsOut]) {
  mkdirSync(dir, { recursive: true });
  clearDirectoryContents(dir);
}

cpSync(join(here, 'game'), gameOut, { recursive: true });
cpSync(join(here, 'screenshots'), shotsOut, { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  chmodSync(join(out, 'dossier.json'), 0o644);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
