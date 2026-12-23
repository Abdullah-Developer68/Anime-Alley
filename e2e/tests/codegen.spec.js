// Recorded with Playwright Codegen
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/shop');
  await page.getByRole('textbox', { name: 'Search products...' }).click();
  await page.getByRole('textbox', { name: 'Search products...' }).fill('Naruto');
  await page.getByRole('button', { name: 'Apply Filters funnel' }).click();
  await page.getByRole('link', { name: 'Naruto Comic Naruto Comic' }).click();
  await page.getByRole('button', { name: 'V1' }).click();
});