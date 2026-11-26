// Hearth Ledger — the hand-in program (Node 22, standard library only).
// It copies this repository's app/ and screenshots/ to /output and writes
// /output/dossier.json with the vendored make.fun library, exactly as the
// scorer rebuilds it. vendor/makefun-frontend.ts is the kit's copy,
// unchanged: the scorer requires dossier.json to be byte for byte what its
// own copy writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// What it does, step by step:
//   1. Copy app/ (the whole static site) into the output directory.
//   2. Copy screenshots/ (3-4 real browser captures) into the output.
//   3. Call buildDossier() on the output directory and write dossier.json.
//      The dossier is built from what is actually in the output directory,
//      so it always matches the files the scorer sees.
//
// Gate checks (the program refuses to finish silently when one fails):
//   Gate 1 — buildDossier() enforces the text budget: text_max_bytes 163840.
//   Gate 2 — buildDossier() enforces the screenshot budget: at most 4 shots,
//            each at most 262144 bytes (256 KiB).
//   Gate 3 — buildDossier() enforces the app budget: at most 993 files and
//            at most 16777216 bytes (16 MiB) under app/.
//   Gate 4 (added by the reviser) — after dossier.json is written, its size
//            on disk must be at most 1572864 bytes (1.5 MiB); anything larger
//            is rejected with a hard error instead of being handed in.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the site first, then the screenshots, then write the dossier from
// what is actually in the output directory, so the dossier always matches.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Gate 4: dossier.json must fit the 1.5 MiB cap. Check the file as written
// on disk (not the in-memory string), so a truncated or bloated write is
// caught here instead of reaching the scorer.
const dossierBytes = statSync(join(out, 'dossier.json')).size;
const DOSSIER_MAX_BYTES = 1572864; // 1.5 MiB
if (dossierBytes > DOSSIER_MAX_BYTES) {
  throw new Error(
    `dossier.json is ${dossierBytes} bytes, over the 1.5 MiB (${DOSSIER_MAX_BYTES} bytes) limit`,
  );
}
