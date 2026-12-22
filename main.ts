// The Midnight Conservatory — hand-in entrypoint (Node 22, stdlib only).
//
// The game itself is one self-contained page at game/index.html; it needs no
// build step and makes no network requests. This script's only job is the
// make.fun hand-in: stage game/ plus screenshots/ into the output folder
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and let the vendored
// library summarise the staged tree into dossier.json for the judge.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const stageDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the scorer's gate so a local run refuses exactly what grading
// would refuse: at most 4 screenshots of 256 KiB, a game tree under 993
// entries / 48 MiB, no path longer than 1000 bytes, dossier text 160 KiB.
const gateCaps: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function stageFolder(name: string): void {
  const from = join(repoRoot, name);
  const to = join(stageDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

// A quick inventory of what was staged, printed so a local run shows at a
// glance that the page and its cover shots actually landed in the output.
function inventory(dir: string, prefix = ''): string[] {
  const lines: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) lines.push(...inventory(join(dir, entry.name), rel));
    else if (entry.isFile()) lines.push(`${rel} (${statSync(join(dir, entry.name)).size} bytes)`);
  }
  return lines;
}

mkdirSync(stageDir, { recursive: true });
stageFolder('game');
stageFolder('screenshots');

try {
  const dossier = buildDossier(stageDir, gateCaps);
  writeFileSync(join(stageDir, 'dossier.json'), dossier);
  console.log(`staged into ${stageDir}:`);
  for (const line of inventory(stageDir)) console.log(`  ${line}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output, so spell the refusal out here where a
  // local run can still fix it, and fail the process so nothing half-staged
  // is mistaken for a finished hand-in.
  console.error(`main.ts: dossier refused, nothing handed in: ${err.message}`);
  console.error('staged so far:');
  for (const line of inventory(stageDir)) console.error(`  ${line}`);
  process.exitCode = 1;
}
