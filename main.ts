// Last-Letter Vault hand-in program (Node 22, standard library only).
// The game is this repository's game/ folder: plain static files a desktop
// browser loads offline. This program copies game/ and screenshots/ to
// /output and writes /output/dossier.json with the vendored make.fun
// library, which is what the judge reads. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the gate would refuse (more than 4 screenshots or
// one over 256 KiB, more than 993 entries in game/, 48 MiB of game files,
// or a path under game/ over 1000 bytes).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Output directories are made 0755 from the start and every copied file is
// left 0644, so the gate can read the whole hand-in.
process.umask(0o022);
mkdirSync(out, { recursive: true, mode: 0o755 });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true, mode: 0o755 });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

function makeFilesReadable(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) makeFilesReadable(path);
    else if (entry.isFile()) chmodSync(path, 0o644);
  }
}
makeFilesReadable(out);

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  chmodSync(join(out, 'dossier.json'), 0o644);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output from the maker, so this local message
  // is where a refused hand-in explains itself before submission.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
