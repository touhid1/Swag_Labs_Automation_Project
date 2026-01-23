const { test } = require('@playwright/test');

const users = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user',
  'visual_user'
];

test('Login with all users', async ({ page }) => {
  for (const user of users) {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', user);
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    const error = page.locator('[data-test="error"]');
    if (await error.isVisible()) {
      console.log(`Login failed for ${user}: ${await error.innerText()}`);
    } else {
      console.log(`Login successful for ${user}`);
    }
  }
});
