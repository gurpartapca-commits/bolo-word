// Automatic checks for Bolo Punjabi. Run with: npm test
import { defineConfig } from '@playwright/test';

const PORT = 4173;
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}/`,
    browserName: 'chromium',
    acceptDownloads: true,
    serviceWorkers: 'block',   // the offline helper is tested on its own (tests/punjabi-rules.spec.js)
    launchOptions: { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] },
  },
  webServer: {
    // Tests run against the same files GitHub Pages will publish (scripts/build.mjs writes _site).
    command: `node scripts/build.mjs --out _site && node scripts/serve.mjs ${PORT} _site`,
    url: `http://127.0.0.1:${PORT}/index.html`,
    reuseExistingServer: !process.env.CI,
  },
});
