import { test, expect } from '@playwright/test';

test.describe('EPAM homepage navigation', () => {
  test('maximize browser, navigate through Services, and open Client Work', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });

    await page.goto('https://www.epam.com/');

    await page.locator('button[aria-label="Expand: Services"]').click({ force: true });
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click({ force: true });

    await expect(page).toHaveURL(/\/services\/client-work$/);
    await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
  });
});
