const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

test('Complete checkout flow', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('standard_user', 'secret_sauce');
  await page.click('.btn_inventory');
  await page.click('.shopping_cart_link');
  await page.click('#checkout');

  await page.fill('#first-name', 'Test');
  await page.fill('#last-name', 'User');
  await page.fill('#postal-code', '12345');

  await page.click('#continue');
  await page.click('#finish');

  await expect(page.locator('.complete-header')).toHaveText(
    'Thank you for your order!'
  );
});
