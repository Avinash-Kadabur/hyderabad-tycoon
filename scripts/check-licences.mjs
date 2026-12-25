// Lists the licence of every production dependency (and its own dependencies) found in
// node_modules, and fails on anything not on the allow-list. Run with `npm run check:licences`.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ALLOWED = [/^MIT$/, /^ISC$/, /^BSD(-\d-Clause)?$/, /^Apache-2\.0$/, /^0BSD$/, /^CC0-1\.0$/, /^OFL(-1\.1)?$/];

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

/** True if an SPDX string such as "(MIT OR Apache-2.0)" has an allowed choice. */
function isAllowed(licence) {
  const options = licence.replace(/[()]/g, '').split(/\s+OR\s+/);
  return options.some((option) => ALLOWED.some((rule) => rule.test(option.trim())));
}

function licenceOf(pkg) {
  if (typeof pkg.license === 'string') return pkg.license;
  if (pkg.license && typeof pkg.license.type === 'string') return pkg.license.type;
  if (Array.isArray(pkg.licenses)) return pkg.licenses.map((l) => l.type).join(' OR ');
  return 'UNKNOWN';
}

const seen = new Map();
function visit(name, from) {
  if (seen.has(name)) return;
  // Node-style lookup: the nearest node_modules folder wins.
  let dir = from;
  let path = join(dir, 'node_modules', name, 'package.json');
  while (!existsSync(path) && dir.length > 0 && dir !== '.' && dir !== '/') {
    dir = join(dir, '..');
    path = join(dir, 'node_modules', name, 'package.json');
    if (dir === '..' || dir.startsWith('../..')) break;
  }
  if (!existsSync(path)) {
    seen.set(name, { version: '?', licence: 'NOT INSTALLED' });
    return;
  }
  const pkg = readJson(path);
  seen.set(name, { version: pkg.version, licence: licenceOf(pkg) });
  const pkgDir = join(dir, 'node_modules', name);
  for (const dep of Object.keys(pkg.dependencies ?? {})) visit(dep, pkgDir);
}

for (const dep of Object.keys(readJson('package.json').dependencies ?? {})) visit(dep, '.');

let bad = 0;
for (const [name, { version, licence }] of [...seen].sort()) {
  const ok = isAllowed(licence);
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}@${version}: ${licence}`);
}
if (bad > 0) {
  console.error(`\ncheck:licences failed: ${bad} package(s) are not on the allow-list.`);
  process.exit(1);
}
console.log(`\ncheck:licences ok: ${seen.size} production packages, all allowed.`);
