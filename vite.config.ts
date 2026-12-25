import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8')) as { version: string };

export default defineConfig({
  // The build version, shown in ?perf (typed in src/env.d.ts).
  define: { __APP_VERSION__: JSON.stringify(version) },
  // Relative paths, so the same build works on GitHub Pages (served from /hyderabad-tycoon/)
  // and later inside the Android and iPhone apps.
  base: './',
  build: {
    // Phaser on its own is over 1 MB; that's expected for a game.
    chunkSizeWarningLimit: 2000,
  },
});
