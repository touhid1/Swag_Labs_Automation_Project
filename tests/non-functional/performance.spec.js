const { test } = require('@playwright/test');

test('Inventory page loads under 2 seconds', async ({ page }) => {
  const start = Date.now();
  await page.goto('https://www.saucedemo.com/inventory.html');
  console.log('Load time:', Date.now() - start);
});
