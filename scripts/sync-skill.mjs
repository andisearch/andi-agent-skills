#!/usr/bin/env node
// Fetches the hosted SKILL.md (single source of truth: the hosted skill in
// the hosted skill, served at the well-known URL below)
// and writes it into every place this repo bundles a copy. Never hand-edit those
// copies — this script is the only writer.
//
// Usage:
//   node scripts/sync-skill.mjs          # fetch + overwrite all copies
//   node scripts/sync-skill.mjs --check  # fetch + diff only; exit 1 on drift (CI)

const SOURCE_URL = 'https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md';

const TARGETS = [
  'skills/andi-web-search/SKILL.md',
  'plugins/andi/skills/andi-web-search/SKILL.md',
  'codex/skills/andi-web-search/SKILL.md',
];

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');

async function main() {
  const res = await fetch(SOURCE_URL);
  if (!res.ok) {
    console.error(`Fetch failed: ${res.status} ${res.statusText} (${SOURCE_URL})`);
    process.exit(1);
  }
  const hosted = await res.text();

  let drift = false;
  for (const relPath of TARGETS) {
    const absPath = join(repoRoot, relPath);
    let current = null;
    try {
      current = await readFile(absPath, 'utf8');
    } catch {
      // file doesn't exist yet — treat as drift, will be created below
    }

    if (current === hosted) {
      console.log(`OK      ${relPath}`);
      continue;
    }

    drift = true;
    if (checkOnly) {
      console.log(`DRIFT   ${relPath} (differs from hosted skill)`);
      continue;
    }

    await mkdir(dirname(absPath), { recursive: true });
    await writeFile(absPath, hosted, 'utf8');
    console.log(`WROTE   ${relPath}`);
  }

  if (checkOnly && drift) {
    console.error(
      '\nOne or more bundled copies drifted from the hosted skill. Run `node scripts/sync-skill.mjs` and commit the result.'
    );
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
