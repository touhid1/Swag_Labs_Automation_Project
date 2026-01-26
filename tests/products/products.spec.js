const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');

test('Products are visible', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);

  await login.open();
  await login.login('standard_user', 'secret_sauce');
  await products.isLoaded();
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});
