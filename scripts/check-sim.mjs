// The folder rule: files in src/sim must not touch Phaser, the DOM or window globals.
// Plain Node, no dependencies. Run with `npm run check:sim`.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'src/sim';

const rules = [
  { name: 'imports phaser', pattern: /(?:from\s+|import\s+|import\s*\(\s*|require\s*\(\s*)(['"`])phaser(?:\/[^'"`]*)?\1/ },
  {
    name: 'uses a DOM or window global',
    pattern:
      /\b(window|document|navigator|localStorage|sessionStorage|indexedDB|requestAnimationFrame|HTMLElement|HTMLCanvasElement|AudioContext|Phaser)\b/,
  },
];

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) yield path;
  }
}

/** Blank out comments and string contents (keeping the import specifier check separate). */
function stripNoise(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\/\/.*$/gm, '');
}

function stripStrings(source) {
  return source.replace(/(['"`])(?:\\.|(?!\1)[^\\\n])*\1/g, (m) => m[0] + m[0]);
}

const problems = [];
let count = 0;
for (const file of files(root)) {
  count++;
  const code = stripNoise(readFileSync(file, 'utf8'));
  const lines = code.split('\n');
  lines.forEach((line, index) => {
    if (rules[0].pattern.test(line)) problems.push(`${file}:${index + 1}: ${rules[0].name}`);
    if (rules[1].pattern.test(stripStrings(line))) problems.push(`${file}:${index + 1}: ${rules[1].name}`);
  });
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\ncheck:sim failed: ${problems.length} problem(s) in ${root}.`);
  process.exit(1);
}
console.log(`check:sim ok: ${count} files in ${root} have no phaser import and no DOM globals.`);
