const { test, expect } = require('@playwright/test');

test('Checkout flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('button:has-text("Add to cart")');
  await page.click('.shopping_cart_link');
  await page.click('#checkout');

  await page.fill('#first-name', 'Touhidul');
  await page.fill('#last-name', 'Islam');
  await page.fill('#postal-code', '1234');
  await page.click('#continue');

  await expect(page.locator('.cart_item')).toHaveCount(1);

  await page.click('#finish');
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
