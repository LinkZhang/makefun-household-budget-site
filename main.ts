// NestEgg — the hand-in program for the household budget site.
// Node 22, standard library only; nothing is installed to run it.
//
// It takes this repository's app/ and screenshots/ and lays them out in
// the output directory, then writes /output/dossier.json with the vendored
// make.fun library (vendor/makefun-frontend.ts, the kit's copy, untouched).
// The scorer rebuilds the same dossier from the same files and compares
// the two byte for byte, so the dossier is always built from what is
// actually in the output directory, never from a stale copy.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program refuses to finish silently when a gate limit is crossed.
// Three gates live inside buildDossier and run while the dossier is built:
//   1. text budget — the site's readable text is at most 160 KiB;
//   2. screenshot budget — at most 4 shots, each at most 256 KiB;
//   3. app budget — at most 993 files, at most 16 MiB in total.
// Two further gates are checked here, on disk, independent of the library:
//   4. the screenshots actually copied into the output directory are
//      3 to 4 files, each at most 256 KiB (checkScreenshots below);
//   5. dossier.json as written to disk is at most 1.5 MiB (writeDossier
//      below). Any gate failure throws and the program exits non-zero.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DOSSIER_CAP = 1572864; // 1.5 MiB, the scorer's limit on dossier.json.
const SHOT_MAX_BYTES = 262144; // 256 KiB per screenshot, the scorer's cap.

// Gate 4 — independent on-disk check of the screenshots just copied.
// buildDossier enforces the same budget while building, but this verifies
// what actually landed in the output directory before the dossier is
// built from it: 3 to 4 shots, each at most 256 KiB.
function checkScreenshots() {
  const dir = join(outDir, 'screenshots');
  const files = readdirSync(dir).filter((f) => statSync(join(dir, f)).isFile());
  if (files.length < 3 || files.length > 4) {
    throw new Error(`expected 3-4 screenshots in ${dir}, found ${files.length}`);
  }
  for (const f of files) {
    const size = statSync(join(dir, f)).size;
    if (size > SHOT_MAX_BYTES) {
      throw new Error(`screenshot ${f} is ${size} bytes, over the 256 KiB cap (${SHOT_MAX_BYTES} bytes)`);
    }
  }
}

function layOut() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  const shots = join(repoRoot, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(outDir, 'screenshots'), { recursive: true });
}

function writeDossier() {
  const text = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  const target = join(outDir, 'dossier.json');
  writeFileSync(target, text);
  const onDisk = statSync(target).size;
  if (onDisk > DOSSIER_CAP) {
    throw new Error(`dossier.json is ${onDisk} bytes, over the 1.5 MiB cap (${DOSSIER_CAP} bytes)`);
  }
  return onDisk;
}

layOut();
checkScreenshots();
const dossierBytes = writeDossier();
console.log(`wrote dossier.json (${dossierBytes} bytes) to ${outDir}`);
