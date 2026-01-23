const { test } = require('@playwright/test');

test('Cart verification', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('button:has-text("Add to cart")');
  await page.click('.shopping_cart_link');

  const count = await page.locator('.cart_item').count();
  console.log(count === 0 ? 'Cart is empty' : `Cart has ${count} items`);
});
