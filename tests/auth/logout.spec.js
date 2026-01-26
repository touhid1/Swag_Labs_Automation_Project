const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage'); 

test('Logout successfully', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('standard_user', 'secret_sauce');
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await expect(page).toHaveURL('/');
});
