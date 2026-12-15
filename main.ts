// make.fun - Bitcoin Next Friday: One Number, One Reason
// One exact BTC USD call for Friday 2026-12-18, with one concrete reason.
// Grounding (checked 2026-12-15): BTC traded near $45.3k-$45.8k after a
// perp-led flush liquidated about $393M of longs, while spot flow stayed
// net positive and U.S. spot ETFs took in about $571M in the prior week,
// ending six weeks of outflows. The call prices a short-covering bounce
// into that spot/ETF bid, back toward the broken $47.6k-$48k shelf.
import fs from 'node:fs';
import path from 'node:path';

const priceCall = 'BTC $47,850 on Friday Dec 18';
const reason =
  'the $393M long flush was perp-led, spot stayed bid and ETFs took $571M last week — shorts now cover into real demand';
const entry = `${priceCall}: ${reason}.`;

// Competition gate: UTF-8 text, 1-160 characters, not only whitespace.
if (!entry.trim() || entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(entry);
console.log(`(${entry.length} characters)`);
