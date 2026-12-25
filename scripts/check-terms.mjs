// The banned-terms scan: fails if any term from scripts/banned-terms.json appears in src/ or
// index.html (whole words, any capitalisation). Run with `npm run check:terms`.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const { terms } = JSON.parse(readFileSync('scripts/banned-terms.json', 'utf8'));
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const rules = terms.map((term) => ({ term, pattern: new RegExp(`\\b${escape(term)}\\b`, 'i') }));

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.(ts|tsx|js|mjs|json|css|html|md|txt)$/.test(entry.name)) yield path;
  }
}

const problems = [];
let count = 0;
for (const file of [...files('src'), 'index.html']) {
  count++;
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      for (const { term, pattern } of rules) {
        if (pattern.test(line)) problems.push(`${file}:${index + 1}: banned term "${term}"`);
      }
    });
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\ncheck:terms failed: ${problems.length} hit(s).`);
  process.exit(1);
}
console.log(`check:terms ok: ${count} files, ${terms.length} banned terms, no hits.`);
