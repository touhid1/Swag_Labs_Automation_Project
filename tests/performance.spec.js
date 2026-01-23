const { test } = require('@playwright/test');

test('Page load time', async ({ page }) => {
  const start = Date.now();
  await page.goto('https://www.saucedemo.com/');
  const loadTime = Date.now() - start;
  console.log(`Page load time: ${loadTime} ms`);
});
