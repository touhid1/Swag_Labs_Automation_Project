const { test, expect } = require('@playwright/test');

test('Responsive Test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Mobile view
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.locator('#login-button')).toBeVisible();

  // Tablet view
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(page.locator('#login-button')).toBeVisible();

  // Desktop view
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#login-button')).toBeVisible();

  console.log('Responsive test completed');
});
