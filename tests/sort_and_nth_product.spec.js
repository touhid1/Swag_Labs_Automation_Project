const { test } = require('@playwright/test');

test('Sort by price & get nth product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.selectOption('.product_sort_container', 'lohi');

  const fourthProduct = await page
    .locator('.inventory_item_name')
    .nth(3)
    .innerText();

  console.log('4th product name:', fourthProduct);
});
