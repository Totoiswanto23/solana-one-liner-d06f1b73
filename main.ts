// solana-one-liner-d06f1b73: a single line of copy pitching Solana to someone
// who has never used the network. This program writes that one line to
// /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch: Solana as a network where money and apps move at internet
// speed — concrete for a layperson (cash to family abroad in seconds for
// pennies, apps that answer instantly, no bank queues, no waiting rooms).
// No coin, no price, no return, no investment: the subject is the network
// itself, what it does and what it enables.
const MAX_CHARS = 200;

const LINE =
  'Solana is a network where money and apps move at internet speed: send cash to family abroad in seconds for pennies, and use apps that answer instantly \u2014 no bank queues, no waiting rooms.';

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes('\n')) {
  console.error(`entry line must be a single line of 1-${MAX_CHARS} chars`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
