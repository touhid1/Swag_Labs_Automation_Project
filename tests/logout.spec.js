const { test, expect } = require('@playwright/test');

test('Logout test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#react-burger-menu-btn');
  const logout = page.locator('#logout_sidebar_link');
  await logout.waitFor({ state: 'visible' });
  await logout.click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
