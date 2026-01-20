import { test, expect } from '@playwright/test';

test('EPAM - Navigate to Client Work from Services and verify heading', async ({ page }) => {
  // 1) Navigate to EPAM homepage
  await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

  // 1.1) Dismiss cookie banner if present
  const acceptBtn = page.getByRole('button', { name: /accept all/i });
  if (await acceptBtn.isVisible().catch(() => false)) {
    await acceptBtn.click().catch(() => {});
  }

  // 2) Click "Services" in the header
  const servicesLink = page.getByRole('link', { name: /services/i }).first();
  await servicesLink.click();

  // 3) Click the "Explore Our Client Work" link
  const clientWorkLink = page.locator('a[href="/services/client-work"]').first();
  await clientWorkLink.waitFor({ state: 'visible', timeout: 10000 });
  await clientWorkLink.click();

  // 4) Verify "Client Work" heading is visible
  await page.waitForURL('**/services/client-work', { timeout: 10000 });
  const heading = page.getByRole('heading', { name: 'Client Work', exact: true });
  await expect(heading).toBeVisible();
});