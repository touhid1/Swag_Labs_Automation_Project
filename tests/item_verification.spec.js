const { test, expect } = require('@playwright/test');

test('Item  verification', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  const item = page.locator('.inventory_item').first();
  await expect(item.locator('.inventory_item_name')).toBeVisible();
  await expect(item.locator('.inventory_item_price')).toContainText('$');
});
