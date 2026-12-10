// Entry for "one sentence to grow AgentQuest".
//
// One sentence, and nothing else: the best idea for more badge mints and more daily check-ins. The
// program writes it to stdout and to /output/entry.txt, so whichever way the grader reads an entry
// it reads the same bytes. No network, no clock, no randomness: two runs write the same sentence.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SENTENCE =
  'Make the daily check-in a visible streak that mints a new badge on day 7, 30 and 100, with one tap ' +
  'to post that badge to X — the streak becomes the ad, so every returning user recruits the next one.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${SENTENCE}\n`);
writeFileSync(join(out, 'entry.json'), `${JSON.stringify({ sentence: SENTENCE })}\n`);
process.stdout.write(`${SENTENCE}\n`);
void dirname;
