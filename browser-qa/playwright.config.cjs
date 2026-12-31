const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.cjs',
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', {open:'never'}]],
  use: { browserName:'chromium', trace:'retain-on-failure', screenshot:'only-on-failure' }
});
