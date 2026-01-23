const { test } = require('@playwright/test');

test('Add all products and verify', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  const products = page.locator('.inventory_item');
  const count = await products.count();
  const failedItems = [];

  for (let i = 0; i < count; i++) {
    const item = products.nth(i);
    const name = await item.locator('.inventory_item_name').innerText();
    const btn = item.locator('button');

    await btn.click();
    if (!(await btn.innerText()).includes('Remove')) {
      failedItems.push(name);
    }
  }

  failedItems.length
    ? console.log('Failed items:', failedItems)
    : console.log('All items added successfully');
});
