const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');

test('Sort products low to high and add 3rd item', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);

  await login.open();
  await login.login('standard_user', 'secret_sauce');
  await products.isLoaded();
  await page.selectOption('.product_sort_container', 'lohi');
  await page.locator('.btn_inventory').nth(2).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
