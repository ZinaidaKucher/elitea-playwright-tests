import { test, expect } from '@playwright/test';

/**
 * Test Suite: EPAM Services - Client Work Navigation
 *
 * Scenario:
 * 1. Navigate to https://www.epam.com/
 * 2. Select "Services" from the header menu
 * 3. Click the "Explore Our Client Work" link
 * 4. Verify that the "Client Work" text is visible on the page
 */
test.describe('EPAM Services - Client Work Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Maximize browser viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
  });

  test('should navigate to Client Work page via Services header menu', async ({ page }) => {
    // Step 1: Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');
    await expect(page).toHaveTitle(/EPAM/);

    // Step 2: Click "Services" from the header navigation menu
    // Using the top-level navigation link with href="/services"
    await page.evaluate(() => {
      const links = document.querySelectorAll<HTMLElement>('.top-navigation__item-link');
      for (const link of links) {
        if (link.textContent?.trim() === 'Services') {
          link.click();
          return;
        }
      }
    });

    // Wait for Services page to load
    await page.waitForURL('**/services');
    await expect(page).toHaveURL(/\/services/);
    await expect(page).toHaveTitle(/Services/);

    // Step 3: Click the "Explore Our Client Work" link
    const exploreLink = page.getByRole('link', { name: 'Explore Our Client Work' });
    await expect(exploreLink).toBeVisible();
    await exploreLink.click();

    // Wait for Client Work page to load
    await page.waitForURL('**/services/client-work');
    await expect(page).toHaveURL(/\/services\/client-work/);

    // Step 4: Verify that "Client Work" text is visible on the page
    const clientWorkHeading = page.getByRole('heading', { name: 'Client Work', level: 1 });
    await expect(clientWorkHeading).toBeVisible();

    // Also verify "Client Work" appears in the breadcrumb navigation
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumbs' });
    await expect(breadcrumb).toContainText('Client Work');
  });
});
