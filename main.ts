// A dying phone's last text, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Tell the charger I loved it. Tell the group chat I died doing what I loved: reading messages and pretending I had more battery.';

// The competition gate for this entry: under 200 characters.
const LIMIT = 200;

function checkEntry(line: string, limit: number): void {
  if (line.length >= limit) {
    console.error(`entry is ${line.length} characters, over the under-${limit} limit`);
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: entry.txt holds exactly the last text, byte for byte.
