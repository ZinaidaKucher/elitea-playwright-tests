import { test, expect } from '@playwright/test';

test('EPAM services header leads to Client Work page', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });

  await page.goto('https://www.epam.com/');

  await page.getByRole('link', { name: 'Services' }).first().click();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
});
