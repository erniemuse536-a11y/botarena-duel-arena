// BotArena: duel arena for two bots in the browser.
// This entrypoint assembles the submission bundle: it copies the
// playable game and its screenshots into the output directory, then
// asks the vendor helper to build a dossier describing everything.
// A refused dossier is reported on stderr and fails the run, so a
// broken or oversized bundle never looks like a successful build.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Resolve paths relative to this file, not the caller's cwd, so the
// bundle is identical no matter where node is launched from.
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The game itself is mandatory; screenshots are copied when present.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const shotsOut = join(out, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(here, 'screenshots');
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// Caps mirror the platform limits for text, screenshots, and the game.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.error('main.ts: dossier written: ' + Buffer.byteLength(dossier) + ' bytes');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: dossier refused: ' + err.message);
  process.exitCode = 1;
}
