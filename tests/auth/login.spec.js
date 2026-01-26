const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage'); 


test('Login fails with invalid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('wrong_user', 'wrong_pass');

  const error = await login.getErrorMessage();
  await expect(error).toBeVisible();
});

