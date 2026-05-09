import { test as base } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '..', '..', 'session.json');

export async function authenticateBO(page: any) {
  await page.goto('/login');
  await page.fill('input[type="email"]', 'admin@credicore.com');
  await page.fill('input[type="password"]', 'Millon123');
  await page.click('button[type="submit"]');
  await page.waitForURL('/', { timeout: 30000 });
  
  const cookies = await page.context().cookies();
  fs.writeFileSync(authFile, JSON.stringify({ cookies }, null, 2));
}

export const test = base.extend({
  storageState: authFile,
});

export { expect } from '@playwright/test';
