import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false,
  webServer: {
    command: 'pnpm dev',
    port: 5173,
    reuseExistingServer: false,
  },
  projects: [
    {
      name: 'setup',
      testMatch: 'setup/*.setup.ts',
    },
    {
      name: 'qa',
      testMatch: '*.spec.ts',
      use: { ...devices['chromium'], baseURL: 'https://bo.credicore.local' },
      dependencies: ['setup'],
    },
    {
      name: 'api',
      testMatch: 'api/*.api.ts',
      use: { baseURL: process.env.API_BASE_URL || 'http://localhost:3000' },
    },
  ],
});
