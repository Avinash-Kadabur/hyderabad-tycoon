// The smoke test: a robot browser opens the built game (dist/) and plays for about a minute on engine 1 and engine 2,
// tapping and dragging the map and picking tools. It fails on any page error, console error or failed download.
// Run `npm run build` first, then `npm run smoke`. It serves dist/ itself with `vite preview`.
// CI uses the Chrome already on the runner; locally it looks for Chrome in the usual place (or set CHROME_PATH).
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

const PORT = Number(process.env.SMOKE_PORT ?? 4173);
const SECONDS_PER_PAGE = Number(process.env.SMOKE_SECONDS ?? 30);
const PAGES = ['/?demo', '/?engine=2&demo'];
const MAC_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

if (!existsSync('dist/index.html')) {
  console.error('smoke: dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
  stdio: ['ignore', 'pipe', 'inherit'],
});
const stopServer = () => server.kill();
process.on('exit', stopServer);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${PORT}/`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('vite preview did not start');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function playPage(browser, path) {
  const problems = [];
  const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(`console error: ${m.text()}`));
  page.on('requestfailed', (r) => problems.push(`download failed: ${r.url()}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`download ${r.status()}: ${r.url()}`));

  await page.goto(`http://127.0.0.1:${PORT}${path}`, { waitUntil: 'load' });
  await page.locator('#game canvas').waitFor({ timeout: 20_000 });
  await page.locator('#toolbar .tool').first().waitFor({ timeout: 20_000 });

  // Locked tools are disabled buttons, so only the ones that can be picked are used.
  const tools = page.locator('#toolbar .tool:enabled');
  const engine2 = path.includes('engine=2');
  let confirmed = 0;
  const end = Date.now() + SECONDS_PER_PAGE * 1000;
  for (let round = 0; Date.now() < end; round++) {
    const toolCount = await tools.count();
    if (toolCount > 0) await tools.nth(round % toolCount).click({ timeout: 5_000 });
    const x = 250 + ((round * 97) % 400);
    const y = 220 + ((round * 61) % 280);
    await page.mouse.click(x, y); // a tap
    await page.mouse.move(x, y); // a drag across a few tiles
    await page.mouse.down();
    await page.mouse.move(x + 90, y + 40, { steps: 8 });
    await page.mouse.up();
    if (engine2) {
      const yes = page.locator('#confirmbar button:visible:enabled', { hasText: '✓' });
      if (await yes.count()) {
        await yes.first().click({ timeout: 5_000 });
        confirmed++;
      }
    }
    await sleep(400);
  }
  if (engine2 && confirmed === 0) problems.push('engine 2: no stroke could be confirmed (no visible ✓ button)');
  await page.close();
  return { problems, confirmed };
}

let failed = false;
let browser;
try {
  await waitForServer();
  const options = { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] };
  const executablePath = process.env.CHROME_PATH || (existsSync(MAC_CHROME) ? MAC_CHROME : undefined);
  browser = await chromium.launch(executablePath ? { ...options, executablePath } : { ...options, channel: 'chrome' });
  for (const path of PAGES) {
    const { problems, confirmed } = await playPage(browser, path);
    console.log(`smoke ${path}: ${problems.length === 0 ? 'ok' : 'FAILED'}${path.includes('engine=2') ? ` (${confirmed} strokes confirmed)` : ''}`);
    for (const p of problems) console.error(`  ${p}`);
    if (problems.length) failed = true;
  }
} catch (error) {
  console.error('smoke: could not run:', error);
  failed = true;
} finally {
  await browser?.close();
  stopServer();
}
process.exit(failed ? 1 : 0);
